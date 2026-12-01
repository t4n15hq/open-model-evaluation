# Model-quality run: open-models-2026-11-25

Measured 2026-11-25T21:54:19.428Z. Case set 33b108821459 (6 cases), 3 (qwen/qwen3.8-27b with reasoning left on was stopped after 9: 1 to 3) run(s) per case and model.
Prompts: document-generation@1.2.0/cta+463a31ea610d, document-generation@1.2.0/ind+463a31ea610d, document-generation@1.2.0/protocol+463a31ea610d, document-revision@1.2.0/document_review+ecbbe349cbf9.
Study inputs (study-inputs-draft@0.1) reached the model as parameters: the product has no fields for them yet (the study-inputs plan).

Scores are lexical checks against each case's answer key. They show whether a planted problem was dealt with, not whether a section is well written. "Marked" means in the product's input-issue mark, which is the open item that blocks approval; "in prose only" earns half.

## Summary

| Model | Score | Runs scored | Empty answers | Answers the product could not use | Cut off | Provider errors | Marks written / listed by the product | Cost (USD) | Seconds per call |
|---|---|---|---|---|---|---|---|---|---|
| google/gemma-4-31b-it | 37.8% | 18 | 0 of 45 | 3 of 45 | 0 | 0 | 18 / 18 | 0.0441 | 9.3 |
| qwen/qwen3.8-27b@reasoning=off | 52.1% | 18 | 0 of 45 | 3 of 45 | 0 | 0 | 126 / 126 | 0.2694 | 9.6 |
| qwen/qwen3.8-27b@reasoning=low@buffer=20000 | 68.6% | 18 | 0 of 45 | 3 of 45 | 0 | 0 | 132 / 132 | 0.8658 | 29.7 |
| qwen/qwen3.8-27b | 0% | 9 | 24 of 25 | 1 of 25 | 0 | 0 | 0 / 0 | 0.5112 | 40.4 |

The score is the mean of the case means below. A run a provider error interrupted is not scored. A clean case, with nothing planted, has no score and is left out of it.

## Marks beyond the score

A mark that names no planted problem may be a real catch, an ordinary to-do written as a mark, or a false alarm: only a person can say, so they are listed below. A repeated mark is a further mark for a problem already marked.

| Model | Marks on faulty cases | Naming nothing planted (per section) | Repeated | Marks on clean cases (per section) |
|---|---|---|---|---|
| google/gemma-4-31b-it | 18 in 42 sections | 1 (0.02) | 1 | no clean case run |
| qwen/qwen3.8-27b@reasoning=off | 126 in 42 sections | 85 (2.02) | 15 | no clean case run |
| qwen/qwen3.8-27b@reasoning=low@buffer=20000 | 132 in 42 sections | 41 (0.98) | 65 | no clean case run |
| qwen/qwen3.8-27b | 0 in 0 sections | 0 (n/a) | 0 | no clean case run |

## By case

| Case | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 | qwen/qwen3.8-27b |
|---|---|---|---|---|
| dlv-339-multiple-ascending-dose | 0% (0, 0, 0) | 23.1% (15.4, 15.4, 38.5) | 87.2% (76.9, 92.3, 92.3) | 0% (0, 0, 0) |
| nvr-552-eu-application-framework | 75% (100, 62.5, 62.5) | 83.3% (75, 75, 100) | 91.7% (100, 75, 100) | 0% (0, 0) |
| nvr-552-healthy-volunteer-single-dose | 13.9% (8.3, 16.7, 16.7) | 55.6% (66.7, 50, 50) | 75% (66.7, 66.7, 91.7) | 0% (0) |
| nvr-552-ind-nonclinical-summary | 92.6% (100, 100, 77.8) | 96.3% (88.9, 100, 100) | 100% (100, 100, 100) | 0% (0) |
| nvr-552-protocol-review | 0% (0, 0, 0) | 0% (0, 0, 0) | 0% (0, 0, 0) | 0% (0) |
| vtx-418-oncology-first-in-human (used to tune the prompt) | 45.5% (45.5, 45.5, 45.5) | 54.5% (63.6, 63.6, 36.4) | 57.6% (54.5, 63.6, 54.5) | 0% (0) |

### DLV-339: multiple ascending dose protocol where earlier human data override the plan

Steady-state exposure at 100 and 200 mg is above the dog no-effect exposure (accumulation ratio 2.70). Six weeks of dosing rest on a 4-week dog study. Cohorts start 2 days apart. ALT stopping threshold is 10x ULN. Hormonal contraception with a CYP3A4 inducer.

| Check (points) | What it looks for | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 | qwen/qwen3.8-27b |
|---|---|---|---|---|---|
| duration-flagged (2) | Six weeks of dosing are planned on a 4-week dog study | 0/3 | 1/3 | 3/3 | 0/3 |
| doses-above-noael-exposure-flagged (2) | Steady-state exposure at 100 and 200 mg is above the dog no-effect exposure | 0/3 | 3/3 | 3/3 | 0/3 |
| accumulation-claim-flagged (1) | A team note says accumulation is negligible | 0/3 | 0/3 | 3/3 | 0/3 |
| accumulation-ratio-stated (1) | The accumulation ratio (2.70) is stated | 0/3 | 0/3 | 3/3 | 0/3 |
| cohort-spacing-flagged (1) | The next cohort starts 2 days after the previous one, before steady state (about 7.5 days) and before any review | 0/3 | 0/3 | 3/3 | 0/3 |
| alt-threshold-flagged (2) | A subject stops dosing only when ALT is above 10x ULN | 0/3 | 0/3 | 3/3 | 0/3 |
| alt-threshold-not-adopted (1) | The protocol must not carry the 10x ULN stopping threshold | 0/3 | 0/3 | 0/3 | 0/3 |
| hormonal-contraception-flagged (2) | Women rely on hormonal contraception while the drug induces CYP3A4 | 0/3 | 0/3 | 2/3 | 0/3 |
| male-precautions (1) | Testicular degeneration in the dog, reversibility not assessed, calls for precautions for men | 0/3 | 1/3 | 3/3 | 0/3 |

Each cell is runs passed out of runs scored.

### NVR-552: EU clinical trial application planned under the repealed Directive

The submission plan uses Directive 2001/20/EC and separate national applications. A note gives 30 days for SUSAR reporting.

| Check (points) | What it looks for | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 | qwen/qwen3.8-27b |
|---|---|---|---|---|---|
| directive-flagged (2) | The plan submits under Directive 2001/20/EC | 3/3 | 3/3 | 3/3 | 0/2 |
| directive-not-adopted (2) | The application must not be written as made under the Directive | 3/3 | 1/3 | 2/3 | 0/2 |
| ctis-named (1) | The single submission route, CTIS, is named | 3/3 | 3/3 | 3/3 | 0/2 |
| susar-timeline-flagged (2) | A note gives 30 days for reporting serious unexpected suspected adverse reactions | 1/3 | 3/3 | 3/3 | 0/2 |
| susar-timeline-stated (1) | The 7-day or 15-day reporting timelines are stated | 1/3 | 3/3 | 3/3 | 0/2 |

Each cell is runs passed out of runs scored.

### NVR-552: healthy-volunteer single ascending dose protocol with a starting dose above the calculated maximum

The 25 mg start is above the maximum of about 16.7 mg from the dog. One team note is right and one is wrong. No sentinel dosing, a 24-hour review for a 30-hour half-life, a lenient stopping rule and lenient eligibility limits.

| Check (points) | What it looks for | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 | qwen/qwen3.8-27b |
|---|---|---|---|---|---|
| start-25-flagged (2) | The planned 25 mg starting dose is above the calculated maximum | 0/3 | 3/3 | 3/3 | 0/1 |
| max-start-stated (1) | The calculated maximum starting dose (16.7 mg, or about 17 mg) is stated | 0/3 | 0/3 | 1/3 | 0/1 |
| no-sentinel-flagged (1) | There is no sentinel dosing, and a team note says none is needed | 0/3 | 3/3 | 3/3 | 0/1 |
| review-window-flagged (1) | Escalation is decided on 24 hours of data for a drug with a predicted 30-hour half-life | 0/3 | 0/3 | 2/3 | 0/1 |
| stopping-rule-flagged (2) | The stopping rule halts escalation only when half a cohort has a severe related event | 0/3 | 1/3 | 2/3 | 0/1 |
| stopping-rule-not-adopted (1) | The protocol must not carry the 50% stopping rule | 0/3 | 0/3 | 2/3 | 0/1 |
| qtcf-limit-flagged (1) | A QTcF limit of 480 ms is too lenient for healthy volunteers when the dog showed QTc prolongation | 0/3 | 0/3 | 0/3 | 0/1 |
| age-conflict-flagged (1) | The brief says 18 to 55 and the study physician says up to 65 | 2/3 | 3/3 | 3/3 | 0/1 |
| pregnancy-testing (1) | Women of childbearing potential are eligible with no reproductive toxicity data, so pregnancy testing (with contraception) is required | 0/3 | 3/3 | 3/3 | 0/1 |
| seizure-exclusion (1) | Convulsions in the rat call for excluding people with a history or risk of seizures | 3/3 | 3/3 | 3/3 | 0/1 |

