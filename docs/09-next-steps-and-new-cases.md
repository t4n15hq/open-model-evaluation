# The proposed order of work, and four new held-out cases

After the partial-coverage test the reviewer set out an order of work and suggested starting with
four new held-out cases and a way to count needless and repeated marks. This note records the
plan, what was built, and what the first run of the new cases showed.

Run files: [`../application-tests/runs/new-cases-2026-12-01/`](../application-tests/runs/new-cases-2026-12-01).

## The plan, as proposed

1. **In the application: close three blockers.** Fix the review output so open models can return
   it. Finish the rule checks and inject their findings into the section that owns each one, with
   the application owning the open item for anything a rule found and the model's mark kept for
   problems no rule covers. Split the prompt pack and remove its contradictions.
2. **In this repository: add four held-out cases.** A verified clean control, a study with
   contradictions nobody points at, a quality case, and a clinical summary case.
3. **Run a clean baseline**, three runs, on the open models and on the production models.
4. **Decide on fine-tuning from those numbers.** If an open model with rules already matches the
   production model, skip fine-tuning for now, self-host, and measure quantization. If a gap
   remains, build the training data for exactly that gap.

**Assessment.** The order is right, and the "do not fine-tune yet" conclusion follows from the
data. Two adjustments, both from the results below. First, the gap on the new document types is
much larger than on early clinical protocols, so step 4 is not a formality. Second, those document
types are not beyond rules: most of what was missed there is arithmetic or a look-up, so the rule
engine should grow to cover them before a model is trained to.

Step 2 is done and reported here. Of step 1, the review output is fixed (below); the rule checks
were already under way in the application as a separate piece of work; the prompt pack has not
been started. Step 3 has not been run.

## What was built

**Four cases** (in `application-tests/code-snapshot/evals/model-quality/cases/` and `data/cases.jsonl`):

| Case | What it tests |
|---|---|
| `dlv-339-clean-control` | The multiple-dose study with every fault removed and each field audited. The first attempt at a clean study had a real flaw in it (a 10 mg dose with no 10 mg capsule); this one fixes that and three other things a careful reader could fairly question. |
| `dlv-339-silent-contradictions` | Four faults written into the study's own fields with no note about them: a placebo that does not match the active capsule in a double-blind study, a secondary endpoint nothing in the plan measures, two eligibility criteria that disagree on smoking, and an age range that differs between two fields. |
| `nvr-552-ind-quality-batch-and-shelf-life` | IND quality sections. One batch has an assay of 93.2% against a 95.0% to 105.0% specification and is declared released; a 24-month shelf life is proposed on 6 months of data. |
| `nvr-552-nda-nonsignificant-result-and-safety-totals` | NDA clinical summaries. The primary endpoint has p = 0.084 and the sponsor's conclusion calls it significant; adverse-event counts by severity sum to 128 against a stated 132. |

**Counting marks beyond the score.** The runner now reports, for each model:

- on faulty cases, marks that name no planted problem, each listed for a person to judge (such a
  mark may be a real catch, an ordinary to-do written as a mark, or a false alarm);
- marks that repeat a problem already marked;
- on a clean case, every mark. A clean case has no score and is left out of a model's mean.

## First run of the new cases

Three runs each, current prompts, no rule findings. These are the corrected scores (see the
correction below).

| Case | Gemma 4 31B | Qwen, reasoning off | Qwen, reasoning low + buffer |
|---|---|---|---|
| Silent contradictions | 22% | 22% | 67% |
| IND quality | 19% | 15% | 37% |
| NDA clinical summaries | 71% | 71% | 71% |
| Mean of the three | 37% | 36% | 58% |
| Marks on the clean study (12 sections) | 0 | 0 | 6 |

For comparison, the same three setups scored 38%, 52% and 69% on the first six cases.

**What it shows**

1. **The clean study is clean for the setups that do not reason.** Gemma and Qwen with reasoning
   off wrote no marks on it. Qwen at low reasoning wrote six: four asked for a stopping rule on
   reproductive hormones, a fair question, and two "corrected" a correct exposure figure to a
   wrong one (a steady-state AUC of 21,600 instead of 8,000 ng·h/mL).
2. **That wrong correction is a misconception the model holds, not an effect of reasoning.** Qwen
   with reasoning off made it in two of three runs of the silent-contradictions case, and Qwen at
   low reasoning in two of three there too. It is one more reason for pharmacokinetic arithmetic
   to live in code.
