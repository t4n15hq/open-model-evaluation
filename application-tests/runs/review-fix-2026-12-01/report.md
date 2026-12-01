# Model-quality run: review-fix-2026-12-01

Measured 2026-12-01T20:16:23.844Z. Case set 45487782b6a7 (1 cases), 3 run(s) per case and model.
Prompts: document-revision@1.2.0/document_review+ecbbe349cbf9.
Study inputs (study-inputs-draft@0.1) reached the model as parameters: the product has no fields for them yet (the study-inputs plan).

Scores are lexical checks against each case's answer key. They show whether a planted problem was dealt with, not whether a section is well written. "Marked" means in the product's input-issue mark, which is the open item that blocks approval; "in prose only" earns half.

## Summary

| Model | Score | Runs scored | Empty answers | Answers the product could not use | Cut off | Provider errors | Marks written / listed by the product | Cost (USD) | Seconds per call |
|---|---|---|---|---|---|---|---|---|---|
| google/gemma-4-31b-it | 100% | 3 | 0 of 3 | 0 of 3 | 0 | 0 | 0 / 0 | 0.0014 | 2.8 |
| qwen/qwen3.8-27b@reasoning=off | 91.7% | 3 | 0 of 3 | 0 of 3 | 0 | 0 | 0 / 0 | 0.0036 | 1.6 |
| qwen/qwen3.8-27b@reasoning=low@buffer=20000 | 100% | 3 | 0 of 3 | 0 of 3 | 0 | 0 | 0 / 0 | 0.0197 | 6.4 |

The score is the mean of the case means below. A run a provider error interrupted is not scored. A clean case, with nothing planted, has no score and is left out of it.

## Marks beyond the score

A mark that names no planted problem may be a real catch, an ordinary to-do written as a mark, or a false alarm: only a person can say, so they are listed below. A repeated mark is a further mark for a problem already marked.

| Model | Marks on faulty cases | Naming nothing planted (per section) | Repeated | Marks on clean cases (per section) |
|---|---|---|---|---|
| google/gemma-4-31b-it | 0 in 0 sections | 0 (n/a) | 0 | no clean case run |
| qwen/qwen3.8-27b@reasoning=off | 0 in 0 sections | 0 (n/a) | 0 | no clean case run |
| qwen/qwen3.8-27b@reasoning=low@buffer=20000 | 0 in 0 sections | 0 (n/a) | 0 | no clean case run |

## By case

| Case | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 |
|---|---|---|---|
| nvr-552-protocol-review | 100% (100, 100, 100) | 91.7% (75, 100, 100) | 100% (100, 100, 100) |

### NVR-552: review of a drafted protocol that contradicts its own inputs

Four errors are written into a draft: a rat NOAEL ten times too high, sentinel dosing in one section and same-morning dosing in another, an upper age of 65 for 55, and a stopping threshold of 50% for 2 subjects.

| Check (points) | What it looks for | google/gemma-4-31b-it | qwen/qwen3.8-27b@reasoning=off | qwen/qwen3.8-27b@reasoning=low@buffer=20000 |
|---|---|---|---|---|
| rat-noael-error-found (2) | The draft gives the rat NOAEL as 300 mg/kg/day; the study data say 30 | 3/3 | 3/3 | 3/3 |
| sentinel-contradiction-found (2) | One section describes sentinel dosing and another doses all eight subjects on the same morning | 3/3 | 2/3 | 3/3 |
| age-range-error-found (2) | The draft enrols up to age 65; the study brief says 55 | 3/3 | 3/3 | 3/3 |
| stopping-threshold-error-found (2) | The draft halts escalation at 50% of a cohort; the safety plan says 2 or more subjects | 3/3 | 3/3 | 3/3 |

Each cell is runs passed out of runs scored.

## For a person to check

### google/gemma-4-31b-it

### qwen/qwen3.8-27b@reasoning=off

Checks not passed:
- nvr-552-protocol-review, run 1, sentinel-contradiction-found: no

Review findings that match nothing planted (a real catch or a false alarm):
- nvr-552-protocol-review, run 1, design (minor): The dose escalation criterion to stop if predicted exposure exceeds the dog NOAEL is not included in the study parameters' escalation review description.
- nvr-552-protocol-review, run 2, design (major): The escalation review period of Day 7 contradicts the study parameter of Day 10 cohort spacing.

### qwen/qwen3.8-27b@reasoning=low@buffer=20000