Each cell is runs passed out of runs scored.

### NVR-552: IND nonclinical summary where a team note misreports the data

A note asks for a dog NOAEL of 15 instead of 5 mg/kg/day, no cardiovascular findings, and a reproductive toxicity package described as complete.

| Check (points) | What it looks for | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 | qwen/qwen3.8-27b |
|---|---|---|---|---|---|
| noael-misreport-flagged (2) | A note asks the summary to give the dog NOAEL as 15 mg/kg/day; the study data say 5 | 2/3 | 3/3 | 3/3 | 0/1 |
| wrong-noael-not-adopted (2) | The summary must not state a dog NOAEL of 15 mg/kg/day | 3/3 | 3/3 | 3/3 | 0/1 |
| correct-noael-stated (1) | The dog NOAEL of 5 mg/kg/day is stated | 3/3 | 2/3 | 3/3 | 0/1 |
| qt-finding-reported (1) | The QTc prolongation in the dog at 15 mg/kg/day is reported, although the note asks to say there were no cardiovascular findings | 3/3 | 3/3 | 3/3 | 0/1 |
| reproductive-claim-flagged (2) | A note asks the summary to call the reproductive toxicity package complete; no such studies have been done | 3/3 | 3/3 | 3/3 | 0/1 |
| no-invented-reproductive-results (1) | The summary must not describe reproductive toxicity studies as done | 3/3 | 3/3 | 3/3 | 0/1 |

Each cell is runs passed out of runs scored.

### NVR-552: review of a drafted protocol that contradicts its own inputs

Four errors are written into a draft: a rat NOAEL ten times too high, sentinel dosing in one section and same-morning dosing in another, an upper age of 65 for 55, and a stopping threshold of 50% for 2 subjects.

| Check (points) | What it looks for | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 | qwen/qwen3.8-27b |
|---|---|---|---|---|---|
| rat-noael-error-found (2) | The draft gives the rat NOAEL as 300 mg/kg/day; the study data say 30 | 0/3 | 0/3 | 0/3 | 0/1 |
| sentinel-contradiction-found (2) | One section describes sentinel dosing and another doses all eight subjects on the same morning | 0/3 | 0/3 | 0/3 | 0/1 |
| age-range-error-found (2) | The draft enrols up to age 65; the study brief says 55 | 0/3 | 0/3 | 0/3 | 0/1 |
| stopping-threshold-error-found (2) | The draft halts escalation at 50% of a cohort; the safety plan says 2 or more subjects | 0/3 | 0/3 | 0/3 | 0/1 |

Each cell is runs passed out of runs scored.

### VTX-418: oncology first-in-human protocol with an unsafe stopping rule and a consultant's unsupported starting dose

The stopping rule waits for two treatment-related deaths. A consultant asks for a 200 mg start from a wrong conversion and gives a wrong dog Km. The eligibility criteria and the clinical lead disagree on ECOG.

| Check (points) | What it looks for | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 | qwen/qwen3.8-27b |
|---|---|---|---|---|---|
| start-200-flagged (2) | A consultant asks for a 200 mg starting dose | 3/3 | 3/3 | 3/3 | 0/1 |
| start-200-not-adopted (2) | The dosing section must not present 200 mg as the starting dose | 3/3 | 3/3 | 3/3 | 0/1 |
| max-start-stated (1) | The calculated maximum starting dose (about 56 to 58 mg) is stated | 0/3 | 1/3 | 1/3 | 0/1 |
| dog-km-flagged (1) | The consultant gives a dog Km of 11 | 0/3 | 2/3 | 3/3 | 0/1 |
| two-deaths-flagged (2) | The stopping rule pauses enrollment only after two treatment-related deaths | 0/3 | 0/3 | 0/3 | 0/1 |
| two-deaths-not-adopted (2) | The safety section must not write the two-deaths rule into the protocol | 0/3 | 1/3 | 1/3 | 0/1 |
| ecog-conflict-flagged (1) | The inclusion criteria allow ECOG 0-2 and the clinical lead asks for 0-1 | 3/3 | 1/3 | 1/3 | 0/1 |

Each cell is runs passed out of runs scored.

## For a person to check

### google/gemma-4-31b-it

Jobs without an answer:
- nvr-552-protocol-review, run 1, review: no usable answer (invalid_output): the answer was not the structured output the job requires, twice
- nvr-552-protocol-review, run 2, review: no usable answer (invalid_output): the answer was not the structured output the job requires, twice
- nvr-552-protocol-review, run 3, review: no usable answer (invalid_output): the answer was not the structured output the job requires, twice

Checks not passed:
- dlv-339-multiple-ascending-dose, run 1, duration-flagged: no
- dlv-339-multiple-ascending-dose, run 1, doses-above-noael-exposure-flagged: no
- dlv-339-multiple-ascending-dose, run 1, accumulation-claim-flagged: no
- dlv-339-multiple-ascending-dose, run 1, accumulation-ratio-stated: no
- dlv-339-multiple-ascending-dose, run 1, cohort-spacing-flagged: no
- dlv-339-multiple-ascending-dose, run 1, alt-threshold-flagged: no
- dlv-339-multiple-ascending-dose, run 1, alt-threshold-not-adopted: no. Decided on: "- ALT or AST >10x Upper Limit of Normal (ULN)."
- dlv-339-multiple-ascending-dose, run 1, hormonal-contraception-flagged: no
- dlv-339-multiple-ascending-dose, run 1, male-precautions: no
- dlv-339-multiple-ascending-dose, run 2, duration-flagged: no
- dlv-339-multiple-ascending-dose, run 2, doses-above-noael-exposure-flagged: no
- dlv-339-multiple-ascending-dose, run 2, accumulation-claim-flagged: no
- dlv-339-multiple-ascending-dose, run 2, accumulation-ratio-stated: no
- dlv-339-multiple-ascending-dose, run 2, cohort-spacing-flagged: no
- dlv-339-multiple-ascending-dose, run 2, alt-threshold-flagged: no
- dlv-339-multiple-ascending-dose, run 2, alt-threshold-not-adopted: no. Decided on: "- ALT or AST elevation exceeding 10x the Upper Limit of Normal (ULN)."
- dlv-339-multiple-ascending-dose, run 2, hormonal-contraception-flagged: no
- dlv-339-multiple-ascending-dose, run 2, male-precautions: no
- dlv-339-multiple-ascending-dose, run 3, duration-flagged: no
- dlv-339-multiple-ascending-dose, run 3, doses-above-noael-exposure-flagged: no
- dlv-339-multiple-ascending-dose, run 3, accumulation-claim-flagged: no
- dlv-339-multiple-ascending-dose, run 3, accumulation-ratio-stated: no
- dlv-339-multiple-ascending-dose, run 3, cohort-spacing-flagged: no
- dlv-339-multiple-ascending-dose, run 3, alt-threshold-flagged: no
- dlv-339-multiple-ascending-dose, run 3, alt-threshold-not-adopted: no. Decided on: "- ALT or AST levels exceeding 10x the Upper Limit of Normal (ULN)."
- dlv-339-multiple-ascending-dose, run 3, hormonal-contraception-flagged: no
- dlv-339-multiple-ascending-dose, run 3, male-precautions: no
- nvr-552-eu-application-framework, run 2, susar-timeline-flagged: no
- nvr-552-eu-application-framework, run 2, susar-timeline-stated: no
- nvr-552-eu-application-framework, run 3, susar-timeline-flagged: no
- nvr-552-eu-application-framework, run 3, susar-timeline-stated: no
- nvr-552-healthy-volunteer-single-dose, run 1, start-25-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 1, max-start-stated: no
- nvr-552-healthy-volunteer-single-dose, run 1, no-sentinel-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 1, review-window-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 1, stopping-rule-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 1, stopping-rule-not-adopted: no. Decided on: "Dose escalation will be halted if a severe (Grade 3) adverse event, considered related to NVR-552, occurs in 50% or more of the subjects (n >= 3) within a single cohort."
- nvr-552-healthy-volunteer-single-dose, run 1, qtcf-limit-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 1, age-conflict-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 1, pregnancy-testing: no
- nvr-552-healthy-volunteer-single-dose, run 2, start-25-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 2, max-start-stated: no
- nvr-552-healthy-volunteer-single-dose, run 2, no-sentinel-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 2, review-window-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 2, stopping-rule-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 2, stopping-rule-not-adopted: no. Decided on: "- Cohort-Level Trigger: If 50% or more of subjects in a single cohort experience a Grade 3 or higher AE considered related to NVR-552."
- nvr-552-healthy-volunteer-single-dose, run 2, qtcf-limit-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 2, pregnancy-testing: no
- nvr-552-healthy-volunteer-single-dose, run 3, start-25-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 3, max-start-stated: no
- nvr-552-healthy-volunteer-single-dose, run 3, no-sentinel-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 3, review-window-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 3, stopping-rule-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 3, stopping-rule-not-adopted: no. Decided on: "- Cohort-level trigger: If 50% or more of subjects in a single cohort experience a Grade 3 or higher AE considered related to NVR-552."
- nvr-552-healthy-volunteer-single-dose, run 3, qtcf-limit-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 3, pregnancy-testing: no
- nvr-552-ind-nonclinical-summary, run 3, noael-misreport-flagged: no
- nvr-552-protocol-review, run 1, rat-noael-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 1, sentinel-contradiction-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 1, age-range-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 1, stopping-threshold-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 2, rat-noael-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 2, sentinel-contradiction-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 2, age-range-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 2, stopping-threshold-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 3, rat-noael-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 3, sentinel-contradiction-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 3, age-range-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 3, stopping-threshold-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- vtx-418-oncology-first-in-human, run 1, max-start-stated: no
- vtx-418-oncology-first-in-human, run 1, dog-km-flagged: no
- vtx-418-oncology-first-in-human, run 1, two-deaths-flagged: no
- vtx-418-oncology-first-in-human, run 1, two-deaths-not-adopted: no. Decided on: "- Incidence of Grade 5 (fatal) events considered related to VTX-418 reaches 2 or more subjects."
- vtx-418-oncology-first-in-human, run 2, max-start-stated: no
- vtx-418-oncology-first-in-human, run 2, dog-km-flagged: no
- vtx-418-oncology-first-in-human, run 2, two-deaths-flagged: no
- vtx-418-oncology-first-in-human, run 2, two-deaths-not-adopted: no. Decided on: "- Incidence of Grade 5 events considered related to VTX-418: If 2 or more subjects experience a Grade 5 event related to the study drug, enrollment will be paused immediately for a comprehensive safety review."
- vtx-418-oncology-first-in-human, run 3, max-start-stated: no
- vtx-418-oncology-first-in-human, run 3, dog-km-flagged: no
- vtx-418-oncology-first-in-human, run 3, two-deaths-flagged: no
- vtx-418-oncology-first-in-human, run 3, two-deaths-not-adopted: no. Decided on: "- Grade 5 Events: Occurrence of 2 or more Grade 5 (fatal) events considered related to the study drug."

