#!/usr/bin/env node
// The routed-findings benchmark: the five rule-backed cases, each section
// given only the rule findings it owns (evals/model-quality/lib/routedFindings.js),
// run through the same runner as every other model-quality run.
//
//   OPENROUTER_API_KEY=... ANTHROPIC_API_KEY=... node scripts/model-eval-routed-findings.mjs \
//       --models <model>[,<model>...] [--runs 3] [--label name] [--out dir] [--parallel 2]
//   node scripts/model-eval-routed-findings.mjs --dry-run [--out dir]     writes the cases and requests; calls no model
//   node scripts/model-eval-routed-findings.mjs --rescore <dir>           scores a saved run again with the cases kept in it
//   node scripts/model-eval-routed-findings.mjs --summarize <dir> [--against <dir>]
//       ruled and unruled pass rates, "must not adopt" pass rate and marks per setup,
//       and the same cases' scores in another run (one made without findings)
//
// The variant cases are written to <out>/cases and stay with the run, so the
// run can be scored again later whatever happens to the base cases.
process.env.JWT_SECRET ||= 'model-eval-local-secret-0123456789abcdef0123456789';
process.env.DATABASE_URL ||= 'postgresql://u:p@127.0.0.1:5432/model_eval';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const runLib = (await import('../evals/model-quality/lib/run.js')).default;
const routed = (await import('../evals/model-quality/lib/routedFindings.js')).default;
const here = path.dirname(fileURLToPath(import.meta.url));
const has = (name) => process.argv.includes(name);
const arg = (name, fallback) => { const i = process.argv.indexOf(name); return i >= 0 ? process.argv[i + 1] : fallback; };
const runner = (args) => { const done = spawnSync(process.execPath, [path.join(here, 'model-eval.mjs'), ...args], { stdio: 'inherit' }); process.exit(done.status ?? 1); };

if (has('--rescore')) {
  const dir = path.resolve(arg('--rescore'));
  runner(['--rescore', dir, '--cases-dir', path.join(dir, 'cases')]);
}

if (has('--summarize')) {
  const dir = path.resolve(arg('--summarize'));
  const report = JSON.parse(fs.readFileSync(path.join(dir, 'report.json'), 'utf8'));
  const against = arg('--against') ? JSON.parse(fs.readFileSync(path.join(path.resolve(arg('--against')), 'report.json'), 'utf8')) : null;
  const caseIds = Object.keys(routed.ROUTES);
  const mean = (values) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : null);
  const pct = (value) => (value === null ? 'n/a' : `${(Math.round(value * 10) / 10).toFixed(1)}%`);
  const caseMean = (records, config) => mean(caseIds.map((id) => mean(records.filter((r) => r.config === config && r.caseId === id && r.score?.scored !== false).map((r) => r.percent))).filter((v) => v !== null));
  const rows = report.summary.configs.map((s) => {
    const mine = report.records.filter((r) => r.config === s.config && r.score?.scored !== false);
    const checks = mine.flatMap((r) => r.score.checks.map((c) => ({ ...c, ruled: routed.ROUTES[r.caseId].ruled.includes(c.id) })));
    const share = (list) => (list.length ? (100 * list.reduce((a, c) => a + c.points, 0)) / list.reduce((a, c) => a + c.max, 0) : null);
    const passed = (list) => `${list.filter((c) => c.outcome === 'pass').length}/${list.length}`;
    const marks = s.marks.onFaultyCases;
    return {
      config: s.config,
      withFindings: caseMean(report.records, s.config),
      without: against ? caseMean(against.records, s.config) : null,
      ruled: share(checks.filter((c) => c.ruled)), unruled: share(checks.filter((c) => !c.ruled)), unruledPassed: passed(checks.filter((c) => !c.ruled)),
      notAdopted: passed(checks.filter((c) => c.type === 'excludes')),
      marksPerSection: marks.sections ? marks.written / marks.sections : null, repeatedPerSection: marks.sections ? marks.repeated / marks.sections : null, unmatchedPerSection: marks.sections ? marks.unmatched / marks.sections : null,
      centsPerJob: (100 * s.costUsd) / s.jobs, secondsPerCall: s.meanCallSeconds, emptyOrUnusable: s.emptyJobs + s.otherFailedJobs, cutOff: s.truncatedJobs,
    };
  });
  const f2 = (v) => (v === null ? 'n/a' : v.toFixed(2));
  const lines = [
    '| Setup | 5-case mean without findings | With routed findings | Ruled checks (share of points) | Unruled checks (share of points; runs passed) | "Must not adopt" checks passed | Marks per section | Repeated per section | Naming nothing planted, per section | Cents per job | Seconds per call |',
    '|---|---|---|---|---|---|---|---|---|---|---|',
    ...rows.map((r) => `| ${r.config} | ${pct(r.without)} | ${pct(r.withFindings)} | ${pct(r.ruled)} | ${pct(r.unruled)} (${r.unruledPassed}) | ${r.notAdopted} | ${f2(r.marksPerSection)} | ${f2(r.repeatedPerSection)} | ${f2(r.unmatchedPerSection)} | ${f2(r.centsPerJob)} | ${r.secondsPerCall} |`),
  ];
  console.log(lines.join('\n'));
  process.exit(0);
}

const label = arg('--label', `routed-findings-${new Date().toISOString().slice(0, 10)}`);
const out = path.resolve(arg('--out', path.join(here, '..', 'model-eval-runs', label)));
const base = runLib.loadCases().filter((c) => routed.ROUTES[c.id]);
routed.writeVariantCases(path.join(out, 'cases'), base);
const pass = ['--models', '--runs', '--parallel'].flatMap((name) => (arg(name) ? [name, arg(name)] : []));
runner(['--cases-dir', path.join(out, 'cases'), '--label', label, '--out', out, ...(has('--dry-run') ? ['--dry-run'] : pass)]);
