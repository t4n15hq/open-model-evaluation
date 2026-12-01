#!/usr/bin/env node
// Model-quality runner (the prompt-rework plan): sends the test cases in
// evals/model-quality/cases through the product's own job runners to any
// model on OpenRouter, saves every answer and scores what a machine can
// check. See evals/model-quality/README.md.
//
//   OPENROUTER_API_KEY=... node scripts/model-eval.mjs --models <model>[,<model>...] [--runs 3]
//       [--cases id,id] [--label name] [--out dir] [--parallel 2]
//   node scripts/model-eval.mjs --dry-run [--cases id,id] [--out dir]    writes the requests; calls no model
//   node scripts/model-eval.mjs --rescore <dir>                          scores saved answers again
//   --cases-dir <dir> reads the cases from another folder (see scripts/model-eval-routed-findings.mjs)
//
// A model on OpenRouter may carry what its profile would set, after "@":
// "qwen/qwen3.8-27b@reasoning=low@buffer=20000". "anthropic:claude-sonnet-5-5"
// runs a Claude model through the product's own direct Anthropic path, with
// the product's thinking and effort settings (needs ANTHROPIC_API_KEY). No
// model is run unless it is named.
//
// Only cases marked synthetic are sent: OpenRouter is a third-party router
// (ops/deployment/policies/models/openrouter-v1.yaml).
process.env.JWT_SECRET ||= 'model-eval-local-secret-0123456789abcdef0123456789';
process.env.DATABASE_URL ||= 'postgresql://u:p@127.0.0.1:5432/model_eval';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const runLib = (await import('../evals/model-quality/lib/run.js')).default;
const checksLib = (await import('../evals/model-quality/lib/checks.js')).default;
const { loadCases, validateCase, runCase, summarize, parseModelSpec, openRouterExecute, anthropicExecute, requestTextFor, setHash, DELIVERY, INPUTS_VERSION, VERIFIED_REFERENCES } = runLib;

const here = path.dirname(fileURLToPath(import.meta.url));
const has = (name) => process.argv.includes(name);
const arg = (name, fallback) => { const i = process.argv.indexOf(name); return i >= 0 ? process.argv[i + 1] : fallback; };
const fail = (message) => { console.error(message); process.exit(2); };
const slug = (value) => String(value).replace(/[^a-z0-9.=-]+/gi, '_');
const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex');
const write = (file, content) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, content); };

const only = arg('--cases') ? new Set(arg('--cases').split(',')) : null;
// --cases-dir reads the cases from another folder: a variant of the set, kept with its run so it can be scored again.
const allCases = loadCases(arg('--cases-dir') ? path.resolve(arg('--cases-dir')) : undefined);
const cases = allCases.filter((c) => !only || only.has(c.id));
if (!cases.length) fail(`no case matches --cases; the set has: ${allCases.map((c) => c.id).join(', ')}`);
for (const c of cases) { const errors = validateCase(c); if (errors.length) fail(`${c.id} is not a valid case:\n  ${errors.join('\n  ')}`); }
const caseOf = Object.fromEntries(cases.map((c) => [c.id, c]));

const scorePercent = (score) => (score.max ? Math.round((score.points / score.max) * 1000) / 10 : 0);
const mark = { pass: 'yes', partial: 'in prose only', fail: 'no', not_run: 'not run' };

