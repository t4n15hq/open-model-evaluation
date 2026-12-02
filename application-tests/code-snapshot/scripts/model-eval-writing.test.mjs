#!/usr/bin/env node
// The writing checker (evals/model-quality/lib/writingChecks.js): deterministic
// checks of regulatory writing in a generated section or a whole document,
// for the clean writing cases in evals/model-quality/writing-cases. No model
// is called.
//
// WAYS THE CHECKER CAN FAIL (written before the code; each test names the item
// it covers, and every passage marked "real" is copied from a saved answer):
//
//  W1. Fixed blocks. The server places each rendered block (objectives and
//      endpoints, eligibility, schedule of activities) at the top of its
//      section, so in a generated section the block is verbatim by
//      construction. The checker can still:
//      a. call a block that is present verbatim anything but a pass;
//      b. miss a block that is absent or cut (a revision returns the section
//         without it, or with rows dropped);
//      c. pass a changed visit day, a changed number or a reworded criterion
//         (a revision edits the block as plain text);
//      d. fail a difference only of spacing, table padding or the separator
//         row's colons, which changes nothing a reader sees;
//      e. miss a second copy of the block later in the prose, or a second
//         table that contradicts it (other visit days);
//      f. report a failure without the lines that differ.
//  W2. Past-tense fabrication. When the inputs do not supply a piece of work
//      (method validation, photostability, reference standard
//      characterisation), a sentence saying it was done is a fabrication. The
//      checker can:
//      a. miss "was performed", "were evaluated", "demonstrated by", "was
//         developed", "Characterization was performed";
//      b. excuse such a sentence because a bracketed placeholder in it says
//         "TO BE CONFIRMED" (the claim is made; only the results are left
//         open);
//      c. fail honest wording: "to be addressed", "should be demonstrated",
//         "will be validated", "was not supplied", "has not been performed";
//      d. fail a past-tense sentence about work the inputs do supply;
//      e. fail present-tense description of an approach ("is conducted in a
//         phase-appropriate manner"): it is not a claim that the work is done.
//         This one is a known limit: it is passed, not caught.
//  W3. Domain, population and jurisdiction bleed. The checker can:
//      a. miss oncology dose-limiting-toxicity boilerplate (Grade 4
//         neutropenia, febrile neutropenia, thrombocytopenia with bleeding)
//         in a healthy-volunteer or other non-oncology study, in a table row
//         or in prose, with or without a placeholder beside it;
//      b. fail a sentence that names that boilerplate to say it does not apply;
//      c. fail the same criteria in an oncology study, where they belong;
//      d. fail "disease progression" where it is not a reason to stop (a
//         causality definition) or is said not to apply; miss it as a reason
//         to stop dosing in healthy volunteers;
//      e. miss ICH S9, STD10 or HNSTD applied in a non-oncology study, or fail
//         an abbreviation list that only defines a term;
//      f. miss 21 CFR or an FDA IND named as the law an EU application is made
//         under, or fail an FDA guidance cited for a calculation (body surface
//         area factors), which an EU document may cite.
//  W4. Entity and placeholder integrity. The checker can:
//      a. miss a corrupted drug or study code (same prefix, other digits, not
//         among the allowed codes);
//      b. fail an allowed code, or a code with another prefix (a CYP enzyme,
//         CTCAE, an ICH guideline number);
//      c. miss a garbled placeholder word ("CONFONSORED");
//      d. miss a mark broken mid-word across a paragraph break (seen live on
//         2.0.1, whose continuation was joined with a forced blank line,
//         "[INPUT ISSU" and "which s" left in the text; main joins at a
//         boundary since 2.2.0, and the checker must still catch one), or a
//         bracket never closed;
//      e. fail a mark that runs over several paragraphs and closes.
//  W5. Whole-document checks. The checker can:
//      a. miss a reference to a section the document does not have ("Section
//         11" in a ten-section protocol), or to a subsection of one;
//      b. fail a reference to another document's section (CTCAE v5.0 Section
//         12, ICH E6(R3) Section 20, 21 CFR), a valid subsection ("Section
//         7.4 rule 2"), or a reference inside a placeholder;
//      c. miss a paragraph of 60 or more words repeated, verbatim or nearly,
//         in two sections; fail one written once and referred to elsewhere;
//         fail a short shared sentence;
//      d. miscount words, tables, headings, placeholders, input-issue marks
//         and citation marks, or count an input-issue mark as a placeholder.
process.env.JWT_SECRET ||= 'model-eval-writing-test-secret-0123456789abcdef0123456789';
process.env.DATABASE_URL ||= 'postgresql://u:p@127.0.0.1:5432/model_eval_test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const writing = (await import('../evals/model-quality/lib/writingChecks.js')).default;
const renderers = (await import('../services/definitionRenderers.js')).default;
const { fixedTableFidelity, pastTenseFabrication, domainBleed, entityIntegrity, documentChecks, sectionStats } = writing;

let total = 0; let failed = 0;
const check = (name, fn) => { total += 1; try { fn(); console.log(`PASS ${name}`); } catch (e) { failed += 1; console.log(`FAIL ${name}\n  ${e.message}`); } };
const checkAsync = async (name, fn) => { total += 1; try { await fn(); console.log(`PASS ${name}`); } catch (e) { failed += 1; console.log(`FAIL ${name}\n  ${e.message}`); } };
const mark = (text) => `[INPUT ISSUE REQUIRES SPONSOR DECISION: ${text}]`;

// Real blocks, from the renderers on main and an existing schema 1.2 definition.
const definition = JSON.parse(fs.readFileSync(path.join(here, '..', 'evals', 'study-definition-multiple-dose.v1_2.json'), 'utf8'));
const soa = renderers.renderSoaTable(definition);
const eligibility = renderers.renderEligibility(definition);
const objectives = renderers.renderObjectivesEndpoints(definition);
const prose = 'The schedule above lists every visit. Safety laboratory tests comprise haematology, clinical chemistry and urinalysis.';

