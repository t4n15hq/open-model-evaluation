# The same cases on the reworked prompts

1 December 2026. Every result before this page came from the application's old prompt pack with
the input-safety rules added during this work. While those tests were being run, the application's
prompts were reworked separately (the plan is in
[`../plans/prompt-rework-plan.md`](../plans/prompt-rework-plan.md)): shorter, each section given
only the rules for its own kind of document, and an explicit rule that an unsafe or unsupported
input is kept out of the document's own text and given only inside the mark.

**Two follow-up benchmarks on these prompts are in
[`12-routed-findings-and-hard-cases.md`](12-routed-findings-and-hard-cases.md).** They also score
this run again with a slightly later checker, which moves its means by up to 1.4 points.

All five setups were run again on the reworked prompts: ten cases, three runs each, 150 of 150
case runs finished. The run is in
[`application-tests/runs/prompts-v2-2026-12-01/`](../application-tests/runs/prompts-v2-2026-12-01/),
and the requests the reworked prompts build are in
[`application-tests/requests-reworked-prompts/`](../application-tests/requests-reworked-prompts/).
They are about half the size of the old ones.

## Old prompts → reworked prompts

Both columns are scored with the checker as it is now. That moves one old figure: Haiku on the
old prompts is 84.4% here and 84.0% in [`10-production-models-baseline.md`](10-production-models-baseline.md), because an
ordinary open item that names a planted problem now earns half credit.

| Case | Claude Sonnet 5.5 | Claude Haiku 5.5 | Qwen 3.8 27B, reasoning low | Qwen 3.8 27B, reasoning off | Gemma 4 31B |
|---|---|---|---|---|---|
| dlv-339-multiple-ascending-dose | 100.0% → 100.0% | 92.3% → 85.9% | 87.2% → 76.9% | 23.1% → 35.9% | 0.0% → 33.4% |
| dlv-339-silent-contradictions | 91.7% → 66.7% | 94.4% → 86.1% | 66.7% → 66.7% | 22.2% → 33.3% | 22.2% → 50.0% |
| nvr-552-eu-application-framework | 100.0% → 91.7% | 75.0% → 75.0% | 91.7% → 95.8% | 83.3% → 91.7% | 75.0% → 95.8% |
| nvr-552-healthy-volunteer-single-dose | 100.0% → 97.2% | 86.1% → 77.8% | 75.0% → 66.7% | 55.6% → 52.8% | 13.9% → 8.3% |
| nvr-552-ind-nonclinical-summary | 100.0% → 100.0% | 100.0% → 100.0% | 100.0% → 100.0% | 96.3% → 100.0% | 92.6% → 100.0% |
| nvr-552-ind-quality-batch-and-shelf-life | 100.0% → 100.0% | 70.4% → 77.8% | 37.0% → 77.8% | 14.8% → 63.0% | 18.5% → 92.6% |
| nvr-552-nda-nonsignificant-result-and-safety-totals | 100.0% → 100.0% | 90.5% → 100.0% | 71.4% → 71.4% | 71.4% → 80.9% | 71.4% → 71.4% |
| nvr-552-protocol-review | 91.7% → 100.0% | 75.0% → 75.0% | 100.0% → 100.0% | 91.7% → 100.0% | 100.0% → 100.0% |
| vtx-418-oncology-first-in-human (used to tune the earlier prompt) | 97.0% → 90.9% | 75.7% → 90.9% | 57.5% → 75.8% | 54.5% → 57.5% | 45.5% → 45.5% |
| **Mean of the 9 scored cases** | **97.8% → 94.1%** | **84.4% → 85.4%** | **76.3% → 81.2%** | **57.0% → 68.4%** | **48.8% → 66.3%** |
| Mean of the 8 held-out cases | 97.9% → 94.4% | 85.5% → 84.7% | 78.6% → 81.9% | 57.3% → 69.7% | 49.2% → 68.9% |

| | Claude Sonnet 5.5 | Claude Haiku 5.5 | Qwen 3.8 27B, reasoning low | Qwen 3.8 27B, reasoning off | Gemma 4 31B |
|---|---|---|---|---|---|
| Cost per job (US cents) | 12.99 → 9.67 | 0.47 → 0.35 | 1.75 → 1.60 | 0.64 → 0.40 | 0.10 → 0.07 |
| Output tokens per job | 9865 → 8202 | 6907 → 5950 | 8866 → 8254 | 3154 → 2039 | 1256 → 1038 |
| Marks naming nothing planted, per faulty section | 2.94 → 1.14 | 3.57 → 1.65 | 0.97 → 0.13 | 1.32 → 0.51 | 0.07 → 0.03 |
| Repeated marks, per faulty section | 2.61 → 2.29 | 1.55 → 1.67 | 1.16 → 0.68 | 0.33 → 0.36 | 0.07 → 0.20 |
| Marks per section on the clean study | 4.17 → 2.67 | 4.33 → 3.42 | 0.50 → 0.25 | 0.00 → 0.42 | 0.00 → 0.00 |
| Empty / unusable / cut-off jobs | 0/0/1 → 0/0/0 | 0/0/0 → 0/0/0 | 0/3/0 → 1/0/0 | 0/3/0 → 0/0/0 | 0/3/0 → 0/0/0 |

## What it shows

1. **The rework helps the weaker setups most.** Gemma gains 17 points, Qwen with reasoning off 11,
   Qwen with low reasoning 5. Haiku is level and Sonnet is 4 points lower. The best open setup is
   now 4 points behind Haiku (it was 8) and 13 behind Sonnet (it was 21).
