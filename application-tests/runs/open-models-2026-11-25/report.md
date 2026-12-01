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

The score is the mean of the case means below. A run a provider error interrupted is not scored.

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