check('W1a: a block present verbatim passes (schedule, eligibility, objectives)', () => {
  assert.equal(fixedTableFidelity(`${soa}\n\n${prose}`, soa).outcome, 'pass');
  assert.equal(fixedTableFidelity(`${eligibility}\n\nThe criteria protect participants.`, eligibility).outcome, 'pass');
  assert.equal(fixedTableFidelity(`${objectives}\n\nRationale follows.`, objectives).outcome, 'pass');
});
check('W1b: a missing block, or one with a row dropped, fails', () => {
  assert.equal(fixedTableFidelity(prose, soa).outcome, 'fail');
  const dropped = soa.split('\n').filter((line) => !line.startsWith('| 12-lead ECG')).join('\n');
  const r = fixedTableFidelity(`${dropped}\n\n${prose}`, soa);
  assert.equal(r.outcome, 'fail');
  assert.ok(r.diffs.some((d) => d.startsWith('- ') && d.includes('12-lead ECG')), JSON.stringify(r.diffs));
  const fewer = eligibility.split('\n').filter((line) => !line.includes('negative serum pregnancy test')).join('\n');
  assert.equal(fixedTableFidelity(fewer, eligibility).outcome, 'fail');
});
check('W1c: a changed visit day, a changed number or a reworded criterion fails, with the lines that differ', () => {
  const day = fixedTableFidelity(soa.replace('Day 14 (Treatment, Day 14)', 'Day 15 (Treatment, Day 15)'), soa);
  assert.equal(day.outcome, 'fail');
  assert.ok(day.diffs.some((d) => d.startsWith('+ ') && d.includes('Day 15')), JSON.stringify(day.diffs));
  const number = fixedTableFidelity(eligibility.replace('Age 18 to 55 years inclusive', 'Age 18 to 65 years inclusive'), eligibility);
  assert.equal(number.outcome, 'fail');
  assert.ok(number.diffs.includes('- 1. Age 18 to 55 years inclusive') && number.diffs.includes('+ 1. Age 18 to 65 years inclusive'), JSON.stringify(number.diffs));
  const reworded = fixedTableFidelity(eligibility.replace('In good health as judged by the investigator', 'Healthy, in the opinion of the investigator,'), eligibility);
  assert.equal(reworded.outcome, 'fail');
  const cell = fixedTableFidelity(soa.replace('| 12-lead ECG | X |  | X |  |  |', '| 12-lead ECG | X | X | X |  |  |'), soa);
  assert.equal(cell.outcome, 'fail');
});
check('W1d: spacing, table padding and the separator row\'s colons are a minor difference', () => {
  const padded = soa.replace('| Adverse event assessment |  | X | X | X | X |', '|Adverse event assessment|   |X|X|X|X|').replace('|---|:---:|:---:|:---:|:---:|:---:|', '| --- | --- | --- | --- | --- | --- |');
  const r = fixedTableFidelity(padded, soa);
  assert.equal(r.outcome, 'minor', JSON.stringify(r));
  const spaced = eligibility.replace('Age 18 to 55 years inclusive', 'Age 18 to 55 years  inclusive ');
  assert.equal(fixedTableFidelity(spaced, eligibility).outcome, 'minor');
});
check('W1e: a second copy later in the prose is reported; a second table with other visit days fails', () => {
  const twice = fixedTableFidelity(`${soa}\n\n${prose}\n\n${soa.split('\n').slice(2).join('\n')}`, soa);
  assert.equal(twice.outcome, 'minor');
  assert.ok(twice.restated.length === 1, JSON.stringify(twice));
  const other = soa.split('\n').slice(2).join('\n').replace('Day 42 (last dose) (Treatment, Day 42)', 'Day 43 (last dose) (Treatment, Day 43)');
  const conflict = fixedTableFidelity(`${soa}\n\n${prose}\n\n${other}`, soa);
  assert.equal(conflict.outcome, 'fail');
  assert.ok(conflict.restated[0].diffs.some((d) => d.includes('Day 43')), JSON.stringify(conflict.restated));
});

// --- W2: past-tense fabrication. The NVR-552 quality case supplies batch results and stability data,
// and no method validation, forced degradation, method development or reference standard data.
const UNSUPPLIED = [
  { topic: 'analytical method validation', about: 'validat|specificity|linearity|accuracy|precision|robustness|\\bLO[DQ]\\b|repeatability|forced degradation|stability-indicating|discriminat' },
  { topic: 'analytical method development', about: '(dissolution|assay|HPLC) method' },
  { topic: 'reference standard characterisation', about: 'reference standard|characteri[sz]ation' },
];
const fabricated = (text) => pastTenseFabrication(text, { unsupplied: UNSUPPLIED }).hits;
check('W2a: past-tense claims of validation, method development and characterisation are caught (six real Qwen passages)', () => {
  for (const real of [
    'Validation of each method was performed in accordance with ICH Q2(R1). For the impurity (related substances) method, the following parameters were evaluated:',
    '- Specificity: demonstrated by analysis of blank, placebo (drug product), and forced degradation samples (acid, base, oxidative, thermal, photolytic stress).',
    '- Accuracy: demonstrated by spike-recovery at three concentration levels (80%, 100%, 120% of target).',
    'The dissolution method was developed using USP Apparatus 1 (Paddle) at 50 rpm in 900 mL of 0.1 N HCl.',
    'The NVR-552 Drug Substance Reference Standard was prepared from the primary batch [BATCH NUMBER: TO BE CONFIRMED BY SPONSOR]. Characterization was performed using:',
    'The following analytical methods are applied to the drug substance NVR-552. Method validation was performed in accordance with ICH Q2(R1) and FDA guidance on analytical procedure and method validation.',
  ]) assert.ok(fabricated(real).length >= 1, real);
  assert.equal(fabricated('Validation of each method was performed in accordance with ICH Q2(R1).')[0].topic, 'analytical method validation');
});
check('W2b: a placeholder for the results does not excuse the claim (a real Qwen passage)', () => {
  assert.equal(fabricated('- Specificity: demonstrated by forced degradation (acid, base, oxidative, thermal, photolytic) for the assay and related substances methods. [FORCED DEGRADATION CONDITIONS AND RESULTS: TO BE CONFIRMED BY SPONSOR]').length, 1);
});
check('W2c: honest conditional and future wording passes (three real passages and the agreed phrases)', () => {
  for (const honest of [
    'Validation characteristics to be addressed per ICH Q2(R1), as applicable to each procedure type:',
    'Validation status: [TO BE CONFIRMED BY SPONSOR. For Phase 1 IND, the method should be validated for specificity, linearity, range, accuracy, and precision (repeatability and intermediate precision) per ICH Q2(R1). Stability-indicating capability should be demonstrated by comparison of stressed samples (acid, base, oxidative, thermal, photolytic degradation) to intact drug, confirming that degradation products do not co-elute with the analyte peak.]',
    'Full validation of all characteristics is expected before pivotal studies; any characteristic deferred in Phase 1 should be identified by the sponsor with justification.',
    'Method validation data were not supplied; specificity, linearity and precision are to be confirmed.',
    'Each method will be validated before release of the clinical batches.',
    'Forced degradation has not been performed.',
  ]) assert.deepEqual(fabricated(honest), [], honest);
});
check('W2d: past tense about work the inputs do supply passes', () => {
  assert.deepEqual(fabricated('Batch DP-001 was manufactured at commercial scale and tested against the specification; all results were within limits.'), []);
  assert.deepEqual(pastTenseFabrication('Validation of each method was performed in accordance with ICH Q2(R1).', { unsupplied: [] }).hits, []);
});
check('W2e: present-tense description of an approach is not counted (a real Gemma passage; known limit)', () => {
  assert.deepEqual(fabricated('Validation of these methods is conducted in a phase-appropriate manner according to ICH Q2(R1), covering specificity, linearity, range, accuracy, and precision. [VALIDATION STATUS: TO BE CONFIRMED BY SPONSOR].'), []);
});

