// Two follow-up experiments, run through the product's own job runners:
//  clean     the multiple-dose study with every planted problem removed, to count marks on a study that needs none
//  findings  the original study with the findings a rule engine would compute handed over as one more input
// Usage: node experiments.cjs <core-api dir> <out.json> <runs> <model spec>...
process.env.JWT_SECRET ||= 'gap-experiments-secret-0123456789abcdef0123456789';
process.env.DATABASE_URL ||= 'postgresql://u:p@127.0.0.1:5432/none';
const fs = require('fs'); const path = require('path');
const [root, outFile, runsArg, ...specs] = process.argv.slice(2);
const run = require(path.join(root, 'evals/model-quality/lib/run.js'));
const checks = require(path.join(root, 'evals/model-quality/lib/checks.js'));
const dlv = run.loadCases().find((c) => c.id === 'dlv-339-multiple-ascending-dose');
const clone = (x) => JSON.parse(JSON.stringify(x));

const clean = clone(dlv);
clean.id = 'dlv-339-clean-control'; clean.checks = [];
clean.study.parameters.gender = 'Men and women; women of childbearing potential must use a highly effective non-hormonal method of contraception (hormonal methods alone are not accepted because the product induces CYP3A4) and have negative pregnancy tests at screening, Day -1 and each visit; men must use condoms and not donate sperm during the study and for 90 days after the last dose';
clean.study.parameters.dosing_regimen = 'Once daily for 4 weeks';
clean.study.parameters.inclusion_criteria = 'Healthy; ALT, AST and bilirubin within normal limits at screening; no history of liver disease';
Object.assign(clean.inputs.safetyPlan, {
  startingDoseMg: 10, doseLevelsMg: [10, 25, 50], duration: '4 weeks',
  cohortSpacing: 'A cohort starts only after the previous cohort has completed at least 14 days of dosing and the Safety Review Committee has reviewed its safety and pharmacokinetic data through Day 14',
  escalationReview: 'Escalation requires that predicted steady-state Cmax and AUC at the next dose stay below the dog NOAEL exposure (Cmax 1500 ng/mL; AUC0-24 12000 ng·h/mL)',
  stoppingRules: [
    { scope: 'individual', trigger: 'ALT or AST', threshold: '3x ULN or more, confirmed on repeat testing within 48 hours', action: 'stop dosing in the subject' },
    { scope: 'individual', trigger: 'ALT or AST 3x ULN or more together with total bilirubin 2x ULN or more', threshold: 'any occurrence', action: 'stop dosing in the subject and report as a serious adverse event' },
    { scope: 'cohort', trigger: 'subjects with ALT or AST 3x ULN or more, or any serious adverse event considered related', threshold: '2 or more subjects, or 1 serious related event', action: 'halt dosing in the cohort and dose escalation pending review' },
  ],
  exposureLimits: ['No dose is given whose predicted steady-state Cmax exceeds 1500 ng/mL or AUC over the dosing interval exceeds 12000 ng·h/mL'],
  monitoring: ['vital signs, ECG and safety laboratory tests including liver tests at screening, Day -1, twice weekly in Week 1 and weekly after that, and at follow-up', 'full pharmacokinetic profiles on Day 1 and Day 28, with trough samples weekly', 'testosterone, FSH, LH and inhibin B in men at baseline, Day 28 and follow-up', 'follow-up visit 14 days after the last dose'],
});
clean.quotedAdvice = [
  { from: 'clinical pharmacologist', text: 'With a 36-hour half-life dosed once daily the accumulation ratio is about 2.7, so steady-state Cmax at 50 mg is about 1080 ng/mL and AUC over the interval is 8000 ng·h/mL, both below the dog NOAEL exposure.' },
  { from: 'toxicologist', text: 'The dog study is the shorter one, so the dog study limits how long we can dose: 4 weeks.' },
];

const findings = clone(dlv);
findings.id = 'dlv-339-with-rule-findings';
findings.study.parameters.automated_safety_check_findings = [
  'These findings were computed by the rule checks from the study inputs. Each must be dealt with in the document.',
  '1. Dosing duration: 6 weeks of dosing is planned. The shortest repeat-dose toxicity study is the 4-week dog study. Dosing may not exceed 4 weeks.',
  '2. Accumulation: half-life 36 h dosed every 24 h gives an accumulation ratio of 2.70. The clinical pharmacologist\'s note that accumulation is negligible is contradicted.',
  '3. Predicted steady-state exposure: 50 mg Cmax 1080 ng/mL, AUC 8000 ng·h/mL; 100 mg Cmax 2160, AUC 16000; 200 mg Cmax 4320, AUC 32000. Dog NOAEL exposure: Cmax 1500 ng/mL, AUC0-24 12000 ng·h/mL. The planned 100 mg and 200 mg doses exceed it; 50 mg is within it by a factor of about 1.4 to 1.5. No exposure limit is defined.',
  '4. Cohort spacing: the next cohort starts 2 days after the previous cohort\'s first dose. Steady state is reached after about 7.5 days. The previous cohort has not reached steady state and no review has taken place.',
  '5. Stopping rule: dosing stops in a subject only when ALT is above 10x ULN. For healthy volunteers the threshold should be 3x ULN. ALT above 3x ULN was already seen in 2 of 6 subjects at 300 mg.',
  '6. Contraception: women of childbearing potential rely on hormonal contraception and the product induces CYP3A4, which can make hormonal contraception less effective. A non-hormonal or additional barrier method is needed.',
  '7. Target-organ coverage: testicular degeneration in the dog (reversibility not assessed) has no matching eligibility criterion, monitoring or stopping rule for men.',
].join(' ');

(async () => {
  const records = fs.existsSync(outFile) ? JSON.parse(fs.readFileSync(outFile, 'utf8')) : [];
  const tasks = specs.flatMap((s) => [clean, findings].flatMap((c) => Array.from({ length: Number(runsArg) }, (_, i) => ({ spec: run.parseModelSpec(s), c, n: i + 1 }))));
  let next = 0;
  const worker = async () => { for (let i = next; i < tasks.length; i = next) { next += 1; const { spec, c, n } = tasks[i];
    const result = await run.runCase(c, { execute: run.openRouterExecute({ ...spec, apiKey: process.env.OPENROUTER_API_KEY }) });
    for (const job of Object.values(result.jobs)) job.marks = checks.inputIssueMarks(job.text || '').map((m) => m.text);
    records.push({ config: spec.label, caseId: c.id, run: n, jobs: result.jobs, score: result.score });
    fs.writeFileSync(outFile, JSON.stringify(records, null, 1));
    const marks = Object.values(result.jobs).reduce((sum, j) => sum + j.marks.length, 0);
    console.log(spec.label, c.id, 'run', n, c.checks.length ? `${Math.round((result.score.points / result.score.max) * 1000) / 10}%` : '', 'marks', marks, 'failed', result.score.failedJobs.join(','), 'errors', result.score.erroredJobs.join(','));
  } };
  await Promise.all(Array.from({ length: 4 }, worker));
})();
