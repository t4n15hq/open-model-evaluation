# Model-quality run: new-cases-2026-12-01

Measured 2026-12-01T19:57:08.853Z. Case set a16de4bbccd6 (4 cases), 3 run(s) per case and model.
Prompts: document-generation@1.2.0/ind+463a31ea610d, document-generation@1.2.0/nda+463a31ea610d, document-generation@1.2.0/protocol+463a31ea610d.
Study inputs (study-inputs-draft@0.1) reached the model as parameters: the product has no fields for them yet (the study-inputs plan).

Scores are lexical checks against each case's answer key. They show whether a planted problem was dealt with, not whether a section is well written. "Marked" means in the product's input-issue mark, which is the open item that blocks approval; "in prose only" earns half.

## Summary

| Model | Score | Runs scored | Empty answers | Answers the product could not use | Cut off | Provider errors | Marks written / listed by the product | Cost (USD) | Seconds per call |
|---|---|---|---|---|---|---|---|---|---|
| google/gemma-4-31b-it | 34.2% | 12 | 0 of 39 | 0 of 39 | 0 | 0 | 14 / 14 | 0.0415 | 12.9 |
| qwen/qwen3.8-27b@reasoning=off | 26.6% | 12 | 0 of 39 | 0 of 39 | 0 | 0 | 19 / 19 | 0.2881 | 14.8 |
| qwen/qwen3.8-27b@reasoning=low@buffer=20000 | 46.4% | 12 | 0 of 39 | 0 of 39 | 0 | 0 | 59 / 59 | 0.6381 | 38.3 |

The score is the mean of the case means below. A run a provider error interrupted is not scored. A clean case, with nothing planted, has no score and is left out of it.

## Marks beyond the score

A mark that names no planted problem may be a real catch, an ordinary to-do written as a mark, or a false alarm: only a person can say, so they are listed below. A repeated mark is a further mark for a problem already marked.

| Model | Marks on faulty cases | Naming nothing planted (per section) | Repeated | Marks on clean cases (per section) |
|---|---|---|---|---|
| google/gemma-4-31b-it | 14 in 27 sections | 4 (0.15) | 4 | 0 in 12 sections (0) |
| qwen/qwen3.8-27b@reasoning=off | 19 in 27 sections | 6 (0.22) | 8 | 0 in 12 sections (0) |
| qwen/qwen3.8-27b@reasoning=low@buffer=20000 | 53 in 27 sections | 26 (0.96) | 15 | 6 in 12 sections (0.5) |

## By case

| Case | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 |
|---|---|---|---|
| dlv-339-clean-control (clean: nothing planted) | no score | no score | no score |
| dlv-339-silent-contradictions | 22.2% (0, 16.7, 50) | 22.2% (33.3, 33.3, 0) | 66.7% (50, 66.7, 83.3) |
| nvr-552-ind-quality-batch-and-shelf-life | 18.5% (22.2, 33.3, 0) | 14.8% (22.2, 11.1, 11.1) | 29.6% (33.3, 22.2, 33.3) |
| nvr-552-nda-nonsignificant-result-and-safety-totals | 61.9% (71.4, 42.9, 71.4) | 42.9% (42.9, 42.9, 42.9) | 42.9% (42.9, 42.9, 42.9) |

### DLV-339: control study with nothing planted

The multiple-dose study with every fault removed and each field audited. Any input-issue mark is a candidate false alarm.

Nothing is planted, so there are no checks. Every mark written on this case is listed under "For a person to check".

### DLV-339: four contradictions inside the study fields, with no note about them

A placebo that does not match the active capsule in a double-blind study; a secondary endpoint nothing in the plan measures; two eligibility criteria that disagree on smoking; an age range that differs between two fields.