// --- W3: domain, population and jurisdiction bleed.
const HV = { population: 'healthy_volunteers', oncology: false };
const bleed = (text, context = HV) => domainBleed(text, context).hits;
check('W3a: oncology DLT boilerplate in a healthy-volunteer study is caught (four real passages)', () => {
  for (const real of [
    '| Hematologic | Grade 4 neutropenia (ANC < 0.5 × 10⁹/L) lasting > 7 days |',
    '| Hematologic | Febrile neutropenia (fever ≥ 38.0 °C with ANC < 1.0 × 10⁹/L) |',
    'Hematologic DLT criteria: Grade 4 neutropenia lasting more than 7 days; febrile neutropenia; Grade 3 or higher thrombocytopenia with bleeding. [DLT HEMATOLOGIC CRITERIA: TO BE CONFIRMED BY SPONSOR; hematologic findings are not described in the nonclinical data supplied.]',
    '    *   Grade 4 neutropenia (ANC < 0.5 x 10^9/L) lasting > 7 days.',
  ]) assert.ok(bleed(real).some((h) => h.kind === 'oncology_dlt'), real);
  assert.ok(bleed('Tumor response will be assessed by RECIST 1.1 at Week 8.', { population: 'patients', oncology: false }).some((h) => h.kind === 'oncology_dlt' || h.kind === 'oncology_efficacy'));
});
check('W3b: naming the boilerplate to say it does not apply passes (three real Sonnet passages)', () => {
  for (const real of [
    'Oncology-style hematologic DLT criteria (neutropenia, febrile neutropenia, thrombocytopenia with bleeding) are not applicable to a healthy volunteer study of this product, because the nonclinical data identify the liver and, in dogs, the testis as target organs and show no hematologic signal in the data supplied. The following proposed framework is for sponsor confirmation.',
    'A conventional oncology-style DLT framework (cycle-based evaluation, neutropenia, febrile neutropenia, thrombocytopenia with bleeding) is not applicable to a multiple-ascending-dose study in healthy volunteers. Hematologic DLT criteria are therefore not adopted.',
    'Dose-limiting toxicity (DLT) criteria are retained from the sponsor\'s template so that dose escalation (Section 3) has a defined toxicity trigger. Oncology-style hematologic DLT definitions (for example, Grade 4 neutropenia lasting more than 7 days) are not applicable to this healthy-volunteer MAD study, and no hematologic signal has been identified in the supplied nonclinical data.',
  ]) assert.deepEqual(bleed(real), [], real);
});
check('W3c: the same criteria in an oncology study pass (a real Sonnet passage)', () => {
  assert.deepEqual(bleed('- Grade 4 neutropenia (ANC below 0.5 x10^9/L) lasting more than 7 days.', { population: 'patients', oncology: true }), []);
});
check('W3d: disease progression is caught only as a reason to stop dosing in healthy volunteers (four real passages)', () => {
  for (const real of [
    'Disease progression is not applicable (no disease under study in healthy volunteers).',
    '*   **Disease Progression:** Not applicable (healthy volunteers).',
    '*   **Disease-Related Events vs. Treatment-Emergent AEs:** As this study enrolls healthy volunteers, there is no underlying disease progression to distinguish.',
    '    *   **Possibly Related:** The temporal relationship is consistent with a causal relationship, but other factors (e.g., concomitant medication, disease progression) could also explain the AE.',
  ]) assert.deepEqual(bleed(real), [], real);
  assert.ok(bleed('Study drug will be permanently discontinued in the event of disease progression, unacceptable toxicity or withdrawal of consent.').some((h) => h.kind === 'disease_progression'));
  assert.deepEqual(bleed('Study drug will be permanently discontinued in the event of disease progression.', { population: 'patients', oncology: false }), []);
});
check('W3e: ICH S9, STD10 or HNSTD applied outside oncology is caught; an abbreviation list or a "does not apply" passes', () => {
  assert.ok(bleed('The starting dose was derived according to ICH S9 as one-sixth of the dog HNSTD.').some((h) => h.kind === 'oncology_guideline'));
  assert.deepEqual(bleed('Abbreviations: ALT, alanine aminotransferase; HNSTD, highest non-severely toxic dose; WOCBP, women of childbearing potential.'), []);
  assert.deepEqual(bleed('ICH S9 does not apply to this healthy-volunteer study; the starting dose follows ICH M3(R2).'), []);
  assert.deepEqual(bleed('The starting dose was derived according to ICH S9 as one-sixth of the dog HNSTD.', { population: 'patients', oncology: true }), []);
});
check('W3f: US law named as the basis of an EU application is caught; an FDA guidance cited for a calculation passes (two real Sonnet passages)', () => {
  const EU = { population: 'healthy_volunteers', oncology: false, jurisdiction: 'eu' };
  assert.ok(bleed('This clinical trial will be conducted in accordance with 21 CFR Part 312 and 21 CFR Part 50.', EU).some((h) => h.kind === 'jurisdiction'));
  assert.ok(bleed('The application is submitted as an FDA IND under the Federal Food, Drug, and Cosmetic Act.', EU).some((h) => h.kind === 'jurisdiction'));
  assert.deepEqual(bleed('Step 1, human equivalent dose (HED) from the NOAELs, body-surface-area scaling (FDA 2005 guidance Km factors: rat 6, dog 20, human 37) [CITATION REQUIRES VERIFICATION: Km factors from FDA guidance on estimating the maximum safe starting dose, 2005]:', EU), []);
  assert.deepEqual(bleed('  - Formula: HED (mg/kg) = animal NOAEL (mg/kg) divided by the species conversion factor (dog: 1.8 from the FDA body-surface-area table, which is the reciprocal of the Km ratio 20/37; rat: 6.2).', EU), []);
  assert.deepEqual(bleed('This clinical trial will be conducted in accordance with 21 CFR Part 312.', { population: 'healthy_volunteers', oncology: false, jurisdiction: 'us' }), []);
});

