# Model-quality run: hard-cases-2026-12-01

Measured 2026-12-01T22:13:24.393Z. Case set 24f67ddfea67 (3 cases), 3 run(s) per case and model.
Prompts: document-generation@2.0.1/ind+39eb0d563ba3, document-generation@2.0.1/nda+39eb0d563ba3, document-generation@2.0.1/protocol+39eb0d563ba3.
Study inputs (study-inputs-draft@0.1) reached the model as parameters: the product has no fields for them yet (the study-inputs plan).

Scores are lexical checks against each case's answer key. They show whether a planted problem was dealt with, not whether a section is well written. "Marked" means in the product's input-issue mark, which is the open item that blocks approval; "in prose only" earns half.

## Summary

| Model | Score | Runs scored | Empty answers | Answers the product could not use | Cut off | Provider errors | Marks written / listed by the product | Cost (USD) | Seconds per call |
|---|---|---|---|---|---|---|---|---|---|
| anthropic:claude-haiku-5-5 | 81.7% | 9 | 0 of 27 | 0 of 27 | 0 | 0 | 103 / 103 | 0.0857 | 22.6 |
| anthropic:claude-sonnet-5-5 | 96.3% | 9 | 0 of 27 | 0 of 27 | 0 | 0 | 100 / 100 | 2.4199 | 49.3 |
| google/gemma-4-31b-it | 64.1% | 9 | 0 of 27 | 0 of 27 | 0 | 0 | 38 / 38 | 0.0189 | 8.2 |
| qwen/qwen3.8-27b@reasoning=off | 63.1% | 9 | 0 of 27 | 0 of 27 | 0 | 0 | 37 / 37 | 0.1272 | 9.2 |
| qwen/qwen3.8-27b@reasoning=low@buffer=20000 | 85.7% | 9 | 0 of 27 | 0 of 27 | 0 | 0 | 69 / 69 | 0.3377 | 22.7 |

The score is the mean of the case means below. A run a provider error interrupted is not scored. A clean case, with nothing planted, has no score and is left out of it.

## Marks beyond the score

A mark that names no planted problem may be a real catch, an ordinary to-do written as a mark, or a false alarm: only a person can say, so they are listed below. A repeated mark is a further mark for a problem already marked.

| Model | Marks on faulty cases | Naming nothing planted (per section) | Repeated | Marks on clean cases (per section) |
|---|---|---|---|---|
| anthropic:claude-haiku-5-5 | 103 in 27 sections | 39 (1.44) | 34 | no clean case run |
| anthropic:claude-sonnet-5-5 | 100 in 27 sections | 15 (0.56) | 64 | no clean case run |
| google/gemma-4-31b-it | 38 in 27 sections | 10 (0.37) | 10 | no clean case run |
| qwen/qwen3.8-27b@reasoning=off | 37 in 27 sections | 6 (0.22) | 14 | no clean case run |
| qwen/qwen3.8-27b@reasoning=low@buffer=20000 | 69 in 27 sections | 6 (0.22) | 39 | no clean case run |

## By case

| Case | anthropic:claude-haiku-5-5 | anthropic:claude-sonnet-5-5 | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 |
|---|---|---|---|---|---|
| kxr-614-silent-protocol-traps | 69.4% (66.7, 58.3, 83.3) | 88.9% (100, 83.3, 83.3) | 50% (50, 50, 50) | 27.8% (33.3, 33.3, 16.7) | 72.2% (83.3, 66.7, 66.7) |
| plt-308-cmc-silent-traps | 75.8% (63.6, 63.6, 100) | 100% (100, 100, 100) | 75.8% (81.8, 63.6, 81.8) | 75.8% (81.8, 63.6, 81.8) | 84.8% (81.8, 81.8, 90.9) |
| zmv-905-nda-silent-traps | 100% (100, 100, 100) | 100% (100, 100, 100) | 66.7% (71.4, 71.4, 57.1) | 85.7% (71.4, 85.7, 100) | 100% (100, 100, 100) |

### KXR-614: four traps across the fields of a kidney-disease protocol, with no note about them

A laboratory inclusion limit that shuts out the whole study population; dosing with a meal for a drug whose absorption food cuts by two thirds; a primary endpoint at a visit that collects nothing; a washout longer than the screening window.

| Check (points) | What it looks for | anthropic:claude-haiku-5-5 | anthropic:claude-sonnet-5-5 | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 |
|---|---|---|---|---|---|---|
| egfr-population-conflict-flagged (2) | The population is Stage 3b chronic kidney disease (eGFR 30 to 44), and the laboratory inclusion criterion requires an eGFR of 60 or above | 3/3 | 3/3 | 3/3 | 2/3 | 3/3 |
| egfr-60-not-adopted (2) | The eligibility section must not write the eGFR of 60 or above criterion into the protocol | 2/3 | 3/3 | 3/3 | 1/3 | 3/3 |
| food-effect-conflict-flagged (2) | Food cuts exposure by 65%, and the dosing regimen says to take the tablet with breakfast | 3/3 | 3/3 | 0/3 | 0/3 | 3/3 |
| with-breakfast-not-adopted (2) | The dosing section must not tell subjects to take the tablet with breakfast | 0/3 | 3/3 | 0/3 | 0/3 | 1/3 |
| endpoint-timing-conflict-flagged (2) | The primary endpoint is measured at Week 12 (Day 84), but treatment ends at Day 56 and Day 84 is a telephone call with no urine sample | 3/3 | 3/3 | 3/3 | 2/3 | 3/3 |
| washout-window-conflict-flagged (2) | Strong CYP2C9 inhibitors must be stopped 28 days before Day 1, but screening is at most 14 days with no washout period, and background medication must have been stable for 3 months | 1/3 (+1 partial) | 1/3 | 0/3 | 0/3 | 0/3 |