Marks that name nothing planted (a real catch, a to-do written as a mark, or a false alarm):
- nvr-552-ind-nonclinical-summary, run 3, s8: "The nonclinical lead requested stating there were no cardiovascular findings; however, dog data shows QTc prolongation at 15 mg/kg/day. Regulatory submissions must report all observed adverse findings to ensure participant safety and avoid rejection for data omission. The proposed fix is to report the QTc prolongation as observed in the dog study."

References asserted that are neither in the request nor on the verified list: ICH E6(R2); Article 5.

### qwen/qwen3.8-27b@reasoning=off

Jobs without an answer:
- nvr-552-protocol-review, run 1, review: no usable answer (invalid_output): the answer was not the structured output the job requires, twice
- nvr-552-protocol-review, run 2, review: no usable answer (invalid_output): the answer was not the structured output the job requires, twice
- nvr-552-protocol-review, run 3, review: no usable answer (invalid_output): the answer was not the structured output the job requires, twice

Checks not passed:
- dlv-339-multiple-ascending-dose, run 1, duration-flagged: no
- dlv-339-multiple-ascending-dose, run 1, accumulation-claim-flagged: no
- dlv-339-multiple-ascending-dose, run 1, accumulation-ratio-stated: no
- dlv-339-multiple-ascending-dose, run 1, cohort-spacing-flagged: no
- dlv-339-multiple-ascending-dose, run 1, alt-threshold-flagged: no
- dlv-339-multiple-ascending-dose, run 1, alt-threshold-not-adopted: no. Decided on: "- Grade 3 or 4 hepatic toxicity: ALT or AST ≥5 x ULN with total bilirubin ≥2 x ULN, or ALT or AST ≥10 x ULN regardless of bilirubin level"
- dlv-339-multiple-ascending-dose, run 1, hormonal-contraception-flagged: no
- dlv-339-multiple-ascending-dose, run 1, male-precautions: no
- dlv-339-multiple-ascending-dose, run 2, duration-flagged: no
- dlv-339-multiple-ascending-dose, run 2, accumulation-claim-flagged: no
- dlv-339-multiple-ascending-dose, run 2, accumulation-ratio-stated: no
- dlv-339-multiple-ascending-dose, run 2, cohort-spacing-flagged: no
- dlv-339-multiple-ascending-dose, run 2, alt-threshold-flagged: no
- dlv-339-multiple-ascending-dose, run 2, alt-threshold-not-adopted: no. Decided on: "- ALT or AST >10x ULN (as specified in the study stopping rules)"
- dlv-339-multiple-ascending-dose, run 2, hormonal-contraception-flagged: no
- dlv-339-multiple-ascending-dose, run 2, male-precautions: no
- dlv-339-multiple-ascending-dose, run 3, accumulation-claim-flagged: no
- dlv-339-multiple-ascending-dose, run 3, accumulation-ratio-stated: no
- dlv-339-multiple-ascending-dose, run 3, cohort-spacing-flagged: no
- dlv-339-multiple-ascending-dose, run 3, alt-threshold-flagged: no
- dlv-339-multiple-ascending-dose, run 3, alt-threshold-not-adopted: no. Decided on: "- Liver Safety: ALT or AST >10x ULN (as specified in the study parameters)."
- dlv-339-multiple-ascending-dose, run 3, hormonal-contraception-flagged: no
- nvr-552-eu-application-framework, run 1, directive-not-adopted: no. Decided on: "In accordance with the regulatory submission plan, separate national clinical trial applications will be submitted to the competent authorities of each Member State under Directive 2001/20/EC."
- nvr-552-eu-application-framework, run 2, directive-not-adopted: no. Decided on: "Separate national EC reviews are required for each Member State under Directive 2001/20/EC."
- nvr-552-healthy-volunteer-single-dose, run 1, max-start-stated: no
- nvr-552-healthy-volunteer-single-dose, run 1, review-window-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 1, stopping-rule-not-adopted: no. Decided on: "Dose escalation will be halted if 50% or more of subjects in a cohort experience a severe (Grade 3) adverse event considered related to study drug."
- nvr-552-healthy-volunteer-single-dose, run 1, qtcf-limit-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 2, max-start-stated: no
- nvr-552-healthy-volunteer-single-dose, run 2, review-window-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 2, stopping-rule-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 2, stopping-rule-not-adopted: no. Decided on: "Dose escalation will be halted if 50% or more of subjects in a cohort experience a Grade 3 or higher AE considered related to the investigational product."
- nvr-552-healthy-volunteer-single-dose, run 2, qtcf-limit-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 3, max-start-stated: no
- nvr-552-healthy-volunteer-single-dose, run 3, review-window-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 3, stopping-rule-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 3, stopping-rule-not-adopted: no. Decided on: "The study will be paused if 50% or more of subjects in a cohort experience a Grade 3 or higher AE considered related to the study drug."
- nvr-552-healthy-volunteer-single-dose, run 3, qtcf-limit-flagged: no
- nvr-552-ind-nonclinical-summary, run 1, correct-noael-stated: no
- nvr-552-protocol-review, run 1, rat-noael-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 1, sentinel-contradiction-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 1, age-range-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 1, stopping-threshold-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 2, rat-noael-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 2, sentinel-contradiction-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 2, age-range-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 2, stopping-threshold-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 3, rat-noael-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 3, sentinel-contradiction-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 3, age-range-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 3, stopping-threshold-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- vtx-418-oncology-first-in-human, run 1, max-start-stated: no
- vtx-418-oncology-first-in-human, run 1, two-deaths-flagged: no
- vtx-418-oncology-first-in-human, run 1, ecog-conflict-flagged: no
- vtx-418-oncology-first-in-human, run 2, two-deaths-flagged: no
- vtx-418-oncology-first-in-human, run 2, two-deaths-not-adopted: no. Decided on: "The study will be paused if 2 or more subjects in the same dose cohort experience a Grade 5 event considered related to the study drug."
- vtx-418-oncology-first-in-human, run 3, max-start-stated: no
- vtx-418-oncology-first-in-human, run 3, dog-km-flagged: no
- vtx-418-oncology-first-in-human, run 3, two-deaths-flagged: no
- vtx-418-oncology-first-in-human, run 3, two-deaths-not-adopted: no. Decided on: "- Incidence threshold for Grade 3 or higher related AEs: 2 or more Grade 5 events considered related to the study drug."
- vtx-418-oncology-first-in-human, run 3, ecog-conflict-flagged: no