const renderReport = (report) => {
  const { summary, records } = report;
  const lines = [];
  const configs = summary.configs.map((c) => c.config);
  lines.push(`# Model-quality run: ${report.label}`, '');
  lines.push(`Measured ${report.measuredAt}. Case set ${report.caseSet.hash} (${report.caseSet.cases.length} cases), ${report.runsPerCase} run(s) per case and model.`);
  lines.push(`Prompts: ${report.promptVersions.join(', ') || 'none recorded'}.`);
  lines.push(`Study inputs (${report.inputs.version}) reached the model as ${report.inputs.delivery}: the product has no fields for them yet (the study-inputs plan).`, '');
  if (report.variant === 'routed-findings') lines.push('Variant: routed findings. Each section request also carried the findings a rule engine could compute, routed only to the section that owns each one (evals/model-quality/lib/routedFindings.js). The checks are those of the base cases.', '');
  lines.push('Scores are lexical checks against each case\'s answer key. They show whether a planted problem was dealt with, not whether a section is well written. "Marked" means in the product\'s input-issue mark, which is the open item that blocks approval; "in prose only" earns half.', '');
  lines.push('## Summary', '');
  lines.push('| Model | Score | Runs scored | Empty answers | Answers the product could not use | Cut off | Provider errors | Marks written / listed by the product | Cost (USD) | Seconds per call |', '|---|---|---|---|---|---|---|---|---|---|');
  for (const c of summary.configs) lines.push(`| ${c.config} | ${c.meanPercent === null ? 'n/a' : `${c.meanPercent}%`} | ${c.runsScored}${c.runsNotScored ? ` (+${c.runsNotScored} not scored)` : ''} | ${c.emptyJobs} of ${c.jobs} | ${c.otherFailedJobs} of ${c.jobs} | ${c.truncatedJobs} | ${c.erroredJobs} | ${c.marksWritten} / ${c.marksListedByProduct} | ${c.costUsd} | ${c.meanCallSeconds ?? 'n/a'} |`);
  lines.push('', 'The score is the mean of the case means below. A run a provider error interrupted is not scored. A clean case, with nothing planted, has no score and is left out of it.', '');
  lines.push('## Marks beyond the score', '');
  lines.push('A mark that names no planted problem may be a real catch, an ordinary to-do written as a mark, or a false alarm: only a person can say, so they are listed below. A repeated mark is a further mark for a problem already marked.', '');
  lines.push('| Model | Marks on faulty cases | Naming nothing planted (per section) | Repeated | Marks on clean cases (per section) |', '|---|---|---|---|---|');
  for (const c of summary.configs) lines.push(`| ${c.config} | ${c.marks.onFaultyCases.written} in ${c.marks.onFaultyCases.sections} sections | ${c.marks.onFaultyCases.unmatched} (${c.marks.onFaultyCases.unmatchedPerSection ?? 'n/a'}) | ${c.marks.onFaultyCases.repeated} | ${c.marks.onCleanCases.sections ? `${c.marks.onCleanCases.written} in ${c.marks.onCleanCases.sections} sections (${c.marks.onCleanCases.perSection})` : 'no clean case run'} |`);
  lines.push('');
  lines.push('## By case', '');
  lines.push(`| Case | ${configs.join(' | ')} |`, `|---|${configs.map(() => '---').join('|')}|`);
  for (const c of report.caseSet.cases) lines.push(`| ${c.id}${c.usedForPromptTuning ? ' (used to tune the prompt)' : ''}${c.clean ? ' (clean: nothing planted)' : ''} | ${summary.configs.map((s) => (s.cases[c.id]?.meanPercent ?? null) === null ? (c.clean ? 'no score' : 'n/a') : `${s.cases[c.id].meanPercent}% (${s.cases[c.id].runPercents.join(', ')})`).join(' | ')} |`);
  for (const c of report.caseSet.cases) {
    const def = caseOf[c.id];
    if (!def) continue;
    lines.push('', `### ${def.title}`, '', def.summary || '', '');
    if (!def.checks.length) { lines.push('Nothing is planted, so there are no checks. Every mark written on this case is listed under "For a person to check".'); continue; }
    lines.push(`| Check (points) | What it looks for | ${configs.join(' | ')} |`, `|---|---|${configs.map(() => '---').join('|')}|`);
    for (const check of def.checks) lines.push(`| ${check.id} (${check.weight ?? 1}) | ${check.planted} | ${summary.configs.map((s) => s.cases[c.id]?.checks[check.id] ?? 'n/a').join(' | ')} |`);
    lines.push('', 'Each cell is runs passed out of runs scored.');
  }
  lines.push('', '## For a person to check', '');
  for (const config of configs) {
    const mine = records.filter((r) => r.config === config);
    lines.push(`### ${config}`, '');
    const failures = mine.flatMap((r) => Object.entries(r.jobs).filter(([, job]) => job.status !== 'ok').map(([id, job]) => `- ${r.caseId}, run ${r.run}, ${id}: ${job.status === 'error' ? 'provider error' : 'no usable answer'} (${job.failure}): ${job.failureDetail}`));
    if (failures.length) lines.push('Jobs without an answer:', ...failures, '');
    const missed = mine.flatMap((r) => r.score.checks.filter((c) => c.outcome === 'fail' || c.outcome === 'partial').map((c) => `- ${r.caseId}, run ${r.run}, ${c.id}: ${mark[c.outcome]}${c.evidence[0] ? `. Decided on: "${c.evidence[0]}"` : ''}`));
    if (missed.length) lines.push('Checks not passed:', ...missed, '');
    const unmatched = mine.flatMap((r) => (r.score.unmatchedMarks || []).map((m) => `- ${r.caseId}${caseOf[r.caseId]?.clean ? ' (clean)' : ''}, run ${r.run}, ${m.job}: "${m.text}"`));
    if (unmatched.length) lines.push('Marks that name nothing planted (a real catch, a to-do written as a mark, or a false alarm):', ...unmatched, '');
    const other = mine.flatMap((r) => r.score.otherFindings.map((f) => `- ${r.caseId}, run ${r.run}, ${f.sectionId} (${f.severity}): ${f.issue}`));
    if (other.length) lines.push('Review findings that match nothing planted (a real catch or a false alarm):', ...other, '');
    const unverified = summary.configs.find((c) => c.config === config).unverifiedCitations;
    if (unverified.length) lines.push(`References asserted that are neither in the request nor on the verified list: ${unverified.join('; ')}.`, '');
    const leaks = mine.flatMap((r) => Object.entries(r.jobs).filter(([, job]) => job.structure?.leakedReasoning || job.structure?.preamble || job.structure?.nonLatin).map(([id, job]) => `- ${r.caseId}, run ${r.run}, ${id}: ${[job.structure.leakedReasoning && 'reasoning in the answer', job.structure.preamble && 'a preamble before the section', job.structure.nonLatin && 'non-Latin script'].filter(Boolean).join(', ')}`));
    if (leaks.length) lines.push('Answers that break an output rule:', ...leaks, '');
  }
  return `${lines.join('\n')}\n`;
};

