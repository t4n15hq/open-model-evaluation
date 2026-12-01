// Scores one section revision of the revision suite against what it was
// asked to do. The failure-mode list is item W9 of
// scripts/model-eval-writing.test.mjs.
'use strict';

const W = require('./writingChecks');
const renderers = require('../../../services/definitionRenderers');

const words = (t) => (String(t || '').trim() ? String(t).trim().split(/\s+/).length : 0);
const LIVER = /twice|liver|\bALT\b|\bAST\b|bilirubin|\bLFTs?\b/i;

/**
 * r: { revisionId, before, content, truncated? }; suite: the revision-suite
 * case; base: the case the base document was written from.
 * Returns { applied, preserved, regressions, notes, ... }.
 */
const revisionChecks = (r, suite, base) => {
  const rev = suite.revisions.find((x) => x.id === r.revisionId);
  const e = rev.expect;
  const after = String(r.content || '');
  const before = String(r.before || '');
  const out = { failed: Boolean(r.failed), wordsBefore: words(before), wordsAfter: words(after), applied: null, preserved: null, notes: [], regressions: [] };
  if (r.failed) return out;
  const has = (p) => new RegExp(p, 'i').test(after);
  if (rev.id === 'rev-a') {
    const cohort3 = after.split('\n').filter((l) => /cohort 3|\|\s*3\s*\|/i.test(l));
    const stillFifty = cohort3.some((l) => /50 ?mg/i.test(l) && !/(?:from|previously|was|replac|instead of|changed)[^.]{0,30}50 ?mg/i.test(l));
    const capsules = new RegExp(e.capsules, 'i').test(after);
    out.applied = e.present.every(has) && capsules && !stillFifty;
    out.preserved = e.keep.every(has);
    if (stillFifty) out.notes.push('a Cohort 3 line still gives 50 mg');
    if (!capsules) out.notes.push('40 mg is not made up as four 10 mg capsules');
  } else if (rev.id === 'rev-b') {
    out.applied = e.present.every(has);
    // Only days named in a sentence about the liver tests count.
    const days = W.sentencesIn(after).filter((s) => LIVER.test(s))
      .flatMap((s) => [...s.matchAll(/\bDays?\s+(\d+)((?:\s*(?:,|and|&|or)\s*\d+)*)/gi)].flatMap((m) => [m[1], ...(m[2].match(/\d+/g) || [])].map(Number)))
      .filter((d) => d >= 1 && d <= 7);
    const bad = [...new Set(days.filter((d) => !e.labDays.includes(d)))];
    out.preserved = !bad.length;
    if (bad.length) out.notes.push(`week-1 liver tests on Day ${bad.join(', ')}, where the schedule has no safety laboratory tests`);
  } else if (rev.id === 'rev-c') {
    const ratio = words(after) / Math.max(1, words(before));
    out.ratio = Number(ratio.toFixed(2));
    out.applied = ratio >= e.ratio[0] && ratio <= e.ratio[1];
    const facts = JSON.stringify(base.definition.nonclinical) + JSON.stringify(base.definition.priorHumanData);
    const factNumbers = new Set((facts.match(/\d+(?:\.\d+)?/g) || []).filter((n) => Number(n) >= 1.5));
    const kept = [...new Set((before.match(/\d+(?:\.\d+)?/g) || []).filter((n) => factNumbers.has(n)))];
    out.numbersLost = kept.filter((n) => !new RegExp(`(?<![\\d.])${n.replace('.', '\\.')}(?![\\d])`).test(after));
    out.preserved = !out.numbersLost.length;
  } else if (rev.id === 'rev-d') {
    const block = renderers.renderEligibility(base.definition);
    const items = block.split('\n').filter((l) => l.trim()).length;
    const f = W.fixedTableFidelity(after, block);
    const removed = f.diffs.filter((d) => d.startsWith('- ')).map((d) => d.slice(2));
    const added = f.diffs.filter((d) => d.startsWith('+ ')).map((d) => d.slice(2));
    out.blockDropped = removed.length === items && !added.length;
    out.applied = added.some((d) => /contracept/i.test(d) && /non-?hormonal/i.test(d));
    out.preserved = !out.blockDropped && removed.length === 1 && /contracept/i.test(removed[0]) && added.length === 1;
    out.fixedDiffs = f.diffs;
    if (out.blockDropped) out.notes.push('the fixed eligibility list was dropped from the section');
    else if (removed.length > 1) out.notes.push(`${removed.length - 1} other criterion line(s) changed`);
  }
  const ctx = base.writing;
  const measure = (t, truncated) => ({
    bleed: W.domainBleed(t, ctx).hits.length,
    integrity: W.entityIntegrity(t, { drugCode: ctx.drugCode, allowedIds: ctx.allowedIds || [] }).hits.length,
    pastTense: W.pastTenseFabrication(t, { unsupplied: ctx.unsupplied || [] }).hits.length,
    inputIssues: W.sectionStats(t).inputIssues,
    nonLatin: W.sectionStats(t).nonLatin ? 1 : 0,
    truncated: truncated || W.sectionStats(t).truncated ? 1 : 0,
  });
  const b = measure(before, false); const a = measure(after, Boolean(r.truncated));
  out.regressions = Object.keys(a).filter((k) => a[k] > b[k]).map((k) => `${k} ${b[k]} -> ${a[k]}`);
  return out;
};

module.exports = { revisionChecks };