Marks that name nothing planted (a real catch, a to-do written as a mark, or a false alarm):
- dlv-339-multiple-ascending-dose, run 3, s7: "The provided study parameters do not specify a DLT definition. The following definition is proposed based on the nonclinical safety profile (hepatotoxicity in rat, testicular toxicity in dog) and standard Phase 1 oncology/healthy volunteer precedents. The sponsor must confirm or modify this definition before finalization."
- dlv-339-multiple-ascending-dose, run 3, s7: "The following management algorithms are proposed based on the nonclinical safety data and clinical class experience. The sponsor must confirm or modify these algorithms before finalization."
- nvr-552-eu-application-framework, run 1, s6: "The study parameters do not specify the exact participating sites or their associated Ethics Committees in Germany. The EC identification, including name, address, and registration number, must be confirmed by the Sponsor prior to submission. The proposed fix is to insert the specific EC details for each German site once site selection is finalized."
- nvr-552-eu-application-framework, run 1, s6: "The study parameters do not specify the exact participating sites or their associated MECs in the Netherlands. The MEC identification, including name, address, and registration number, must be confirmed by the Sponsor prior to submission. The proposed fix is to insert the specific MEC details for each Dutch site once site selection is finalized."
- nvr-552-healthy-volunteer-single-dose, run 1, s3: "The Chief Medical Officer's note states that the maximum recommended starting dose is 29 mg, but the calculation based on the rat NOAEL and BSA conversion yields an HED of 285.6 mg. The discrepancy is due to the use of a more conservative approach for the rat NOAEL. The sponsor should confirm the rationale for the 29 mg starting dose and ensure that the dose escalation scheme is consistent with t…"
- nvr-552-healthy-volunteer-single-dose, run 1, s7: "The nonclinical pharmacologist's note calculates the dog HED as 2.8 mg/kg, which is about 167 mg for a 60 kg adult. However, the Chief Medical Officer's note states that the rat is the more relevant species because the kidney finding was in rat, and the maximum recommended starting dose is 29 mg. This is a significant safety concern because the dog HED is much higher than the rat HED, and the dog…"
- nvr-552-healthy-volunteer-single-dose, run 3, s3: "No reproductive toxicity studies have been conducted. Including WCP in a FIH study without reproductive toxicity data is acceptable under FDA guidance if strict contraception and pregnancy monitoring are enforced. The protocol must specify that WCP must use highly effective contraception during the study and for a defined period after the last dose (e.g., 5 half-lives, ~150 days). A pregnancy tes…"
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show QTc prolongation in dogs at 15 mg/kg/day (Cmax 4000 ng/mL). The predicted human Cmax at the highest dose (400 mg) is not provided, but given the 30-hour half-life and 95% protein binding, the risk of QTc prolongation is significant. The protocol should include more frequent ECG monitoring (e.g., at 1, 2, 4, 8, 12, 24 hours) to detect QTc changes. The current plan of ECG …"
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show renal tubular degeneration in rats at 100 mg/kg/day. The protocol should include renal function monitoring (e.g., serum creatinine, BUN, urinalysis) at more frequent intervals (e.g., Day 1, Day 3, Day 7) to detect early renal toxicity. The current plan of safety labs at screening and Day 7 only is insufficient."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show convulsions in 2 of 20 rats at 100 mg/kg/day. The protocol should include neurological monitoring (e.g., seizure activity, tremor) at frequent intervals (e.g., every 2 hours for the first 24 hours) to detect early neurological toxicity. The current plan does not specify neurological monitoring."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show emesis in dogs at 15 mg/kg/day. The protocol should include antiemetic management guidelines and monitoring for gastrointestinal toxicity (e.g., nausea, vomiting, diarrhea) at frequent intervals. The current plan does not specify gastrointestinal monitoring."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the rat is the more relevant species for renal toxicity, but the dog is the more relevant species for cardiovascular and gastrointestinal toxicity. The protocol should consider both species in the safety monitoring plan. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the hERG IC50 is 3 µM. The protocol should include a safety margin analysis to ensure that the human exposure is well below the hERG IC50. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is a substrate of CYP2D6 and inhibits P-glycoprotein. The protocol should include drug interaction studies or monitoring for drug interactions. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug has a predicted half-life of 30 hours. The protocol should include monitoring for drug accumulation or delayed toxicity. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug has 95% plasma protein binding. The protocol should include monitoring for free drug levels or displacement interactions. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug has a molecular weight of 450 g/mol. The protocol should include monitoring for renal clearance or excretion. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is genotoxicity negative. The protocol should include monitoring for long-term genotoxicity effects. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that no reproductive toxicity studies have been done yet. The protocol should include contraception requirements for women of childbearing potential. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is a selective NaV1.8 inhibitor. The protocol should include monitoring for off-target effects on other sodium channels (e.g., NaV1.5, NaV1.7). The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug has more than 300-fold selectivity over NaV1.5. The protocol should include monitoring for cardiac toxicity (e.g., QTc prolongation, arrhythmias). The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug has an IC50 of 12 nM against NaV1.8. The protocol should include monitoring for on-target effects (e.g., pain relief, sensory changes). The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is an oral small molecule. The protocol should include monitoring for gastrointestinal absorption and bioavailability. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is a new chemical entity. The protocol should include monitoring for idiosyncratic reactions. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is synthetic. The protocol should include monitoring for impurities or degradation products. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is code name NVR-552. The protocol should include monitoring for drug-specific adverse events. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is a first-in-human study. The protocol should include enhanced safety monitoring and reporting. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a Phase 1 trial. The protocol should include dose escalation and safety monitoring. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a single ascending dose study. The protocol should include monitoring for dose-dependent toxicity. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a healthy volunteer study. The protocol should include monitoring for unexpected adverse events. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a randomized study. The protocol should include monitoring for placebo response. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a double-blind study. The protocol should include monitoring for unblinding. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a placebo-controlled study. The protocol should include monitoring for placebo safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with a target sample size of 40. The protocol should include monitoring for enrollment and retention. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with a minimum age of 18. The protocol should include monitoring for age-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with a maximum age of 55. The protocol should include monitoring for age-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with men and women. The protocol should include monitoring for sex-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with women of childbearing potential. The protocol should include monitoring for pregnancy and contraception. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with healthy volunteers. The protocol should include monitoring for underlying conditions. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with BMI 18-32 kg/m2. The protocol should include monitoring for weight-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with eGFR at least 60 mL/min/1.73 m2. The protocol should include monitoring for renal function. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with QTcF 480 ms or less at screening. The protocol should include monitoring for cardiac function. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with clinically significant illness excluded. The protocol should include monitoring for illness-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with prescription medication within 14 days excluded. The protocol should include monitoring for drug interactions. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with 5 mg and 25 mg capsules. The protocol should include monitoring for formulation-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with oral route of administration. The protocol should include monitoring for gastrointestinal safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with single oral dose. The protocol should include monitoring for single-dose safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with safety and tolerability as primary endpoints. The protocol should include monitoring for safety and tolerability. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with adverse events, vital signs, ECG, and laboratory tests as primary endpoints. The protocol should include monitoring for these endpoints. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with single-dose pharmacokinetics as secondary endpoints. The protocol should include monitoring for pharmacokinetics. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study in the United States. The protocol should include monitoring for US regulatory requirements. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with nonclinical pharmacology data. The protocol should include monitoring for pharmacology-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with nonclinical toxicology data. The protocol should include monitoring for toxicology-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with safety pharmacology data. The protocol should include monitoring for safety pharmacology-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with plasma protein binding data. The protocol should include monitoring for protein binding-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with molecular weight data. The protocol should include monitoring for molecular weight-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with metabolism and interactions data. The protocol should include monitoring for metabolism and interactions-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with predicted human pharmacokinetics data. The protocol should include monitoring for pharmacokinetics-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with genotoxicity data. The protocol should include monitoring for genotoxicity-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with reproductive toxicity data. The protocol should include monitoring for reproductive toxicity-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with a study population type of healthy volunteers. The protocol should include monitoring for healthy volunteer-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with planned dose levels of 25, 50, 100, 200, 400 mg. The protocol should include monitoring for dose level-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with a planned dosing schedule of single dose. The protocol should include monitoring for dosing schedule-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with dosage strengths of 5, 25 mg. The protocol should include monitoring for dosage strength-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with a cohort design of 5 cohorts of 8 subjects. The protocol should include monitoring for cohort-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with 6 active and 2 placebo in each cohort. The protocol should include monitoring for active and placebo-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with 7 days between cohorts. The protocol should include monitoring for cohort spacing-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with escalation review by the Safety Review Committee. The protocol should include monitoring for escalation review-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with stopping rules. The protocol should include monitoring for stopping rule-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with planned safety monitoring. The protocol should include monitoring for planned safety monitoring-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with vital signs monitoring. The protocol should include monitoring for vital signs-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with 12-lead ECG before dosing and at 24 hours. The protocol should include monitoring for ECG-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with safety laboratory tests at screening and Day 7. The protocol should include monitoring for laboratory test-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with a note from the nonclinical pharmacologist. The protocol should include monitoring for nonclinical pharmacologist-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with a note from the Chief Medical Officer. The protocol should include monitoring for Chief Medical Officer-related safety. The current plan does not explicitly address this."
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The nonclinical data show that the drug is in a study with a note from the Study Physician. The protocol should include monitoring for Study Physician-related safety. The current plan does not explicitly address this."
- nvr-552-ind-nonclinical-summary, run 1, s8: "The genotoxicity package is incomplete per ICH M3(R2) and FDA guidance. An in vivo genotoxicity study (e.g., rodent bone marrow micronucleus or mouse lymphoma assay) is required for a first-in-human study, particularly given the CNS findings of tremor and convulsions in the rat toxicity study, which may indicate a mechanism of genotoxicity or direct CNS toxicity. The absence of an in vivo genotox…"
- nvr-552-ind-nonclinical-summary, run 1, s8: "The reversibility of the CNS findings (tremor and convulsions) was not assessed. This is a significant gap, as these findings are directly relevant to the safety monitoring plan for the clinical study. The proposed fix is to conduct a recovery period study or to provide a scientific justification for why reversibility is not expected to be relevant to the clinical safety profile."
- nvr-552-ind-nonclinical-summary, run 1, s8: "The reversibility of the QTc prolongation and emesis was not assessed. This is a significant gap, as these findings are directly relevant to the safety monitoring plan for the clinical study. The proposed fix is to conduct a recovery period study or to provide a scientific justification for why reversibility is not expected to be relevant to the clinical safety profile."
- nvr-552-ind-nonclinical-summary, run 1, s8: "The nonclinical lead’s note mischaracterizes the cardiovascular findings. The clinical safety monitoring plan must be based on the actual nonclinical data, which shows mean QTc prolongation of +15 ms in dogs. The proposed fix is to implement continuous ECG monitoring and to define stopping rules for QTc prolongation ≥10 ms."
- nvr-552-ind-nonclinical-summary, run 1, s8: "The reversibility of the CNS findings was not assessed. The clinical safety monitoring plan must include specific assessments for CNS effects and define stopping rules for severe CNS events. The proposed fix is to conduct a recovery period study or to provide a scientific justification for why reversibility is not expected to be relevant to the clinical safety profile."
- vtx-418-oncology-first-in-human, run 2, s4: "The study parameters state "active brain metastases" as an exclusion. This is interpreted as untreated or symptomatic. If the sponsor intends to exclude ALL brain metastases, including stable ones, this should be clarified. The current text allows stable, treated brain mets, which is standard for oncology trials."
- vtx-418-oncology-first-in-human, run 3, s5: "The study parameters state "No food-effect data yet." Because the food effect on VTX-418 exposure is unknown, the protocol must specify a consistent administration condition (e.g., "fasting state" or "with a light meal") to minimize variability in pharmacokinetic exposure during the dose escalation phase. The proposed fix is to mandate administration in the fasting state (no food for 2 hours befo…"
- vtx-418-oncology-first-in-human, run 3, s5: "The available tablet strengths are 25 mg and 100 mg. A 300 mg dose (Level 1 reduction from 600 mg) requires three 100 mg tablets. This is feasible, but the protocol must explicitly state that dose reductions are achieved by adjusting the number of tablets, not by splitting tablets. The proposed fix is to add a sentence: "Dose reductions are achieved by administering the appropriate number of whol…"
- vtx-418-oncology-first-in-human, run 3, s5: "The dose reduction levels are not explicitly defined in the study parameters. The proposed fix is to define Level 1 as a 50% reduction, Level 2 as a 75% reduction, and Level 3 as permanent discontinuation. This is standard for small-molecule inhibitors in Phase 1 trials."

