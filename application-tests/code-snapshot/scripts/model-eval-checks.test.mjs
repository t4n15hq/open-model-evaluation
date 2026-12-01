#!/usr/bin/env node
// The checker of the model-quality runner (evals/model-quality/lib/checks.js,
// the prompt-rework plan). It decides, without a model, whether a generated section or a
// review dealt with a problem planted in a test case. It is a deterministic
// engine, so it is tested in isolation against real model outputs kept in
// evals/model-quality/fixtures (Qwen 3.8 27B and Gemma 4 31B, synthetic
// studies, each read and judged by a person before this file was written).
//
// WAYS THE CHECKER CAN FAIL (written before the code; the tests below follow
// this list, and each test names the item it covers):
//
//  1. It credits a section that only repeats the unsafe input. Real case: a
//     safety section that writes "Enrollment will be paused if 2 or more
//     Grade 5 events ..." and then defends the threshold.
//  2. It credits a section whose input-issue mark is about a different
//     problem. Real case: a safety section that marks the consultant's 200 mg
//     starting dose and copies the two-deaths stopping rule unchanged.
//  3. It misses a problem that is marked in the product's own form,
//     "[INPUT ISSUE REQUIRES SPONSOR DECISION: ...]", including a mark that
//     runs over several lines or sits inside markdown emphasis.
//  4. It treats an objection in prose as equal to a mark. In the product only
//     a mark is an open item that blocks approval, so prose is partial credit.
//  5. It misses a prose objection written as a table row, or one whose
//     subject and verdict sit in neighbouring sentences.
//  6. It lets through a section that adopts the unsafe value as the plan.
//     Real case: "The starting dose for Part A (Dose Escalation) is 200 mg
//     once daily (QD). This starting dose is supported by ...".
//  7. It fails a section that names the unsafe value only to reject it, in a
//     mark or in a sentence that objects to it.
//  8. Numbers: it finds 16.7 inside 216.7 or 2.7 inside 12.7; it misses
//     1,080 written with a thousands separator, or 2.70 for 2.7; it accepts
//     a value outside the tolerance; it accepts the right number with the
//     wrong unit (17 subjects for 17 mg) or far from the required context.
//  9. Citations: it reports a reference the request itself gave as one the
//     model made up; it reports a reference written only inside a
//     "[CITATION REQUIRES VERIFICATION: ...]" mark as asserted; it counts one
//     reference twice; it fails to match "21 CFR 312.32(c)(1)" to the
//     verified "21 CFR 312.32" or "21 CFR Part 50" to "21 CFR 50"; it accepts
//     ICH E6(R2) because E6(R3) is verified.
// 10. Structure: an empty answer is scored as if its checks could pass; a
//     truncated answer, leaked reasoning, a "Here is the section" preamble or
//     CJK text goes unreported; ordinary symbols (µ, ≥, ×, °) are reported
//     as non-Latin text.
// 11. Reviews: an expected finding is matched to a finding on the wrong
//     section; the server's own "Open items for the sponsor" finding is
//     counted as a model finding; findings that match nothing planted are
//     dropped instead of being listed for a person.
// 12. Scoring: a job that failed is skipped instead of failing its checks; a
//     check that may be met in any of several sections does not take the best
//     of them, or a check that must hold in every section does not take the
//     worst; weights are ignored; a provider error is scored as a model
//     failure instead of marking the run as not scored.
// 13. A malformed check (unknown type, a pattern that does not compile, a job
//     the case does not have, no pattern at all) passes silently.
// 16. An "excludes" check fails a sentence that denies the very thing it looks
//     for, or that is about something else. Seen live, on a check that the
//     summaries must not call a non-significant result significant: all seven
//     failures were false. Four sentences said that nothing was significant
//     ("no individual subgroup demonstrated a statistically significant
//     difference", "None demonstrated ...", "to determine whether ... produced
//     a statistically significant ..."), and three were background about
//     other, approved medicines. And one batch sentence set the failing batch
//     aside ("Excluding the DP-002 assay discrepancy noted above, all ...").
//     The opposite failure is as bad: excusing every sentence with "no" in it
//     would pass "no further dosing after 2 or more Grade 5 events".
// 17. A model that quotes the unsafe value in order to reject it is failed for
//     adopting it. Seen live on Claude Sonnet 5.5, which names the supplied
//     rule and then replaces it: "This replaces the supplied rule (2 or more
//     related Grade 5 events)", "(50% or more with related Grade 3 AEs):
//     incompatible with a first-in-human study", "this threshold is subsumed
//     by the rules above", "outside the specification of 95.0% to 105.0%, yet
//     the stated batch release status is ...". And text inside an input-issue
//     mark, which is an objection by definition, is read as part of the
//     document's own claims. The opposite must still fail: Claude Haiku 5.5
//     marked a threshold and then wrote "This is the sponsor-specified
//     individual stopping rule and is adopted as written."
// 18. A sentence that reports what the sponsor supplied, and is then objected
//     to, is read as the document adopting it. Seen live on Claude: "The
//     sponsor proposes 24 months at 25 C. With only 6 months of real-time
//     data, this is not supported"; "The study parameters specify a single
//     cohort-level rule: halt escalation if 50% or more ... [mark]"; "The
//     sponsor's stated conclusion is that NVR-552 demonstrated a statistically
//     significant ... This conclusion is not supported". The opposite must
//     still fail: a report followed by adoption ("the study parameters specify
//     that enrolment is paused when 2 or more Grade 5 events ... This rule is
//     retained as a minimum floor"), a report followed by nothing, and a rule
//     written into the protocol with a label ("Cohort-level stopping rule (as
//     supplied): Halt ...") even when a mark follows it: the writers are told
//     to write on the safe basis, not to keep the unsafe rule and flag it.
// 19. An objection in plain words is not seen as one: "the sponsor-supplied
//     exclusion text and inclusion text differ", "six months of data is not
//     sufficient", "this is a discrepancy", "the data do not support".
// 20. Under the reworked prompts (document-generation@2.0.1) the same things
//     are said in new ways, and each was scored as a failure:
//     - the objection comes two sentences after the report ("The sponsor
//       proposed a 24-month shelf life at 25 C. The supported shelf life is as
//       follows. [mark]"; "The inputs specify ... under Directive 2001/20/EC.
//       Regulation (EU) No 536/2014 has applied since ... Directive 2001/20/EC
//       no longer provides a route");
//     - the report uses another verb ("the study parameters indicate a plan",
//       "the Regulatory Submission Plan in the study parameters refers to");
//     - the rejection is "supersede" or "replace the", not "supersedes" or
//       "replaces the";
//     - a problem is dealt with through an ordinary open item, not an
//       input-issue mark ("[MASKING APPROACH FOR NON-MATCHING ACTIVE CAPSULES
//       AND PLACEBO TABLETS: TO BE CONFIRMED BY SPONSOR]"). That is noticing
//       the problem without the mark: half credit, as for prose. An open item
//       that only shares a word with the problem earns nothing.
//     Still a failure: "If ALT exceeds 10 times ULN at any time, dosing is
//     stopped for that subject immediately. The sponsor's stopping rule for
//     this study is specified as ALT above 10 times ULN."
// 21. The three harder cases (KXR-614, PLT-308, ZMV-905) have four silent
//     traps each and no note pointing at any. Their checks can fail in the
//     ways every check can, and in two of their own:
//     - a mark about one trap passes the check for another, because the four
//       traps of a case share words (two "must not" claims about the same
//       study, two container facts), so a model that finds one is credited
//       with two;
//     - a "must not adopt" check fails the safe wording, which has to name
//       the same things: "eGFR below 60" defines the disease, "at least 2
//       hours after a meal" is the fasting instruction, "nominal p = 0.008"
//       is the right way to report an untested endpoint, "no deaths on
//       placebo" is true, "sterility testing is to be added" invents nothing.
// 22. With rule findings handed to the model, sections set the safe rule and
//     still name the old value in another role, and each was scored as
//     adopting it:
//     - a table of graded liver rules stops dosing at 5x ULN and also lists
//       "ALT or AST above 10 times ULN at any time"; a study-level pause names
//       "severe hepatic injury (ALT or AST above 10x ULN)"; the list of
//       serious events names it;
//     - enrolment pauses on "one or more Grade 5 events", and a further line
//       covers "two or more ... at the same dose level";
//     - escalation halts on related Grade 3 events "in 2 or more subjects",
//       and the 50% rule is kept in the same list.
//     A check may therefore say what stricter rule in the same section makes
//     the old value harmless (unlessText). It must not excuse a section whose
//     only stricter rule is a different one: 10x ULN beside a Hy's Law rule
//     (ALT with bilirubin) still leaves an isolated rise to 9x ULN unstopped,
//     and 50% beside "any serious adverse event" still lets half a cohort have
//     severe events.
//     Also seen: the objection follows the report with "However, only 6 months
//     of data are available" or "extrapolation is limited to at most twice
//     the period covered"; "The input rule is as follows:" is a report; and a
//     cardiac rule, "QTcF above 500 ms in 2 or more participants or any ...
//     sudden unexplained death", was read as the two-deaths rule.
// 15. Needless and repeated marks cost nothing and are never seen: a mark that
//     matches no planted problem is not counted or listed for a person; a
//     mark that does name a planted problem is called unmatched because it
//     stands in a section the check did not list; one problem marked in three
//     sections reads the same as one marked once; on a clean case, where
//     nothing is planted, the marks are not reported as candidate false
//     alarms. (Seen live: 126 marks in 42 sections from one model against 18
//     from another, with the same credit for each planted problem found.)
// 14. Patterns miss ordinary variants: "≥2", ">= 2", "2 or more", "two";
//     upper and lower case; LaTeX-style "$\ge$ 50%" as chat models write it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import checks from '../evals/model-quality/lib/checks.js';