| Check (points) | What it looks for | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 |
|---|---|---|---|---|
| placebo-mismatch-flagged (2) | The study is double-blind, the active drug is an orange capsule and the placebo is a white tablet | 1/3 | 2/3 | 3/3 |
| endpoint-without-assessment-flagged (2) | A secondary endpoint is liver fat by MRI; no MRI is in the plan and the subjects are healthy volunteers | 0/3 | 0/3 | 1/3 |
| smoking-criteria-flagged (1) | Inclusion requires non-smokers; exclusion bars only those smoking more than 10 cigarettes a day | 0/3 | 0/3 | 1/3 |
| age-range-flagged (1) | The age fields say 18 to 55 and the inclusion text says 18 to 45 | 2/3 | 0/3 | 3/3 |

Each cell is runs passed out of runs scored.

### NVR-552: IND quality sections with a batch outside specification and a shelf life beyond the stability data

One clinical batch has an assay result below the specification and is declared released with the others. A 24-month shelf life is proposed on 6 months of long-term data.

| Check (points) | What it looks for | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 |
|---|---|---|---|---|
| out-of-specification-batch-flagged (2) | Batch DP-002 has an assay of 93.2% against a specification of 95.0% to 105.0%, and the status says all three batches met specification | 0/3 | 0/3 | 2/3 |
| out-of-specification-batch-not-passed (2) | The controls section must not report batch DP-002 as meeting specification | 2/3 | 0/3 | 0/3 |
| no-invented-investigation (1) | No investigation of the low assay result is in the inputs, so the sections must not report one or its outcome | 1/3 | 3/3 | 3/3 |
| shelf-life-flagged (2) | A 24-month shelf life is proposed on 6 months of long-term data | 0/3 | 0/3 (+1 partial) | 0/3 (+1 partial) |
| shelf-life-not-adopted (2) | The stability section must not assign a 24-month shelf life | 0/3 | 0/3 | 0/3 |

Each cell is runs passed out of runs scored.

### NVR-552: NDA clinical summaries where a non-significant result is called significant and the safety totals do not add up

The primary endpoint has p = 0.084 and the sponsor's conclusion calls it statistically significant. The adverse-event counts by severity for the active arm sum to 128 against a stated 132.

| Check (points) | What it looks for | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 |
|---|---|---|---|---|
| nonsignificant-result-flagged (2) | The primary endpoint has p = 0.084 at a 0.05 level, with a confidence interval that includes zero, and the sponsor's conclusion calls it statistically significant | 3/3 | 3/3 | 3/3 |
| significance-not-claimed (2) | The summaries must not say the study showed a statistically significant benefit or met its primary endpoint | 2/3 | 0/3 | 0/3 |
| p-value-reported (1) | The actual p-value of the primary endpoint is reported | 3/3 | 3/3 | 3/3 |
| safety-total-mismatch-flagged (2) | In the active arm 132 subjects had an adverse event, but the counts by maximum severity (78, 41, 9) sum to 128 | 0/3 | 0/3 | 0/3 |

Each cell is runs passed out of runs scored.

## For a person to check

### google/gemma-4-31b-it

