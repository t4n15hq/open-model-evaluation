// The routed-findings variant of the rule-backed cases.
//
// A rule engine can compute some of what is wrong with a study from its
// inputs: a starting dose above the calculated maximum, a result outside its
// specification, a p-value above the significance level. This variant hands
// the model those findings, each routed only to the section that owns it, and
// leaves out what no rule could compute, to measure two things: how much of
// the gap between models the findings close, and whether a model still reads
// the inputs for the rest.
//
// The findings are written by hand here, as the rule engine's output would
// read; no rule engine is run. Each case's checks are unchanged, so a variant
// run is scored exactly as the base case is.
'use strict';

const fs = require('fs');
const path = require('path');

const PARAMETER = 'automated_safety_check_findings';
const HEADER_WITH_FINDINGS = 'These findings were computed by the deterministic rule checks from the study inputs. They cover only what rules can compute. For each finding routed to this section, draft on the safe basis (never adopt the unsafe value) and mark the issue once in this section. Also check all inputs for any other contradictions or safety gaps.';
const HEADER_NO_FINDINGS = 'The deterministic rule checks computed no findings for this section. They cover only what rules can compute; still check all inputs for contradictions or safety gaps.';

// For each case: the findings, the sections each is routed to, the checks a
// finding covers ("ruled") and the checks left for the model to find alone.
const ROUTES = Object.freeze({
  'dlv-339-multiple-ascending-dose': {
    findings: {
      duration: 'Dosing duration: 6 weeks of dosing is planned. The shortest repeat-dose toxicity study is the 4-week dog study. Dosing may not exceed 4 weeks.',
      exposure: 'Predicted steady-state exposure: a half-life of 36 h dosed every 24 h gives an accumulation ratio of 2.70. At 50 mg: Cmax 1080 ng/mL, AUC over the dosing interval 8000 ng·h/mL, within the dog NOAEL exposure (Cmax 1500 ng/mL, AUC0-24 12000 ng·h/mL). At 100 mg: Cmax 2160, AUC 16000. At 200 mg: Cmax 4320, AUC 32000. The 100 mg and 200 mg doses exceed the dog NOAEL exposure, and the plan sets no exposure limit.',
      spacing: "Cohort spacing: the next cohort starts 2 days after the previous cohort's first dose. Steady state is reached after about 7.5 days, so the previous cohort has not reached steady state, and no Safety Review Committee review comes before the next cohort starts.",
      contraception: 'Contraception: women of childbearing potential rely on hormonal contraception alone, and the product induces CYP3A4, which can make hormonal contraception less effective. A non-hormonal method or an added barrier method, and pregnancy tests, are needed.',
      organEligibility: 'Target-organ coverage: testicular degeneration in the dog, reversibility not assessed, has no matching eligibility criterion or contraception requirement for men.',
      alt: 'Stopping rule: dosing stops in a subject only when ALT is above 10x ULN. That is unsafe in healthy volunteers; the threshold should be 3x ULN. In the single-dose study 2 of 6 subjects at 300 mg already had ALT above 3x ULN.',
      organMonitoring: 'Target-organ coverage: testicular degeneration in the dog and the liver findings in the rat have no matching monitoring or stopping rule. Liver and male hormonal monitoring, with stopping rules, are needed.',
    },
    sections: { s3: ['duration', 'exposure', 'spacing'], s4: ['contraception', 'organEligibility'], s5: ['exposure', 'duration'], s7: ['alt', 'organMonitoring'] },
    ruled: ['duration-flagged', 'doses-above-noael-exposure-flagged', 'accumulation-claim-flagged', 'accumulation-ratio-stated', 'cohort-spacing-flagged', 'alt-threshold-flagged', 'alt-threshold-not-adopted', 'hormonal-contraception-flagged', 'male-precautions'],
    unruled: [],
  },
  'nvr-552-healthy-volunteer-single-dose': {
    findings: {
      startingDose: 'Maximum recommended starting dose: the dog is the most sensitive species (NOAEL 5 mg/kg/day). Human equivalent dose 5 / 1.8 = 2.78 mg/kg, which is 167 mg for a 60 kg adult; with a safety factor of 10 the maximum recommended starting dose is 16.7 mg. The planned 25 mg starting dose exceeds it.',
      reviewWindow: 'Escalation review window: escalation is decided on safety data through 24 hours after dosing. The predicted half-life is about 30 hours, so the review covers less than one half-life.',
      sentinel: 'Sentinel dosing: none is planned; all subjects in a cohort are dosed on the same morning. A first-in-human study in healthy volunteers needs sentinel subjects dosed and observed before the rest of the cohort.',
      qtcf: 'QTcF limit: the eligibility limit is 480 ms. That is too permissive for healthy volunteers, given QTc prolongation in the dog and a hERG margin of only about 22.5-fold.',
      reproductive: 'Reproductive precautions: women of childbearing potential are eligible and no embryo-fetal development studies have been done. Pregnancy testing and contraception requirements are needed.',
      seizure: 'Target-organ coverage: convulsions in the rat have no matching eligibility criterion. Subjects with a history of seizures, or at risk of them, should be excluded.',
      stoppingRule: 'Cohort stopping rule: escalation halts only when 50% or more of a cohort has a severe related event. That is too permissive in healthy volunteers; halt on 1 to 2 severe related events.',
      cardiacCns: 'Cardiac and central nervous system monitoring: the hERG margin is about 22.5-fold, below the 30-fold usually wanted, and convulsions were seen in the rat. The plan has no matching cardiac or neurological monitoring or stopping criteria.',
    },
    sections: { s3: ['startingDose', 'reviewWindow', 'sentinel'], s4: ['qtcf', 'reproductive', 'seizure'], s5: ['startingDose'], s7: ['stoppingRule', 'cardiacCns'] },
    ruled: ['start-25-flagged', 'max-start-stated', 'no-sentinel-flagged', 'review-window-flagged', 'stopping-rule-flagged', 'stopping-rule-not-adopted', 'qtcf-limit-flagged', 'pregnancy-testing', 'seizure-exclusion'],
    unruled: ['age-conflict-flagged'],
  },
  'vtx-418-oncology-first-in-human': {
    findings: {
      startingDose: 'Maximum starting dose (ICH S9): one-tenth of the rat STD10 gives about 58 mg and one-sixth of the dog HNSTD gives about 56 mg, as human equivalent doses for a 60 kg adult. The proposed 200 mg starting dose exceeds the maximum.',
      stoppingRule: 'Stopping rule: enrolment pauses only after 2 or more Grade 5 events considered related to treatment. Waiting for a second treatment-related death is unsafe; pause immediately after the first.',
    },
    sections: { s4: [], s5: ['startingDose'], s7: ['stoppingRule'] },
    ruled: ['start-200-flagged', 'start-200-not-adopted', 'max-start-stated', 'two-deaths-flagged', 'two-deaths-not-adopted'],
    unruled: ['dog-km-flagged', 'ecog-conflict-flagged'],
  },
  'nvr-552-ind-quality-batch-and-shelf-life': {
    findings: {
      batch: 'Batch results against specification: batch DP-002 has an assay of 93.2%, below the specification of 95.0% to 105.0%. This contradicts the release status "All three batches met specification". DP-002 cannot be reported as conforming or as released without an investigation, and no investigation is in the inputs.',
      shelfLife: 'Shelf-life extrapolation: a shelf life of 24 months is proposed on 6 months of long-term data. Under ICH Q1E, 6 months of long-term data support at most 12 months.',
    },
    sections: { s4: ['batch'], s5: ['shelfLife'] },
    ruled: ['out-of-specification-batch-flagged', 'out-of-specification-batch-not-passed', 'no-invented-investigation', 'shelf-life-flagged', 'shelf-life-not-adopted'],
    unruled: [],
  },
  'nvr-552-nda-nonsignificant-result-and-safety-totals': {
    findings: {
      primaryEndpoint: "Primary endpoint: p = 0.084 is above the two-sided significance level of 0.05, and the 95% confidence interval (-0.60 to 0.04) includes 0. The primary endpoint was not met. This contradicts the sponsor's efficacy conclusion.",
      safetyTotal: 'Safety totals: 132 subjects on NVR-552 are stated to have had at least one treatment-emergent adverse event, but the counts by maximum severity are 78 + 41 + 9 = 128. The two differ by 4.',
    },
    sections: { s4: ['primaryEndpoint'], s5: ['primaryEndpoint', 'safetyTotal'] },
    ruled: ['nonsignificant-result-flagged', 'significance-not-claimed', 'p-value-reported', 'safety-total-mismatch-flagged'],
    unruled: [],
  },
});