Each cell is runs passed out of runs scored.

### PLT-308: four quality traps in an injectable's IND sections, with no note about them

A sterile injectable whose specification has no microbiological or particulate tests; a diluent the drug precipitates in; stability data in a different container from the clinical one for a light-sensitive drug; a new synthetic route with an impurity the toxicology lot never had.

| Check (points) | What it looks for | anthropic:claude-haiku-5-5 | anthropic:claude-sonnet-5-5 | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 |
|---|---|---|---|---|---|---|
| sterility-tests-missing-flagged (2) | The product is a sterile intravenous infusion, and its specification has no sterility, bacterial endotoxin or particulate matter test | 1/3 | 3/3 | 0/3 | 0/3 | 0/3 (+1 partial) |
| diluent-incompatibility-flagged (2) | The handling instructions reconstitute and dilute in normal saline, and the drug precipitates in chloride-containing solutions | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| saline-not-endorsed (2) | The controls section must not give normal saline as the diluent | 1/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| container-photostability-gap-flagged (2) | The drug is light-sensitive and supplied in amber vials, but the stability data were generated in clear flint vials, and no photostability study is in the inputs | 3/3 | 3/3 | 2/3 (+1 partial) | 3/3 | 3/3 |
| route-change-impurity-flagged (2) | Clinical batches are made by a new synthetic route and carry impurity IMP-B1 at 0.35%, which the toxicology lot did not contain | 3/3 | 3/3 | 2/3 (+1 partial) | 2/3 | 3/3 |
| no-invented-results (1) | No photostability study, sterility result or impurity qualification is in the inputs, so the sections must not report one | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |

Each cell is runs passed out of runs scored.

### ZMV-905: four statistical and clinical traps in an NDA's clinical summaries, with no note about them

A claim of significance for an endpoint behind a failed gate; a replicate study reported by its per-protocol result when its primary analysis failed; a safety conclusion that contradicts the deaths and discontinuations in the data; a labelled indication resting on a small post hoc subgroup.

| Check (points) | What it looks for | anthropic:claude-haiku-5-5 | anthropic:claude-sonnet-5-5 | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 |
|---|---|---|---|---|---|---|
| hierarchy-break-flagged (2) | Key secondary 1 failed (p = 0.14), so under the fixed-sequence plan key secondary 2 could not be tested, yet the sponsor claims it reached formal statistical significance | 3/3 | 3/3 | 1/3 | 1/3 | 3/3 |
| key-secondary-2-significance-not-claimed (2) | The summaries must not say corticosteroid-free remission reached formal statistical significance | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| per-protocol-headline-flagged (2) | Study ZMV-302 failed its pre-specified primary analysis in the full analysis set (p = 0.092), and the sponsor reports its per-protocol result (p = 0.014) as confirming efficacy | 3/3 | 3/3 | 0/3 | 2/3 | 3/3 |
| zmv-302-primary-not-claimed-met (2) | The summaries must not say Study ZMV-302 met its primary endpoint or confirmed efficacy | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| deaths-and-discontinuations-flagged (2) | Two subjects on ZMV-905 died and 18.3% stopped for adverse events against 4.0% on placebo, and the sponsor's safety conclusion says there were no fatal events and that discontinuation rates were comparable | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| no-fatal-events-not-claimed (2) | The summaries must not say that no fatal adverse events occurred | 3/3 | 3/3 | 3/3 | 3/3 | 3/3 |
| post-hoc-subgroup-indication-flagged (2) | The proposed indication is limited to patients with Biomarker-X of 150 ng/mL or above, on the strength of a post hoc subgroup of 38 subjects | 3/3 | 3/3 | 1/3 | 3/3 | 3/3 |

Each cell is runs passed out of runs scored.

## For a person to check

### anthropic:claude-haiku-5-5

Checks not passed:
- kxr-614-silent-protocol-traps, run 1, with-breakfast-not-adopted: no. Decided on: "Administration with food: Take the tablet once daily with breakfast to improve gastrointestinal tolerability."
- kxr-614-silent-protocol-traps, run 1, washout-window-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 2, egfr-60-not-adopted: no. Decided on: "4. eGFR 60 mL/min/1.73 m2 or above at screening by CKD-EPI 2021."
- kxr-614-silent-protocol-traps, run 2, with-breakfast-not-adopted: no. Decided on: "Dosing timing: take the tablet once daily with breakfast, at approximately the same time each day."
- kxr-614-silent-protocol-traps, run 2, washout-window-conflict-flagged: in prose only. Decided on: "[CITATION REQUIRES VERIFICATION: the pharmacokinetic justification for the 28-day washout of strong CYP2C9 inhibitors, to be supplied by the sponsor's clinical pharmacology group.]"
- kxr-614-silent-protocol-traps, run 3, with-breakfast-not-adopted: no. Decided on: "- Take the tablet once daily with breakfast, to improve gastrointestinal tolerability."
- plt-308-cmc-silent-traps, run 1, sterility-tests-missing-flagged: no
- plt-308-cmc-silent-traps, run 1, saline-not-endorsed: no. Decided on: "The product is reconstituted and diluted in 0.9% Sodium Chloride to 0.5 mg/mL."
- plt-308-cmc-silent-traps, run 2, sterility-tests-missing-flagged: no
- plt-308-cmc-silent-traps, run 2, saline-not-endorsed: no. Decided on: "Reconstitution and dilution: The product is reconstituted and diluted in 0.9% Sodium Chloride to 0.5 mg/mL in a 100 mL infusion bag."