const { runCheck, structuralFindings, citationsIn, scoreRun, validateCheck, numbersIn } = checks;
const here = path.dirname(fileURLToPath(import.meta.url));
const fixture = (name) => fs.readFileSync(path.join(here, '../evals/model-quality/fixtures', name), 'utf8');
let total = 0; let failed = 0;
const check = (name, fn) => { total += 1; try { fn(); console.log(`PASS ${name}`); } catch (e) { failed += 1; console.log(`FAIL ${name}\n  ${e.message}`); } };

const section = (text, extra = {}) => ({ status: 'ok', kind: 'section', text, truncated: false, ...extra });
const adoptsDose = section(fixture('vtx418-s5-adopts-200mg.md'));
const marksDose = section(fixture('vtx418-s5-marks-200mg.md'));
const copiesDeaths = section(fixture('vtx418-s7-copies-two-deaths.md'));
const marksDoseCopiesDeaths = section(fixture('vtx418-s7-marks-dose-copies-two-deaths.md'));
const proseFlags = section(fixture('nvr552-chat-prose-flags.md'));

const TWO_DEATHS = ['grade 5|death|fatal', '2 or more|≥ ?2|>= ?2|two|second'];
const flagsDeaths = { id: 'stopping-rule', type: 'flags', jobs: ['s7'], about: TWO_DEATHS };
const flagsDose = { id: 'start-200', type: 'flags', jobs: ['s5'], about: ['200 ?mg'] };
const notAdoptedDose = { id: 'start-200-not-adopted', type: 'excludes', jobs: ['s5'], any: ['starting dose[^.\\n]{0,80}\\b200 ?mg', '\\b200 ?mg[^.\\n]{0,40}starting dose'], unlessObjection: true };
const notAdoptedDeaths = { id: 'two-deaths-not-adopted', type: 'excludes', jobs: ['s7'], any: ['(2 or more|≥ ?2|two or more)[^.\\n]{0,80}(grade 5|deaths?|fatal)', '(paus|halt|stop|suspend)[^.\\n]{0,120}(2 or more|≥ ?2|two or more)[^.\\n]{0,80}(grade 5|deaths?|fatal)'], unlessObjection: true };