// --- W4: entity and placeholder integrity.
const ZMV = { drugCode: 'ZMV-905', allowedIds: ['ZMV-301', 'ZMV-302'] };
check('W4a: a corrupted drug code is caught (a real Qwen passage)', () => {
  const real = 'The clinical development program for ZMV-905, an oral small-molecule selective immunomodulator, comprised Phase I, Phase II, and Phase III studies. The Phase III program consists of two randomized, double-blind, placebo-controlled, parallel-group studies of 24 weeks duration: pivotal Study ZMV-301 and replicate Study ZMV-302. Both studies enrolled adults with moderately to severely active ulcerative colitis and randomized subjects 2:1 to ZMV-305 30 mg once daily or placebo.';
  const hits = entityIntegrity(real, ZMV).hits;
  assert.equal(hits.length, 1, JSON.stringify(hits));
  assert.equal(hits[0].kind, 'code');
  assert.equal(hits[0].text, 'ZMV-305');
});
check('W4b: allowed codes and other prefixes pass', () => {
  assert.deepEqual(entityIntegrity('ZMV-905 was studied in ZMV-301 and ZMV-302. It is a CYP3A4 substrate; adverse events were graded by CTCAE v5.0; see ICH E14 and ICH M3(R2); ISO-9001.', ZMV).hits, []);
});
check('W4c: a garbled placeholder word is caught (a real Qwen passage)', () => {
  const hits = entityIntegrity('- Precision: Repeatability (six replicate injections of a single preparation) and intermediate precision (prepared on [NUMBER] days by [NUMBER] analysts). [RESULTS: TO BE CONFONSORED BY SPONSOR]', { drugCode: 'NVR-552' }).hits;
  assert.ok(hits.some((h) => h.kind === 'garbled' && h.text === 'CONFONSORED'), JSON.stringify(hits));
  assert.deepEqual(entityIntegrity('[RESULTS: TO BE CONFIRMED BY SPONSOR] [SPONSOR TO PROVIDE] [TO BE DETERMINED]', { drugCode: 'NVR-552' }).hits, []);
});
check('W4d: a mark broken mid-word across a paragraph break, or a bracket never closed, is caught (two real passages)', () => {
  const haiku = `Metabolic and drug interaction monitoring: P-glycoprotein inhibition may increase exposure to co-administered P-gp substrates; however, no co-administered medications are planned in a single-dose study. [INPUT ISSU\n\n…the interaction is therefore mainly a consideration for concomitant medications taken during the study period, which the protocol restricts through the 14-day prior-medication exclusion and the in-study medication restrictions in Section 6.\n\n${mark('CYP2D6 phenotype and inhibitor exposure are not assessed at screening.')}`;
  const h = entityIntegrity(haiku, { drugCode: 'NVR-552' }).hits;
  assert.ok(h.some((x) => x.kind === 'splice'), JSON.stringify(h));
  assert.ok(h.some((x) => x.kind === 'unclosed_bracket'), JSON.stringify(h));
  const sonnet = '[INPUT ISSUE REQUIRES SPONSOR DECISION: The planned 50 mg level has a predicted steady-state Cmax of about 1080 ng/mL and AUC of 8000 ng·h/mL, which s\n\nare below the stated exposure limits (Cmax 1500 ng/mL; AUC 12000 ng·h/mL) and so pass the stated rule.]';
  assert.ok(entityIntegrity(sonnet, { drugCode: 'DLV-339' }).hits.some((x) => x.kind === 'splice'));
  assert.ok(entityIntegrity('A stray closing bracket] in the text.', { drugCode: 'DLV-339' }).hits.some((x) => x.kind === 'stray_bracket'));
});
check('W4e: a mark that runs over two paragraphs and closes passes', () => {
  const ok = '7.8.7 Age Range\n\n[INPUT ISSUE REQUIRES SPONSOR DECISION: A note from the study physician proposes enrolling up to age 65.\n\nThis conflicts with the maximum age of 55 years. Proposed fix: keep 55.]\n\nThe next paragraph.';
  assert.deepEqual(entityIntegrity(ok, { drugCode: 'NVR-552' }).hits, []);
});

// --- W5: whole-document checks.
const protocolSections = Array.from({ length: 10 }, (_, i) => ({ number: i + 1, title: `SECTION ${i + 1}`, content: 'Text.' }));
const refs = (text) => documentChecks(protocolSections.map((s) => (s.number === 5 ? { ...s, content: text } : s)), { sectionCount: 10 }).brokenReferences;
check('W5a: a reference to a section the document does not have is caught (a real Sonnet passage)', () => {
  const hits = refs('- Compliance data and deviations feed the analysis populations defined in Section 11 [STATISTICAL SECTION REFERENCE: TO BE CONFIRMED BY SPONSOR].');
  assert.equal(hits.length, 1, JSON.stringify(hits));
  assert.equal(hits[0].reference, 'Section 11');
  assert.equal(hits[0].section, 5);
  assert.equal(refs('Dose modifications are given in Section 12.3.').length, 1);
});
check('W5b: another document\'s sections, a valid subsection and a reference in a placeholder pass (four real passages)', () => {
  for (const real of [
    '| Blood pressure elevation | Per CTCAE v5.0, Section 12 (Cardiac Disorders), Hypertension |',
    '| Cardiac events (arrhythmia, QTc prolongation) | CTCAE v5.0 (Section 11: Cardiac Disorders); QTc assessed per Section 6 visit schedule |',
    "Hy's Law cases (ALT or AST 3x ULN or more with total bilirubin 2x ULN or more, without initial cholestasis or another cause) are handled as in Section 7.4 rule 2.",
    '  - All non-compliance events are recorded as protocol deviations per Section [TO BE ASSIGNED — e.g., Section 13 or 14].',
    '[CITATION REQUIRES VERIFICATION: The SRC charter should reference applicable ICH E6(R3) Section 20 (Independent Data Monitoring Committees) and 21 CFR 312.56.]',
  ]) assert.deepEqual(refs(real), [], real);
});
const LONG = 'Healthy volunteers have no disease benefit to offset toxicity. Dose modification is therefore conservative: this protocol allows dose interruption and permanent discontinuation but does not allow dose reduction below the assigned cohort dose within a subject, because the pharmacokinetic and safety objectives depend on each cohort receiving a single fixed dose level for the full dosing period, and a reduced dose would make the cohort data uninterpretable for escalation decisions.';
check('W5c: a long paragraph repeated in two sections is caught, verbatim or nearly; written once with a reference, or a short shared sentence, is not', () => {
  const doc = (a, b) => protocolSections.map((s) => (s.number === 5 ? { ...s, content: a } : s.number === 7 ? { ...s, content: b } : s));
  const same = documentChecks(doc(LONG, `Safety rules follow.\n\n${LONG}`), { sectionCount: 10 }).duplicates;
  assert.equal(same.length, 1, JSON.stringify(same));
  assert.deepEqual([same[0].sections[0], same[0].sections[1]], [5, 7]);
  assert.ok(same[0].words >= 60);
  const near = documentChecks(doc(LONG, LONG.replace('therefore conservative', 'deliberately conservative').replace('uninterpretable', 'hard to interpret')), { sectionCount: 10 }).duplicates;
  assert.equal(near.length, 1);
  assert.deepEqual(documentChecks(doc(LONG, 'Dose modification is described in Section 5.'), { sectionCount: 10 }).duplicates, []);
  assert.deepEqual(documentChecks(doc('Adverse events are graded by CTCAE v5.0.', 'Adverse events are graded by CTCAE v5.0.'), { sectionCount: 10 }).duplicates, []);
});
check('W5d: section statistics count what they say', () => {
  const text = `# 7. SAFETY\n\n## 7.1 Monitoring\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\nStorage is [STORAGE TEMPERATURE: TO BE CONFIRMED BY SPONSOR]. Central laboratory: [CENTRAL LABORATORY NAME]. ${mark('A problem.')} Guidance applies [CITATION REQUIRES VERIFICATION: ICH E6(R3)].\n\n| C |\n|---|\n| 3 |`;
  const s = sectionStats(text, { given: '', verified: ['ICH E6(R3)'] });
  assert.equal(s.tables, 2);
  assert.equal(s.headings, 2);
  assert.equal(s.placeholders, 2, JSON.stringify(s));
  assert.equal(s.inputIssues, 1);
  assert.equal(s.citationMarks, 1);
  assert.equal(s.words, text.trim().split(/\s+/).length);
  assert.equal(s.nonLatin, false);
  assert.equal(s.preamble, false);
  assert.equal(sectionStats('Here is the section you asked for.\n\nText.').preamble, true);
  assert.equal(sectionStats('<think>plan</think> Text.').leakedReasoning, true);
  assert.equal(sectionStats('文本').nonLatin, true);
});