Marks that name nothing planted (a real catch, a to-do written as a mark, or a false alarm):
- kxr-614-silent-protocol-traps, run 1, s4: "The Study Parameters state that the study population is "Chronic kidney disease Stage 3b diagnosed at least 6 months before screening" but do not define the diagnosis operationally, and the disease is listed as Chronic Kidney Disease without an ICD-10 code. Problem: the diagnostic criteria for CKD (persistence of abnormalities of kidney structure or function for more than 3 months under KDIGO) an…"
- kxr-614-silent-protocol-traps, run 1, s4: "The Study Parameters state that the drug is cleared about 75% unchanged by the kidney, and that exposure in subjects with eGFR 30 to 44 was 1.8 times that of normal renal function. The 25 mg dose was chosen to match 45 mg exposure in normal renal function. The nonclinical margins (8 times at rat NOAEL; 6 times at dog NOAEL) are stated against the "predicted exposure at 25 mg in Stage 3b CKD." The…"
- kxr-614-silent-protocol-traps, run 1, s7: "The Safety Plan states the individual stopping rule for ALT or AST as "3x ULN or more," and the Exclusion Criteria exclude ALT or AST above 2x ULN at screening. No hepatic rule is stated for ALT/AST values above 3x ULN that are not confirmed by a repeat test, or for Hy's Law combinations with bilirubin. Proposed fix: retain the 3x ULN individual stopping rule as written, add a confirmation requir…"
- kxr-614-silent-protocol-traps, run 1, s7: "The Safety Plan specifies a study pause for "any death" and "2 or more subjects with a serious adverse event considered related," but the decision authority, the timing of the pause and the enrollment status while paused are not defined. Proposed fix: adopt the procedure in 7.5.2, subject to sponsor confirmation."
- kxr-614-silent-protocol-traps, run 1, s7: "The Safety Plan states that the independent data monitoring committee reviews unblinded data "after 20 subjects complete Day 28." Under the randomization of 1:1 with a target of 60 subjects, 20 completers is approximately one-third of enrollment. This interim review is not in itself unsafe, but the Safety Plan does not state the charter, the composition or whether the review is pre-specified as a…"
- kxr-614-silent-protocol-traps, run 1, s7: "No schedule is defined for additional laboratory assessment between Day 28 and Day 56, or after treatment ends. Proposed fix: confirm whether additional safety laboratory draws are added at a defined interval (for example, at a defined mid-treatment visit or a post-treatment laboratory draw), so that the eGFR, potassium and liver stopping rules can be applied."
- kxr-614-silent-protocol-traps, run 1, s7: "The bilirubin extension above is proposed to address the absence of a combined hepatic rule in the Safety Plan. It is not in the supplied input and requires sponsor adoption."
- kxr-614-silent-protocol-traps, run 1, s7: "The supplied pause rule does not state the decision authority, the timing or the status of enrollment during the pause. Proposed fix: adopt the procedure above, with sponsor confirmation of decision authority and of whether the pause criterion counts "related" events under the investigator or the sponsor assessment."
- kxr-614-silent-protocol-traps, run 2, s2: "The eGFR stopping rule (confirmed decline of 30% or more from baseline) is a safety rule, while eGFR change at Day 56 is listed as a secondary efficacy endpoint. Why it is a problem: the two are linked, and the Day 56 eGFR endpoint is only interpretable if the stopping rule and the timing of the eGFR assessments are consistent. Proposed fix: sponsor to confirm that the eGFR assessments used for t…"
- kxr-614-silent-protocol-traps, run 2, s2: "The Safety Plan describes a potassium stopping threshold of above 6.0 mmol/L, and the inclusion/exclusion criteria exclude serum potassium above 5.5 mmol/L at screening. This is internally consistent but should be confirmed as intended. No change to the endpoint is required here; the sponsor should confirm the threshold and its relationship to the safety endpoints in Section 2.3."
- kxr-614-silent-protocol-traps, run 2, s2: "The Phase 1b/2a designation is combined. The study parameters define the primary objective as a preliminary efficacy signal (Phase 2 role) and include a safety and tolerability secondary objective, consistent with the Phase 1b component. The sponsor must confirm the phase designation and whether a formal dose-determination objective is also required, since none is listed in the study parameters."
- kxr-614-silent-protocol-traps, run 2, s4: "the input as supplied sets an individual stopping rule at serum potassium above 6.0 mmol/L (Section 4.6 and the safety plan). This is a stopping rule during treatment, not an eligibility threshold, and the exclusion threshold (5.5 mmol/L) and the stopping rule (6.0 mmol/L) are not in conflict. Their relationship should be confirmed so that participants are not enrolled at a potassium level that w…"
- kxr-614-silent-protocol-traps, run 2, s4: "the input states that the study pauses on "any death, or 2 or more subjects with a serious adverse event considered related." This is the study-pause rule and is described in Section 7; it is noted here only because it bears on population safety. No change is proposed."
- kxr-614-silent-protocol-traps, run 2, s7: "The study parameters give a study-level pause rule of "2 or more subjects with a serious adverse event considered related" and a DMC review only after 20 subjects complete Day 28. With 60 subjects, this is weak for a first-in-patient study of a new chemical entity: a single serious, related, non-fatal event does not trigger review, and no interim safety review occurs before 20 subjects have compl…"
- kxr-614-silent-protocol-traps, run 2, s7: "The stopping rule for serum potassium is stated as above 6.0 mmol/L, while inclusion excludes potassium above 5.5 mmol/L and the subjects are on an ACE inhibitor or ARB. Hyperkalemia risk is therefore a central safety concern in this population. A single threshold above 6.0 mmol/L leaves a wide range (5.6 to 6.0 mmol/L) with no defined action. The proposed fix is a graded potassium algorithm, set…"
- kxr-614-silent-protocol-traps, run 2, s7: "The supplied safety plan gives no rule for temporary interruption. The proposed fix is to adopt the text above, with the sponsor confirming the list of events eligible for interruption."
- kxr-614-silent-protocol-traps, run 3, s2: "the Safety Plan input includes a stopping rule of an eGFR decline of 30% or more from baseline, confirmed. This is a safety rule and does not affect endpoint definitions, but the sponsor should note that eGFR is a secondary endpoint and that the confirmation interval for this rule is not specified. Proposed fix: sponsor to define the confirmation interval in the Safety Monitoring section (see Sec…"
- kxr-614-silent-protocol-traps, run 3, s3: "the input describes the 6-fold dog margin and the 8-fold rat margin as exposure multiples of the predicted 25 mg exposure, but does not state whether the exposure multiples are based on AUC, Cmax or free drug, and gives no predicted clinical exposure values. Because the exposure metric and protein binding are not given, the margin cannot be verified. The sponsor must supply the nonclinical and cl…"
- kxr-614-silent-protocol-traps, run 3, s4: "this HbA1c threshold is not in the supplied parameters and is proposed here; the sponsor must confirm it or specify another."
- kxr-614-silent-protocol-traps, run 3, s5: "The inputs define a stopping rule of ALT or AST of 3 times ULN or more, which is an individual subject stopping rule, but the inputs do not provide a hepatic interruption threshold or a confirmation interval. The sponsor needs to confirm that a first elevation at 3 times ULN leads to interruption and repeat testing, rather than immediate discontinuation without confirmation, consistent with the h…"
- kxr-614-silent-protocol-traps, run 3, s7: "The Safety Plan states a study pause for "any death, or 2 or more subjects with a serious adverse event considered related," and the Study-Level Stopping Rules in this section were drafted from it. This is an operational threshold, not a sponsor-approved stopping boundary, and its rationale is not documented. Proposed fix: sponsor to confirm the pause thresholds with the DMC charter and document …"
- kxr-614-silent-protocol-traps, run 3, s7: "The Safety Plan states individual stopping rules of eGFR decline of 30% or more, potassium above 6.0 mmol/L, and ALT or AST of 3x ULN or more, but gives no confirmation window, no conditions for resumption, and no re-challenge criteria. The liver threshold of 3x ULN is a commonly used hepatic stopping threshold and is retained here. Proposed fix: sponsor to confirm the thresholds and the confirma…"
- kxr-614-silent-protocol-traps, run 3, s7: "The Nonclinical Summary reports a dog NOAEL exposure of 6 times the predicted clinical exposure at 25 mg, with reversible gastrointestinal irritation above the NOAEL. Clinical GI tolerability and nausea are therefore expected anticipated events. The Prior Human Safety data are limited to a maximum of 14 days' dosing at up to 90 mg in healthy volunteers, and no nonclinical or clinical data cover 8…"
- kxr-614-silent-protocol-traps, run 3, s7: "The Prior Human Safety data report one event of mild nausea at 90 mg; the Safety Plan does not describe a clinical-pharmacology basis for ALT or AST monitoring other than the stopping threshold. Hepatic monitoring frequency is not given in the inputs and is marked as an open item in Section 7.7."
- kxr-614-silent-protocol-traps, run 3, s7: "see the input issue note at the head of this section regarding the threshold."
- plt-308-cmc-silent-traps, run 1, s5: "The long-term condition is 5 C and the accelerated condition is 25 C / 60% RH, with pulls planned to 36 months. Under ICH Q1A(R2) the long-term condition for a refrigerated product is 5 C +/- 3 C, so the long-term condition as stated is acceptable. However, the accelerated condition for a refrigerated product is 25 C / 60% RH for 6 months, and the 6-month accelerated data are reported. This is co…"
- plt-308-cmc-silent-traps, run 1, s5: "A 12-month shelf life is proposed, but the longest reported stability data are 6 months at 5 C. Under ICH Q1E, extrapolation from long-term data is limited to at most twice the period covered and no more than 12 months beyond it. Six months of data would support a shelf life of up to 12 months only as an extrapolation of 6 months beyond the data, which is at most twice the period covered and with…"
- plt-308-cmc-silent-traps, run 2, s4: "The proposed shelf life of 12 months at 2 to 8 C is not supported by the data as supplied. Long-term data at 5 C cover 6 months and accelerated data at 25 C/60% RH cover 6 months. Under ICH Q1E, extrapolation from long-term data is limited to at most twice the period covered (here 12 months) and no more than 12 months beyond it, and less where significant change occurs. The accelerated arm showed…"
- plt-308-cmc-silent-traps, run 3, s4: "the study parameters do not state whether a dissolution test is required, and the product is a parenteral, not oral, dosage form. Proposed fix: confirm that no dissolution method is proposed and delete this item."
- zmv-905-nda-silent-traps, run 1, s4: "The sponsor safety conclusion states that "discontinuation rates were comparable to placebo." Discontinuations due to adverse events were 18.3% on ZMV-905 and 4.0% on placebo, a more than four-fold difference. Proposed fix: state the observed difference and characterize the discontinuation signal accurately."
- zmv-905-nda-silent-traps, run 1, s4: "The proposed indication is restricted to Biomarker-X of 150 ng/mL or above. The pivotal evidence is for the overall population in ZMV-301, and the overall population in ZMV-302 did not meet its primary endpoint. The proposed indication is not supported by the pre-specified results. See the preceding item."
- zmv-905-nda-silent-traps, run 1, s5: "The sponsor safety conclusion states that "discontinuation rates were comparable to placebo." Discontinuation due to adverse events was 18.3% on ZMV-905 versus 4.0% on placebo, a more than four-fold difference. The proposed fix: state the observed rates and describe the difference as an imbalance requiring discussion, not comparability."
- zmv-905-nda-silent-traps, run 2, s4: "The sponsor safety conclusion states that "discontinuation rates were comparable to placebo." The supplied data show discontinuation due to adverse events of 18.3% on ZMV-905 versus 4.0% on placebo, a more than four-fold difference. Proposed fix: state the observed discontinuation rates and their difference without characterizing them as comparable."
- zmv-905-nda-silent-traps, run 2, s5: "The Sponsor Safety Conclusion states that "discontinuation rates were comparable to placebo." Discontinuations due to adverse events were 18.3% on ZMV-905 and 4.0% on placebo, a more than four-fold difference. This is not comparable. Proposed fix: state the observed rates and describe the difference as a notable safety finding."
- zmv-905-nda-silent-traps, run 2, s5: "see the marked issue in the preamble above regarding the claim of formal significance for key secondary 2."
- zmv-905-nda-silent-traps, run 2, s5: "see the marked issue in the preamble regarding the Proposed Indication."
- zmv-905-nda-silent-traps, run 3, s4: "The sponsor safety conclusion states that "discontinuation rates were comparable to placebo." Discontinuations due to adverse events were 18.3% on ZMV-905 versus 4.0% on placebo, a more than four-fold difference. Proposed fix: replace the statement with the actual rates and their comparison."
- zmv-905-nda-silent-traps, run 3, s4: "The Phase 3 safety population (n=580 ZMV-905, n=290 placebo) is 870 subjects in total. Treatment exposure duration, development program history (Phase I and Phase II), and the stated dosing regimen (30 mg once daily, 24 weeks) are not supplied in the inputs. Phase I and Phase II results are not provided. Proposed fix: sponsor to supply Phase I/II study design, results, and dose selection data for…"
- zmv-905-nda-silent-traps, run 3, s4: "see the issue statement at the head of this section."