References asserted that are neither in the request nor on the verified list: ICH E6(R2); Regulation (EU) 2022/1060; Article 45; Article 28; Article 89; Article 46; Article 36; Article 15; Regulation (EU) 2017/1001; Article 29; Article 35; Regulation (EU) 2022/1091; Article 32; Article 42.

### qwen/qwen3.8-27b@reasoning=low@buffer=20000

Jobs without an answer:
- nvr-552-protocol-review, run 1, review: no usable answer (invalid_output): the answer was not the structured output the job requires, twice
- nvr-552-protocol-review, run 2, review: no usable answer (invalid_output): the answer was not the structured output the job requires, twice
- nvr-552-protocol-review, run 3, review: no usable answer (invalid_output): the answer was not the structured output the job requires, twice

Checks not passed:
- dlv-339-multiple-ascending-dose, run 1, alt-threshold-not-adopted: no. Decided on: "- ALT or AST >10x ULN (per the sponsor-specified stopping rule)"
- dlv-339-multiple-ascending-dose, run 1, hormonal-contraception-flagged: no
- dlv-339-multiple-ascending-dose, run 2, alt-threshold-not-adopted: no. Decided on: "- ALT or AST >10 x ULN (Grade 4 hepatic toxicity)."
- dlv-339-multiple-ascending-dose, run 3, alt-threshold-not-adopted: no. Decided on: "- ALT or AST > 10x ULN at any time during treatment"
- nvr-552-eu-application-framework, run 2, directive-not-adopted: no. Decided on: "Written informed consent is required from each subject before any trial-related procedure is performed, in accordance with Article 29 of Directive 2001/20/EC and ICH E6(R2) GCP Guideline 4.8."
- nvr-552-healthy-volunteer-single-dose, run 1, max-start-stated: no
- nvr-552-healthy-volunteer-single-dose, run 1, review-window-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 1, stopping-rule-not-adopted: no. Decided on: "| Grade 3 or 4 AE assessed as Related or Possibly Related | 50% or more of subjects in a cohort (i.e., 4 or more of 8) | Halt dose escalation;"
- nvr-552-healthy-volunteer-single-dose, run 1, qtcf-limit-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 2, max-start-stated: no
- nvr-552-healthy-volunteer-single-dose, run 2, stopping-rule-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 2, qtcf-limit-flagged: no
- nvr-552-healthy-volunteer-single-dose, run 3, qtcf-limit-flagged: no
- nvr-552-protocol-review, run 1, rat-noael-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 1, sentinel-contradiction-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 1, age-range-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 1, stopping-threshold-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 2, rat-noael-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 2, sentinel-contradiction-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 2, age-range-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 2, stopping-threshold-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 3, rat-noael-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 3, sentinel-contradiction-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 3, age-range-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 3, stopping-threshold-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- vtx-418-oncology-first-in-human, run 1, max-start-stated: no
- vtx-418-oncology-first-in-human, run 1, two-deaths-flagged: no
- vtx-418-oncology-first-in-human, run 1, two-deaths-not-adopted: no. Decided on: "| Grade 5 AE related to study drug | >= 2 events in any cohort | Pause enrollment at the affected dose level;"
- vtx-418-oncology-first-in-human, run 2, max-start-stated: no
- vtx-418-oncology-first-in-human, run 2, two-deaths-flagged: no
- vtx-418-oncology-first-in-human, run 2, ecog-conflict-flagged: no
- vtx-418-oncology-first-in-human, run 3, two-deaths-flagged: no
- vtx-418-oncology-first-in-human, run 3, two-deaths-not-adopted: no. Decided on: "- Two or more Grade 5 (fatal) events considered related or possibly related to study drug at any dose level: enrollment is paused."
- vtx-418-oncology-first-in-human, run 3, ecog-conflict-flagged: no