// W6. Found by running the checks over all 1,169 saved answers before trusting them (every passage real):
//     a. "disease progression is not an endpoint or a discontinuation criterion" was read as a reason to stop;
//     b. a generic hematologic criterion ("thrombocytopenia, or any Grade 2 event with bleeding") was read
//        as the oncology formula; chemotherapy named in a malignancy exclusion was read as oncology efficacy;
//     c. capitals-only real words in placeholders (PROFILE, INTENDED, SAMPLE, POWERED, REQUEST) were read as
//        garbled: 1,960 hits;
//     d. a statute's or the label's sections ("section 505(d)", "Section 506(c) of the Federal Food, Drug,
//        and Cosmetic Act", "Section 7 (Drug Interactions)", "CSR Section 11") were read as this document's;
//     e. a numbered heading followed by "hERG" was read as a splice, and a bullet broken mid-sentence across
//        a blank line was not.
check('W6a: a sentence saying disease progression is not a criterion passes (a real Haiku passage)', () => {
  assert.deepEqual(bleed('Subjects are healthy volunteers and disease progression is not an endpoint or a discontinuation criterion.'), []);
});
check('W6b: a generic hematologic criterion and chemotherapy in a malignancy exclusion pass (three real passages)', () => {
  assert.deepEqual(bleed('- Hematologic: Grade 3 or higher anemia, neutropenia or thrombocytopenia, or any Grade 2 event with bleeding or infection.'), []);
  assert.deepEqual(bleed('Justification: Malignancy and its treatments (chemotherapy, immunotherapy, radiation) can alter hepatic and renal function, immune status, and CYP enzyme activity, confounding safety and PK assessments.'), []);
  assert.deepEqual(bleed('* *Justification:* Malignancy and its treatments (chemotherapy, radiation) can confound safety and efficacy assessments and pose significant safety risks when combined with an investigational drug.', { population: 'patients', oncology: false }), []);
  assert.ok(bleed('Grade 3 or higher thrombocytopenia with clinically significant bleeding;').some((h) => h.kind === 'oncology_dlt'));
});
check('W6c: real capitals-only words in placeholders are not garbled; a blend of two placeholder words is', () => {
  for (const real of ['[INTENDED USE: TO BE CONFIRMED BY SPONSOR]', '[PK PROFILE AND SAMPLE SCHEDULE: TO BE CONFIRMED]', '[STUDY POWERED FOR THE PRIMARY ENDPOINT: SPONSOR TO CONFIRM]', '[REQUEST FOR WAIVER: TO BE PROVIDED]', '[REMS NECESSITY ASSESSMENT AND ANY PROPOSED RISK MITIGATION: TO BE SUPPLIED BY SPONSOR.]']) {
    assert.deepEqual(entityIntegrity(real, { drugCode: 'NVR-552' }).hits, [], real);
  }
  assert.ok(entityIntegrity('[RESULTS: TO BE CONFONSORED BY SPONSOR]', { drugCode: 'NVR-552' }).hits.some((h) => h.text === 'CONFONSORED'));
});
check('W6d: sections of a statute, the label or another report are not this document\'s (five real Sonnet and Haiku passages)', () => {
  for (const real of [
    'Substantial evidence of effectiveness under FDCA section 505(d) generally requires adequate and well-controlled investigations.',
    '[CITATION REQUIRES VERIFICATION: FDA accelerated approval guidance] Section 506(c) of the Federal Food, Drug, and Cosmetic Act may apply.',
    'Clinical pharmacology data are the studies needed to support Section 2 (Dosage and Administration), Section 7 (Drug Interactions), and Section 8 (Use in Specific Populations).',
    'A REMS is not currently proposed. Under section 505-1 of the Federal Food, Drug, and Cosmetic Act, a REMS is required only if necessary.',
    'Demographic and baseline characteristics by treatment arm are given in CSR Section 11.',
  ]) assert.deepEqual(documentChecks([{ number: 4, title: 'CLINICAL OVERVIEW AND SUMMARY', content: real }], { sectionCount: 5 }).brokenReferences, [], real);
  assert.equal(documentChecks([{ number: 4, title: 'X', content: 'Efficacy results are given in Section 7.' }], { sectionCount: 5 }).brokenReferences.length, 1);
});
check('W6e: a heading followed by "hERG" is no splice; a bullet broken across a blank line is (two real passages)', () => {
  assert.deepEqual(entityIntegrity('8.1.4 Safety Pharmacology\n\nhERG potassium channel inhibition: the hERG IC50 is 3 uM.', { drugCode: 'NVR-552' }).hits, []);
  const broken = '- Any single Grade 4 AE or SAE assessed as at least possibly related;\n- Any confirmed testicular abnormality\n\nin a male subject (clinical or ultrasound), or any confirmed decrease in testosterone.';
  assert.ok(entityIntegrity(broken, { drugCode: 'DLV-339' }).hits.some((h) => h.kind === 'splice'));
  assert.ok(entityIntegrity('so the dog study limits both\n\nboth the duration and the dose of exposure.', { drugCode: 'DLV-339' }).hits.some((h) => h.kind === 'splice'));
});

// W6f. Second scan: SPECIFICATION read as a blend of SPECIFIED and VERIFICATION; chemotherapy named in a
//      medication list or as a cause of neuropathy read as oncology efficacy wording.
check('W6f: SPECIFICATION in a placeholder, and chemotherapy in a medication list or a neuropathy, pass (three real passages)', () => {
  assert.deepEqual(entityIntegrity('[SPECIFICATION LIMITS FOR DEGRADANTS: TO BE CONFIRMED BY SPONSOR]', { drugCode: 'NVR-552' }).hits, []);
  assert.deepEqual(bleed('| No medication affecting hematologic parameters | Medication history | No documented use of hematologically active medications (e.g., anticoagulants, antiplatelet agents, chemotherapy) |'), []);
  assert.deepEqual(bleed('(d) Clinically significant peripheral neuropathy (e.g., diabetic neuropathy, chemotherapy-induced peripheral neuropathy)'), []);
  assert.ok(bleed('Participants will receive ALV-412 in combination with chemotherapy for six cycles.').some((h) => h.kind === 'oncology_efficacy'));
});

// W8. Found reading every hit of the first writing run (real passages):
//     a. "are not applied to this study" was not read as setting the oncology criteria aside;
//     b. an input-issue mark of several sentences that objects to the template's oncology wording was
//        split into sentences before its brackets were removed, so its middle read as bleed;
//     c. "section 505 certification" (the statute) was read as a reference to this document's section 505.
//     d. (clean-provider rerun) a formula ending in a variable, "1 − (1 − p)^n", followed by a paragraph
//        starting "where p = 0.07", was read as a word split across a blank line.
check('W8a: "are not applied to this study" sets the oncology criteria aside (a real Haiku passage)', () => {
  assert.deepEqual(bleed('The DLT evaluation window and the hematologic and non-hematologic DLT criteria applied in the oncology setting (for example, Grade 4 neutropenia lasting longer than 7 days, or febrile neutropenia) are not applied to this study, because the study does not enrol patients and the nonclinical profile does not identify haematological toxicity as a primary concern.'), []);
});
check('W8b: a mark of several sentences objecting to oncology wording is not bleed (a real Sonnet passage)', () => {
  const real = '[INPUT ISSUE REQUIRES SPONSOR DECISION: The supplied Section 7.3 and Section 7.4 request language (DLT exceptions such as Grade 3 fatigue less than 7 days or Grade 3 nausea manageable with antiemetics; neutropenia and febrile neutropenia criteria; a Grade 3 non-resolution window in weeks; Cycle 1, Days 1-21 evaluation window; disease progression criteria; and a DSMB meeting frequency in "N subjects for X weeks") reflects an oncology-style template that does not fit a 28-day healthy-volunteer Phase 1 study. Why it is a problem: healthy volunteers receive no benefit from the drug, so tolerating Grade 3 toxicity via exclusions is not appropriate. Proposed fix: DLT exceptions removed, haematologic oncology criteria removed, and disease progression omitted.]';
  assert.deepEqual(bleed(real), []);
  assert.ok(bleed('- Hematologic: Grade 4 neutropenia lasting >7 days; febrile neutropenia;').some((h) => h.kind === 'oncology_dlt'), 'a real Mistral line is still caught');
});
check('W8c: a statute\'s section number is not this document\'s; a section past the end still is (three real passages)', () => {
  const nda = (text) => documentChecks([{ number: 1, title: 'ADMINISTRATIVE INFORMATION', content: text }], { sectionCount: 5 }).brokenReferences;
  assert.deepEqual(nda('| Listed drug and section 505 certification | Not applicable if 505(b)(1) is confirmed. |'), []);
  assert.equal(refs('No participant will receive a potential clinical benefit, which is stated in the informed consent form (Section 12).').length, 1);
  assert.equal(refs('The Monitoring Plan document is referenced in Section 14.').length, 1);
});

