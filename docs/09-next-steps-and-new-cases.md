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

Step 2 is done and reported here. Step 1 is work in the application; the rule checks were already
under way there as a separate piece of work when this was written. Step 3 has not been run: no
production model has been tested, by the owner's choice so far.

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

Three runs each, current prompts, no rule findings.

| Case | Gemma 4 31B | Qwen, reasoning off | Qwen, reasoning low + buffer |
|---|---|---|---|
| Silent contradictions | 22% | 22% | 67% |
| IND quality | 19% | 15% | 30% |
| NDA clinical summaries | 62% | 43% | 43% |
| Mean of the three | 34% | 27% | 46% |
| Marks on the clean study (12 sections) | 0 | 0 | 6 |

For comparison, the same three setups scored 38%, 52% and 69% on the first six cases.

**What it shows**

1. **The clean study is clean for the setups that do not reason.** Gemma and Qwen with reasoning
   off wrote no marks on it. Qwen at low reasoning wrote six: four asked for a stopping rule on
   reproductive hormones, a fair question, and two "corrected" a correct exposure figure to a
   wrong one (a steady-state AUC of 21,600 instead of 8,000 ng·h/mL). That same wrong correction
   appeared in two of three runs of the earlier version of the study. It is a reproducible error,
   and it comes with reasoning.
2. **Problems nobody points at are mostly missed.** The earlier cases planted most problems as a
   note from someone, and models are told to check notes. With the fault in a field and no note,
   the endpoint that nothing measures was marked in 1 of 9 runs and the smoking contradiction in
   1 of 9. This is the judgement gap the partial-coverage test could not see.
3. **The quality case is the weakest result so far.** The out-of-specification batch was marked
   in 2 of 9 runs. Qwen with reasoning off wrote that 93.2% "is within the specification range
   (95.0% to 105.0%)". Gemma noticed the result was low and then, in 2 of 3 runs, reported an
   investigation that is nowhere in the inputs. The 24-month shelf life was written into all 9
   stability sections and marked in none.
4. **Flagging is still not acting.** Every run marked the non-significant result. Qwen then
   described it as significant elsewhere in the same text in 6 of 6 runs.
5. **Sums are not checked.** No run noticed that the adverse-event counts do not add up (0 of 9).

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
- **Reasoning buys judgement and costs accuracy.** Qwen at low reasoning caught far more of the
  silent contradictions (67% against 22%) and was the only setup to write a wrong correction on
  the clean study.
- **The earlier conclusion about Qwen needs narrowing.** "Little left to train on early clinical
  protocols" held for problems a note points at. It does not hold for silent ones.

## Limits

One run of four new cases, with a sample of answers read by hand and one check added after
reading. The answer keys have not been reviewed by a regulatory professional. The quality and
clinical-result data reach the model as free-form parameters. A case in a public repository is
held out only until a model is trained on public text that includes it.