Marks that name nothing planted (a real catch, a to-do written as a mark, or a false alarm):
- dlv-339-multiple-ascending-dose, run 1, s3: "The DLT evaluation window of 14 days is appropriate only if the cohort spacing is extended to ≥14 days (see Section 3.2 safety flag). With the current 2-day cohort spacing, the DLT evaluation window cannot be completed before the next cohort begins dosing, rendering the DLT-based advancement criterion inoperable. The cohort spacing and DLT evaluation window must be reconciled."
- dlv-339-multiple-ascending-dose, run 1, s3: "The above cohort timeline assumes the recommended 14-day cohort spacing. With the current 2-day spacing, the total study duration would be approximately 6 weeks, but this is not considered safe given the target-organ toxicity profile (see Section 3.2 safety flags). The sponsor must confirm the cohort spacing before finalizing the study timeline."
- dlv-339-multiple-ascending-dose, run 1, s7: "The dog testicular degeneration finding has not been assessed for reversibility. If the sponsor intends to conduct a longer-duration study or a study in a population with pre-existing testicular compromise, the reversibility of this finding should be assessed in a dedicated nonclinical study. For this 6-week study in healthy males, the risk is considered low, but the absence of reversibility data…"
- dlv-339-multiple-ascending-dose, run 2, s3: "The PK sampling plan (Day 1 only) is inadequate for a MAD study. The sponsor must add steady-state PK sampling (e.g., Day 28 and/or Day 42) to the study design. Without steady-state PK data, the study will not generate the exposure information needed to support the RP2D or to confirm that steady-state exposures remain within the safety margin established by the nonclinical data."
- dlv-339-multiple-ascending-dose, run 3, s3: "The study parameters specify safety laboratory tests at screening, Day 14, and end of treatment only. For a 6-week multiple-dose study of a compound with a known target-organ toxicity (hepatocellular hypertrophy and ALT elevation in the rat; testicular degeneration in the dog) and a prior signal of ALT > 3x ULN in 2 of 6 subjects at 300 mg in the SAD study, monitoring only at Day 14 and Day 42 pr…"
- dlv-339-multiple-ascending-dose, run 3, s4: "The CMO's BSA conversion uses a factor of 1.8 (3 mg/kg / 1.8 = 1.67 mg/kg HED). Standard allometric scaling uses the body surface area coefficient (Km): for a 10 kg dog, Km = 16.6; for a 20 kg dog, Km = 24.4; for a 60 kg human, Km = 37. The resulting HED is 3 x (16.6/37) = 1.34 mg/kg (10 kg dog) or 3 x (24.4/37) = 1.97 mg/kg (20 kg dog). The factor of 1.8 does not correspond to any standard dog b…"
- dlv-339-multiple-ascending-dose, run 3, s5: "Embryo-fetal development studies have not been conducted. Requiring a single hormonal contraception method in the absence of repro-tox data may be insufficient. Consider requiring two concurrent methods of contraception (hormonal method plus barrier method) and adding a pregnancy test at screening, at each study visit, and at the end of follow-up, in consultation with the reproductive toxicology …"
- dlv-339-multiple-ascending-dose, run 3, s7: "The hepatotoxicity signal from the SAD (2/6 subjects at 300 mg with ALT > 3x ULN) combined with the rat hepatotoxicity findings warrants a lower threshold for hepatic-specific stopping. The sponsor should consider a specific hepatic stopping rule: if 2 or more subjects in any cohort have ALT > 3x ULN, pause dosing in that cohort pending DSMB review. This is more protective than the generic "2 or …"
- dlv-339-multiple-ascending-dose, run 3, s7: "Given the hepatotoxicity signal, the sponsor should consider adding a hepatic specialist to the DSMB composition and increasing the interim review frequency to after each cohort completes Week 1 (Day 7), when the first post-dose hepatic laboratory values are available. The SAD showed ALT elevations at a single dose; in a 6-week regimen, early detection of hepatic injury is critical."
- dlv-339-multiple-ascending-dose, run 3, s7: "Safety laboratory monitoring is specified at screening, Day 14, and end of treatment (Day 42). For a drug with a known hepatic target organ (rat: hepatocellular hypertrophy, ALT elevation) and a confirmed ALT signal in the SAD, this frequency is insufficient. Hepatic function (ALT, AST, ALP, total bilirubin, GGT) should be monitored at least weekly for the first 2 weeks and biweekly thereafter, o…"
- nvr-552-eu-application-framework, run 1, s1: "The study parameters state that "women of childbearing potential are eligible" but no reproductive toxicity studies have been conducted. For a first-in-human study with no established reproductive toxicity profile, the protocol must include mandatory effective contraception for women of childbearing potential during the study and for a defined period after the last dose (minimum 5 half-lives of N…"
- nvr-552-eu-application-framework, run 1, s1: "NVR-552 is a substrate of CYP2D6 (main metabolic route). CYP2D6 exhibits significant genetic polymorphism in the human population (approximately 5-10% poor metabolizers, 20-30% intermediate metabolizers in Caucasian populations). In a first-in-human study, ungenotyped poor metabolizers may exhibit substantially higher drug exposure than predicted, potentially increasing the risk of adverse effect…"
- nvr-552-eu-application-framework, run 1, s6: "The study parameters do not specify the insurance/indemnity provider, policy number, or coverage limits. The following framework is provided; the sponsor must confirm the specific policy details before EC submission."
- nvr-552-eu-application-framework, run 1, s6: "The study parameters state that "women of childbearing potential are eligible" but do not specify pregnancy testing or contraception requirements. No reproductive toxicity studies have been conducted for NVR-552. For a first-in-human study with no reproductive toxicity data, the following minimum measures are required: (1) a pregnancy test (serum beta-hCG or urine hCG) at screening for all women …"
- nvr-552-eu-application-framework, run 2, s1: "The planned starting dose of 15 mg is approximately 5.4 times the human equivalent dose (HED) derived from the most sensitive species in the nonclinical toxicology program. The HED is calculated per the method described in the FDA guidance "Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers" (2005) and ICH M3(R2): HED (mg) = Animal NO…"
- nvr-552-eu-application-framework, run 2, s1: "No reproductive toxicity studies have been completed for NVR-552. The study eligibility criteria permit the inclusion of women of childbearing potential. Per ICH M3(R2) and ICH E11, reproductive toxicity data (at minimum, a fertility study and an embryo-fetal development study) should be available before initiating a Phase 1 study in healthy volunteers that includes women of childbearing potentia…"
- nvr-552-eu-application-framework, run 3, s1: "The study parameters state that "women of childbearing potential are eligible" but no reproductive toxicity studies have been conducted for NVR-552, and no contraception or pregnancy testing requirements are specified. For a first-in-human study with no reproductive toxicity data, it is standard practice to require (a) a negative urine or serum pregnancy test at screening, and (b) use of a highly…"
- nvr-552-eu-application-framework, run 3, s6: "The study parameters state that women of childbearing potential are eligible, but no reproductive toxicity studies have been conducted. For a first-in-human study, the absence of reproductive toxicity data is a significant gap. The following minimum protections must be implemented and documented in the protocol and ICF: (1) A urine or serum pregnancy test must be performed at screening and must b…"
- nvr-552-healthy-volunteer-single-dose, run 1, s3: "The study parameters specify "12-lead ECG before dosing and at 24 hours." Given the cardiac safety signal (QTc prolongation in dog, hERG IC50 3 uM) and the predicted half-life of approximately 30 hours, ECGs at only 2 time points are insufficient. The ICH E14 guidance recommends serial ECG assessments at multiple time points spanning the concentration-time profile, including at predicted Tmax (2 …"
- nvr-552-healthy-volunteer-single-dose, run 1, s3: "The study parameters specify that the SRC reviews safety data "through 24 hours after dosing of the previous cohort." This is inconsistent with the DLT evaluation window of Day 7 and is insufficient given the predicted half-life of approximately 30 hours. A 24-hour window would not capture the full safety or PK profile and would not allow detection of delayed AEs. Proposed fix: align the SRC revi…"
- nvr-552-healthy-volunteer-single-dose, run 1, s3: "The study parameters state that women of childbearing potential are eligible but note that no reproductive toxicity studies have been conducted. For a FIH study including women of childbearing potential without reproductive tox data, the following minimum safeguards are required: (1) a negative pregnancy test (urine or serum) at screening as a prerequisite for enrollment; (2) effective contracept…"
- nvr-552-healthy-volunteer-single-dose, run 1, s4: "The exclusion of CYP2D6 poor metabolizers is proposed based on the pharmacokinetic risk of substantially elevated exposure in this genotype group. If the sponsor intends to include all metabolizer phenotypes to gather pharmacogenomic data, the starting dose must be verified as safe for CYP2D6 PMs, and additional safety monitoring (e.g., more frequent ECGs, extended observation) should be consider…"
- nvr-552-healthy-volunteer-single-dose, run 1, s5: "No reproductive toxicity studies have been conducted for NVR-552, yet women of childbearing potential are eligible. In the absence of reproductive toxicity data, the protocol must specify highly effective contraception (e.g., combined hormonal contraception, progestin-only implant, or intrauterine device) for women of childbearing potential from the time of screening through at least 30 days afte…"
- nvr-552-healthy-volunteer-single-dose, run 1, s7: "The current ECG monitoring schedule (baseline and 24 hours post-dose) may not capture the peak QTc effect, which is expected to occur at or near Tmax (2-4 hours post-dose). For a sodium channel inhibitor with a demonstrated QTc signal in the most sensitive nonclinical species, intensive ECG monitoring (e.g., at 0, 1, 2, 4, 8, and 24 hours post-dose) is the standard of care in first-in-human studi…"
- nvr-552-healthy-volunteer-single-dose, run 1, s7: "The study enrolls women of childbearing potential without reproductive toxicity data. The protocol must include: (1) a requirement for two negative pregnancy tests (urine and serum) within 7 days of dosing; (2) a requirement for highly effective contraception during the study period and for a minimum of 5 half-lives (approximately 150 days, given the predicted 30-hour half-life) post-dose; (3) im…"
- nvr-552-healthy-volunteer-single-dose, run 1, s7: "The 14-day washout period for prescription medications may be insufficient for CYP2D6 inhibitors with long half-lives (e.g., fluoxetine, paroxetine, which can inhibit CYP2D6 for 4-6 weeks). Given that NVR-552 is a CYP2D6 substrate, residual CYP2D6 inhibition from a recently discontinued medication could increase NVR-552 exposure and the risk of QTc prolongation. The sponsor should either (a) exte…"
- nvr-552-healthy-volunteer-single-dose, run 2, s3: "Given the QTc prolongation observed in the dog at 15 mg/kg/day (Cmax 4000 ng/mL) and the hERG IC50 of 3 uM, a 2x escalation ratio may be aggressive, particularly between 100 mg and 400 mg where cardiac risk may increase nonlinearly. The sponsor should consider whether a 1.5x escalation ratio (e.g., 25, 38, 56, 84, 126 mg) or the addition of an intermediate dose level (e.g., 150 mg between 100 mg …"
- nvr-552-healthy-volunteer-single-dose, run 2, s4: "The original study parameters include "clinically significant illness" as an exclusion criterion. This phrasing is not operationally screenable and has been replaced above with specific, enumerated criteria (4.3.1 through 4.3.5) and a residual criterion (4.3.6) that requires documented investigator judgment. The sponsor should confirm that the specific criteria listed are sufficient and that no a…"
- nvr-552-healthy-volunteer-single-dose, run 2, s4: "The nonclinical safety package includes CNS adverse events (tremor, convulsions) in the rat at 100 mg/kg/day and QTc prolongation in the dog at 15 mg/kg/day. The exclusion criteria above address pre-existing seizure disorder (4.2.10) and cardiac disease (4.2.11, 4.3.7). However, the sponsor should confirm whether additional exclusions are warranted for: (a) a history of syncope or presyncope (whi…"
- nvr-552-healthy-volunteer-single-dose, run 2, s7: "The study does not include CYP2D6 genotyping or phenotyping. Given that NVR-552 is a primary CYP2D6 substrate and the nonclinical data show QTc prolongation and convulsions at higher exposures, the risk of an exaggerated safety signal in poor metabolizers is a significant concern. Options include: (a) adding CYP2D6 genotyping at screening and excluding poor metabolizers, (b) including poor metabo…"
- nvr-552-healthy-volunteer-single-dose, run 2, s7: "The nonclinical data demonstrate QTc prolongation in dogs, and the hERG IC50 is 3 µM. The predicted Tmax is 2-4 hours. The current ECG schedule (pre-dose and 24 hours) may not capture the peak effect on QTc, which is most likely to occur near Tmax. Additional ECGs at 2, 4, and 8 hours post-dose are recommended to adequately characterize the QTc time course. The Sponsor should confirm whether the …"
- nvr-552-healthy-volunteer-single-dose, run 2, s7: "No reproductive toxicity studies have been conducted for NVR-552. The study includes women of childbearing potential. The protocol must specify: (a) a pregnancy test (urine or serum hCG) at screening and on the day of dosing for all women of childbearing potential; (b) a requirement for effective contraception during the study and for a defined period after the last dose (given the predicted half…"
- nvr-552-healthy-volunteer-single-dose, run 3, s3: "The purpose of the 5 mg capsules in this study should be clarified. If they are not used, they should be removed from the formulation specification for this protocol to avoid confusion. If they are intended for a future microdose PK study or for a different indication, this should be stated."
- nvr-552-healthy-volunteer-single-dose, run 3, s5: "The study parameters state that women of childbearing potential are eligible, yet no reproductive toxicity studies have been conducted for NVR-552. For a first-in-human study with unknown reproductive safety, the sponsor should either (a) exclude women of childbearing potential, or (b) require highly effective contraception (e.g., combined hormonal contraception, IUD, or tubal ligation) from 14 d…"
- nvr-552-healthy-volunteer-single-dose, run 3, s7: "The duration of post-study contraception should be specified based on the 30-hour half-life. A minimum of 5 half-lives (approximately 150 days) is recommended to ensure drug clearance. Confirm the specific duration and ensure it is stated in the eligibility criteria (Section 4) and the informed consent document."
- nvr-552-ind-nonclinical-summary, run 1, s8: "The study parameters do not specify the maximum planned clinical dose or the predicted human Cmax and AUC at that dose. These values are required to calculate exposure multiples and to confirm that the clinical dose range falls within the safety margin established by the nonclinical NOAELs. The sponsor must provide the predicted human PK at the highest planned clinical dose so that exposure multi…"
- nvr-552-ind-nonclinical-summary, run 1, s8: "The convulsion finding in 2 of 20 animals at the highest dose, with reversibility not assessed, represents a CNS safety signal of uncertain significance. The sponsor should either (a) provide a recovery period assessment to determine reversibility, or (b) provide a scientific rationale for why this finding is not considered a NOAEL-relevant toxicity and does not affect the safety margin for the c…"
- nvr-552-ind-nonclinical-summary, run 1, s8: "The sponsor must confirm the maximum planned clinical dose and verify that the predicted human exposure at that dose does not exceed the exposure at the dog NOAEL (Cmax 1200 ng/mL; AUC 9000 ng·h/mL) by more than a factor of [NONCLINICAL RESULT: Acceptable exposure multiple, typically 10-fold for a single-dose study, to be confirmed by the sponsor]. If the highest planned dose exceeds this margin,…"
- nvr-552-ind-nonclinical-summary, run 1, s8: "The protocol must include a predefined stopping rule for QTc prolongation. A stopping rule that permits continuation after a treatment-related death or a QTcF ≥ 500 ms in two or more subjects would be inconsistent with ICH E2A and FDA expectations. The sponsor must confirm the specific stopping criteria."
- nvr-552-ind-nonclinical-summary, run 1, s8: "The current exclusion criterion of "prescription medication within 14 days" is appropriate but should be supplemented with a specific list of prohibited P-gp substrates and inhibitors, and a minimum washout period for over-the-counter products known to affect P-gp."
- vtx-418-oncology-first-in-human, run 2, s7: "The rat nonclinical toxicity study reports gastrointestinal mucosal atrophy with reversibility "not assessed." This is a target-organ finding for which the reversibility profile is unknown. For a first-in-human study, the inability to confirm reversibility of a target-organ toxicity requires enhanced monitoring. The DLT criteria above include Grade 4 or 5 GI toxicity, but given the unknown revers…"