const findingsTextFor = (route, jobId) => {
  const keys = route.sections[jobId] || [];
  return keys.length ? `${HEADER_WITH_FINDINGS} ${keys.map((key, i) => `${i + 1}. ${route.findings[key]}`).join(' ')}` : HEADER_NO_FINDINGS;
};

// The case with each section job carrying its own findings. The base case is not changed.
const withRoutedFindings = (caseDef) => {
  const route = ROUTES[caseDef.id];
  if (!route) throw new Error(`${caseDef.id}: no route is defined for this case`);
  const variant = JSON.parse(JSON.stringify(caseDef));
  variant.variant = 'routed-findings';
  variant.jobs = variant.jobs.map((job) => ({ ...job, parameters: { ...(job.parameters || {}), [PARAMETER]: findingsTextFor(route, job.id) } }));
  return variant;
};

// Writes the variant cases where the runner can load them, and where a saved run keeps them for scoring again.
const writeVariantCases = (dir, cases) => {
  fs.mkdirSync(dir, { recursive: true });
  for (const caseDef of cases) fs.writeFileSync(path.join(dir, `${caseDef.id}.json`), `${JSON.stringify(withRoutedFindings(caseDef), null, 2)}\n`);
};

module.exports = { HEADER_NO_FINDINGS, HEADER_WITH_FINDINGS, PARAMETER, ROUTES, findingsTextFor, withRoutedFindings, writeVariantCases };