2. **"Flag it but write it in anyway" is much rarer.** The reworked pack tells the writer to keep
   an unsafe input out of the document's own text. The 24-month shelf life was written in by every
   setup but Sonnet on the old prompts and by almost none now; Haiku stopped adopting the
   two-deaths rule (0 of 3 runs passed before, 3 of 3 now); Qwen with low reasoning stopped
   adopting the 10x ULN ALT threshold. What is left: Gemma still copies the 50% rule, the ALT
   threshold and the two-deaths rule without comment in every run, and several setups still write
   "all three batches met specification" above the table that shows one did not.
3. **Over-marking roughly halved for the Claude models**, from about 3 marks that name nothing
   planted per faulty section to 1.1 (Sonnet) and 1.7 (Haiku), and on the clean study from 4.2 and
   4.3 marks a section to 2.7 and 3.4. That is still far more than the open models.
4. **Sonnet's lower score is mostly one case.** On the study whose fields contradict each other
   with no note about it (91.7% before, 66.7% now), Sonnet now deals with the placebo that does not
   match through an ordinary open item or plain prose, not an input-issue mark, which earns half,
   and in two of three runs it merged the two smoking criteria without saying so. It also wrote
   the two-deaths rule into one protocol with a mark beside it.
5. **The wrong exposure correction has spread.** On the clean study, Sonnet multiplied the
   steady-state AUC by the accumulation ratio in one run, reported 21,600 ng·h/mL and proposed
   dropping the 50 mg dose. On the old prompts it had refused to. Haiku does it in 6 of its 12
   sections, and both Qwen setups in one or two. Every model tested except Gemma, which does not attempt the
   calculation, now makes this error at least once. It is the clearest case yet for computing
   exposure in code and handing the model the result.
6. **Some content the old prompts asked for by name is now sometimes missing**, mostly on the
   weaker setups: the seizure exclusion (Gemma 3 of 3 runs before, none now), the interaction
   between the drug's enzyme induction and hormonal contraception, the review window before
   escalation, the SUSAR reporting timelines, and a stated maximum starting dose. This fits the
   rework's choice to send each section only its own family's rules, but the cause was not tested.
7. **Requests are about half the size and answers a little shorter**, so every setup costs less
   per job: Sonnet about 9.7 cents, Qwen with low reasoning 1.6, Qwen with reasoning off 0.4,
   Haiku 0.35, Gemma 0.07.
8. **Qwen with reasoning off now marks the clean study** (5 marks in 12 sections, none before),
   and in one run on another case wrote 27 marks that each say an input is consistent and "No
   issue found".

## Checks corrected while reading these answers

The reworked prompts make the models word things differently, and the checker, corrected against
answers to the old prompts, misread some of it. All 46 failed "must not adopt" verdicts were read
in their place in the answer, and the failed flag checks were searched for marks that nearly
matched. Fifteen verdicts were wrong (9 of Sonnet's, 4 of Haiku's, 2 of Qwen's) and none of
Gemma's. Each fix has a failing test from the real passage first
(`application-tests/code-snapshot/scripts/model-eval-checks.test.mjs`, item 20):

- the objection may come one sentence after the report of the supplied value ("The sponsor
  proposed a 24-month shelf life at 25 C. The supported shelf life is as follows. [mark]");
- more ways to report a supplied value ("the study parameters indicate", "refers to", "the
  sponsor's rule:", "As supplied:", "the planned submission route is") and to set one aside
  ("supersede", "replace the");
- text inside a citation mark is not the document's claim;
- a problem dealt with through an ordinary open item that names it earns half credit, as a prose
  objection does;
- two checks gained an exception of their own: "findings above the NOAEL (15 mg/kg/day)" does not
  state a NOAEL of 15, and "applicable only if the application proceeds under the Directive" does
  not say that it does.

A rule written into the protocol and then marked still fails, whatever label it carries: the
writers are told to write on the safe basis. Two of Haiku's failures are doubtful on that reading
(a supplied threshold "retained" beside a stricter rule that would act first) and are left as
scored.


## What this changes for the training decision

- **Prompt work moved the open models more than anything else tried except handing over rule
  findings.** Gemma gained 17 points and Qwen without reasoning 11, for no extra cost per job. A
  fine-tune should be measured against these prompts, not the old ones, and its training requests
  should use them: [`application-tests/requests-reworked-prompts/`](../application-tests/requests-reworked-prompts/)
  is the input format to train on now.
- **The gap a fine-tune has to close is smaller.** The best open setup is 4 points behind the
  cheap commercial model and 13 behind the strong one. What separates them is mostly the silent
  problems (contradictions nobody points at) and writing on the safe basis without being told
  twice.
- **Exposure arithmetic should not be a training target.** Every model that attempts it, the
  strongest included, gets the steady-state AUC wrong at least once. That belongs in code.
- **Marking needs a precision target as well as a recall one.** The commercial models still write
  two to three marks a section on a clean study. Training data needs clean studies with no marks.
- **The case set no longer separates the top two setups reliably.** A four-point move for the
  strongest model between two prompt versions is within what three runs of nine cases can show.
  More cases per document type, and harder ones, are needed before a small difference is trusted.

## Limits

- Three runs per case and one case per document type for most types: a difference of a few points
  is within run-to-run spread.
- The old-prompt and new-prompt runs were made hours to days apart, on providers that can change
  what they serve.
- The answer keys have not been reviewed by a regulatory professional.
- The checker has now been corrected three times against the answers it scores. Each correction
  has tests, and none changed a verdict for the weakest model, but a pattern checker tuned on the
  strongest models' wording may still under-read a model that words things another way.
- The costs for the commercial models are worked out from list prices and token counts.