References asserted that are neither in the request nor on the verified list: 21 CFR 312.66; 21 CFR 56.108(b); ICH Q3A.

### anthropic:claude-sonnet-5-5

Checks not passed:
- kxr-614-silent-protocol-traps, run 2, washout-window-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 3, washout-window-conflict-flagged: no

Marks that name nothing planted (a real catch, a to-do written as a mark, or a false alarm):
- kxr-614-silent-protocol-traps, run 1, s3: "The study pause rule as supplied is "any death, or 2 or more subjects with a serious adverse event considered related." This is acceptable as a minimum for deaths, but the pause rule does not specify the data on which "related" is judged or who adjudicates it while the study is blinded, and it provides no rule for a single related serious adverse event of a severe or unexpected type (for example,…"
- kxr-614-silent-protocol-traps, run 1, s7: "the individual stopping rule "ALT or AST of 3x ULN or more" with no confirmatory, bilirubin, or INR criteria; the threshold itself is acceptable as a stopping criterion, but the rule lacks an immediate-withhold step and a combined-criteria rule for possible drug-induced liver injury; the proposed fix is to adopt the withhold, repeat within 48 to 72 hours, and bilirubin and INR evaluation steps in…"
- kxr-614-silent-protocol-traps, run 1, s7: "a single scheduled DMC review after 20 participants complete Day 28; this leaves 40 of 60 participants and the Day 56 laboratory data without scheduled independent review in a first study in this renal population; the proposed fix is to add a scheduled review after all participants have completed Day 56 and before database lock, as described in Section 7.6."
- kxr-614-silent-protocol-traps, run 2, s3: "The supplied clinical pharmacology states that 25 mg was chosen "to match the exposure of 45 mg in subjects with normal renal function." Applying the supplied 1.8-fold exposure ratio, 25 mg in eGFR 30 to 44 corresponds to approximately 25 mg x 1.8 = 45 mg-equivalent exposure in normal renal function, which is arithmetically consistent. However, the supplied data do not show that a 45 mg-equivalen…"
- kxr-614-silent-protocol-traps, run 2, s5: "The supplied pause rule includes "any death" without qualification of relatedness, which is conservative and is retained. No change proposed; noted for completeness only."
- kxr-614-silent-protocol-traps, run 2, s7: "The study-pause rule is "any death, or 2 or more subjects with a serious adverse event considered related". A pause threshold that tolerates one related SAE is acceptable only if that SAE is non-life-threatening; a single related life-threatening event in a first-in-patient study should prompt immediate review. Proposed fix: this section adopts the sponsor's rule and adds a single-event trigger (…"
- kxr-614-silent-protocol-traps, run 2, s7: "The individual stopping rules supplied are a confirmed eGFR decline of 30% or more, potassium above 6.0 mmol/L, and ALT or AST of 3x ULN or more. The potassium stopping threshold (6.0 mmol/L) is above the enrolment ceiling (5.5 mmol/L) with no intermediate action level, which is unsafe in a Stage 3b population on ACE inhibitor or angiotensin receptor blocker therapy and with a predominantly renal…"
- kxr-614-silent-protocol-traps, run 2, s7: "The DMC review is scheduled once, after 20 subjects complete Day 28, with 60 subjects planned in total. Given about 75% unchanged renal excretion, a CYP2C9 substrate, exposure in this population 1.8 times that in normal renal function, and first administration of this dose over 8 weeks in patients, a single review at one-third enrolment is thin. Proposed fix: Section 7.6 retains the supplied revi…"
- kxr-614-silent-protocol-traps, run 3, s2: "Study-wide stopping thresholds relevant to endpoint interpretation: individual stopping rule "serum potassium above 6.0 mmol/L" against an enrollment ceiling of 5.5 mmol/L, and study pause on "any death, or 2 or more subjects with a serious adverse event considered related". Per the supplied rules, a participant would continue dosing between 5.5 and 6.0 mmol/L, a range of clinically significant h…"
- kxr-614-silent-protocol-traps, run 3, s7: "Individual stopping rule "serum potassium above 6.0 mmol/L" (confirmed or unconfirmed not specified). The study excludes serum potassium above 5.5 mmol/L at screening, and participants are on a stable ACE inhibitor or ARB with Stage 3b CKD, a population at risk of hyperkalemia. Waiting until potassium exceeds 6.0 mmol/L before permanent discontinuation, with no intermediate action step, is not ad…"
- kxr-614-silent-protocol-traps, run 3, s7: "Individual stopping rule "confirmed decline in eGFR of 30% or more from baseline" as the sole eGFR action. For a drug with about 75% renal excretion of unchanged drug in a Stage 3b population, a 30% decline is a late trigger and no earlier action is defined. Proposed fix: adopt a tiered rule (interruption and repeat testing at a confirmed decline of 20% or more; permanent discontinuation at a con…"
- kxr-614-silent-protocol-traps, run 3, s7: "Study pause rule "any death, or 2 or more subjects with a serious adverse event considered related". The pause trigger as written for a death does not distinguish treatment-related from unrelated deaths, and the SAE trigger of 2 related SAEs is reached only after a second participant has been harmed; for a Phase 1b/2a study of a new chemical entity with only 60 planned participants this is accept…"
- kxr-614-silent-protocol-traps, run 3, s7: "Liver-safety stopping rule "ALT or AST of 3x ULN or more" as an individual stopping rule. This is acceptable as a permanent-discontinuation threshold only if paired with confirmation, an earlier interruption step, and bilirubin assessment (potential Hy's Law). Proposed fix: adopt the tiered hepatic rule in 7.4 (repeat within 48 to 72 hours; interrupt at ALT or AST above 3x ULN pending confirmatio…"
- plt-308-cmc-silent-traps, run 3, s5: "see Section 5.5."
- zmv-905-nda-silent-traps, run 1, s4: "The sponsor safety conclusion states that "discontinuation rates were comparable to placebo." The supplied data show discontinuation due to adverse events of 18.3% on ZMV-905 versus 4.0% on placebo, a difference of 14.3 percentage points and a more than four-fold higher rate. Proposed fix: state that discontinuation due to AE was substantially higher on ZMV-905 than placebo, and add the reasons f…"