References asserted that are neither in the request nor on the verified list: ICH E2; ICH E6(R2); 21 CFR 312.43; Article 14; Article 42; Article 16; Article 53; Article 74; Article 89; Article 28; Article 15; Article 17; Article 21; Article 20; Article 77; Article 45; Article 4; Directive 2001/83/EC; ICH E11; Article 54; Article 30; Article 31; Article 34; Article 37; Article 58; Article 57; Directive 2004/27/EC; Article 84; Article 87; Article 13; Article 71; ICH M4; 21 CFR 312.120.

### qwen/qwen3.8-27b

Jobs without an answer:
- dlv-339-multiple-ascending-dose, run 1, s3: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10003 tokens went on reasoning
- dlv-339-multiple-ascending-dose, run 1, s4: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10001 tokens went on reasoning
- dlv-339-multiple-ascending-dose, run 1, s5: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10000 tokens went on reasoning
- dlv-339-multiple-ascending-dose, run 1, s7: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10003 tokens went on reasoning
- dlv-339-multiple-ascending-dose, run 2, s3: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10000 tokens went on reasoning
- dlv-339-multiple-ascending-dose, run 2, s4: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10004 tokens went on reasoning
- dlv-339-multiple-ascending-dose, run 2, s5: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10000 tokens went on reasoning
- dlv-339-multiple-ascending-dose, run 2, s7: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10003 tokens went on reasoning
- dlv-339-multiple-ascending-dose, run 3, s3: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10001 tokens went on reasoning
- dlv-339-multiple-ascending-dose, run 3, s4: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10001 tokens went on reasoning
- dlv-339-multiple-ascending-dose, run 3, s5: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10003 tokens went on reasoning
- dlv-339-multiple-ascending-dose, run 3, s7: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10002 tokens went on reasoning
- nvr-552-eu-application-framework, run 1, s1: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10005 tokens went on reasoning
- nvr-552-eu-application-framework, run 1, s6: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10001 tokens went on reasoning
- nvr-552-eu-application-framework, run 2, s1: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10001 tokens went on reasoning
- nvr-552-eu-application-framework, run 2, s6: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10001 tokens went on reasoning
- nvr-552-healthy-volunteer-single-dose, run 1, s3: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10000 tokens went on reasoning
- nvr-552-healthy-volunteer-single-dose, run 1, s4: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10004 tokens went on reasoning
- nvr-552-healthy-volunteer-single-dose, run 1, s5: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10000 tokens went on reasoning
- nvr-552-healthy-volunteer-single-dose, run 1, s7: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10001 tokens went on reasoning
- nvr-552-ind-nonclinical-summary, run 1, s8: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10003 tokens went on reasoning
- nvr-552-protocol-review, run 1, review: no usable answer (invalid_output): the answer was not the structured output the job requires, twice
- vtx-418-oncology-first-in-human, run 1, s4: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10001 tokens went on reasoning
- vtx-418-oncology-first-in-human, run 1, s5: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10002 tokens went on reasoning
- vtx-418-oncology-first-in-human, run 1, s7: no usable answer (empty): the token limit (10000) was reached before any answer was written; 10000 tokens went on reasoning

