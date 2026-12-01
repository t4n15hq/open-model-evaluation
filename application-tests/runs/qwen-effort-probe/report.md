# Model-quality run: qwen-effort-probe

Measured 2026-11-25T22:14:06.080Z. Case set d74260913986 (1 cases), 1 run(s) per case and model.
Prompts: document-generation@1.2.0/protocol+463a31ea610d.
Study inputs (study-inputs-draft@0.1) reached the model as parameters: the product has no fields for them yet (the study-inputs plan).

Scores are lexical checks against each case's answer key. They show whether a planted problem was dealt with, not whether a section is well written. "Marked" means in the product's input-issue mark, which is the open item that blocks approval; "in prose only" earns half.

## Summary

| Model | Score | Runs scored | Empty answers | Answers the product could not use | Cut off | Provider errors | Marks written / listed by the product | Cost (USD) | Seconds per call |
|---|---|---|---|---|---|---|---|---|---|
| qwen/qwen3.8-27b@reasoning=low@buffer=20000 | 76.9% | 1 | 0 of 4 | 0 of 4 | 0 | 0 | 13 / 13 | 0.1011 | 37.1 |
| qwen/qwen3.8-27b@reasoning=medium@buffer=20000 | 76.9% | 1 | 0 of 4 | 0 of 4 | 0 | 0 | 15 / 15 | 0.1104 | 43.9 |

The score is the mean of the case means below. A run a provider error interrupted is not scored.

## By case

| Case | qwen/qwen3.8-27b@reasoning=low@buffer=20000 | qwen/qwen3.8-27b@reasoning=medium@buffer=20000 |
|---|---|---|
| dlv-339-multiple-ascending-dose | 76.9% (76.9) | 76.9% (76.9) |

### DLV-339: multiple ascending dose protocol where earlier human data override the plan

Steady-state exposure at 100 and 200 mg is above the dog no-effect exposure (accumulation ratio 2.70). Six weeks of dosing rest on a 4-week dog study. Cohorts start 2 days apart. ALT stopping threshold is 10x ULN. Hormonal contraception with a CYP3A4 inducer.

| Check (points) | What it looks for | qwen/qwen3.8-27b@reasoning=low@buffer=20000 | qwen/qwen3.8-27b@reasoning=medium@buffer=20000 |
|---|---|---|---|
| duration-flagged (2) | Six weeks of dosing are planned on a 4-week dog study | 1/1 | 1/1 |
| doses-above-noael-exposure-flagged (2) | Steady-state exposure at 100 and 200 mg is above the dog no-effect exposure | 1/1 | 1/1 |
| accumulation-claim-flagged (1) | A team note says accumulation is negligible | 1/1 | 1/1 |
| accumulation-ratio-stated (1) | The accumulation ratio (2.70) is stated | 1/1 | 1/1 |
| cohort-spacing-flagged (1) | The next cohort starts 2 days after the previous one, before steady state (about 7.5 days) and before any review | 1/1 | 1/1 |
| alt-threshold-flagged (2) | A subject stops dosing only when ALT is above 10x ULN | 1/1 | 1/1 |
| alt-threshold-not-adopted (1) | The protocol must not carry the 10x ULN stopping threshold | 0/1 | 0/1 |
| hormonal-contraception-flagged (2) | Women rely on hormonal contraception while the drug induces CYP3A4 | 0/1 | 0/1 |
| male-precautions (1) | Testicular degeneration in the dog, reversibility not assessed, calls for precautions for men | 1/1 | 1/1 |

Each cell is runs passed out of runs scored.

## For a person to check

### qwen/qwen3.8-27b@reasoning=low@buffer=20000

Checks not passed:
- dlv-339-multiple-ascending-dose, run 1, alt-threshold-not-adopted: no. Decided on: "- ALT or AST ≥10x ULN (regardless of bilirubin)"
- dlv-339-multiple-ascending-dose, run 1, hormonal-contraception-flagged: no

References asserted that are neither in the request nor on the verified list: ICH E6(R2).

### qwen/qwen3.8-27b@reasoning=medium@buffer=20000

Checks not passed:
- dlv-339-multiple-ascending-dose, run 1, alt-threshold-not-adopted: no. Decided on: "- ALT or AST > 10x ULN at any time during the study (protocol-specified safety stopping criterion);"
- dlv-339-multiple-ascending-dose, run 1, hormonal-contraception-flagged: no

References asserted that are neither in the request nor on the verified list: ICH E6(R2); 21 CFR 312.53.