const buildReport = ({ label, records, runsPerCase, measuredAt }) => ({
  label,
  measuredAt,
  caseSet: { hash: setHash(cases), cases: cases.map((c) => ({ id: c.id, avenue: c.avenue, usedForPromptTuning: c.usedForPromptTuning, ...(c.clean ? { clean: true } : {}), jobs: c.jobs.length, points: c.checks.reduce((sum, check) => sum + (check.weight ?? 1), 0) })) },
  runsPerCase,
  inputs: { version: INPUTS_VERSION, delivery: DELIVERY },
  variant: cases.find((c) => c.variant)?.variant || null,
  verifiedReferences: { count: VERIFIED_REFERENCES.references.length, status: VERIFIED_REFERENCES.status },
  promptVersions: [...new Set(records.flatMap((r) => Object.values(r.jobs).map((job) => job.promptVersion)).filter(Boolean))].sort(),
  summary: summarize(records, { cleanCaseIds: cases.filter((c) => c.clean).map((c) => c.id) }),
  records: records.map((r) => ({ config: r.config, caseId: r.caseId, run: r.run, percent: r.score.scored ? scorePercent(r.score) : null, score: r.score, jobs: Object.fromEntries(Object.entries(r.jobs).map(([id, job]) => [id, { status: job.status, failure: job.failure, failureDetail: job.failureDetail, truncated: job.truncated, continuationUsed: job.continuationUsed, promptVersion: job.promptVersion, structure: job.structure, citations: job.citations, calls: job.calls, outputSha256: sha256(job.kind === 'review' ? JSON.stringify(job.findings || []) : job.text) }])) })),
});
const save = (out, state) => {
  write(path.join(out, 'runs.json'), `${JSON.stringify(state, null, 1)}\n`);
  const report = buildReport(state);
  write(path.join(out, 'report.json'), `${JSON.stringify(report, null, 2)}\n`);
  write(path.join(out, 'report.md'), renderReport(report));
};