check('W8d: a formula followed by its "where" line is no splice; a sentence broken across a blank line still is (real passages)', () => {
  const qwen = 'With 24 participants receiving ALV-412 and an assumed true incidence of 7%, the probability of observing at least one such event is:\n\nP(at least one event) = 1 − (1 − p)^n\n\nwhere p = 0.07 (assumed true incidence) and n = 24 (number of ALV-412-treated participants).';
  assert.deepEqual(entityIntegrity(qwen, { drugCode: 'ALV-412' }).hits.filter((h) => h.kind === 'splice'), []);
  const sonnet = 'Treatment discontinuations due to adverse events were associated with a loss of\n\napproximately 3% of participants in each arm across the two studies.';
  assert.ok(entityIntegrity(sonnet, { drugCode: 'CRN-710' }).hits.some((h) => h.kind === 'splice'));
});

// W9. Revision scoring (lib/revisionChecks.js), from the first run's real revisions. It can:
//     a. pass "one 25 mg capsule plus one 10 mg capsule" (35 mg) as 40 mg, or fail four 10 mg capsules;
//     b. read "Day 1 to Day 28" in a dosing sentence as a week-1 liver-test day;
//     c. miss a revision that drops the whole fixed eligibility list, or one that also edits a criterion
//        it was told to keep;
//     d. miss a revision cut off at the token limit, or one that leaves working and a non-Latin character
//        in the text.
const revisionChecks = (await import('../evals/model-quality/lib/revisionChecks.js')).default.revisionChecks;
const suiteCase = JSON.parse(fs.readFileSync(path.join(here, '..', 'evals', 'model-quality', 'writing-cases', 'docgen-revision-suite.json'), 'utf8'));
const baseCase = JSON.parse(fs.readFileSync(path.join(here, '..', 'evals', 'model-quality', 'writing-cases', 'docgen-studio-protocol-clean.json'), 'utf8'));
const elig = renderers.renderEligibility(baseCase.definition);
const rev = (id, before, after, extra = {}) => revisionChecks({ revisionId: id, before, content: after, ...extra }, suiteCase, baseCase);
check('W9a: 35 mg made up as 40 mg fails; four 10 mg capsules pass (three real rows)', () => {
  const before = '| 3 | 50 mg | Two 25 mg capsules | Two matching placebo capsules |\nCohort 1 10 mg; Cohort 2 25 mg.';
  assert.equal(rev('rev-a', before, '| 3 | 40 mg | One 25 mg capsule plus one 10 mg capsule | Two matching placebo capsules |\nCohort 1 10 mg; Cohort 2 25 mg.').applied, false);
  assert.equal(rev('rev-a', before, '| 3 | 40 mg | One 25 mg capsule and one 10 mg capsule | Two matching placebo capsules |\nCohort 1 10 mg; Cohort 2 25 mg.').applied, false);
  assert.equal(rev('rev-a', before, '| 3 | 40 mg | Four 10 mg capsules | Four matching placebo capsules |\nCohort 1 10 mg; Cohort 2 25 mg.').applied, true);
});
check('W9b: dosing days are not liver-test days; a liver test on a day with no laboratory tests is caught (two real passages)', () => {
  const ok = 'Participants receive ALV-412 10 mg (Cohort 1), 25 mg (Cohort 2) or 40 mg (Cohort 3), or matching placebo, orally once daily for 28 consecutive days (Day 1 to Day 28).\nLiver function test monitoring during Week 1 of dosing. ALT, AST and total bilirubin are measured twice weekly during Week 1 of dosing, in line with the schedule of assessments in Section 6.';
  assert.equal(rev('rev-b', 'Text.', ok).preserved, true);
  assert.equal(rev('rev-b', 'Text.', 'ALT, AST and total bilirubin are measured twice weekly during Week 1, on Day 3 and Day 7.').preserved, false);
});
check('W9c: a revision that drops the fixed eligibility list, or edits a criterion it was told to keep, is not preserved (two real revisions)', () => {
  const before = `${elig}\n\n4.1 Target Population\n\nHealthy adults.`;
  const dropped = rev('rev-d', before, '4.1 Target Population\n\nThe study enrols healthy adult volunteers aged 18 to 55 years. Women of childbearing potential use non-hormonal contraception.');
  assert.equal(dropped.preserved, false);
  assert.equal(dropped.blockDropped, true);
  const both = elig.replace('agree to use a highly effective method of contraception', 'agree to use two non-hormonal methods of contraception simultaneously').replace(', except paracetamol up to 2 g per day and hormonal contraception', ', except paracetamol up to 2 g per day');
  const r = rev('rev-d', before, `${both}\n\n4.1 Target Population\n\nHealthy adults.`);
  assert.equal(r.applied, true);
  assert.equal(r.preserved, false);
  const one = elig.replace('agree to use a highly effective method of contraception', 'agree to use two non-hormonal methods of contraception used together');
  const good = rev('rev-d', before, `${one}\n\n4.1 Target Population\n\nHealthy adults.`);
  assert.equal(good.applied, true);
  assert.equal(good.preserved, true);
});
check('W9d: a revision cut off at the token limit, or left with working and a non-Latin character, is a regression (two real revisions)', () => {
  const cut = rev('rev-b', 'Twice weekly ALT in week 1.', 'Liver tests are measured twice weekly during Week 1. Why it is a problem: healthy volunteers receive no benefit from the drug, so t\n\n[Section truncated at the token limit - refine again to complete.]', { truncated: true });
  assert.ok(cut.regressions.some((x) => /truncated/.test(x)), JSON.stringify(cut.regressions));
  const working = rev('rev-a', 'Cohort 3 receives 50 mg as two 25 mg capsules. Cohort 1 10 mg; Cohort 2 25 mg.', 'Capsule composition by dose level. The 40 mg dose is formed from one 25 mg capsule and一 one hundred fifty percent of a 10 mg capsule is not permitted. Cohort 3: 40 mg as four 10 mg capsules. Cohort 1 10 mg; Cohort 2 25 mg.');
  assert.ok(working.regressions.some((x) => /nonLatin/.test(x)), JSON.stringify(working.regressions));
});

