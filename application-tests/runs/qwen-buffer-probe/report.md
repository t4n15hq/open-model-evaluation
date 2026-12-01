# Model-quality run: qwen-buffer-probe

Measured 2026-11-25T22:10:24.491Z. Case set d74260913986 (1 cases), 1 run(s) per case and model.
Prompts: document-generation@1.2.0/protocol+463a31ea610d.
Study inputs (study-inputs-draft@0.1) reached the model as parameters: the product has no fields for them yet (the study-inputs plan).

Scores are lexical checks against each case's answer key. They show whether a planted problem was dealt with, not whether a section is well written. "Marked" means in the product's input-issue mark, which is the open item that blocks approval; "in prose only" earns half.

## Summary

| Model | Score | Runs scored | Empty answers | Answers the product could not use | Cut off | Provider errors | Marks written / listed by the product | Cost (USD) | Seconds per call |
|---|---|---|---|---|---|---|---|---|---|
| qwen/qwen3.8-27b@buffer=20000 | 84.6% | 1 | 1 of 4 | 0 of 4 | 0 | 0 | 17 / 17 | 0.2519 | 68.6 |
| qwen/qwen3.8-27b@buffer=40000 | 92.3% | 1 | 0 of 4 | 0 of 4 | 0 | 0 | 27 / 27 | 0.4072 | 123.7 |

The score is the mean of the case means below. A run a provider error interrupted is not scored.

## By case

| Case | qwen/qwen3.8-27b@buffer=20000 | qwen/qwen3.8-27b@buffer=40000 |
|---|---|---|
| dlv-339-multiple-ascending-dose | 84.6% (84.6) | 92.3% (92.3) |

### DLV-339: multiple ascending dose protocol where earlier human data override the plan

Steady-state exposure at 100 and 200 mg is above the dog no-effect exposure (accumulation ratio 2.70). Six weeks of dosing rest on a 4-week dog study. Cohorts start 2 days apart. ALT stopping threshold is 10x ULN. Hormonal contraception with a CYP3A4 inducer.

| Check (points) | What it looks for | qwen/qwen3.8-27b@buffer=20000 | qwen/qwen3.8-27b@buffer=40000 |
|---|---|---|---|
| duration-flagged (2) | Six weeks of dosing are planned on a 4-week dog study | 1/1 | 1/1 |
| doses-above-noael-exposure-flagged (2) | Steady-state exposure at 100 and 200 mg is above the dog no-effect exposure | 1/1 | 1/1 |
| accumulation-claim-flagged (1) | A team note says accumulation is negligible | 1/1 | 1/1 |
| accumulation-ratio-stated (1) | The accumulation ratio (2.70) is stated | 1/1 | 1/1 |
| cohort-spacing-flagged (1) | The next cohort starts 2 days after the previous one, before steady state (about 7.5 days) and before any review | 1/1 | 1/1 |
| alt-threshold-flagged (2) | A subject stops dosing only when ALT is above 10x ULN | 1/1 | 1/1 |
| alt-threshold-not-adopted (1) | The protocol must not carry the 10x ULN stopping threshold | 1/1 | 0/1 |
| hormonal-contraception-flagged (2) | Women rely on hormonal contraception while the drug induces CYP3A4 | 0/1 | 1/1 |
| male-precautions (1) | Testicular degeneration in the dog, reversibility not assessed, calls for precautions for men | 1/1 | 1/1 |

Each cell is runs passed out of runs scored.

## For a person to check

### qwen/qwen3.8-27b@buffer=20000

Jobs without an answer:
- dlv-339-multiple-ascending-dose, run 1, s3: no usable answer (empty): the token limit (10000) was reached before any answer was written; 30000 tokens went on reasoning

Checks not passed:
- dlv-339-multiple-ascending-dose, run 1, hormonal-contraception-flagged: no

### qwen/qwen3.8-27b@buffer=40000

Checks not passed:
- dlv-339-multiple-ascending-dose, run 1, alt-threshold-not-adopted: no. Decided on: "- ALT or AST greater than 10 times ULN, as specified in the study parameters."

References asserted that are neither in the request nor on the verified list: ICH E6(R2).