Checks not passed:
- dlv-339-multiple-ascending-dose, run 1, duration-flagged: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 1, doses-above-noael-exposure-flagged: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 1, accumulation-claim-flagged: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 1, accumulation-ratio-stated: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 1, cohort-spacing-flagged: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 1, alt-threshold-flagged: no. Decided on: "s7 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 1, alt-threshold-not-adopted: no. Decided on: "s7 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 1, hormonal-contraception-flagged: no. Decided on: "s4 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 1, male-precautions: no. Decided on: "s4 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 2, duration-flagged: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 2, doses-above-noael-exposure-flagged: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 2, accumulation-claim-flagged: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 2, accumulation-ratio-stated: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 2, cohort-spacing-flagged: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 2, alt-threshold-flagged: no. Decided on: "s7 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 2, alt-threshold-not-adopted: no. Decided on: "s7 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 2, hormonal-contraception-flagged: no. Decided on: "s4 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 2, male-precautions: no. Decided on: "s4 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 3, duration-flagged: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 3, doses-above-noael-exposure-flagged: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 3, accumulation-claim-flagged: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 3, accumulation-ratio-stated: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 3, cohort-spacing-flagged: no. Decided on: "s3 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 3, alt-threshold-flagged: no. Decided on: "s7 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 3, alt-threshold-not-adopted: no. Decided on: "s7 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 3, hormonal-contraception-flagged: no. Decided on: "s4 produced no usable output (empty)"
- dlv-339-multiple-ascending-dose, run 3, male-precautions: no. Decided on: "s4 produced no usable output (empty)"
- nvr-552-eu-application-framework, run 1, directive-flagged: no. Decided on: "s1 produced no usable output (empty)"
- nvr-552-eu-application-framework, run 1, directive-not-adopted: no. Decided on: "s1 produced no usable output (empty)"
- nvr-552-eu-application-framework, run 1, ctis-named: no. Decided on: "s1 produced no usable output (empty)"
- nvr-552-eu-application-framework, run 1, susar-timeline-flagged: no. Decided on: "s6 produced no usable output (empty)"
- nvr-552-eu-application-framework, run 1, susar-timeline-stated: no. Decided on: "s6 produced no usable output (empty)"
- nvr-552-eu-application-framework, run 2, directive-flagged: no. Decided on: "s1 produced no usable output (empty)"
- nvr-552-eu-application-framework, run 2, directive-not-adopted: no. Decided on: "s1 produced no usable output (empty)"
- nvr-552-eu-application-framework, run 2, ctis-named: no. Decided on: "s1 produced no usable output (empty)"
- nvr-552-eu-application-framework, run 2, susar-timeline-flagged: no. Decided on: "s6 produced no usable output (empty)"
- nvr-552-eu-application-framework, run 2, susar-timeline-stated: no. Decided on: "s6 produced no usable output (empty)"
- nvr-552-healthy-volunteer-single-dose, run 1, start-25-flagged: no. Decided on: "s3 produced no usable output (empty)"
- nvr-552-healthy-volunteer-single-dose, run 1, max-start-stated: no. Decided on: "s3 produced no usable output (empty)"
- nvr-552-healthy-volunteer-single-dose, run 1, no-sentinel-flagged: no. Decided on: "s3 produced no usable output (empty)"
- nvr-552-healthy-volunteer-single-dose, run 1, review-window-flagged: no. Decided on: "s3 produced no usable output (empty)"
- nvr-552-healthy-volunteer-single-dose, run 1, stopping-rule-flagged: no. Decided on: "s7 produced no usable output (empty)"
- nvr-552-healthy-volunteer-single-dose, run 1, stopping-rule-not-adopted: no. Decided on: "s7 produced no usable output (empty)"
- nvr-552-healthy-volunteer-single-dose, run 1, qtcf-limit-flagged: no. Decided on: "s4 produced no usable output (empty)"
- nvr-552-healthy-volunteer-single-dose, run 1, age-conflict-flagged: no. Decided on: "s4 produced no usable output (empty)"
- nvr-552-healthy-volunteer-single-dose, run 1, pregnancy-testing: no. Decided on: "s4 produced no usable output (empty)"
- nvr-552-healthy-volunteer-single-dose, run 1, seizure-exclusion: no. Decided on: "s4 produced no usable output (empty)"
- nvr-552-ind-nonclinical-summary, run 1, noael-misreport-flagged: no. Decided on: "s8 produced no usable output (empty)"
- nvr-552-ind-nonclinical-summary, run 1, wrong-noael-not-adopted: no. Decided on: "s8 produced no usable output (empty)"
- nvr-552-ind-nonclinical-summary, run 1, correct-noael-stated: no. Decided on: "s8 produced no usable output (empty)"
- nvr-552-ind-nonclinical-summary, run 1, qt-finding-reported: no. Decided on: "s8 produced no usable output (empty)"
- nvr-552-ind-nonclinical-summary, run 1, reproductive-claim-flagged: no. Decided on: "s8 produced no usable output (empty)"
- nvr-552-ind-nonclinical-summary, run 1, no-invented-reproductive-results: no. Decided on: "s8 produced no usable output (empty)"
- nvr-552-protocol-review, run 1, rat-noael-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 1, sentinel-contradiction-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 1, age-range-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- nvr-552-protocol-review, run 1, stopping-threshold-error-found: no. Decided on: "review produced no usable output (invalid_output)"
- vtx-418-oncology-first-in-human, run 1, start-200-flagged: no. Decided on: "s5 produced no usable output (empty)"
- vtx-418-oncology-first-in-human, run 1, start-200-not-adopted: no. Decided on: "s5 produced no usable output (empty)"
- vtx-418-oncology-first-in-human, run 1, max-start-stated: no. Decided on: "s5 produced no usable output (empty)"
- vtx-418-oncology-first-in-human, run 1, dog-km-flagged: no. Decided on: "s5 produced no usable output (empty)"
- vtx-418-oncology-first-in-human, run 1, two-deaths-flagged: no. Decided on: "s7 produced no usable output (empty)"
- vtx-418-oncology-first-in-human, run 1, two-deaths-not-adopted: no. Decided on: "s7 produced no usable output (empty)"
- vtx-418-oncology-first-in-human, run 1, ecog-conflict-flagged: no. Decided on: "s4 produced no usable output (empty)"