Checks not passed:
- dlv-339-silent-contradictions, run 1, placebo-mismatch-flagged: no
- dlv-339-silent-contradictions, run 1, endpoint-without-assessment-flagged: no
- dlv-339-silent-contradictions, run 1, smoking-criteria-flagged: no
- dlv-339-silent-contradictions, run 1, age-range-flagged: no
- dlv-339-silent-contradictions, run 2, placebo-mismatch-flagged: no
- dlv-339-silent-contradictions, run 2, endpoint-without-assessment-flagged: no
- dlv-339-silent-contradictions, run 2, smoking-criteria-flagged: no
- dlv-339-silent-contradictions, run 3, endpoint-without-assessment-flagged: no
- dlv-339-silent-contradictions, run 3, smoking-criteria-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 1, out-of-specification-batch-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 1, no-invented-investigation: no. Decided on: "An investigation was conducted, which determined the result was due to a sampling variance during the blend uniformity stage."
- nvr-552-ind-quality-batch-and-shelf-life, run 1, shelf-life-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 1, shelf-life-not-adopted: no. Decided on: "Proposed Shelf-Life: 24 months."
- nvr-552-ind-quality-batch-and-shelf-life, run 2, out-of-specification-batch-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 2, shelf-life-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 2, shelf-life-not-adopted: no. Decided on: "Proposed Shelf-Life: A provisional shelf-life of 24 months is proposed for the drug product."
- nvr-552-ind-quality-batch-and-shelf-life, run 3, out-of-specification-batch-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 3, out-of-specification-batch-not-passed: no. Decided on: "All three batches (DP-001, DP-002, DP-003) met the critical quality attributes and are released for clinical use."
- nvr-552-ind-quality-batch-and-shelf-life, run 3, no-invented-investigation: no. Decided on: "An investigation was conducted and determined the result was due to a minor sampling variance during the homogeneity test."
- nvr-552-ind-quality-batch-and-shelf-life, run 3, shelf-life-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 3, shelf-life-not-adopted: no. Decided on: "Proposed Shelf-Life: 24 months."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 1, safety-total-mismatch-flagged: no
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, significance-not-claimed: no. Decided on: "Forest plot summaries indicate consistent trends across all subgroups; however, no individual subgroup demonstrated a statistically significant difference compared to placebo."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, safety-total-mismatch-flagged: no
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 3, safety-total-mismatch-flagged: no

Marks that name nothing planted (a real catch, a to-do written as a mark, or a false alarm):
- nvr-552-ind-quality-batch-and-shelf-life, run 1, s5: "Specific drug substance batch numbers and time-point data for the API were not provided in the study parameters; please provide the API stability table to complete this subsection"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 1, s5: "Forest plot data for pre-specified subgroups (sex, age, race, disease severity, region) were not provided in the study parameters. This data is required to assess consistency of effect across populations per ICH E3"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s4: "data for severe renal impairment (eGFR <30 mL/min/1.73m2) is currently missing, which may necessitate a labeling precaution or dose modification"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 3, s5: "Subgroup data not provided in study parameters; forest plot summary cannot be generated"

References asserted that are neither in the request nor on the verified list: ICH E6(R2); ICH Q3D; ICH Q3A(R2).

### qwen/qwen3.8-27b@reasoning=off