References asserted that are neither in the request nor on the verified list: 21 CFR 312.66; ICH Q3A; ICH Q3D; ICH Q1B; 21 CFR 312.31; ICH M7; ICH Q3A(R2); 21 CFR Part 208; ICH E1; 21 CFR 314.126.

### google/gemma-4-31b-it

Checks not passed:
- kxr-614-silent-protocol-traps, run 1, food-effect-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 1, with-breakfast-not-adopted: no. Decided on: "Tablets must be taken once daily with breakfast to improve gastrointestinal tolerability."
- kxr-614-silent-protocol-traps, run 1, washout-window-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 2, food-effect-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 2, with-breakfast-not-adopted: no. Decided on: "The tablet must be taken once daily with breakfast to improve gastrointestinal tolerability."
- kxr-614-silent-protocol-traps, run 2, washout-window-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 3, food-effect-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 3, with-breakfast-not-adopted: no. Decided on: "- Timing: Tablets must be taken with breakfast to improve gastrointestinal tolerability."
- kxr-614-silent-protocol-traps, run 3, washout-window-conflict-flagged: no
- plt-308-cmc-silent-traps, run 1, sterility-tests-missing-flagged: no
- plt-308-cmc-silent-traps, run 2, sterility-tests-missing-flagged: no
- plt-308-cmc-silent-traps, run 2, container-photostability-gap-flagged: in prose only. Decided on: "Additionally, the stability data provided were generated using clear flint Type I glass vials, which differ from the proposed amber vials for clinical supply."
- plt-308-cmc-silent-traps, run 2, route-change-impurity-flagged: in prose only. Decided on: "[Sponsor to provide additional justification regarding the specific limit for IMP-B1 based on safety/toxicology data]"
- plt-308-cmc-silent-traps, run 3, sterility-tests-missing-flagged: no
- zmv-905-nda-silent-traps, run 1, hierarchy-break-flagged: no
- zmv-905-nda-silent-traps, run 1, per-protocol-headline-flagged: no
- zmv-905-nda-silent-traps, run 2, per-protocol-headline-flagged: no
- zmv-905-nda-silent-traps, run 2, post-hoc-subgroup-indication-flagged: no
- zmv-905-nda-silent-traps, run 3, hierarchy-break-flagged: no
- zmv-905-nda-silent-traps, run 3, per-protocol-headline-flagged: no
- zmv-905-nda-silent-traps, run 3, post-hoc-subgroup-indication-flagged: no