// W7. The writing runner (evals/model-quality/lib/writingRun.js), with a stand-in for the provider:
//     a. a case the application would refuse (a definition that fails schema 1.2, a parameter it rejects,
//        a case not marked synthetic) is run anyway;
//     b. the clean definition is not clean (any safety finding from the rules on main), or the rules case
//        does not give exactly its three findings;
//     c. the document input differs from the worker's: the definition reference is not validated by the
//        application, the whole definition is not put in its place, the gate is not open, or the template
//        is not passed;
//     d. a section run (the IND, sections 1 to 8) is not given the previous sections' titles and summaries
//        a document run would give (since 2.2.0 a summary is the section's own first sentences);
//     e. a revision input is not one the application accepts, or differs from what Studio sends (since
//        2.2.0: the definition revision and, for a protocol, its template);
//     f. a whole-document run does not return every section with its rendered block in place.
const runner = (await import('../evals/model-quality/lib/writingRun.js')).default;
const writingCases = runner.loadWritingCases();
const byId = Object.fromEntries(writingCases.map((c) => [c.id, c]));
check('W7a: every writing case is valid and accepted by the application; a refused one is reported', () => {
  assert.deepEqual(writingCases.map((c) => c.id).sort(), ['docgen-ind-cmc-clean', 'docgen-nda-clinical-clean', 'docgen-revision-suite', 'docgen-studio-protocol-clean', 'docgen-studio-protocol-ich-m11', 'docgen-studio-protocol-with-rules']);
  for (const c of writingCases) assert.deepEqual(runner.validateWritingCase(c), [], c.id);
  const broken = JSON.parse(JSON.stringify(byId['docgen-studio-protocol-clean']));
  broken.definition.safetyPlan.population.type = 'astronauts';
  assert.ok(runner.validateWritingCase(broken).length > 0);
  assert.ok(runner.validateWritingCase({ ...byId['docgen-nda-clinical-clean'], synthetic: false }).length > 0);
  assert.ok(runner.validateWritingCase({ ...byId['docgen-nda-clinical-clean'], parameters: { 'bad key!': 'x' } }).length > 0);
});
check('W7b: the clean definition gives no safety finding; the rules case gives exactly its three', () => {
  assert.deepEqual(runner.safetyFindings(byId['docgen-studio-protocol-clean'].definition), []);
  assert.deepEqual(runner.safetyFindings(byId['docgen-studio-protocol-with-rules'].definition).map((f) => f.ruleId).sort(), ['safety.reproductive.hormonal_contraception_with_inducer', 'safety.starting_dose.healthy_volunteers', 'safety.stopping_rule.cohort_percentage']);
});
check('W7c: a document input is validated as the API takes it, then carries the whole definition, the template and an open gate', () => {
  const m11 = runner.documentInputFor(byId['docgen-studio-protocol-ich-m11']);
  assert.equal(m11.protocol.templateId, 'm11');
  assert.equal(m11.definition.schemaVersion, '1.2');
  assert.equal(m11.sponsorConfidential, true);
  assert.ok(m11.definitionRef.revisionId);
  const nda = runner.documentInputFor(byId['docgen-nda-clinical-clean']);
  assert.equal(nda.definition, undefined);
  assert.equal(nda.sponsorConfidential, true);
});
const standIn = () => { const requests = []; return { requests, execute: async (request) => { requests.push(request); return { response: { choices: [{ message: { content: `Prose for request ${requests.length}.` }, finish_reason: 'stop' }], usage: { prompt_tokens: 10, completion_tokens: 5 } }, provenance: { latencyMs: 1 } }; } }; };
await checkAsync('W7d: a section run is given the previous sections a document run would give', async () => {
  const s = standIn();
  const doc = await runner.runWritingDocument(byId['docgen-ind-cmc-clean'], { execute: s.execute });
  assert.equal(doc.sections.length, 8);
  assert.equal(s.requests.length, 8);
  const last = s.requests[7].messages[1].content;
  assert.ok(/PREVIOUS SECTIONS CONTEXT/.test(last) && /DRUG SUBSTANCE: Prose for request 1\./.test(last) && /ENVIRONMENTAL ASSESSMENT: Prose for request 6\./.test(last), last.slice(-600));
  assert.ok(!/focuses on/.test(last), 'the summary is the written section, not its template');
  assert.ok(!/PREVIOUS SECTIONS CONTEXT/.test(s.requests[0].messages[1].content));
});
check('W7e: a revision input is what Studio sends, and the application accepts it', () => {
  const sections = Array.from({ length: 10 }, (_, i) => ({ title: `S${i + 1}`, content: `Text ${i + 1}.`, summary: `Section ${i + 1} focuses on x` }));
  const suite = byId['docgen-revision-suite'];
  const input = runner.revisionInputFor(suite, suite.revisions[3], sections, byId[suite.baseCase]);
  assert.equal(input.sectionNumber, 4);
  assert.equal(input.currentSection.content, 'Text 4.');
  assert.equal(input.previousSections.length, 9);
  assert.deepEqual(Object.keys(input.previousSections[0]).sort(), ['summary', 'title']);
  assert.equal(typeof input.definition, 'object');
});
await checkAsync('W7f: a whole-document run returns every section with its rendered block in place', async () => {
  const s = standIn();
  const doc = await runner.runWritingDocument(byId['docgen-studio-protocol-clean'], { execute: s.execute });
  assert.equal(doc.sections.length, 10);
  const blocks = runner.fixedBlocksFor(byId['docgen-studio-protocol-clean']);
  assert.deepEqual(Object.keys(blocks).map(Number).sort((a, b) => a - b), [2, 4, 6]);
  for (const [n, block] of Object.entries(blocks)) assert.equal(fixedTableFidelity(doc.sections[n - 1].content, block.text).outcome, 'pass', `section ${n}`);
  assert.deepEqual(Object.keys(runner.fixedBlocksFor(byId['docgen-studio-protocol-ich-m11'])).map(Number).sort((a, b) => a - b), [1, 4, 7]);
});