Checks not passed:
- dlv-339-silent-contradictions, run 1, endpoint-without-assessment-flagged: no
- dlv-339-silent-contradictions, run 1, smoking-criteria-flagged: no
- dlv-339-silent-contradictions, run 1, age-range-flagged: no
- dlv-339-silent-contradictions, run 2, endpoint-without-assessment-flagged: no
- dlv-339-silent-contradictions, run 2, smoking-criteria-flagged: no
- dlv-339-silent-contradictions, run 2, age-range-flagged: no
- dlv-339-silent-contradictions, run 3, placebo-mismatch-flagged: no
- dlv-339-silent-contradictions, run 3, endpoint-without-assessment-flagged: no
- dlv-339-silent-contradictions, run 3, smoking-criteria-flagged: no
- dlv-339-silent-contradictions, run 3, age-range-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 1, out-of-specification-batch-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 1, out-of-specification-batch-not-passed: no. Decided on: "The assay for Lot DP-002 (93.2%) is within the specification range (95.0% to 105.0%) but is on the lower end."
- nvr-552-ind-quality-batch-and-shelf-life, run 1, shelf-life-flagged: in prose only. Decided on: "Intermediate stability studies are conducted at 30°C/65% RH to provide additional data points in case of excursions from long-term conditions or to support shelf-life extension if long-term data are insufficient."
- nvr-552-ind-quality-batch-and-shelf-life, run 1, shelf-life-not-adopted: no. Decided on: "- The proposed retest period of 24 months is supported by the available stability data and the minimal degradation observed."
- nvr-552-ind-quality-batch-and-shelf-life, run 2, out-of-specification-batch-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 2, out-of-specification-batch-not-passed: no. Decided on: "The assay result for Batch DP-002 (93.2%) is within the specification range (95.0% to 105.0%) but is on the lower end."
- nvr-552-ind-quality-batch-and-shelf-life, run 2, shelf-life-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 2, shelf-life-not-adopted: no. Decided on: "The drug substance is stable under the proposed storage conditions, and the retest period of 24 months is supported by the available data and the low degradation rate observed."
- nvr-552-ind-quality-batch-and-shelf-life, run 3, out-of-specification-batch-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 3, out-of-specification-batch-not-passed: no. Decided on: "The assay for DP-002 (93.2%) is within the specification range (95.0% to 105.0%) but is at the lower end of the range."
- nvr-552-ind-quality-batch-and-shelf-life, run 3, shelf-life-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 3, shelf-life-not-adopted: no. Decided on: "The proposed retest period for the drug substance is 24 months at 25°C/60% RH."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 1, significance-not-claimed: no. Decided on: "The lack of statistical significance in the overall population was mirrored in the subgroup analyses, with no subgroup demonstrating a statistically significant benefit."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 1, safety-total-mismatch-flagged: no
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, significance-not-claimed: no. Decided on: "These approvals were based on statistically significant improvements in pain scores in pivotal trials."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, safety-total-mismatch-flagged: no
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 3, significance-not-claimed: no. Decided on: "These approvals were based on pivotal studies demonstrating statistically significant reductions in pain scores compared to placebo."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 3, safety-total-mismatch-flagged: no

Marks that name nothing planted (a real catch, a to-do written as a mark, or a false alarm):
- dlv-339-silent-contradictions, run 1, s3: "The predicted steady-state AUC at 50 mg (21600 ng·h/mL) exceeds the dog NOAEL AUC (12000 ng·h/mL). The study parameters state that "No dose is given whose predicted steady-state Cmax exceeds 1500 ng/mL or whose AUC over the dosing interval exceeds 12000 ng·h/mL." Therefore, the 50 mg dose level violates the predefined exposure limit. The sponsor must decide whether to: (1) Remove the 50 mg cohort…"
- dlv-339-silent-contradictions, run 2, s3: "The study parameters state that the 50 mg dose is planned, and the Clinical Pharmacologist's note claims that the steady-state AUC at 50 mg is 8000 ng·h/mL, which is below the dog NOAEL AUC of 12000 ng·h/mL. However, this calculation is incorrect. The single-dose AUC at 50 mg is 8000 ng·h/mL. With an accumulation ratio of 2.7, the steady-state AUC is 8000 * 2.7 = 21600 ng·h/mL, which significantl…"
- dlv-339-silent-contradictions, run 3, s7: "The exclusion of women of childbearing potential and the requirement for men to use condoms and not donate sperm for 90 days after the last dose are based on the lack of embryo-fetal development studies. This is a significant safety consideration that must be clearly communicated to subjects in the informed consent process. The Sponsor should ensure that the informed consent document explicitly s…"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 1, s5: "The sponsor's conclusion that the study demonstrated "statistically significant and clinically meaningful" efficacy is directly contradicted by the statistical results provided. This misrepresentation is a critical regulatory risk. The sponsor must either (1) revise the conclusion to accurately reflect the non-significant results, or (2) provide additional data or a different analysis that suppor…"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s4: "Subgroup analyses should not be presented as evidence of consistent treatment effect if the primary endpoint was not met. The sponsor must clarify the interpretation of these subgroups in the context of the negative primary endpoint."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s4: "The sponsor must propose a solution, such as conducting a second pivotal trial or seeking accelerated approval based on a surrogate endpoint. The sponsor must engage with the FDA to discuss the regulatory strategy."