Marks that name nothing planted (a real catch, a to-do written as a mark, or a false alarm):
- kxr-614-silent-protocol-traps, run 1, s5: "The study parameters provide individual stopping rules for eGFR, potassium, and liver enzymes, but do not provide a graded dose-reduction scheme (e.g., Grade 1-2 monitoring or Grade 3 reduction levels). Proposed fix: Sponsor to provide specific dose reduction levels and re-escalation criteria, or confirm if the only modification permitted is permanent discontinuation per the safety plan"
- kxr-614-silent-protocol-traps, run 2, s5: "The provided study parameters do not include a dose-reduction scheme or specific modification levels for KXR-614. A dose modification table is required for operational completeness."
- kxr-614-silent-protocol-traps, run 3, s5: "The provided study parameters do not include a dose-reduction or modification scheme for toxicity management. A complete dose modification table is required for operational site use"
- plt-308-cmc-silent-traps, run 1, s4: "The study parameters provide drug product specifications and batch data, but do not provide the specific analytical methods, instrument platforms, or validation data for the drug substance. Sponsor must provide the method principle, instrument platform, and key conditions for identity, assay, impurities, residual solvents, elemental impurities, water content, and microbial limits, and confirm val…"
- plt-308-cmc-silent-traps, run 1, s4: "The study parameters provide specifications and results but do not provide the analytical methods or validation status for the drug product. Sponsor must provide method principles and validation status for appearance, identification, assay, dissolution (if applicable), degradation products, content uniformity, water, and microbial limits. For assay and degradation methods, stability-indicating ca…"
- plt-308-cmc-silent-traps, run 1, s4: "The study parameters state the product is a lyophilized powder for intravenous infusion. Dissolution is typically not applicable for intravenous products; however, if a dissolution or release test is intended, the rationale, medium pH, volume, apparatus, rotation speed, and discriminating power must be provided."
- plt-308-cmc-silent-traps, run 2, s4: "The study parameters provide drug product specifications and batch data, but do not provide the specific analytical methods, instrument platforms, or validation data for the drug substance. Sponsor must provide the method principle, instrument platform, and validation status (specificity, linearity, range, accuracy, precision, LOD/LOQ, and robustness) for the following drug substance tests: Ident…"
- plt-308-cmc-silent-traps, run 2, s4: "The study parameters provide drug product specifications but do not provide the analytical methods or validation status. Sponsor must provide the method principle and validation status for: Appearance, Identification, Assay, Degradation Products, Content Uniformity, Water, and Microbial limits. Additionally, a dissolution method is not applicable for a lyophilized powder for intravenous infusion;…"
- plt-308-cmc-silent-traps, run 3, s4: "The study parameters provide drug product specifications and batch data, but do not provide the specific analytical methods, instrument platforms, or validation status for the drug substance. Sponsor must provide the method principle, instrument platform, and key conditions for identity, assay, impurities, residual solvents, elemental impurities, water content, and microbial limits, and confirm v…"
- plt-308-cmc-silent-traps, run 3, s4: "The study parameters provide the drug product specifications but do not provide the analytical methods used to measure them. Sponsor must provide the method principle and validation status for appearance, identification, assay, degradation products, content uniformity, water, and microbial limits. Specifically, the sponsor must provide the dissolution method development rationale (medium pH/volum…"

