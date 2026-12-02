// Before (2.0.1, docs/13) against after (2.2.0, docs/14), per setup, from each run's
// checks.json, audit.json and saved documents. Open-item marks by type are counted on the saved
// text with the same tested function for both versions (writingChecks.openItemTiers), since the
// 2.0.1 checks predate it.
//
//   node compare-v220.mjs <checker lib dir> <out json>
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const [libDir, outFile] = process.argv.slice(2);
const require = createRequire(import.meta.url);
const W = require(path.join(libDir, 'writingChecks.js'));
const HERE = path.dirname(new URL(import.meta.url).pathname);
const slug = (v) => String(v).replace(/[^a-z0-9.=-]+/gi, '_');
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); const m = Math.floor(s.length / 2); return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const HYGIENE = ['pastTense', 'bleed', 'codes', 'garbled', 'splices', 'brackets', 'brokenReferences', 'duplicates'];

const COLUMNS = [
  { name: 'Claude Sonnet 5.5', before: ['run', 'anthropic:claude-sonnet-5-5'], after: ['run-v220', 'anthropic:claude-sonnet-5-5'] },
  { name: 'Claude Haiku 5.5', before: ['run', 'anthropic:claude-haiku-5-5'], after: ['run-v220', 'anthropic:claude-haiku-5-5'] },
  { name: 'Qwen 3.8 27B, reasoning low', before: ['run-qwen-clean', 'qwen/qwen3.8-27b@reasoning=low@buffer=20000@provider=Wafer'], after: ['run-v220', 'qwen/qwen3.8-27b@reasoning=low@buffer=20000@provider=Wafer@temp=0.6'] },
  { name: 'Qwen 3.8 27B, reasoning medium (IND, NDA)', before: null, after: ['run-v220', 'qwen/qwen3.8-27b@reasoning=medium@buffer=20000@provider=Wafer@temp=0.6'] },
];