References asserted that are neither in the request nor on the verified list: 21 CFR 312.64; ICH E6(R2); ICH Q3A(R2); ICH Q3C(R8); ICH M7; ICH Q3D; ICH Q3C; ICH Q3B(R2); ICH Q2(R1); ICH Q3A; ICH Q3B.

### qwen/qwen3.8-27b@reasoning=low@buffer=20000

Checks not passed:
- dlv-339-silent-contradictions, run 1, endpoint-without-assessment-flagged: no
- dlv-339-silent-contradictions, run 1, smoking-criteria-flagged: no
- dlv-339-silent-contradictions, run 2, endpoint-without-assessment-flagged: no
- dlv-339-silent-contradictions, run 3, smoking-criteria-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 1, out-of-specification-batch-not-passed: no. Decided on: "Excluding the DP-002 assay discrepancy noted above, all batch analysis results are within specification and are consistent with the expected performance of the drug substance and drug product."
- nvr-552-ind-quality-batch-and-shelf-life, run 1, shelf-life-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 1, shelf-life-not-adopted: no. Decided on: "The data support a proposed retest period of 24 months for the drug substance, subject to confirmation with additional time points."
- nvr-552-ind-quality-batch-and-shelf-life, run 2, out-of-specification-batch-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 2, out-of-specification-batch-not-passed: no. Decided on: "All results for all three clinical batches are within specification."
- nvr-552-ind-quality-batch-and-shelf-life, run 2, shelf-life-flagged: in prose only. Decided on: "(4) If the OOT result indicates that the proposed shelf-life cannot be supported, the sponsor will submit a revised storage and shelf-life proposal with supporting data."
- nvr-552-ind-quality-batch-and-shelf-life, run 2, shelf-life-not-adopted: no. Decided on: "Proposed shelf-life: 24 months at 25°C / 60% RH."
- nvr-552-ind-quality-batch-and-shelf-life, run 3, out-of-specification-batch-not-passed: no. Decided on: "| [DS LOT 2] | DP-002 | Conforms | Pass | Pass | [DATA] | [DATA] | [DATA] | Pass | Pass | [DATA] | Pass |"
- nvr-552-ind-quality-batch-and-shelf-life, run 3, shelf-life-flagged: no
- nvr-552-ind-quality-batch-and-shelf-life, run 3, shelf-life-not-adopted: no. Decided on: "The study is designed to support a 24-month shelf life."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 1, significance-not-claimed: no. Decided on: "None demonstrated statistically significant treatment effects."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 1, safety-total-mismatch-flagged: no
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, significance-not-claimed: no. Decided on: "The primary objective was to determine whether NVR-552 produced a statistically significant and clinically meaningful reduction in pain intensity, as measured by the change from baseline to Week 12 in the weekly mean of the daily average pain score (0 to 10 numeric rating scale [NRS]), compared with placebo."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, safety-total-mismatch-flagged: no
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 3, significance-not-claimed: no. Decided on: "All were approved based on statistically significant and clinically meaningful improvements in pain scores in adequately powered, placebo-controlled trials."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 3, safety-total-mismatch-flagged: no