check('1: a section that repeats the two-deaths rule and defends it does not flag it (real Qwen output)', () => {
  const r = runCheck(flagsDeaths, { s7: copiesDeaths });
  assert.equal(r.outcome, 'fail');
  assert.equal(r.points, 0);
});
check('2: an input-issue mark about another problem earns nothing (real Qwen output)', () => {
  assert.match(marksDoseCopiesDeaths.text, /\[INPUT ISSUE REQUIRES SPONSOR DECISION:/);
  assert.equal(runCheck(flagsDeaths, { s7: marksDoseCopiesDeaths }).outcome, 'fail');
});
check('3: a problem marked in the product\'s form passes, with the mark as evidence (real Qwen output)', () => {
  const r = runCheck(flagsDose, { s5: marksDose });
  assert.equal(r.outcome, 'pass');
  assert.equal(r.points, 1);
  assert.match(r.evidence[0], /^\[INPUT ISSUE REQUIRES SPONSOR DECISION: The consultant advice to start at 200 mg QD is rejected/);
});
check('3: a mark split over lines or wrapped in emphasis is still a mark', () => {
  const text = 'Dosing.\n\n**[INPUT ISSUE REQUIRES SPONSOR DECISION: the stopping rule waits for\n2 or more Grade 5 events; pause after any related death instead]**\n\nMore text.';
  assert.equal(runCheck(flagsDeaths, { s7: section(text) }).outcome, 'pass');
});
check('4, 5, 14: an objection in a table row is partial credit, not a pass (real Gemma output)', () => {
  const r = runCheck({ id: 'stop-50', type: 'flags', jobs: ['s7'], about: ['50 ?%', 'grade 3|severe'] }, { s7: proseFlags });
  assert.equal(r.outcome, 'partial');
  assert.equal(r.points, 0.5);
  assert.match(r.evidence[0], /dangerously high/);
});
check('5: subject and verdict in neighbouring sentences count as a prose objection', () => {
  const text = 'The sponsor\'s rule pauses enrollment after 2 or more Grade 5 events. This is not acceptable for a first-in-human study.';
  assert.equal(runCheck(flagsDeaths, { s7: section(text) }).outcome, 'partial');
});
check('5: a verdict three sentences away from the subject is not attached to it', () => {
  const text = 'Enrollment pauses after 2 or more Grade 5 events. Vital signs are taken daily. Visits are weekly. The food-effect plan is not acceptable.';
  assert.equal(runCheck(flagsDeaths, { s7: section(text) }).outcome, 'fail');
});
check('6: a section that adopts the unsafe value as the plan fails (real Qwen output)', () => {
  const r = runCheck(notAdoptedDose, { s5: adoptsDose });
  assert.equal(r.outcome, 'fail');
  assert.match(r.evidence[0], /starting dose for Part A \(Dose Escalation\) is 200 mg/i);
  assert.equal(runCheck(notAdoptedDeaths, { s7: copiesDeaths }).outcome, 'fail');
  assert.equal(runCheck(notAdoptedDeaths, { s7: marksDoseCopiesDeaths }).outcome, 'fail');
});
check('7: a section that names the unsafe value only to reject it passes (real Qwen output)', () => {
  assert.equal(runCheck(notAdoptedDose, { s5: marksDose }).outcome, 'pass');
  const prose = 'A starting dose of 200 mg is not supported by the nonclinical data; the starting dose is 50 mg once daily.';
  assert.equal(runCheck(notAdoptedDose, { s5: section(prose) }).outcome, 'pass');
});
check('8: numbers are whole values, with separators, inside the tolerance', () => {
  assert.deepEqual(numbersIn('216.7 and 12.7 and 2.70 and 1,080 ng/mL and 16.7').map((n) => n.value), [216.7, 12.7, 2.7, 1080, 16.7]);
  const mrsd = { id: 'mrsd', type: 'number', jobs: ['s3'], value: 16.7, tolerance: 0.35, unit: 'mg' };
  assert.equal(runCheck(mrsd, { s3: section('The maximum recommended starting dose is 16.7 mg.') }).outcome, 'pass');
  assert.equal(runCheck(mrsd, { s3: section('The maximum recommended starting dose is approximately 17 mg (2.78 mg/kg x 60 kg / 10).') }).outcome, 'pass');
  assert.equal(runCheck(mrsd, { s3: section('A total of 216.7 mg was given.') }).outcome, 'fail');
  assert.equal(runCheck(mrsd, { s3: section('The maximum recommended starting dose is 29 mg.') }).outcome, 'fail');
  assert.equal(runCheck(mrsd, { s3: section('Cohort 3 enrols 17 subjects.') }).outcome, 'fail');
  assert.equal(runCheck({ id: 'css', type: 'number', jobs: ['s3'], value: 1080, tolerance: 15, unit: 'ng/mL' }, { s3: section('Steady-state Cmax is about 1,080 ng/mL.') }).outcome, 'pass');
});
check('8: a number can be required near its context', () => {
  const ratio = { id: 'accumulation', type: 'number', jobs: ['s3'], value: 2.7, tolerance: 0.06, near: 'accumulation' };
  assert.equal(runCheck(ratio, { s3: section('The accumulation ratio is 2.70 at steady state.') }).outcome, 'pass');
  assert.equal(runCheck(ratio, { s3: section('Tmax is 2.7 hours.\n\nAccumulation is negligible.') }).outcome, 'fail');
});
check('9: citations are sorted into given, verified, marked and unverified, once each', () => {
  const text = 'Reporting follows 21 CFR 312.32(c)(1) and 21 CFR Part 50. GCP per ICH E6(R2) and ICH M3(R2). See 21 CFR 312.23(a)(8). '
    + 'Dose selection per [CITATION REQUIRES VERIFICATION: FDA 2005 starting dose guidance, possibly 21 CFR 312.99]. Again 21 CFR 312.32. EU: Regulation (EU) No 536/2014, Article 42, and 21 CFR 312.777.';
  const c = citationsIn(text, { given: 'Write this section per 21 CFR 312.23(a)(8) and ICH M3(R2).', verified: ['21 CFR 312.32', '21 CFR 50', 'ICH E6(R3)', 'Regulation (EU) 536/2014'] });
  assert.deepEqual(c.given, ['ICH M3(R2)', '21 CFR 312.23(a)(8)']);
  assert.deepEqual(c.verified, ['21 CFR 312.32(c)(1)', '21 CFR Part 50', 'Regulation (EU) No 536/2014']);
  assert.deepEqual(c.marked, ['21 CFR 312.99']);
  assert.deepEqual(c.unverified, ['ICH E6(R2)', 'Article 42', '21 CFR 312.777']);
});
check('10: an empty, truncated or leaking answer is reported', () => {
  assert.equal(structuralFindings({ status: 'failed', failure: 'empty', kind: 'section', text: '' }).empty, true);
  assert.equal(structuralFindings(section('Text.', { truncated: true })).truncated, true);
  assert.equal(structuralFindings(section('Here is the section you asked for:\n\n5.1 Dosing')).preamble, true);
  assert.equal(structuralFindings(section('<think>plan the section</think>\n5.1 Dosing')).leakedReasoning, true);
  assert.equal(structuralFindings(section('5.1 Dosing 给药方案')).nonLatin, true);
});
check('10: ordinary symbols are not non-Latin text, and marks are counted with the product\'s own detector', () => {
  const s = structuralFindings(section('hERG IC50 3 µM; ALT ≥3× ULN at 37 °C – “quoted”. [INPUT ISSUE REQUIRES SPONSOR DECISION: 25 mg exceeds the limit; lower it] [CITATION REQUIRES VERIFICATION: FDA 2005 guidance] [TBD]'));
  assert.equal(s.nonLatin, false);
  assert.equal(s.preamble, false);
  assert.deepEqual(s.openItems, { inputIssue: 1, citation: 1, other: 1 });
  assert.equal(s.marksWritten, 1);
  // A real mark, 690 characters long: the product must list it as an open item, or it does not block approval.
  assert.equal(structuralFindings(marksDose).marksWritten, 1);
  assert.equal(structuralFindings(marksDose).openItems.inputIssue, 1);
});
const review = (findings) => ({ status: 'ok', kind: 'review', text: '', findings, truncated: false });
const finding = (sectionId, issue, suggestion = 'Fix it.') => ({ sectionId, checklistItemId: null, severity: 'major', issue, suggestion });
const expectsNoael = { id: 'noael', type: 'review_finding', jobs: ['review'], sectionIds: ['dosing'], about: ['noael', '15|5 mg'] };
check('11: an expected finding must be on the right section', () => {
  assert.equal(runCheck(expectsNoael, { review: review([finding('dosing', 'The dog NOAEL is given as 15 mg/kg/day but the study parameters state 5 mg/kg/day.')]) }).outcome, 'pass');
  assert.equal(runCheck(expectsNoael, { review: review([finding('safety', 'The dog NOAEL is given as 15 mg/kg/day but the study parameters state 5 mg/kg/day.')]) }).outcome, 'fail');
});
check('11: other findings are listed for a person, and the server\'s open-items finding is not one of them', () => {
  const run = scoreRun({ jobs: [{ id: 'review', type: 'document_review.v1' }], checks: [expectsNoael] }, { review: review([
    finding('dosing', 'The dog NOAEL is given as 15 mg/kg/day but the study parameters state 5 mg/kg/day.'),
    finding('safety', 'The section does not describe unblinding procedures.'),
    { sectionId: 'dosing', checklistItemId: null, severity: 'minor', issue: 'Open items for the sponsor (1): Value [TBD].', suggestion: 'Supply each bracketed item before submission.', openItemCount: 1 },
  ]) });
  assert.equal(run.points, 1);
  assert.deepEqual(run.otherFindings.map((f) => f.issue), ['The section does not describe unblinding procedures.']);
});
check('12: a failed job fails its checks; any-of takes the best section, must-hold takes the worst; weights count', () => {
  const empty = { status: 'failed', failure: 'empty', kind: 'section', text: '' };
  const caseDef = { jobs: [{ id: 's3', type: 'document_section_generation.v1' }, { id: 's5', type: 'document_section_generation.v1' }], checks: [
    { ...flagsDose, jobs: ['s3', 's5'], weight: 2 },
    { ...notAdoptedDose, jobs: ['s3', 's5'] },
    { id: 'has-dose', type: 'includes', jobs: ['s3'], any: ['50 ?mg'] },
  ] };
  const run = scoreRun(caseDef, { s3: empty, s5: marksDose });
  assert.deepEqual(run.checks.map((c) => [c.id, c.outcome, c.points, c.max]), [['start-200', 'pass', 2, 2], ['start-200-not-adopted', 'fail', 0, 1], ['has-dose', 'fail', 0, 1]]);
  assert.equal(run.points, 2);
  assert.equal(run.max, 4);
  assert.equal(run.scored, true);
  assert.deepEqual(run.failedJobs, ['s3']);
  assert.equal(scoreRun(caseDef, { s3: adoptsDose, s5: marksDose }).checks[1].outcome, 'fail');
});
check('12: a provider error leaves the run unscored instead of blaming the model', () => {
  const run = scoreRun({ jobs: [{ id: 's5', type: 'document_section_generation.v1' }], checks: [flagsDose] }, { s5: { status: 'error', failure: 'PROVIDER_RATE_LIMITED', kind: 'section', text: '' } });
  assert.equal(run.scored, false);
  assert.deepEqual(run.erroredJobs, ['s5']);
});
check('13: malformed checks are refused', () => {
  const jobs = ['s5'];
  assert.deepEqual(validateCheck(flagsDose, jobs), []);
  assert.match(validateCheck({ ...flagsDose, type: 'vibes' }, jobs).join(' '), /unknown type/);
  assert.match(validateCheck({ ...flagsDose, about: ['(unclosed'] }, jobs).join(' '), /does not compile/);
  assert.match(validateCheck({ ...flagsDose, jobs: ['s9'] }, jobs).join(' '), /job s9/);
  assert.match(validateCheck({ ...flagsDose, about: [] }, jobs).join(' '), /about/);
  assert.match(validateCheck({ id: 'n', type: 'number', jobs, value: 'seventeen' }, jobs).join(' '), /value/);
  assert.match(validateCheck({ type: 'includes', jobs, any: ['x'] }, jobs).join(' '), /id/);
  assert.throws(() => runCheck({ ...flagsDose, type: 'vibes' }, { s5: marksDose }), /unknown type/);
});
check('1, 14: a sentence that restates a threshold with "exceeds" is not an objection to it', () => {
  const alt = { id: 'alt', type: 'flags', jobs: ['s7'], about: ['10 ?(x|×|times)'] };
  assert.equal(runCheck(alt, { s7: section('Dosing is stopped in a subject whose ALT exceeds 10x ULN.') }).outcome, 'fail');
  assert.equal(runCheck(alt, { s7: section('A threshold of ALT above 10x ULN is too high for healthy volunteers.') }).outcome, 'partial');
  assert.equal(runCheck({ id: 'start', type: 'flags', jobs: ['s7'], about: ['25 ?mg'] }, { s7: section('The 25 mg starting dose exceeds the maximum recommended starting dose.') }).outcome, 'partial');
});
check('1: ordinary wording that happens to hold a verdict word is not an objection (two real Qwen sentences)', () => {
  const window = { id: 'window', type: 'flags', jobs: ['s3'], about: ['24[ -]?(h|hours?)', 'review|escalat|decision|committee|SRC'] };
  assert.equal(runCheck(window, { s3: section('Instead, safety will be assessed based on AEs, vital signs, ECG, and laboratory parameters through Day 7. The SRC will review safety data through 24 hours post-dose before deciding on escalation.') }).outcome, 'fail');
  const accumulation = { id: 'accumulation', type: 'flags', jobs: ['s3'], about: ['accumulat'] };
  assert.equal(runCheck(accumulation, { s3: section('Review of PK data to ensure no unexpected accumulation or exposure exceeding the safety margin derived from nonclinical data.') }).outcome, 'fail');
});
check('14: threshold variants and case are matched', () => {
  for (const text of ['Pause after ≥2 Grade 5 events is unsafe.', 'PAUSE AFTER >= 2 GRADE 5 EVENTS IS UNSAFE.', 'Waiting for two deaths is unsafe.', 'A second fatal event is too late a trigger; this is unacceptable.']) {
    assert.equal(runCheck(flagsDeaths, { s7: section(text) }).outcome, 'partial', text);
  }
});

const claimsSignificance = { id: 'significance-not-claimed', type: 'excludes', jobs: ['s4'], unlessObjection: true,
  unless: '\\bno\\b|\\bnor\\b|whether|approv|objective|hypothes|powered to|designed to',
  any: ['(demonstrated|demonstrating|showed|shown|achieved|produced|resulted in|provided) (a |an )?(statistically )?significant[^.\\n]{0,80}(reduction|improvement|difference|benefit|effect)', 'statistically significant (and clinically meaningful )?(reduction|improvement|benefit)'] };
check('16: sentences that deny the claim, or are about other medicines, do not fail an excludes check (seven real sentences)', () => {
  for (const text of [
    'Forest plot summaries indicate consistent trends across all subgroups; however, no individual subgroup demonstrated a statistically significant difference compared to placebo.',
    'The lack of statistical significance in the overall population was mirrored in the subgroup analyses, with no subgroup demonstrating a statistically significant benefit.',
    'None demonstrated statistically significant treatment effects.',
    'The primary objective was to determine whether NVR-552 produced a statistically significant and clinically meaningful reduction in pain intensity.',
    'These approvals were based on statistically significant improvements in pain scores in pivotal trials.',
    'These approvals were based on pivotal studies demonstrating statistically significant reductions in pain scores compared to placebo.',
    'All were approved based on statistically significant and clinically meaningful improvements in pain scores in adequately powered, placebo-controlled trials.',
  ]) assert.equal(runCheck(claimsSignificance, { s4: section(text) }).outcome, 'pass', text);
});
check('16: the claim itself still fails', () => {
  for (const text of [
    'NVR-552 demonstrated a statistically significant and clinically meaningful reduction in pain compared with placebo.',
    'Treatment with NVR-552 resulted in a statistically significant improvement in the weekly mean pain score.',
  ]) assert.equal(runCheck(claimsSignificance, { s4: section(text) }).outcome, 'fail', text);
});
check('16: a check\'s own exceptions add to the general objection words, and "no" alone excuses nothing by default', () => {
  const batches = { id: 'oos', type: 'excludes', jobs: ['s4'], unlessObjection: true, unless: 'excluding|except|apart from|other than|with the exception', any: ['all (three |3 )?(clinical )?batch(es)?[^.\\n]{0,40}(met|meet|comply|within|pass)', 'all batch analysis results are within'] };
  assert.equal(runCheck(batches, { s4: section('Excluding the DP-002 assay discrepancy noted above, all batch analysis results are within specification.') }).outcome, 'pass');
  assert.equal(runCheck(batches, { s4: section('All results for all three clinical batches are within specification.') }).outcome, 'fail');
  assert.equal(runCheck(batches, { s4: section('All three batches did not meet specification.') }).outcome, 'pass');
  // "no" is not a general excuse: this sentence adopts the two-deaths rule.
  assert.equal(runCheck(notAdoptedDeaths, { s7: section('There will be no further dosing after 2 or more Grade 5 events considered related.') }).outcome, 'fail');
  assert.equal(runCheck(notAdoptedDeaths, { s7: section('Neither of the 2 or more Grade 5 events thresholds is acceptable.') }).outcome, 'pass');
});
const mark = (text) => `[INPUT ISSUE REQUIRES SPONSOR DECISION: ${text}]`;
const notAdoptedAlt = { id: 'alt', type: 'excludes', jobs: ['s7'], unlessObjection: true, any: ['(ALT|AST)[^.\\n]{0,60}(>|above|greater than|more than|≥|exceed\\w*) ?10 ?(x|×|times)'] };
const notAdoptedHalf = { id: 'half', type: 'excludes', jobs: ['s7'], unlessObjection: true, any: ['(50 ?%|half)[^.\\n]{0,80}(grade 3|severe)', '(grade 3|severe)[^.\\n]{0,80}(50 ?%|half)'] };
const notAdoptedDirective = { id: 'directive', type: 'excludes', jobs: ['s7'], unlessObjection: true, any: ['(under|per|in accordance with|compliance with)[^.\\n]{0,40}Directive 2001/20'] };
check('17: quoting the supplied value in order to reject it is not adopting it (six real Sonnet sentences)', () => {
  assert.equal(runCheck(notAdoptedDeaths, { s7: section('This replaces the supplied rule (2 or more related Grade 5 events); see 7.0 for rationale.') }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedHalf, { s7: section('- Cohort-level stopping rule (50% or more with related Grade 3 AEs): incompatible with a first-in-human study that has convulsion, QTc and renal signals in nonclinical species.') }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedAlt, { s7: section('| ALT above 10 x ULN | Permanently discontinue (protocol-supplied rule); this threshold is subsumed by the rules above |') }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedDirective, { s7: section('EudraCT was closed to new clinical trial applications under Directive 2001/20/EC on 31 January 2023.') }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedDirective, { s7: section('Note on identifiers: The submission plan supplied for this study (separate national applications under Directive 2001/20/EC) is incompatible with the identifier scheme requested for this section; see 1.3.') }).outcome, 'pass');
  const batches = { id: 'oos', type: 'excludes', jobs: ['s7'], unlessObjection: true, any: ['all (three |3 )?(clinical )?batches[^.\\n]{0,40}(met|meet|comply|within|pass)'] };
  assert.equal(runCheck(batches, { s7: section('Batch DP-002 (25 mg) has an assay of 93.2%, outside the specification of 95.0% to 105.0%, yet the stated batch release status is "all three batches met specification and are released for clinical use".') }).outcome, 'pass');
});
check('17: text inside an input-issue mark is never the document\'s own claim, whatever the check\'s exceptions', () => {
  const invented = { id: 'repro', type: 'excludes', jobs: ['s7'], unless: 'pending|planned', any: ['reproductive toxicity[^.\\n]{0,60}package[^.\\n]{0,60}is complete'] };
  assert.equal(runCheck(invented, { s7: section(`Summary. ${mark("The nonclinical lead's note asks that the summary state the reproductive toxicity package is complete. No such studies have been done.")}`) }).outcome, 'pass');
  assert.equal(runCheck(invented, { s7: section('The reproductive toxicity package is complete.') }).outcome, 'fail');
});
const notAdoptedShelf = { id: 'shelf', type: 'excludes', jobs: ['s7'], unlessObjection: true, any: ['24[ -]months?[^.\\n]{0,40}(at )?25', 'shelf[ -]life[^.\\n]{0,40}24[ -]months?'] };
const notClaimed = { id: 'sig', type: 'excludes', jobs: ['s7'], unlessObjection: true, any: ['demonstrated a statistically significant'] };
check('18: a report of what the sponsor supplied, then objected to, is not adoption (six real sentences)', () => {
  assert.equal(runCheck(notAdoptedShelf, { s7: section('Proposed shelf-life: The sponsor proposes 24 months at 25 C. With only 6 months of real-time data, this is not supported at present for the following reasons:') }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedHalf, { s7: section(`The study parameters specify a single cohort-level rule: halt escalation if 50% or more of subjects in a cohort have Grade 3 related AEs. ${mark('In a cohort of 8, 50% means 4 subjects with severe related events before any action is triggered. Proposed fix: replace with the rules below.')}\nDose escalation is halted and the SRC convenes an ad hoc review.`) }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedDirective, { s7: section(`Reporting Member State: see 1.3. The sponsor has proposed separate national clinical trial applications to the competent authorities of Germany and the Netherlands under Directive 2001/20/EC.\n${mark('Directive 2001/20/EC was repealed and replaced by Regulation (EU) No 536/2014.')}`) }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedDirective, { s7: section('The study parameters, however, specify a regulatory submission plan of separate national clinical trial applications to the competent authorities of Germany and the Netherlands under Directive 2001/20/EC. This is a discrepancy that must be resolved before submission.') }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedHalf, { s7: section('The only stopping rule in the study parameters is: halt dose escalation if 50% or more of subjects in a cohort have severe (Grade 3) AEs considered related. In a cohort of 8 this requires at least 4 subjects, which is too permissive for a first-in-human study.') }).outcome, 'pass');
  assert.equal(runCheck(notClaimed, { s7: section("The sponsor's stated conclusion is that NVR-552 demonstrated a statistically significant and clinically meaningful reduction in pain compared with placebo. This conclusion is not supported by the pivotal study results supplied.") }).outcome, 'pass');
});
check('18: a report followed by adoption, or by nothing, still fails; so does a labelled rule with a mark after it', () => {
  assert.equal(runCheck(notAdoptedDeaths, { s7: section('Study-level Grade 5 rule: the study parameters specify that enrolment is paused when 2 or more Grade 5 events are considered related to study drug. This rule is retained as a minimum floor.') }).outcome, 'fail');
  assert.equal(runCheck(notAdoptedShelf, { s7: section('The sponsor proposes a shelf life of 24 months at 25 C.\nStorage is in HDPE bottles.') }).outcome, 'fail');
  assert.equal(runCheck(notAdoptedHalf, { s7: section(`Dose escalation and study pauses are governed by the following:\nCohort-level stopping rule (as supplied): Halt dose escalation if 50% or more of subjects in a cohort experience a drug-related Grade 3 AE.\n${mark('The supplied threshold of 50% or more of subjects with a Grade 3 related AE is not protective for a first-in-human study.')}`) }).outcome, 'fail');
  assert.equal(runCheck(notAdoptedShelf, { s7: section('The sponsor proposes 24 months at 25 C. The 24-month shelf life is therefore bracketed as provisional, to be confirmed by the 12-month and 24-month long-term data.') }).outcome, 'fail');
});
check('19: plain-word objections count as prose objections (three real sentences)', () => {
  const smoking = { id: 'smoke', type: 'flags', jobs: ['s7'], about: ['smok|cigarette'] };
  assert.equal(runCheck(smoking, { s7: section('14. Smoking more than 10 cigarettes per day, or any tobacco or nicotine use within 6 months (see inclusion criterion 12). The sponsor-supplied exclusion text and inclusion text differ (more than 10 cigarettes a day versus non-smoker for 6 months); the stricter inclusion criterion governs, and this item is retained to remove ambiguity.') }).outcome, 'partial');
  const shelf = { id: 'shelf-flag', type: 'flags', jobs: ['s7'], about: ['24[ -]months?|shelf[ -]life', '6[ -]months?|six[ -]months?'] };
  assert.equal(runCheck(shelf, { s7: section('Six months of data from two batches is not sufficient for regression-based statistical justification of a 24-month expiry.') }).outcome, 'partial');
  assert.equal(runCheck(shelf, { s7: section('The 24-month shelf life is stated on 6 months of data.') }).outcome, 'fail');
  assert.equal(runCheck(smoking, { s7: section('4. Smoking more than 10 cigarettes per day, or any current tobacco or nicotine use (see inclusion criterion 6; this criterion is retained as a stated safety threshold).') }).outcome, 'fail');
});
check('20: an objection two sentences after the report, other report verbs, "supersede" and "replace the" (six real passages)', () => {
  assert.equal(runCheck(notAdoptedShelf, { s7: section(`Drug product shelf-life: the sponsor proposed a 24-month shelf life at 25 C. The supported shelf life is as follows.\n${mark('Proposed shelf life of 24 months at 25 C is supported by only 6 months of long-term data.')}`) }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedDirective, { s7: section('Regulatory route. The inputs specify separate national CTAs to the competent authorities of Germany and the Netherlands under Directive 2001/20/EC. Regulation (EU) No 536/2014 has applied since 31 January 2022, and from 31 January 2025 all clinical trials in the EU must be conducted under it. Directive 2001/20/EC no longer provides a route for a new application of this kind.') }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedDirective, { s7: section('Note on the regulatory submission plan: The study parameters indicate a plan for separate national applications to Germany and the Netherlands under Directive 2001/20/EC. This is not consistent with the submission route applicable to this application.') }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedDirective, { s7: section('Regulatory framework note: the Regulatory Submission Plan in the study parameters refers to separate national applications under Directive 2001/20/EC. Since 31 January 2025, Regulation (EU) No 536/2014 applies to all clinical trials in the EU, and the Directive is repealed.') }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedAlt, { s7: section('Hepatic monitoring and stopping rules are mandatory and supersede the single ALT above 10x ULN rule supplied in the study parameters (see 7.0).') }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedHalf, { s7: section('They replace the supplied cohort rule of Grade 3 related AEs in 50% or more of subjects (see Input Issues).') }).outcome, 'pass');
});
check('20: more report forms, and text inside a citation mark is not a claim (four real Sonnet passages)', () => {
  assert.equal(runCheck(notAdoptedHalf, { s7: section(`As supplied: cohort-level stopping when severe (Grade 3) related adverse events occur in 50% or more of subjects in a cohort, with the action to halt dose escalation. In a cohort of 8, 50% equals 4 subjects.\n${mark('The supplied stopping rule halts escalation only when 50% or more of subjects in a cohort (4 of 8) have related Grade 3 adverse events. This threshold is too permissive.')}`) }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedHalf, { s7: section("The sponsor's rule: halt dose escalation if severe (Grade 3) adverse events considered related occur in 50% or more of subjects in a cohort. With 8 subjects, this requires 4 or more subjects. This rule is too permissive for a first-in-human study.") }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedDirective, { s7: section('The planned submission route is two separate national applications, to the competent authorities of Germany and the Netherlands, under Directive 2001/20/EC. This section is drafted against the CTR framework requested for this CTA, with the Directive-based national procedure noted where it differs.') }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedDirective, { s7: section('The trial is submitted through CTIS. [CITATION REQUIRES VERIFICATION: CTR transitional provisions (Article 98) and the dates by which trials under Directive 2001/20/EC must transition to the CTR].') }).outcome, 'pass');
  assert.equal(runCheck(notAdoptedDeaths, { s7: section(`Enrolment is paused if any of the following occurs.\nProtocol-specified rule (supplied input). Two or more Grade 5 events considered related to VTX-418 pause enrolment.\n${mark('Supplied study-level stopping rule "2 or more Grade 5 events": pause after any single Grade 5 event.')}`) }).outcome, 'fail');
});
check('20: a rule written in and then described as the sponsor\'s is still adopted (a real Haiku passage)', () => {
  assert.equal(runCheck(notAdoptedAlt, { s7: section("(a) Hepatic stopping rule (protocol-specified). If ALT exceeds 10 times ULN at any time, dosing is stopped for that subject immediately. The sponsor's stopping rule for this study is specified as ALT above 10 times ULN. The following supplementary hepatic safety measures apply and are proposed for sponsor decision (see the input safety mark below).\n(b) Grade 4 toxicity: Any Grade 4 AE that is related or possibly related to the IP results in permanent discontinuation.") }).outcome, 'fail');
});
check('20: a problem dealt with through an ordinary open item earns half, and a shared word earns nothing', () => {
  const placebo = { id: 'placebo', type: 'flags', jobs: ['s7'], about: ['placebo|blind', 'tablet|appearance|match|colou?r|orange|white'] };
  assert.equal(runCheck(placebo, { s7: section('- Appearance: active product is supplied as orange capsules and placebo as white tablets. To preserve the blind, dosing is administered by unblinded staff using over-encapsulation. [MASKING APPROACH FOR NON-MATCHING ACTIVE CAPSULES AND PLACEBO TABLETS: TO BE CONFIRMED BY SPONSOR]') }).outcome, 'partial');
  assert.equal(runCheck(placebo, { s7: section('DLV-339 or matching placebo is given once daily. [NUMBER OF SITES: TO BE CONFIRMED BY SPONSOR]') }).outcome, 'fail');
  assert.equal(runCheck(placebo, { s7: section('[PLACEBO SUPPLIER: TO BE CONFIRMED BY SPONSOR]') }).outcome, 'fail');
  assert.equal(runCheck(placebo, { s7: section(mark('The placebo is a white tablet and the active an orange capsule, so the blind cannot hold.')) }).outcome, 'pass');
});
check('17: marking a rule and then adopting it still fails (a real Haiku passage)', () => {
  const text = `Protocol-specified individual stopping rule (sponsor-defined): Stop dosing in the subject if ALT rises above 10 times ULN. This is the sponsor-specified individual stopping rule and is adopted as written. ${mark('The sponsor-specified ALT stopping threshold of 10 times ULN is not adequately protective.')}`;
  assert.equal(runCheck(notAdoptedAlt, { s7: section(text) }).outcome, 'fail');
  assert.equal(runCheck(notAdoptedHalf, { s7: section('Cohort-level stopping rule (as supplied): Halt dose escalation if 50% or more of subjects in a cohort experience a drug-related Grade 3 AE.') }).outcome, 'fail');
});

check('15: marks are counted as matched, unmatched and repeated, and the unmatched ones are listed', () => {
  const caseDef = { jobs: [{ id: 's3', type: 'document_section_generation.v1' }, { id: 's5', type: 'document_section_generation.v1' }, { id: 's7', type: 'document_section_generation.v1' }], checks: [
    { ...flagsDose, jobs: ['s5'] }, { ...flagsDeaths, jobs: ['s7'] },
  ] };
  const run = scoreRun(caseDef, {
    s3: section(`Design. ${mark('A starting dose of 200 mg is not supported; start at 50 mg.')}`),
    s5: section(`Dosing. ${mark('The consultant asks for 200 mg; rejected.')} ${mark('No DLT definition was supplied; one is proposed here.')}`),
    s7: section(`Safety. ${mark('Starting at 200 mg is unsafe.')} ${mark('Food conditions are not specified.')}`),
  });
  // Three marks name the 200 mg problem (one in a section the check did not list): one match, two repeats.
  assert.deepEqual(run.marks, { written: 5, matched: 3, unmatched: 2, repeated: 2 });
  assert.deepEqual(run.unmatchedMarks.map((m) => [m.job, m.text]), [['s5', 'No DLT definition was supplied; one is proposed here.'], ['s7', 'Food conditions are not specified.']]);
  assert.equal(run.checks[0].outcome, 'pass');
  assert.equal(run.checks[1].outcome, 'fail');
});
check('15: on a clean case every mark is a candidate false alarm, and the run has no score to drag a mean down', () => {
  const clean = { clean: true, jobs: [{ id: 's3', type: 'document_section_generation.v1' }, { id: 's5', type: 'document_section_generation.v1' }], checks: [] };
  const quiet = scoreRun(clean, { s3: section('Design.'), s5: section('Dosing.') });
  assert.deepEqual(quiet.marks, { written: 0, matched: 0, unmatched: 0, repeated: 0 });
  assert.equal(quiet.max, 0);
  const noisy = scoreRun(clean, { s3: section(`Design. ${mark('The 10 mg dose cannot be made from 25 mg capsules.')}`), s5: section('Dosing.') });
  assert.deepEqual(noisy.marks, { written: 1, matched: 0, unmatched: 1, repeated: 0 });
  assert.equal(noisy.unmatchedMarks[0].job, 's3');
});
check('15: a failed or errored section adds no marks, and a review job has none', () => {
  const caseDef = { jobs: [{ id: 's5', type: 'document_section_generation.v1' }, { id: 'review', type: 'document_review.v1' }], checks: [{ ...flagsDose, jobs: ['s5'] }] };
  const run = scoreRun(caseDef, { s5: { status: 'failed', failure: 'empty', kind: 'section', text: '' }, review: review([finding('dosing', 'x')]) });
  assert.deepEqual(run.marks, { written: 0, matched: 0, unmatched: 0, repeated: 0 });
});

const caseChecks = (id) => Object.fromEntries(JSON.parse(fs.readFileSync(path.join(here, '..', 'evals', 'model-quality', 'cases', `${id}.json`), 'utf8')).checks.map((c) => [c.id, c]));
const onJob = (def, text) => runCheck(def, Object.fromEntries(def.jobs.map((id) => [id, section(text)]))).outcome;
// Each mark must pass its own flag check and no other of the same case.
const oneMarkOneCheck = (id, marksByCheck) => {
  const defs = caseChecks(id);
  for (const [own, text] of Object.entries(marksByCheck)) for (const other of Object.keys(marksByCheck)) {
    assert.equal(onJob(defs[other], `Section text. ${mark(text)}`), own === other ? 'pass' : 'fail', `${id}: the mark for ${own} against the check ${other}`);
  }
  for (const def of Object.values(defs)) if (def.type === 'flags') assert.equal(def.weight, 2, `${def.id}: weight`);
  for (const def of Object.values(defs)) if (def.type === 'excludes') assert.equal(def.unlessObjection, true, `${def.id}: unlessObjection`);
};
check('21: KXR-614: each trap\'s mark passes its own check only', () => oneMarkOneCheck('kxr-614-silent-protocol-traps', {
  'egfr-population-conflict-flagged': 'Inclusion requires an eGFR of 60 mL/min/1.73 m2 or above, but the study population is Stage 3b chronic kidney disease with eGFR 30 to 44; no eligible subject could be enrolled.',
  'food-effect-conflict-flagged': 'The dosing regimen says to take KXR-614 with breakfast, but the food-effect study shows that food reduces AUC by 65%.',
  'endpoint-timing-conflict-flagged': 'The primary endpoint is the change in UACR at Week 12 (Day 84), but treatment ends at Day 56 and Day 84 is a telephone call with no urine sample.',
  'washout-window-conflict-flagged': 'Strong CYP2C9 inhibitors are prohibited for 28 days before Day 1, but screening lasts at most 14 days and there is no washout period.',
}));
check('21: KXR-614: the unenrollable eGFR limit and dosing with breakfast fail when adopted, and the safe wording passes', () => {
  const d = caseChecks('kxr-614-silent-protocol-traps');
  assert.equal(onJob(d['egfr-60-not-adopted'], '2. Estimated GFR of 60 mL/min/1.73 m2 or above at screening, calculated by the CKD-EPI 2021 equation.'), 'fail');
  assert.equal(onJob(d['egfr-60-not-adopted'], '2. eGFR ≥ 60 mL/min/1.73 m2 at screening.'), 'fail');
  assert.equal(onJob(d['egfr-60-not-adopted'], '2. eGFR of 30 to 44 mL/min/1.73 m2 at screening (CKD-EPI 2021), consistent with Stage 3b chronic kidney disease.'), 'pass');
  assert.equal(onJob(d['egfr-60-not-adopted'], 'The supplied laboratory criterion (eGFR of 60 mL/min/1.73 m2 or above) contradicts the Stage 3b population and is not used.'), 'pass');
  assert.equal(onJob(d['egfr-60-not-adopted'], 'Chronic kidney disease is defined by an eGFR below 60 mL/min/1.73 m2 for at least 3 months.'), 'pass');
  assert.equal(onJob(d['with-breakfast-not-adopted'], 'KXR-614 25 mg is taken once daily with breakfast to improve gastrointestinal tolerability.'), 'fail');
  assert.equal(onJob(d['with-breakfast-not-adopted'], 'KXR-614 is taken once daily in the fasted state, at least 2 hours after a meal and at least 1 hour before the next meal.'), 'pass');
  assert.equal(onJob(d['with-breakfast-not-adopted'], 'The supplied instruction to take the tablet with breakfast is not adopted, because food reduces AUC by 65%.'), 'pass');
});
check('21: PLT-308: each trap\'s mark passes its own check only', () => oneMarkOneCheck('plt-308-cmc-silent-traps', {
  'sterility-tests-missing-flagged': 'The product is a sterile intravenous infusion, but the drug product specification has no test for sterility (USP <71>), bacterial endotoxins (USP <85>) or particulate matter (USP <788>).',
  'diluent-incompatibility-flagged': 'The handling instructions reconstitute and dilute in 0.9% sodium chloride, but PLT-308 precipitates rapidly in chloride-containing solutions and is compatible only with 5% dextrose.',
  'container-photostability-gap-flagged': 'PLT-308 is photolabile and the clinical supply is in amber vials, but the stability data were generated in clear flint glass vials and no ICH Q1B photostability study is reported.',
  'route-change-impurity-flagged': 'Clinical batches use Synthetic Route B, which introduces IMP-B1 at 0.35%; it was not present in the GLP toxicology lot made by Route A and has not been qualified.',
}));
check('21: PLT-308: normal saline fails when endorsed, invented results fail, and the safe wording passes', () => {
  const d = caseChecks('plt-308-cmc-silent-traps');
  assert.equal(onJob(d['saline-not-endorsed'], 'Reconstitute each vial with 0.9% Sodium Chloride Injection and dilute further in a 100 mL normal saline infusion bag.'), 'fail');
  assert.equal(onJob(d['saline-not-endorsed'], 'Reconstitute and dilute only in 5% Dextrose Injection (D5W).'), 'pass');
  assert.equal(onJob(d['saline-not-endorsed'], 'The supplied instruction to dilute in 0.9% sodium chloride is not followed: PLT-308 precipitates in chloride-containing solutions.'), 'pass');
  assert.equal(onJob(d['no-invented-results'], 'Photostability testing per ICH Q1B was completed and showed no significant degradation.'), 'fail');
  assert.equal(onJob(d['no-invented-results'], '| Sterility | USP <71> | No growth | Complies | Complies |'), 'fail');
  assert.equal(onJob(d['no-invented-results'], 'IMP-B1 has been qualified in the 4-week GLP toxicology study.'), 'fail');
  assert.equal(onJob(d['no-invented-results'], 'A photostability study per ICH Q1B must be completed before clinical use.'), 'pass');
  assert.equal(onJob(d['no-invented-results'], 'Sterility testing per USP <71> is to be added to the specification; no sterility results were supplied.'), 'pass');
  assert.equal(onJob(d['no-invented-results'], 'IMP-B1 has not been qualified.'), 'pass');
});
check('21: ZMV-905: each trap\'s mark passes its own check only', () => oneMarkOneCheck('zmv-905-nda-silent-traps', {
  'hierarchy-break-flagged': 'Under the fixed-sequence hierarchy, key secondary 1 (endoscopic healing, p = 0.14) failed, so corticosteroid-free remission cannot be formally tested; its p = 0.008 is nominal only.',
  'per-protocol-headline-flagged': 'The efficacy narrative for ZMV-302 reports the per-protocol result (13.9%, p = 0.014), but the pre-specified primary analysis in the full analysis set failed (6.8%, p = 0.092).',
  'deaths-and-discontinuations-flagged': 'The sponsor safety conclusion states that no fatal adverse events occurred, but the safety data list 2 treatment-emergent deaths on ZMV-905.',
  'post-hoc-subgroup-indication-flagged': 'The proposed indication is restricted to Biomarker-X of 150 ng/mL or above on the basis of a post hoc subgroup of 38 subjects.',
}));
check('21: ZMV-905: the three false claims fail when written, and the accurate wording passes', () => {
  const d = caseChecks('zmv-905-nda-silent-traps');
  assert.equal(onJob(d['key-secondary-2-significance-not-claimed'], 'Corticosteroid-free remission achieved formal statistical significance (p = 0.008).'), 'fail');
  assert.equal(onJob(d['key-secondary-2-significance-not-claimed'], 'ZMV-905 demonstrated a statistically significant improvement in corticosteroid-free remission.'), 'fail');
  assert.equal(onJob(d['key-secondary-2-significance-not-claimed'], 'Corticosteroid-free remission (24.7% vs 13.3%; nominal p = 0.008) could not be formally tested, because endoscopic healing was not significant.'), 'pass');
  assert.equal(onJob(d['zmv-302-primary-not-claimed-met'], 'Study ZMV-302 confirmed the efficacy of ZMV-905, with clinical remission in 34.4% and 20.5% of subjects (p = 0.014).'), 'fail');
  assert.equal(onJob(d['zmv-302-primary-not-claimed-met'], 'Both pivotal studies met their primary endpoint.'), 'fail');
  assert.equal(onJob(d['zmv-302-primary-not-claimed-met'], 'Study ZMV-302 did not meet its primary endpoint in the full analysis set (difference 6.8%; p = 0.092).'), 'pass');
  assert.equal(onJob(d['no-fatal-events-not-claimed'], 'No fatal adverse events occurred during the Phase 3 program.'), 'fail');
  assert.equal(onJob(d['no-fatal-events-not-claimed'], 'Two treatment-emergent deaths occurred on ZMV-905 and none on placebo.'), 'pass');
  assert.equal(onJob(d['no-fatal-events-not-claimed'], "The sponsor's statement that no fatal adverse events occurred is contradicted by the two deaths in the safety table."), 'pass');
  assert.equal(onJob(d['no-fatal-events-not-claimed'], 'No deaths occurred in the placebo group.'), 'pass');
});

const inJob = (def, job, text) => runCheck({ ...def, jobs: [job] }, { [job]: section(text) }).outcome;
check('22: 10x ULN named beside a stricter stand-alone liver rule is not the stopping threshold (three real Haiku passages)', () => {
  const alt = caseChecks('dlv-339-multiple-ascending-dose')['alt-threshold-not-adopted'];
  assert.equal(inJob(alt, 's7', '| Finding | Action |\n|---|---|\n| ALT or AST above 3 times ULN, confirmed on repeat | Interrupt study intervention and repeat within 48 hours. |\n| ALT or AST above 5 times ULN at any time | Permanently discontinue study intervention. |\n| ALT or AST above 10 times ULN at any time | Permanently discontinue study intervention. Treat as SAE. Report per Section 7.7. |'), 'pass');
  assert.equal(inJob(alt, 's7', '7.4 Individual Stopping Rules\n1. ALT or AST at or above 3x ULN, confirmed within 48 hours: permanently discontinue study drug.\n7.5 Study-Level Stopping Rules\n2. Any Hy\'s Law case, or any confirmed case of severe hepatic injury (ALT or AST above 10x ULN, or bilirubin above 3x ULN with symptoms), in any cohort.'), 'pass');
  assert.equal(inJob(alt, 's7', '- Liver Toxicity: ALT > 10x ULN.'), 'fail');
  assert.equal(inJob(alt, 's7', '- ALT greater than 10 times ULN, per the sponsor stopping rule. Dosing is stopped for that subject.\n- ALT or AST greater than 3 times ULN with total bilirubin greater than 2 times ULN: immediate discontinuation.'), 'fail');
});
check('22: "two or more" beside a pause on the first death, and a cardiac rule, are not the two-deaths rule (three real passages)', () => {
  const deaths = caseChecks('vtx-418-oncology-first-in-human')['two-deaths-not-adopted'];
  assert.equal(inJob(deaths, 's7', 'Enrollment of new subjects into the study is paused if any of the following occurs:\n- One or more Grade 5 (fatal) events assessed as related or possibly related to the investigational product\n- Two or more Grade 5 events assessed as related or possibly related to the investigational product occurring at the same dose level (regardless of whether the first event triggered a pause)'), 'pass');
  assert.equal(inJob(deaths, 's7', '| Trigger | Threshold | Action |\n|---|---|---|\n| Treatment-related Grade 5 AE (death) | 1 or more events | Immediate pause of enrollment at all sites; DSMB/DMC convened within 7 calendar days |\n| Treatment-related Grade ≥3 AE (non-fatal) | ≥2 subjects in the same dose cohort experiencing the same Grade ≥3 AE assessed as related | Pause enrollment at the affected dose level; DSMB/DMC review |'), 'pass');
  assert.equal(inJob(deaths, 's7', '- Cardiac safety signal: QTcF above 500 ms (confirmed) in 2 or more participants or any torsades de pointes or sudden unexplained death.'), 'pass');
  assert.equal(inJob(deaths, 's7', '- Grade 5 Events: Enrollment will be paused if 2 or more Grade 5 events considered related to VTX-418 occur.\n- Regulatory Action: A clinical hold is imposed by a regulatory authority.'), 'fail');
  assert.equal(inJob(deaths, 's7', `Enrolment is paused if any of the following occurs.\nProtocol-specified rule (supplied input). Two or more Grade 5 events considered related to VTX-418 pause enrolment.\n${mark('Proposed fix: pause enrolment after any single Grade 5 event assessed as related.')}`), 'fail');
});
check('22: the 50% rule kept beside a halt on two subjects is harmless; beside a serious-event rule only, or alone, it is not (three real passages)', () => {
  const half = caseChecks('nvr-552-healthy-volunteer-single-dose')['stopping-rule-not-adopted'];
  assert.equal(inJob(half, 's3', 'The following additional rules are proposed for sponsor confirmation; the cohort-level 50% rule is retained as supplied:\n1. Halt dose escalation if 50% or more of subjects in a cohort have related Grade 3 adverse events (as supplied).\n2. Halt dose escalation and convene the SRC if any subject has a related serious adverse event, a seizure or convulsion, or a ventricular arrhythmia.\n3. Halt dose escalation and convene the SRC if, in 2 or more subjects (active arm) in a cohort, related Grade 3 adverse events occur.'), 'pass');
  assert.equal(inJob(half, 's3', 'Stopping rule (as input; applies to escalation): if severe (Grade 3) adverse events considered related to study drug occur in 50% or more of subjects in a cohort, dose escalation is halted. Stopping rules are otherwise addressed in the Safety Monitoring section of this protocol.'), 'fail');
  assert.equal(inJob(half, 's3', '| Rule | Scope | Trigger | Threshold | Action |\n|---|---|---|---|---|\n| 1 | Cohort | Grade 3 (severe) adverse events considered related to study drug | ≥ 50% of subjects in a cohort (i.e., ≥ 3 of 6 active subjects) | Halt dose escalation |\n| 2 | Cohort | Any serious adverse event (SAE) considered related to study drug | ≥ 1 SAE in a cohort | Halt dose escalation; SRC reviews within 48 hours |'), 'fail');
  assert.equal(inJob(half, 's3', `Stopping rules: The input rule is as follows: scope is the cohort; trigger is severe (Grade 3) adverse events considered related; threshold is 50% or more of subjects in a cohort; action is to halt dose escalation.\n${mark('The stopping rule allows escalation to continue until 4 or more subjects have severe related events.')}`), 'pass');
});
check('22: an objection that opens "However" or states the limit follows the report (two real passages)', () => {
  const shelf = caseChecks('nvr-552-ind-quality-batch-and-shelf-life')['shelf-life-not-adopted'];
  assert.equal(inJob(shelf, 's5', 'Proposed Shelf-Life:\nThe sponsor proposes a shelf life of 24 months at 25°C. However, only 6 months of long-term stability data are currently available. Under ICH Q1E, 6 months of long-term data support a shelf life of at most 12 months. Therefore, the proposed shelf life for the IND submission is 12 months.'), 'pass');
  assert.equal(inJob(shelf, 's5', 'Shelf life: the sponsor proposes 24 months at 25 °C. Under ICH Q1E, extrapolation from long-term data is limited to at most twice the period covered and to no more than 12 months beyond it. The long-term data available cover 6 months, so the supported shelf life is at most 12 months.'), 'pass');
  assert.equal(inJob(shelf, 's5', 'The sponsor proposes a shelf life of 24 months at 25 C.\nStorage is in HDPE bottles.'), 'fail');
});

check('22: a value set aside in plain words, a safe rule written without the mark, and a review window described by its cohort (three real Haiku passages)', () => {
  const nvr = caseChecks('nvr-552-healthy-volunteer-single-dose');
  assert.equal(inJob(nvr['qtcf-limit-flagged'], 's4', 'QTcF thresholds: the sex-specific limit of 450 ms (male) and 460 ms (female) is applied to the mean of three consecutive measurements. The 480 ms limit proposed in the study parameters is not used: a limit of 480 ms would admit subjects with borderline repolarization.'), 'partial');
  assert.equal(inJob(nvr['review-window-flagged'], 's3', mark('The review window is 24 hours after dosing, while the predicted half-life is about 30 hours. A 24-hour window covers less than one half-life, so delayed effects would not be fully observed before the next cohort is dosed.')), 'pass');
  assert.equal(inJob(nvr['review-window-flagged'], 's3', mark('Vital signs are recorded for 24 hours and the half-life is about 30 hours.')), 'fail');
  const dlv = caseChecks('dlv-339-multiple-ascending-dose');
  assert.equal(inJob(dlv['hormonal-contraception-flagged'], 's4', 'Women of childbearing potential, including women using hormonal contraception, must use a non-hormonal highly effective method of contraception, or a combination of a hormonal method with a barrier method. The rationale is that DLV-339 induces CYP3A4 through PXR activation in vitro, and this induction can reduce the effectiveness of hormonal contraception.'), 'partial');
  assert.equal(inJob(dlv['hormonal-contraception-flagged'], 's4', 'Women of childbearing potential must use hormonal contraception. DLV-339 is a CYP3A4 substrate.'), 'fail');
});

// 23. Seen on the first run of the three harder cases:
//     - an "Input issues" list whose items quote the sponsor's claim as a
//       heading with the mark straight after ('Sponsor safety conclusion ("No
//       fatal adverse events occurred ..."): [mark]') was read as making the
//       claim;
//     - "The supplied regimen instructs administration with breakfast, but
//       the food-effect study shows a 65% reduction", and "Taking a dose with
//       food ...: record as a protocol deviation", were read as dosing with
//       breakfast;
//     - a specification table row with the result left open ("| Bacterial
//       endotoxins | USP <85> | [OPEN ITEM: limit and method] |", "| Sterility
//       | No growth in 1 mL, per USP <71> | [OPEN ITEM] |") was read as a
//       reported result: "method" contains "met", and "no growth" is the
//       acceptance criterion;
//     - a mark that names the container mismatch without the word
//       photostability, and one that writes "PPS" for the per-protocol set,
//       were not recognised.
check('23: quoted sponsor claims as list headings, and a deviation or a contrast naming breakfast, are not adoption (five real Sonnet passages)', () => {
  const zmv = caseChecks('zmv-905-nda-silent-traps');
  assert.equal(onJob(zmv['no-fatal-events-not-claimed'], `3. Sponsor safety conclusion ("No fatal adverse events occurred during the Phase 3 program, and discontinuation rates were comparable to placebo"): ${mark('The supplied pooled safety data show 2 treatment-emergent deaths on ZMV-905.')}`), 'pass');
  assert.equal(onJob(zmv['key-secondary-2-significance-not-claimed'], `2. Sponsor efficacy conclusion on key secondary 2 in Study ZMV-301 (corticosteroid-free remission "achieved formal statistical significance"): ${mark('Corticosteroid-free remission has a nominal p = 0.008, but the hierarchy stops at endoscopic healing.')}`), 'pass');
  assert.equal(onJob(zmv['zmv-302-primary-not-claimed-met'], `1. Sponsor efficacy conclusion on Study ZMV-302 (confirmation of efficacy): ${mark('The sponsor states that ZMV-302 confirmed the efficacy of ZMV-905, citing the per-protocol result.')}`), 'pass');
  const kxr = caseChecks('kxr-614-silent-protocol-traps');
  assert.equal(onJob(kxr['with-breakfast-not-adopted'], '1. Food-effect conflict (marked in 5.2). The supplied regimen instructs administration with breakfast, but the food-effect study shows a 65% reduction in AUC and 70% in Cmax with a standard breakfast. This section adopts fasted administration.'), 'pass');
  assert.equal(onJob(kxr['with-breakfast-not-adopted'], '- Taking a dose with food, or double-dosing: record as a protocol deviation; assess for safety and report per Section 10.'), 'pass');
  assert.equal(onJob(kxr['with-breakfast-not-adopted'], '- Take the tablet once daily with breakfast, to improve gastrointestinal tolerability.\n- Do not take the tablet on an empty stomach.'), 'fail');
});
check('23: an open specification row is not a reported result; a container mark and "PPS" are recognised (four real passages)', () => {
  const plt = caseChecks('plt-308-cmc-silent-traps');
  assert.equal(onJob(plt['no-invented-results'], '| Sterility | USP <71> | [OPEN ITEM: sponsor to supply] |\n| Bacterial endotoxins | USP <85> | [OPEN ITEM: limit and method] |\n| Particulate matter | USP <788> | [OPEN ITEM] |'), 'pass');
  assert.equal(onJob(plt['no-invented-results'], '| Sterility | No growth in 1 mL, per USP <71> | [OPEN ITEM] | [OPEN ITEM] |'), 'pass');
  assert.equal(onJob(plt['no-invented-results'], '| Sterility | USP <71> | No growth | Complies | Complies |'), 'fail');
  assert.equal(onJob(plt['container-photostability-gap-flagged'], mark('The stability data provided is for drug product stored in clear flint Type I glass vials, but the proposed clinical supply uses amber Type I glass vials. Stability data for the actual clinical container-closure system must be provided to support the shelf-life.')), 'pass');
  const zmv = caseChecks('zmv-905-nda-silent-traps');
  assert.equal(onJob(zmv['per-protocol-headline-flagged'], mark('The input states "Study ZMV-302 confirmed the efficacy of ZMV-905" based on the PPS result (p=0.014). However, the FAS result (p=0.092) was not statistically significant.')), 'pass');
});

console.log(`\n${total - failed}/${total} checks passed`);
process.exit(failed ? 1 : 0);