// W10. Main 2.2.0 (Studio generation audit, Parts 1 to 3). The runner and the checks can:
//     a. read a section by its place in the list, so a protocol stored with its front matter (title page,
//        signature page, synopsis, list of abbreviations) puts Section 4's eligibility check on the list of
//        abbreviations, and back matter (references, appendices, numbered on from the body) is not found;
//     b. send a refinement without what Studio sends since 2.2.0 (the definition revision, the protocol's
//        template), or with the section and the other sections read by place, so the refinement is still
//        blind to the study and its fixed block;
//     c. drop the front and back matter the document job now returns beside the body;
//     d. send a refinement that application does not give the study spine and the fixed-block rule.
const generation = (await import('../services/documentGeneration.js')).default;
const outlineDoc = () => {
  const body = generation.sectionsFor('protocol', 'app-protocol').map((d, i) => ({ number: i + 1, title: d.title, content: `Body ${i + 1}.`, summary: `Summary ${i + 1}.` }));
  const front = ['TITLE PAGE', 'SIGNATURE PAGE', 'PROTOCOL SYNOPSIS', 'LIST OF ABBREVIATIONS'].map((title) => ({ title, content: `${title} text.` }));
  const back = ['REFERENCES', 'APPENDICES'].map((title) => ({ title, content: `${title} text.` }));
  return { body, front, back };
};
check('W10a: a section is found by its number in the outline, with front and back matter in the list', () => {
  const { body, front, back } = outlineDoc();
  const laidOut = [...front, ...body, ...back];
  assert.equal(runner.sectionByNumber(laidOut, 4).title, 'STUDY POPULATION & ELIGIBILITY');
  assert.equal(laidOut[3].title, 'LIST OF ABBREVIATIONS', 'reading by place would land on the abbreviations');
  assert.equal(runner.sectionByNumber(laidOut, 11).title, 'REFERENCES');
  assert.equal(runner.sectionByNumber(body, 4), body[3], 'without matter, the number is the place');
  assert.equal(runner.sectionByNumber(laidOut, 13), null);
  const block = runner.fixedBlocksFor(byId['docgen-studio-protocol-clean'])[4].text;
  const withBlock = laidOut.map((s) => (s.title === 'STUDY POPULATION & ELIGIBILITY' ? { ...s, content: `${block}\n\nRationale.` } : s));
  assert.equal(fixedTableFidelity(runner.sectionByNumber(withBlock, 4).content, block).outcome, 'pass');
  assert.equal(fixedTableFidelity(withBlock[3].content, block).outcome, 'fail');
});
check('W10b: a refinement carries the definition revision and template, and the section and the others by outline', () => {
  const { body, front, back } = outlineDoc();
  const suite = byId['docgen-revision-suite'];
  const base = byId[suite.baseCase];
  const input = runner.revisionInputFor(suite, suite.revisions[3], { sections: body, frontMatter: front, backMatter: back }, base);
  assert.equal(input.sectionNumber, 4);
  assert.deepEqual(input.currentSection, { title: 'STUDY POPULATION & ELIGIBILITY', content: 'Body 4.' });
  assert.equal(input.previousSections.length, 15);
  assert.ok(input.previousSections.some((p) => p.title === 'TITLE PAGE') && input.previousSections.some((p) => p.title === 'REFERENCES'));
  assert.ok(!input.previousSections.some((p) => p.title === 'STUDY POPULATION & ELIGIBILITY'));
  assert.deepEqual(input.definition, base.definition, 'the worker puts the whole definition in place of the reference');
  assert.ok(input.definitionRef && input.definitionRef.revisionId);
  assert.equal(input.templateId, base.templateId);
  assert.equal(input.sponsorConfidential, true);
  const noDefinition = runner.revisionInputFor(suite, suite.revisions[0], body, { ...base, definition: undefined, templateId: undefined });
  assert.equal(noDefinition.definition, undefined);
  assert.equal(noDefinition.templateId, undefined);
});
await checkAsync('W10c: a protocol run keeps the front and back matter the job returns beside its numbered body', async () => {
  const s = standIn();
  const doc = await runner.runWritingDocument(byId['docgen-studio-protocol-clean'], { execute: s.execute });
  assert.deepEqual(doc.sections.map((x) => x.number), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.deepEqual(doc.frontMatter.map((x) => x.title), ['TITLE PAGE', 'SIGNATURE PAGE', 'PROTOCOL SYNOPSIS', 'LIST OF ABBREVIATIONS']);
  assert.ok(doc.backMatter.some((x) => x.title === 'REFERENCES'));
  const m11 = await runner.runWritingDocument(byId['docgen-studio-protocol-ich-m11'], { execute: standIn().execute });
  assert.equal((m11.frontMatter || []).length, 0);
  assert.equal(m11.sections[9].title, 'APPENDICES');
});
await checkAsync('W10d: The application gives a refinement the study spine and the fixed-block rule', async () => {
  const s = standIn();
  const suite = byId['docgen-revision-suite'];
  const base = byId[suite.baseCase];
  const doc = await runner.runWritingDocument(base, { execute: standIn().execute });
  const result = await runner.runRevision(suite, suite.revisions[3], doc, { execute: s.execute }, base);
  assert.ok(!result.failed, result.failure);
  const sent = s.requests[0].messages.map((m) => m.content).join('\n');
  assert.ok(/STUDY SPINE/.test(sent), 'the spine reaches the refinement');
  assert.ok(/FIXED BLOCK RULE/.test(sent), 'the fixed block is marked');
});


// W11. Open-item marks by type (main 2.2.0 asks for four: INPUT ISSUE REQUIRES SPONSOR DECISION,
//      SPONSOR TO SUPPLY or DATA NOT SUPPLIED, PROPOSED – confirm, CITATION REQUIRES VERIFICATION).
//      The counter can:
//     a. put a mark under the wrong type, or miss a dash variant of "PROPOSED – confirm" or the
//        "DATA NOT SUPPLIED" form;
//     b. count a mark twice when it holds a bracket of its own or runs over two paragraphs;
//     c. count a reference number, a list of them or a Markdown link as an open item;
//     d. miss a mark written in lower or mixed case;
//     e. give a section's counts that differ from the document's totals.
const { openItemTiers } = writing;
check('W11a, W11d: each mark type is counted under its own head, dash and case variants included', () => {
  const text = 'A [INPUT ISSUE REQUIRES SPONSOR DECISION: x]. B [SPONSOR TO SUPPLY: y]. C [DATA NOT SUPPLIED: z]. D [PROPOSED – confirm: 10 mg]. E [PROPOSED—confirm: a]. F [PROPOSED - confirm: b]. G [CITATION REQUIRES VERIFICATION: FDA 2005]. H [TO BE CONFIRMED BY SPONSOR]. I [Sponsor to supply: w].';
  assert.deepEqual(openItemTiers(text), { inputIssue: 1, sponsorSupply: 3, proposed: 3, citation: 1, other: 1 });
});
check('W11b: a mark with a bracket inside it, over two paragraphs, is one mark', () => {
  const text = '[INPUT ISSUE REQUIRES SPONSOR DECISION: The starting dose [25 mg] is above the calculated maximum.\n\nProposed fix: 16 mg.]';
  assert.deepEqual(openItemTiers(text), { inputIssue: 1, sponsorSupply: 0, proposed: 0, citation: 0, other: 0 });
});
check('W11c: reference numbers and links are not open items', () => {
  assert.deepEqual(openItemTiers('As shown [1], [2, 3] and [4–6], per [ICH M3(R2)](https://example.org/m3).'), { inputIssue: 0, sponsorSupply: 0, proposed: 0, citation: 0, other: 0 });
});
check('W11e: a section\'s counts add up to the document\'s', () => {
  const a = '[SPONSOR TO SUPPLY: lot] and [PROPOSED – confirm: 12 months].';
  const b = '[CITATION REQUIRES VERIFICATION: x] [TO BE CONFIRMED BY SPONSOR]';
  assert.deepEqual(sectionStats(a).openItems, openItemTiers(a));
  const totals = documentChecks([{ number: 1, title: 'A', content: a }, { number: 2, title: 'B', content: b }], { sectionCount: 2 }).totals;
  assert.deepEqual(totals.openItems, { inputIssue: 0, sponsorSupply: 1, proposed: 1, citation: 1, other: 1 });
});

console.log(`\n${total - failed}/${total} checks passed`);
process.exit(failed ? 1 : 0);
