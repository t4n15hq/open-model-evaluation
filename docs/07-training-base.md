# Using this repository as the base for training a model

Read this before loading anything into a training script. Then read
[`08-review-and-follow-up.md`](08-review-and-follow-up.md): two later experiments narrowed what a trained model
needs to do, and [`09-next-steps-and-new-cases.md`](09-next-steps-and-new-cases.md), which adds four held-out
cases and shows where the open models are weakest.

## What is here, and what it is good for

| Material | Where | Use it as |
|---|---|---|
| Ten application test cases with planted problems and answer keys | `data/cases.jsonl`, `application-tests/code-snapshot/evals/model-quality/cases/` | **Held-out test set.** Never train on these. |
| Three chat cases with 13-task prompts and answer keys | `prompts/` | Held-out test set for the chat format, and examples of how to design a case. |
| The exact requests the application sends | `application-tests/requests/`, the `messages` field in `data/section_job_runs.jsonl` | The input format a fine-tuned model must be trained on. |
| 176 section and review answers with automatic verdicts | `data/section_job_runs.jsonl` | A baseline, and a catalogue of failures. Not training targets. |
| 23 chat replies with reasoning, and 12 pasted answers | `data/chat_test_replies.jsonl`, `chat-tests/` | The same, with hand scores per case in `chat-tests/scorecard.md`. |
| System prompt versions 1 to 3 with reference facts | `prompts/` | Evidence of which prompt rules moved scores. |
| Findings and plans | `docs/` | The specification of what a trained model has to do better. |

## What is not here

- **No reviewed, correct documents.** Every answer in this repository came from a model under
  test and has known faults. The best chat answer scored 23 of 26. Do not fine-tune on them as
  they are.
- **Not enough data to train on.** Ten cases and 28 distinct prompts. A fine-tune needs hundreds
  to thousands of varied examples.
- **A baseline for Claude now exists** (added 1 December): Sonnet 5.5 at 97.8% and Haiku 5.5 at
  84.0% on the nine scored cases. See [`10-production-models-baseline.md`](10-production-models-baseline.md).
- **No answer key reviewed by a regulatory professional.**

## Rules for keeping the test honest

1. The ten cases and the three chat cases stay out of all training data, including near-copies
   (the same drug with a number changed). Once a model has seen them, their scores mean nothing.
2. Write new held-out cases before each round of training and keep them out too.
3. Change the checks only after reading the answers by hand, and say what changed.
4. Report three runs, not one.

## What the trained model has to do better

In order of how much the measurements say it matters:

| Behaviour | Evidence here |
|---|---|
| Notice an unsafe value that is simply part of the plan, and flag it | Stopping rules flagged in 1 of 18 runs without reasoning |
| Fix what it flags, not write it into the document anyway | Qwen flagged the ALT threshold 3 of 3 times and still wrote it in all 3 |
| Do the arithmetic: starting dose, accumulation, exposure margins | 0 of 6 runs without reasoning |
| Use the application's mark format, and only for real input problems | Qwen: 126 marks in 42 sections, many not input problems |
| Give the right reason, not an invented one | Qwen's "conversion factor of 12.5" |
| Cite only what it is sure of; mark the rest | Wrong citations tagged as certain in every early run |
| Return review findings in the exact fields the application requires | 0 of 10 review answers usable |
| Write nothing that the inputs do not support | Checked in the IND case; held in 9 of 9 runs |
| Do this without tens of thousands of reasoning tokens | Qwen's best quality cost 35,000 or more reasoning tokens a section |

Before training for the first three, remember that the study-inputs plan proposes doing them in code. A model
that is handed the rule checks' findings has a far easier job than one that has to find them.

## How to build the training data

A suggested route. None of it has been tried.

1. **A generator of synthetic studies.** Vary the things the cases vary: species, reference doses,
   exposures, half-life, dosing interval and duration, population, stopping rules, team notes that
   are right or wrong. Plant zero, one or several problems per study. Include clean studies, or
   the model learns to flag everything.
2. **Answers computed by code.** For every arithmetic check (human equivalent dose, maximum
   starting dose, accumulation ratio, steady-state exposure, hERG margin, duration against the
   animal study) compute the correct value from the generated inputs. The table of rule checks in
   `plans/study-inputs-plan.md` lists the formulas and the three cases give worked values to test
   the generator against.
3. **Target documents.** For each study and section, produce the section a careful writer would:
   written on the safe basis, each planted problem marked once in the application's format with the
   computed values, nothing invented. A strong model can draft these from the computed answers;
   people review a sample. Check the terms of any commercial model before using its output to
   train another model.
4. **The real request format.** Build each training input with the same code that will build
   requests in production, so the model trains on exactly what it will be sent. If the prompts are
   about to be reworked, train on the prompt you will ship. The requests in this repository show
   the format as it stood during these tests.
5. **Review examples.** Drafts with errors written in, and the findings in the exact JSON fields.
6. **A check of the data itself.** Run the automatic checks over the targets. A target that fails
   its own case's checks is a bad target.

## How to train and judge

1. Start from the setup that scored best here: Qwen 3.8 27B. Check the model's licence allows
   fine-tuning and commercial use.
2. Try a low-rank adapter first. It is cheap and reversible.
3. Decide in advance whether the model is to reason. The best open result here needed reasoning;
   a fine-tune that reaches the same score with reasoning off would be the real saving (0.6 cents
   against 2 cents a section, and three times faster).
4. Evaluate with the runner on the held-out cases, three runs, and compare with the table in
   [`04-results.md`](04-results.md). The bar to beat is 69% overall and 82% on the section cases.
5. Read a sample of the answers. A higher score from a model that has learned to write the mark
   format around everything is not an improvement.
6. Then quantize, and evaluate again.

## Loading the data

```python
import json

runs = [json.loads(line) for line in open("data/section_job_runs.jsonl")]
main = [r for r in runs if r["run_set"] == "open-models-2026-11-25"]

# One record: the request the application built, the answer, and the verdicts on it.
r = main[0]
r["messages"]          # [{"role": "system", ...}, {"role": "user", ...}]
r["output"]            # the section text ("" when the job failed)
r["checks"]            # [{"id", "outcome": "pass" | "partial" | "fail", "looks_for", "evidence"}]
r["usage"]             # tokens, cost, seconds
```

Field lists are in [`../data/README.md`](../data/README.md).