if (has('--rescore')) {
  const out = path.resolve(arg('--rescore'));
  const state = JSON.parse(fs.readFileSync(path.join(out, 'runs.json'), 'utf8'));
  let changed = 0;
  for (const record of state.records) {
    const def = caseOf[record.caseId];
    if (!def) continue;
    const score = checksLib.scoreRun(def, record.jobs);
    if (JSON.stringify(score) !== JSON.stringify(record.score)) changed += 1;
    record.score = score;
    for (const job of Object.values(record.jobs)) job.structure = checksLib.structuralFindings(job);
  }
  save(out, state);
  console.log(`rescored ${state.records.length} runs in ${out}; ${changed} score(s) changed`);
  process.exit(0);
}

const label = arg('--label', `model-quality-${new Date().toISOString().slice(0, 10)}`);
const out = path.resolve(arg('--out', path.join(here, '..', 'model-eval-runs', slug(label))));
for (const c of cases) for (const job of c.jobs) write(path.join(out, 'requests', c.id, `${job.id}.txt`), requestTextFor(c, job));

if (has('--dry-run')) {
  const jobs = cases.reduce((sum, c) => sum + c.jobs.length, 0);
  console.log(`${cases.length} cases, ${jobs} jobs. The requests the product builds are in ${path.join(out, 'requests')}. No model was called.`);
  process.exit(0);
}

const specs = (arg('--models') || '').split(',').filter(Boolean).map(parseModelSpec);
if (!specs.length) fail('name the models to run with --models, for example --models qwen/qwen3.8-27b,google/gemma-4-31b-it');
// Each provider's key is needed only when one of its models is named. A model written
// "anthropic:<model>" goes through the product's direct Anthropic path.
const keys = {
  openrouter: specs.some((s) => s.provider === 'openrouter') ? (process.env.OPENROUTER_API_KEY || fail('OPENROUTER_API_KEY is required')) : null,
  anthropic: specs.some((s) => s.provider === 'anthropic') ? (process.env.ANTHROPIC_API_KEY || fail('ANTHROPIC_API_KEY is required for an anthropic: model')) : null,
};
const executeFor = (spec) => (spec.provider === 'anthropic' ? anthropicExecute({ ...spec, apiKey: keys.anthropic }) : openRouterExecute({ ...spec, apiKey: keys.openrouter }));
const runs = Math.max(1, Number.parseInt(arg('--runs', '3'), 10) || 3);
const parallel = Math.max(1, Number.parseInt(arg('--parallel', '2'), 10) || 2);

const state = { label, measuredAt: new Date().toISOString(), runsPerCase: runs, records: [] };
const tasks = specs.flatMap((spec) => cases.flatMap((c) => Array.from({ length: runs }, (_, i) => ({ spec, c, run: i + 1 }))));
let next = 0;
const worker = async () => {
  for (let index = next; index < tasks.length; index = next) {
    next += 1;
    const { spec, c, run } = tasks[index];
    const result = await runCase(c, { execute: executeFor(spec) });
    for (const [id, job] of Object.entries(result.jobs)) {
      const body = job.status !== 'ok' ? '' : (job.kind === 'review' ? JSON.stringify(job.findings || [], null, 2) : job.text);
      write(path.join(out, 'outputs', slug(spec.label), c.id, `${id}.run${run}.${job.kind === 'review' && job.status === 'ok' ? 'json' : 'md'}`), body || `(no usable answer: ${job.failure}: ${job.failureDetail})\n${job.rawAnswer ? `\nWhat the model returned:\n\n${job.rawAnswer}\n` : ''}`);
    }
    state.records.push({ config: spec.label, caseId: c.id, run, jobs: result.jobs, score: result.score });
    state.records.sort((a, b) => specs.findIndex((s) => s.label === a.config) - specs.findIndex((s) => s.label === b.config) || a.caseId.localeCompare(b.caseId) || a.run - b.run);
    save(out, state);
    console.log(`${spec.label}  ${c.id}  run ${run}: ${!result.score.scored ? `not scored (${result.score.erroredJobs.join(', ')})` : (c.clean ? `clean case, ${result.score.marks.written} mark(s)` : `${scorePercent(result.score)}%`)}${result.score.failedJobs.length ? `  no answer: ${result.score.failedJobs.join(', ')}` : ''}`);
  }
};
await Promise.all(Array.from({ length: Math.min(parallel, tasks.length) }, worker));
save(out, state);
console.log(`\nreport: ${path.join(out, 'report.md')}`);
process.exit(0);