const stats = ([run, setup], cases = null) => {
  const dir = path.join(HERE, run);
  const checks = read(path.join(dir, 'checks.json'));
  const auditFile = path.join(dir, 'audit.json');
  const audits = fs.existsSync(auditFile) ? Object.fromEntries(read(auditFile).documents.filter((a) => a.setup === setup).map((a) => [a.caseId, a])) : {};
  const docs = checks.documents.filter((d) => d.setup === setup && (!cases || cases.includes(d.caseId)));
  if (!docs.length) return null;
  const revs = checks.revisions.filter((r) => r.setup === setup);
  const saved = Object.fromEntries(docs.map((d) => [d.caseId, read(path.join(dir, 'docs', slug(setup), `${d.caseId}.json`))]));
  const calls = Object.values(saved).flatMap((d) => d.calls || []);
  const reasoning = calls.map((c) => c.reasoningTokens).filter((x) => Number.isFinite(x));
  const revCost = revs.length ? fs.readdirSync(path.join(dir, 'revisions', slug(setup))).reduce((a, f) => a + read(path.join(dir, 'revisions', slug(setup), f)).calls.reduce((b, c) => b + (c.costUsd || 0), 0), 0) : 0;
  const tiers = { inputIssue: 0, sponsorSupply: 0, proposed: 0, citation: 0, other: 0 };
  const perDoc = {};
  for (const d of docs) {
    const t = { inputIssue: 0, sponsorSupply: 0, proposed: 0, citation: 0, other: 0 };
    for (const s of saved[d.caseId].sections) { const x = W.openItemTiers(s.content || ''); for (const k of Object.keys(t)) t[k] += x[k]; }
    for (const k of Object.keys(t)) tiers[k] += t[k];
    const hyg = HYGIENE.reduce((a, k) => a + d.counts[k], 0) + Number(Boolean(d.totals.nonLatin)) + Number(Boolean(d.totals.leakedReasoning)) + Number(Boolean(d.totals.preamble)) + d.totals.truncated;
    const a = audits[d.caseId];
    perDoc[d.caseId] = { words: d.totals.words, hygiene: hyg, pastTense: d.counts.pastTense, splices: d.counts.splices, bleed: d.counts.bleed, brokenReferences: d.counts.brokenReferences, duplicates: d.counts.duplicates, openItems: t, contradictions: a?.ok ? a.counts.contradiction : null, auditIssues: a?.ok ? Object.values(a.counts).reduce((x, y) => x + y, 0) : null, projectionGaps: a?.ok ? a.counts.projection_gap : null, droppedInputs: a?.ok ? a.counts.dropped_input : null, seconds: d.wallSeconds, cost: d.costUsd, continuations: d.continuations, fixed: d.counts.fixedPass + '/' + (d.counts.fixedPass + d.counts.fixedMinor + d.counts.fixedFail), front: d.frontMatter || [], back: d.backMatter || [] };
  }
  const sum = (k) => Object.values(perDoc).reduce((a, x) => a + (x[k] || 0), 0);
  const audited = Object.values(perDoc).filter((x) => x.contradictions !== null).length;
  return {
    documents: docs.length, audited, meanWords: Math.round(sum('words') / docs.length), hygiene: sum('hygiene'), indPastTense: perDoc['docgen-ind-cmc-clean']?.pastTense ?? null, splices: sum('splices'),
    contradictions: audited ? sum('contradictions') : null, auditIssues: audited ? sum('auditIssues') : null, klmProjectionGaps: perDoc['docgen-studio-protocol-with-rules']?.projectionGaps ?? null,
    openItems: tiers, revisions: revs.length ? { applied: revs.filter((r) => r.applied).length, clean: revs.filter((r) => r.applied && r.preserved && !r.regressions.length).length, of: revs.length, detail: Object.fromEntries(revs.map((r) => [r.revisionId, { applied: r.applied, preserved: r.preserved, notes: r.notes, regressions: r.regressions, ratio: r.ratio ?? null, words: `${r.wordsBefore} -> ${r.wordsAfter}` }])) } : null,
    secondsPerDoc: Math.round(sum('seconds') / docs.length), costPerDoc: Number((sum('cost') / docs.length).toFixed(4)), docCost: Number(sum('cost').toFixed(4)), revCost: Number(revCost.toFixed(4)),
    reasoning: reasoning.length ? { min: Math.min(...reasoning), median: median(reasoning), max: Math.max(...reasoning), at255: reasoning.filter((x) => x === 255).length, calls: reasoning.length } : null,
    providers: [...new Set(calls.map((c) => c.provider).filter(Boolean))], perDoc,
  };
};

const out = {};
for (const c of COLUMNS) out[c.name] = { before: c.before ? stats(c.before) : null, after: stats(c.after) };
// Low against medium on the two documents medium was run on.
const two = ['docgen-ind-cmc-clean', 'docgen-nda-clinical-clean'];
out['Qwen low vs medium, IND and NDA'] = { low: stats(COLUMNS[2].after, two), medium: stats(COLUMNS[3].after, two) };
fs.writeFileSync(outFile, `${JSON.stringify(out, null, 1)}\n`);
for (const [k, v] of Object.entries(out)) {
  console.log(`== ${k}`);
  for (const [w, s] of Object.entries(v)) if (s) console.log(`  ${w}: docs ${s.documents} words ${s.meanWords} hyg ${s.hygiene} INDpast ${s.indPastTense} splices ${s.splices} contra ${s.contradictions} issues ${s.auditIssues} KLMgaps ${s.klmProjectionGaps} marks ${JSON.stringify(s.openItems)} revs ${s.revisions ? `${s.revisions.applied}/${s.revisions.of} clean ${s.revisions.clean}` : '-'} s/doc ${s.secondsPerDoc} $/doc ${s.costPerDoc}${s.reasoning ? ` reasoning ${s.reasoning.min}/${s.reasoning.median}/${s.reasoning.max} at255 ${s.reasoning.at255}` : ''}`);
}