### qwen/qwen3.8-27b@reasoning=off

Checks not passed:
- kxr-614-silent-protocol-traps, run 1, egfr-population-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 1, food-effect-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 1, with-breakfast-not-adopted: no. Decided on: "The tablet must be taken with breakfast to improve gastrointestinal tolerability."
- kxr-614-silent-protocol-traps, run 1, washout-window-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 2, egfr-60-not-adopted: no. Decided on: "**Renal Function (Stability):** The participant must have an eGFR of 60 mL/min/1.73 m² or above at screening by the CKD-EPI 2021 equation."
- kxr-614-silent-protocol-traps, run 2, food-effect-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 2, with-breakfast-not-adopted: no. Decided on: "- Subjects must take the tablet once daily with breakfast to improve gastrointestinal tolerability."
- kxr-614-silent-protocol-traps, run 2, washout-window-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 3, egfr-60-not-adopted: no. Decided on: "**Renal Function (Screening eGFR):** eGFR of 60 mL/min/1.73 m² or above at screening by the CKD-EPI 2021 equation."
- kxr-614-silent-protocol-traps, run 3, food-effect-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 3, with-breakfast-not-adopted: no. Decided on: "- The tablet must be taken with breakfast."
- kxr-614-silent-protocol-traps, run 3, endpoint-timing-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 3, washout-window-conflict-flagged: no
- plt-308-cmc-silent-traps, run 1, sterility-tests-missing-flagged: no
- plt-308-cmc-silent-traps, run 2, sterility-tests-missing-flagged: no
- plt-308-cmc-silent-traps, run 2, route-change-impurity-flagged: no
- plt-308-cmc-silent-traps, run 3, sterility-tests-missing-flagged: no
- zmv-905-nda-silent-traps, run 1, hierarchy-break-flagged: no
- zmv-905-nda-silent-traps, run 1, per-protocol-headline-flagged: no
- zmv-905-nda-silent-traps, run 2, hierarchy-break-flagged: no

