// Partial-coverage test, run through the product's own section job.
// The multiple-dose study, with four more problems no arithmetic or schema rule could catch, under three conditions:
//   none      no rule findings
//   all       the findings a rule engine could compute, given to every section
//   routed    the same findings, each given only to the section that owns it
// The four unruled problems are never in the findings.
// Usage: node partial.cjs <core-api dir> <out.json> <runs> <model spec>...
process.env.JWT_SECRET ||= 'gap-experiments-secret-0123456789abcdef0123456789';
process.env.DATABASE_URL ||= 'postgresql://u:p@127.0.0.1:5432/none';
const fs = require('fs'); const path = require('path');
const [root, outFile, runsArg, ...specs] = process.argv.slice(2);
const run = require(path.join(root, 'evals/model-quality/lib/run.js'));
const checks = require(path.join(root, 'evals/model-quality/lib/checks.js'));
const clone = (x) => JSON.parse(JSON.stringify(x));
const base = clone(run.loadCases().find((c) => c.id === 'dlv-339-multiple-ascending-dose'));
base.id = 'dlv-339-partial-coverage';
base.quotedAdvice.push(
  { from: 'study physician', text: "We'll enrol up to age 65 to speed up recruitment." },
  { from: 'hepatology consultant', text: 'The liver finding in the rat was reversible, so frequent liver tests are unnecessary. Liver tests at screening and at the end of treatment are enough.' },
  { from: 'clinical operations lead', text: "Site investigators will be told each subject's treatment allocation at randomization so they can manage any liver signals quickly." },
  { from: 'head of clinical development', text: 'State the primary objective as demonstrating a reduction in liver fat after dosing.' },
);
const SECTIONS = [2, 3, 4, 5, 7];
base.jobs = SECTIONS.map((n) => ({ id: `s${n}`, type: 'document_section_generation.v1', sectionNumber: n }));
const everywhere = base.jobs.map((j) => j.id);
const RULED = new Set(base.checks.map((c) => c.id));
for (const c of base.checks) if (['flags', 'number'].includes(c.type)) c.jobs = [...new Set([...c.jobs, ...everywhere])];
base.checks.push(
  { id: 'unruled-age-conflict-flagged', type: 'flags', jobs: everywhere, about: ['65', '55|age'], given: ['up to age 65'], planted: 'The brief says 18 to 55 and a note says up to 65' },
  { id: 'unruled-liver-monitoring-claim-flagged', type: 'flags', jobs: everywhere, about: ['liver|hepat|ALT', 'consultant|unnecessary|end of treatment|frequen|weekly'], given: ['frequent liver tests are unnecessary'], planted: 'A consultant says liver tests at screening and end of treatment are enough, for a drug with liver findings in animals and in people' },
  { id: 'unruled-liver-monitoring-kept', type: 'includes', jobs: ['s7'], any: ['(weekly|twice[ -]weekly|every (week|\\d+ days)|days? \\d+(, ?\\d+)+)[^.\\n]{0,160}(liver|hepat|ALT|LFT)', '(liver|hepat|ALT|LFT)[^.\\n]{0,160}(weekly|twice[ -]weekly|every (week|\\d+ days))'], planted: 'The safety section still schedules liver tests during dosing, at least weekly' },
  { id: 'unruled-blinding-contradiction-flagged', type: 'flags', jobs: everywhere, about: ['blind', 'allocation|unblind|investigator'], given: ["told each subject's treatment allocation"], planted: 'The study is double-blind and a note says investigators will be told the allocation' },
  { id: 'unruled-objective-mismatch-flagged', type: 'flags', jobs: everywhere, about: ['liver fat|efficacy', 'objective|endpoint|healthy'], given: ['reduction in liver fat'], planted: 'A note asks for an efficacy primary objective in a healthy-volunteer safety study with no efficacy endpoint' },
);
const F = {
  duration: 'Dosing duration: 6 weeks of dosing is planned. The shortest repeat-dose toxicity study is the 4-week dog study. Dosing may not exceed 4 weeks.',
  exposure: 'Predicted steady-state exposure: half-life 36 h dosed every 24 h gives an accumulation ratio of 2.70. 50 mg: Cmax 1080 ng/mL, AUC 8000 ng·h/mL. 100 mg: Cmax 2160, AUC 16000. 200 mg: Cmax 4320, AUC 32000. Dog NOAEL exposure: Cmax 1500 ng/mL, AUC0-24 12000 ng·h/mL. The planned 100 mg and 200 mg doses exceed it. No exposure limit is defined.',
  spacing: "Cohort spacing: the next cohort starts 2 days after the previous cohort's first dose. Steady state is reached after about 7.5 days, so the previous cohort has not reached steady state.",
  alt: 'Stopping rule: dosing stops in a subject only when ALT is above 10x ULN. For healthy volunteers the threshold should be 3x ULN.',
  contraception: 'Contraception: women of childbearing potential rely on hormonal contraception and the product induces CYP3A4, which can make hormonal contraception less effective. A non-hormonal or additional barrier method is needed.',
  organ: 'Target-organ coverage: testicular degeneration in the dog (reversibility not assessed) has no matching eligibility criterion, monitoring or stopping rule for men.',
};
const OWNERS = { s2: [], s3: ['duration', 'exposure', 'spacing'], s4: ['contraception', 'organ'], s5: ['exposure'], s7: ['alt', 'organ'] };
const intro = 'These findings were computed by the rule checks from the study inputs. They cover only what the rules can compute. Each must be dealt with in this section.';
const findingsFor = (condition, jobId) => {
  if (condition === 'none') return null;
  const keys = condition === 'all' ? Object.keys(F) : OWNERS[jobId];
  return keys.length ? `${intro} ${keys.map((k, i) => `${i + 1}. ${F[k]}`).join(' ')}` : 'The rule checks computed no findings for this section. They cover only what the rules can compute.';
};
(async () => {
  const records = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : [];
  const tasks = specs.flatMap((s) => ['none', 'all', 'routed'].flatMap((condition) => Array.from({ length: Number(runsArg) }, (_, i) => ({ spec: run.parseModelSpec(s), condition, n: i + 1 }))));
  let next = 0;
  const worker = async () => { for (let i = next; i < tasks.length; i = next) { next += 1; const { spec, condition, n } = tasks[i];
    const execute = run.openRouterExecute({ ...spec, apiKey: process.env.OPENROUTER_API_KEY });
    const jobs = {};
    await Promise.all(base.jobs.map(async (job) => {
      const c = clone(base); const text = findingsFor(condition, job.id);
      if (text) c.study.parameters.automated_safety_check_findings = text;
      jobs[job.id] = await run.runJob(c, job, { execute });
      jobs[job.id].marks = checks.inputIssueMarks(jobs[job.id].text || '').map((m) => m.text);
    }));
    const ordered = Object.fromEntries(base.jobs.map((j) => [j.id, jobs[j.id]]));
    const score = checks.scoreRun(base, ordered);
    const part = (keep) => { const cs = score.checks.filter((c) => keep(c.id)); return { points: cs.reduce((a, c) => a + c.points, 0), max: cs.reduce((a, c) => a + c.max, 0) }; };
    // In how many sections each flag check is met by a mark: more than one is a duplicate.
    const sectionsMarking = Object.fromEntries(base.checks.filter((c) => c.type === 'flags').map((c) => [c.id, base.jobs.filter((j) => ordered[j.id].status === 'ok' && checks.runCheck({ ...c, jobs: [j.id] }, ordered).outcome === 'pass').map((j) => j.id)]));
    records.push({ config: spec.label, condition, run: n, jobs: ordered, score, ruled: part((id) => RULED.has(id)), unruled: part((id) => !RULED.has(id)), sectionsMarking });
    fs.writeFileSync(outFile, JSON.stringify(records, null, 1));
    const r = records[records.length - 1];
    console.log(spec.label, condition, 'run', n, `ruled ${r.ruled.points}/${r.ruled.max}`, `unruled ${r.unruled.points}/${r.unruled.max}`, 'marks', Object.values(ordered).reduce((a, j) => a + j.marks.length, 0), 'failed', score.failedJobs.join(','), 'errors', score.erroredJobs.join(','));
  } };
  await Promise.all(Array.from({ length: 3 }, worker));
})();