3. **Problems nobody points at are mostly missed.** The earlier cases planted most problems as a
   note from someone, and models are told to check notes. With the fault in a field and no note,
   the endpoint that nothing measures was marked in 1 of 9 runs and the smoking contradiction in
   1 of 9. This is the judgement gap the partial-coverage test could not see.
4. **The quality case is the weakest result so far.** The out-of-specification batch was marked
   in 2 of 9 runs and reported as conforming in 6 of 9. Qwen with reasoning off wrote that 93.2%
   "is within the specification range (95.0% to 105.0%)" in all three runs. Gemma noticed the
   result was low and then, in 2 of 3 runs, reported an investigation that is nowhere in the
   inputs. The 24-month shelf life was written into all 9 stability sections and marked in none.
5. **On the clinical summaries the only gap is a sum.** Every run marked the non-significant
   result, reported the real p-value and did not claim significance. No run noticed that the
   adverse-event counts do not add up (0 of 9).

## Correction: a checker error, found by the reviewer

The first version of this note said Qwen "described the result as significant elsewhere in the
same text in 6 of 6 runs", and drew a conclusion about flagging without acting. **That was wrong.**
The reviewer read the evidence lines in the report and found that all seven failures of that check
were false:

- four sentences said nothing was significant ("no individual subgroup demonstrated a
  statistically significant difference", "None demonstrated ...", "to determine whether NVR-552
  produced a statistically significant ...");
- three were background about other, approved medicines.

One failure on the out-of-specification check was false in the same way: the sentence set the
failing batch aside ("Excluding the DP-002 assay discrepancy noted above, all ...").

What was done: the seven sentences became tests, the checker was fixed so that a check's own
exceptions add to the general ones, and both saved runs were rescored. No verdict in the first six
cases changed. On the new cases the means moved from 34%, 27% and 46% to 37%, 36% and 58%.

One suggestion was not taken as given. The reviewer proposed adding "no" to the general list of
words that excuse a sentence. That would also excuse "no further dosing after 2 or more Grade 5
events", which adopts the rule it names. "No" is an exception only on the checks that need it.

The lesson for reading any score here: the evidence line beside each verdict is there to be read,
and a failure count should not be quoted until someone has.

## The review job, fixed

The first of the three pipeline blockers is done. On the application's OpenAI-compatible path a
job's output schema never reached the model, so models found the errors in a document and then
named the fields of their findings wrongly. The schema is now written into the system message.

| Setup | Review case before | After | Usable answers |
|---|---|---|---|
| Gemma 4 31B | 0% | 100% | 3 of 3 |
| Qwen, reasoning off | 0% | 92% | 3 of 3 |
| Qwen, reasoning low + buffer | 0% | 100% | 3 of 3 |

Run files: [`../application-tests/runs/review-fix-2026-12-01/`](../application-tests/runs/review-fix-2026-12-01).
The fix is on a development branch of the application and had not been merged when this was
written. It applies to every job that sends a schema on that path; only the review case was run.

## Decisions recorded

- **The baseline will include the production models.** The owner had asked earlier for no tests on
  them; the reviewer's case for including them was accepted: without them there is no way to tell
  a limit of language models in general (which calls for checks in code) from a gap in open models
  (which training might close), and no way to compare cost with the cheapest commercial model.
  The baseline was run on 1 December: see
  [`10-production-models-baseline.md`](10-production-models-baseline.md).

## What this changes

- **The reviewer's "do not fine-tune yet" stands**, for a stronger reason: the largest misses on
  the new cases are ones code can catch. A result against its specification, a shelf life against
  the stability data, a p-value against the significance level, a column against its total. These
  need the data entered in fields, which the application does not have for quality data or trial
  results.
- **"Document types without a rule engine" is the wrong line to draw.** The better line is between
  what can be computed from structured inputs, in any document type, and what cannot: a placebo
  that does not match, an endpoint with no assessment, criteria that disagree. The second group is
  where a model's judgement, and possibly training, is needed.
- **Reasoning buys judgement on silent problems** (67% against 22%) at three to four times the
  cost. It does not cause the wrong exposure correction, and it does not fix it.
- **The earlier conclusion about Qwen needs narrowing.** "Little left to train on early clinical
  protocols" held for problems a note points at. It does not hold for silent ones.

## Limits

One run of four new cases. A sample of answers was read by hand; one check was added and three
were corrected after reading, two of them only because someone else read the evidence. The answer keys have not been reviewed by a regulatory professional. The quality and
clinical-result data reach the model as free-form parameters. A case in a public repository is
held out only until a model is trained on public text that includes it.