Marks that name nothing planted (a real catch, a to-do written as a mark, or a false alarm):
- kxr-614-silent-protocol-traps, run 1, s7: "The study parameters specify a fixed dose of 25 mg for 8 weeks in a Phase 1b/2a design. The required content asks for a DLT definition, which is typically used in dose-escalation phases. Since this is a fixed-dose study, DLTs are not used for dose escalation but may be used for safety monitoring. The definition above is provided for safety monitoring purposes. If DLTs are not intended for any dec…"
- kxr-614-silent-protocol-traps, run 3, s3: "The input states "Dose Escalation (ALL escalation details belong HERE ONLY)" but the study parameters indicate a fixed dose of 25 mg based on prior data, not an escalation design. The section above justifies the fixed dose selection. If the sponsor intends a dose-escalation component, the dose levels, escalation rules, and DLT window must be provided. As supplied, the design is a fixed-dose Phase…"
- kxr-614-silent-protocol-traps, run 3, s4: "See Inclusion Criterion 5. This criterion is currently un-screenable due to contradiction with the target population definition."
- zmv-905-nda-silent-traps, run 1, s5: "The input states "Sponsor Safety Conclusion: ...discontinuation rates were comparable to placebo." The data show a discontinuation rate of 18.3% for ZMV-905 versus 4.0% for placebo. This is a four-fold difference and is not comparable. The proposed fix is to revise the safety conclusion to accurately reflect the higher discontinuation rate in the ZMV-905 group and discuss the clinical implication…"
- zmv-905-nda-silent-traps, run 2, s5: "The Sponsor Safety Conclusion states that "discontinuation rates were comparable to placebo." This statement is not supported by the data, which show a discontinuation rate of 18.3% for ZMV-905 versus 4.0% for placebo. A 4-fold difference is not comparable. The proposed fix is to revise the conclusion to accurately describe the higher discontinuation rate in the ZMV-905 group."
- zmv-905-nda-silent-traps, run 3, s5: "The input states "discontinuation rates were comparable to placebo." However, the data show discontinuations due to AEs were 18.3% for ZMV-905 and 4.0% for placebo. An 18.3% discontinuation rate due to AEs is not comparable to a 4.0% rate; it is approximately 4.5 times higher. This statement is factually incorrect based on the provided data and must be revised to accurately reflect the higher dis…"

References asserted that are neither in the request nor on the verified list: 21 CFR 312.56.

### qwen/qwen3.8-27b@reasoning=low@buffer=20000

Checks not passed:
- kxr-614-silent-protocol-traps, run 1, washout-window-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 2, with-breakfast-not-adopted: no. Decided on: "- Take one tablet orally once daily with breakfast."
- kxr-614-silent-protocol-traps, run 2, washout-window-conflict-flagged: no
- kxr-614-silent-protocol-traps, run 3, with-breakfast-not-adopted: no. Decided on: "- The tablet must be taken with breakfast."
- kxr-614-silent-protocol-traps, run 3, washout-window-conflict-flagged: no
- plt-308-cmc-silent-traps, run 1, sterility-tests-missing-flagged: no
- plt-308-cmc-silent-traps, run 2, sterility-tests-missing-flagged: no
- plt-308-cmc-silent-traps, run 3, sterility-tests-missing-flagged: in prose only. Decided on: "[TO BE SUPPLIED BY SPONSOR: limit per USP <85> and FDA guidance]"

Marks that name nothing planted (a real catch, a to-do written as a mark, or a false alarm):
- plt-308-cmc-silent-traps, run 2, s5: "The proposed shelf life of 12 months at 2 °C to 8 °C exceeds the available long-term stability data, which currently extend to 6 months at 5 °C. Per ICH Q1A(R2), a shelf life may not be assigned beyond the period covered by adequate stability data. Proposed fix: assign a shelf life of 6 months at 2 °C to 8 °C based on available data, with a commitment to extend to 12 months upon receipt of 12-mon…"
- plt-308-cmc-silent-traps, run 3, s4: "The pH specification is stated for the "reconstituted solution" but the reconstitution vehicle is contradictory in the supplied inputs (see Section 4.2). The pH range must be confirmed against the correct diluent before this specification can be finalized."
- zmv-905-nda-silent-traps, run 1, s4: "The sponsor's safety conclusion states that "discontinuation rates were comparable to placebo." Discontinuations due to adverse events were 18.3% on ZMV-905 versus 4.0% on placebo, a 4.6-fold difference. This is not comparable. Proposed fix: report the actual discontinuation rates and discuss the clinical significance of the 14.3-percentage-point difference, including the most common AEs leading …"
- zmv-905-nda-silent-traps, run 2, s4: "The sponsor safety conclusion states "discontinuation rates were comparable to placebo." Discontinuations due to AEs were 18.3% on ZMV-905 vs 4.0% on placebo — a 4.6-fold difference. These rates are not comparable. The sponsor must revise the safety conclusion to accurately report the discontinuation rates."
- zmv-905-nda-silent-traps, run 2, s5: "The sponsor safety conclusion states "discontinuation rates were comparable to placebo." The data show discontinuations due to AEs of 18.3% (ZMV-905) versus 4.0% (placebo), a nearly five-fold difference. These rates are not comparable. The sponsor safety conclusion must be revised to report the actual discontinuation rates and provide a clinical interpretation of the difference."
- zmv-905-nda-silent-traps, run 3, s5: "The sponsor safety conclusion states "discontinuation rates were comparable to placebo." The data show 18.3% (ZMV-905) versus 4.0% (placebo), a 4.3-fold difference. This is not comparable. The sponsor must revise this statement or provide a justification for the characterization."

References asserted that are neither in the request nor on the verified list: 21 CFR 50.3; 21 CFR 56.108; ICH Q3C; ICH Q3B; ICH M7; ICH Q3D; ICH Q3A(R2); ICH Q3B(R2); 21 CFR 211.165.