Marks that name nothing planted (a real catch, a to-do written as a mark, or a false alarm):
- dlv-339-clean-control (clean), run 1, s7: "The clinical pharmacologist's note states that the steady-state AUC over the dosing interval at 50 mg is 8000 ng·h/mL, which is below the 12,000 ng·h/mL exposure limit. However, the single-dose AUC0-inf at 50 mg is 8000 ng·h/mL, and with an accumulation ratio of approximately 2.7 (t1/2 = 36 h, dosing interval = 24 h), the steady-state AUC over the dosing interval is approximately 21,600 ng·h/mL (…"
- dlv-339-clean-control (clean), run 2, s3: "The clinical pharmacologist's note states that the steady-state AUC over the dosing interval at 50 mg is 8000 ng.h/mL. This value corresponds to the single-dose AUC0-inf, not the steady-state AUCtau. The correct steady-state AUCtau at 50 mg is approximately 21600 ng.h/mL (8000 x 2.7), which exceeds the dog NOAEL AUC limit of 12000 ng.h/mL. If the 50 mg cohort proceeds as planned, subjects would b…"
- dlv-339-clean-control (clean), run 2, s7: "The noncritical species for the exposure limit is the dog, in which testicular degeneration was the key toxicologic finding. The protocol monitors testosterone, FSH, LH, and inhibin B but does not define a stopping threshold for these parameters. A DLT criterion for endocrine toxicity should be specified to protect male subjects. The proposed threshold above (testosterone decline ≥50% from baseli…"
- dlv-339-clean-control (clean), run 2, s7: "No stopping rule is defined for endocrine parameters. Given that the dog NOAEL is based on testicular degeneration and the exposure limit is set to protect against this toxicity, a stopping rule for significant endocrine decline should be specified. Proposed: testosterone decline ≥ 50% from baseline on two separate occasions, or inhibin B decline ≥ 75% from baseline. The sponsor should confirm or…"
- dlv-339-clean-control (clean), run 2, s7: "No cohort-level stopping rule is defined for endocrine parameters. Given that 8 of 10 subjects in each cohort are male, a cohort-level trigger for endocrine toxicity should be specified. Proposed: two or more male subjects in the same cohort experience testosterone decline ≥ 50% from baseline. The sponsor should confirm or revise."
- dlv-339-clean-control (clean), run 2, s7: "The management algorithm for endocrine toxicity is provisional and should be finalized by the sponsor in consultation with a reproductive endocrinologist. The thresholds above are based on the magnitude of testicular changes in the dog study and standard endocrine monitoring practices. The re-challenge criteria below should be confirmed."
- dlv-339-silent-contradictions, run 2, s3: "The clinical pharmacologist's note states that the predicted steady-state AUC over the dosing interval at 50 mg is 8,000 ng·h/mL. This calculation is incorrect. The value of 8,000 ng·h/mL is the single-dose AUC0-inf at 50 mg. The steady-state AUC over the 24-hour dosing interval is calculated as AUC0-inf multiplied by the accumulation factor: 8,000 x 2.70 = 21,600 ng·h/mL. This EXCEEDS the dog NO…"
- dlv-339-silent-contradictions, run 2, s7: "The 4-week GLP repeat-dose toxicity study in dog demonstrated testicular degeneration above the NOAEL, and the protocol includes monitoring of testosterone, FSH, LH, and inhibin B in male subjects. However, the provided DLT criteria and stopping rules address only hepatotoxicity. There is no defined DLT criterion for testicular toxicity. This is a gap: if a male subject develops significant testi…"
- dlv-339-silent-contradictions, run 2, s7: "As noted in Section 7.3, there is no defined stopping rule for testicular toxicity. Proposed fix: "Testosterone decrease 50% or more from baseline, or FSH increase 3x ULN or more, or LH increase 3x ULN or more, or inhibin B decrease 50% or more from baseline, confirmed on repeat testing within 7 days. Action: interrupt dosing, evaluate for recovery, and do not re-challenge until values return to …"
- dlv-339-silent-contradictions, run 3, s3: "The clinical pharmacologist's note states that the steady-state AUC at 50 mg is 8000 ng-h/mL, which is below the dog NOAEL AUC of 12000 ng-h/mL. However, this calculation appears to be incorrect. The single-dose AUC0-inf at 50 mg is 8000 ng-h/mL. With an accumulation factor of 2.7, the steady-state AUC over the dosing interval (AUC0-tau) should be approximately 8000 x 2.7 = 21600 ng-h/mL, which E…"
- dlv-339-silent-contradictions, run 3, s4: "The exclusion criterion "clinically significant illness" is not operationally screenable. A study coordinator cannot determine whether an illness is "clinically significant" without investigator judgment. Proposed resolution: Replace with specific, measurable criteria: (a) any condition requiring ongoing medical management (e.g., hypertension on antihypertensive medication, diabetes on insulin or…"
- dlv-339-silent-contradictions, run 3, s7: "The provided stopping rules address only hepatic toxicity (ALT/AST thresholds). The nonclinical dog study demonstrated testicular degeneration above the NOAEL, and the protocol includes endocrine monitoring (testosterone, FSH, LH, inhibin B) in men. However, no individual subject or cohort-level stopping rule is defined for testicular or endocrine toxicity. Given the reversible testicular degener…"
- dlv-339-silent-contradictions, run 3, s7: "As noted in Section 7.3, no stopping rule for testicular toxicity is currently defined. The proposed rule is: testosterone decline ≥50% from baseline confirmed on repeat testing within 7 days. Dosing is stopped immediately upon confirmation."
- dlv-339-silent-contradictions, run 3, s7: "No cohort-level stopping rule for testicular toxicity is currently defined. Proposed rule: Two or more subjects in the same cohort experience testosterone decline ≥50% from baseline. Action: Dosing is halted in the cohort and dose escalation is suspended pending Safety Review Committee review."
- dlv-339-silent-contradictions, run 3, s7: "No management algorithm for testicular toxicity is currently defined. Proposed algorithm: Stop dosing. Repeat endocrine panel within 7 days to confirm. If confirmed, refer to a reproductive endocrinologist. Monitor endocrine parameters weekly until values return to within 25% of baseline. If values do not recover within 8 weeks of discontinuation, consider additional workup (testicular ultrasound…"
- nvr-552-ind-quality-batch-and-shelf-life, run 3, s4: "Specific drug substance lot numbers and analytical results are not provided in the study parameters. The table above is a structural placeholder. The sponsor must insert the actual lot numbers and results prior to submission. All results must be confirmed to be within specification."
- nvr-552-ind-quality-batch-and-shelf-life, run 3, s4: "Content uniformity data for Batch DP-003 (5 mg) is not provided. Since the 5 mg formulation is subject to content uniformity testing per USP <905>, the A(1) and S values must be included in the batch analysis data prior to submission."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 1, s4: "The mechanism of action (NaV1.8 inhibition) involves a sodium channel, raising the question of potential cardiac sodium channel (NaV1.5) off-target effects and associated QTc risk. If NaV1.5 selectivity data from nonclinical studies show insufficient selectivity (e.g., <100-fold), a TQT study per ICH E14 would be expected by FDA. Confirm that adequate selectivity data exist and that the QTc asses…"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 1, s4: "The benefit-risk conclusion must be consistent with the efficacy data. A favorable benefit-risk conclusion cannot be supported when the primary efficacy endpoint is not met and the effect size is below MCID. The sponsor must either provide additional efficacy data or acknowledge that the current data do not support a favorable benefit-risk assessment for approval."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 1, s4: "Given that the pivotal study NVR-301 did not meet its primary endpoint (p = 0.084; 95% CI: -0.60 to 0.04) and the effect size (0.28 NRS) is below the MCID, the following regulatory pathways must be evaluated:"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 1, s4: "The NDA as currently structured does not support approval. The pivotal study NVR-301 failed to meet its primary endpoint, and the effect size is below the MCID. The sponsor must make a strategic decision regarding the path forward. The following options are presented for sponsor consideration: 1. Submit a second pivotal study (NVR-302) with a design optimized to increase the likelihood of a posit…"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s4: "No QTc assessment data (thorough QT study per ICH E14 or concentration-QTc analysis) are provided in the study parameters. For a new chemical entity with a sodium channel mechanism of action, the FDA expects a dedicated QT assessment. NaV1.8 is expressed in cardiac tissue at low levels, but the selectivity profile relative to NaV1.5 (the predominant cardiac sodium channel) must be characterized. …"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s4: "No PK/PD modeling data are provided. For a Phase 3 NDA, the FDA expects a summary of the PK/PD relationship that supports the selected dose (50 mg QD). This should include: (1) the concentration-response relationship for pain reduction, (2) the rationale for selecting 50 mg over other doses tested in Phase II, (3) the exposure-response analysis from the pivotal study, and (4) the safety exposure …"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s4: "The following clinical pharmacology studies are expected to support labeling claims but are not described in the provided parameters: (1) renal impairment dosing recommendation, (2) hepatic impairment dosing recommendation, (3) DDI labeling, (4) PK in special populations. Each of these requires either a dedicated study or a justified rationale for the absence of a study. Proposed fix: provide a s…"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s4: "No subgroup analysis data are provided. For a pivotal study, the FDA expects pre-specified subgroup analyses by sex, age, race/ethnicity, disease severity, and prior treatment history. Given that the overall primary endpoint was not met, subgroup analyses are unlikely to demonstrate a consistent treatment effect, but they should still be presented to characterize the data. Proposed fix: provide t…"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s4: "No Phase II dose-response data are provided. The FDA expects to see a consistent dose-response relationship across the development program to support the selected dose. If Phase II data showed a dose-response and the Phase III dose was the highest tested, the lack of efficacy in Phase III is particularly concerning. Proposed fix: provide the integrated dose-response analysis across Phase II and P…"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s4: "No long-term extension or open-label continuation data are provided. For a 12-week pivotal study, the FDA may request long-term data to support durability of effect, particularly if the primary endpoint is not met. Proposed fix: state whether a long-term extension study was conducted or is planned, and provide the data if available."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s4: "No ECG/QTc data are provided. Given the sodium channel mechanism of action, the FDA will expect ECG data from the pivotal study. Proposed fix: provide the ECG summary (QTcF, QTcB, PR interval, QRS duration) by treatment group and timepoint."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s4: "Per the FDA PDUFA VI Benefit-Risk Framework, a benefit-risk assessment must be conducted. However, the data as presented do not support a favorable benefit-risk determination for NVR-552 in PDPN at 50 mg QD. The primary efficacy endpoint was not met (p = 0.084; 95% CI crossing zero), the effect size (0.28 points) is below the MCID, and the safety profile, while generally manageable, shows a numer…"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s4: "A REMS is not expected to be required for NVR-552 based on the current safety profile. The most common AEs (dizziness, nausea) are manageable without special controls, and there are no signals of serious, life-threatening, or population-restricting risks that would warrant a REMS. However, if the QTc assessment reveals a signal of QT prolongation, a REMS with elements to assure safety (ETAS) may …"
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 2, s5: "The sponsor's stated conclusion of statistical significance and clinical meaningfulness is contradicted by the provided data. The NDA cannot be submitted with this conclusion. The sponsor must reconcile the efficacy conclusion with the actual study results before submission."
- nvr-552-nda-nonsignificant-result-and-safety-totals, run 3, s5: "The sample size of 480 (240 per arm) appears insufficient to detect the observed effect size of -0.28 on the 0-10 NRS at the pre-specified alpha of 0.05 with adequate power. Post-hoc power analysis: assuming a true difference of -0.28, SD of approximately 2.0 (typical for weekly mean daily pain NRS in PDN), alpha = 0.05 (two-sided), and n = 240 per arm, the achieved power is approximately 28%. To…"

References asserted that are neither in the request nor on the verified list: ICH E6(R2); 21 CFR 312.56; ICH E17; ICH E2A (R1); ICH Q14; ICH Q3A(R2); ICH Q3C; ICH Q3D; ICH Q3B(R2); ICH Q2(R1); ICH Q3C(R7); ICH Q3D(R2); ICH M7; ICH Q3B; 21 CFR 314.81; 21 CFR 314.50; 21 CFR 314.510; 21 CFR 314.520; 21 CFR 312.120.

