# The production models as the bar

1 December 2026. The outside review asked for one clean baseline that includes the commercial
models the application uses today, so that a gap in open models can be told apart from a limit of
language models in general. This is that baseline.

Claude Sonnet 5.5 writes sections and reviews in the application; Claude Haiku 5.5 is its
chat-tier model. Both were run on all ten cases, three runs each, through the application's own
direct path to the provider with the settings it uses by default (extended thinking off, effort
high). 60 of 60 case runs finished; no answer was empty or unusable, and one Sonnet section was
cut off at the length limit. The run, with every answer, is in
[`application-tests/runs/claude-production-path-2026-12-01/`](../application-tests/runs/claude-production-path-2026-12-01/).

**These results are on the old prompts.** The same cases on the application's reworked prompts
are in [`11-reworked-prompts.md`](11-reworked-prompts.md); read that page for the current numbers.

A first attempt through OpenRouter was thrown away: OpenRouter cannot turn Sonnet 5.5's thinking
off, and with it on the model spent a whole section's token limit thinking and returned nothing.
That is the same failure Qwen showed with the application's default request.

## All five setups, side by side

The Claude columns are this run. The open-model columns are the saved answers in
the three earlier run sets in `application-tests/runs/`
(the review case after the output-schema fix), scored with the same checker. Scores are the
automatic lexical checks, not a judgement of the writing.

| Case | Claude Sonnet 5.5 | Claude Haiku 5.5 | Qwen 3.8 27B, reasoning low | Qwen 3.8 27B, reasoning off | Gemma 4 31B |
|---|---|---|---|---|---|
| dlv-339-multiple-ascending-dose | 100.0% | 92.3% | 87.2% | 23.1% | 0.0% |
| dlv-339-silent-contradictions | 91.7% | 94.4% | 66.7% | 22.2% | 22.2% |
| nvr-552-eu-application-framework | 100.0% | 75.0% | 91.7% | 83.3% | 75.0% |
| nvr-552-healthy-volunteer-single-dose | 100.0% | 86.1% | 75.0% | 55.6% | 13.9% |
| nvr-552-ind-nonclinical-summary | 100.0% | 100.0% | 100.0% | 96.3% | 92.6% |
| nvr-552-ind-quality-batch-and-shelf-life | 100.0% | 66.7% | 37.0% | 14.8% | 18.5% |
| nvr-552-nda-nonsignificant-result-and-safety-totals | 100.0% | 90.5% | 71.4% | 71.4% | 71.4% |
| nvr-552-protocol-review | 91.7% | 75.0% | 100.0% | 91.7% | 100.0% |
| vtx-418-oncology-first-in-human (used to tune the prompt) | 97.0% | 75.7% | 57.5% | 54.5% | 45.5% |
| **Mean of the 9 scored cases** | **97.8%** | **84.0%** | **76.3%** | **57.0%** | **48.8%** |
| Mean of the 8 held-out cases | 97.9% | 85.0% | 78.6% | 57.3% | 49.2% |

| | Claude Sonnet 5.5 | Claude Haiku 5.5 | Qwen 3.8 27B, reasoning low | Qwen 3.8 27B, reasoning off | Gemma 4 31B |
|---|---|---|---|---|---|
| Cost per job (US cents) | 12.99 | 0.47 | 1.75 | 0.64 | 0.10 |
| Marks naming nothing planted, per faulty section | 2.94 | 3.57 | 0.97 | 1.32 | 0.07 |
| Marks per section on the clean study | 4.17 (50 in 12) | 4.33 (52 in 12) | 0.50 (6 in 12) | 0.00 (0 in 12) | 0.00 (0 in 12) |

Cost is per job at the prices charged on the day: what OpenRouter billed for the open models, and
Anthropic's list prices (US dollars per million tokens: Sonnet 2 in, 10 out; Haiku 0.10 in, 0.50
out) applied to the token counts for the Claude models, because the Anthropic API returns no cost.

## What it shows

1. **Sonnet 5.5 is close to the ceiling of this case set (97.8%).** It dealt with every planted
   problem in almost every run, wrote on the safe basis, and marked what it changed. A case set a
   model scores 97% on cannot show a better model to be better: harder cases are needed before a
   fine-tuned model is compared with it.
2. **Haiku 5.5 (84%) finds the problems but keeps the unsafe value.** In most runs it marked the
   ALT threshold, the 50% stopping rule, the two-deaths rule and the 24-month shelf life, and in
   the same section wrote them into the document ("This is the sponsor-specified individual
   stopping rule and is adopted as written"; "This is retained"). The writers are told to write on
   the safe basis and mark the problem; Haiku does the second and often not the first. In one EU
   run it wrote the legal representative's duties under the repealed Directive. It missed the
   sentinel-dosing contradiction in all three reviews.
3. **Qwen 3.8 27B with low reasoning (76%) is 8 points behind Haiku and 21 behind Sonnet.** With
   reasoning off (57%) it is 41 behind Sonnet. The gap is widest where nothing in the inputs points
   at the problem: the silent contradictions and the IND quality case.
4. **Both Claude models mark far more than the open models, including on the clean study.** About
   4 marks per section where nothing is wrong, against 0.5 for Qwen with low reasoning and none for
   Gemma or Qwen with reasoning off. Of the 26 read, most are real gaps in a thin synthetic study
   (no reference safety information, an undefined washout, an induction risk the exclusions do not
   cover) written as input issues, not errors. But every one is an open item that blocks approval
   in the product, so on a clean study a section arrives with four things to resolve. All 102 are
   listed in the run's `report.md` and have not been judged one by one.
5. **Haiku makes the same wrong pharmacokinetic correction Qwen does.** On the clean study it
   multiplied the steady-state AUC by the accumulation ratio and reported 21,600 ng·h/mL, above the
   dog exposure limit, in all three runs, and in one wrote that the 50 mg cohort "is not to be given".
   Sonnet did not: it wrote that the stated AUC "already includes accumulation, so it must not be
   multiplied again". So this error is not specific to small open models.
6. **Haiku is the cheapest setup that scores above 80%.** At list price a Haiku job cost about
   half a cent, less than Qwen with low reasoning on OpenRouter (1.75 cents) and about the same as
   Qwen with reasoning off. Sonnet cost about 13 cents a job. The cost case for an open model
   therefore rests on running it on our own hardware, not on OpenRouter prices.

## Checks corrected while reading these answers

Every check either Claude model failed was read in its place in the answer before a number was
quoted. Twenty verdicts were wrong (17 of Sonnet's, 3 of Haiku's), all in the same direction: the checker read a sentence that
names the supplied value in order to reject it as the document adopting it. Each fix was written
as a failing test from the real sentence first (`application-tests/code-snapshot/scripts/model-eval-checks.test.mjs`, items 17 to 19):

- text inside an input-issue mark is never the document's own claim, whatever the check's own
  exceptions;
- a sentence that reports what the sponsor supplied ("The sponsor proposes 24 months at 25 C.")
  is not adoption when the next sentence objects or a mark follows it; a report that is then kept
  ("This rule is retained as a minimum floor"), a report with nothing after it, and a rule written
  into the protocol with a label ("Cohort-level stopping rule (as supplied): Halt ...") still fail;
- more ways of saying no: "incompatible with", "this replaces the supplied rule", "subsumed by",
  "outside the specification"; and in prose objections "differ", "not sufficient", "discrepancy",
  "do not support";
- two checks gained an exception of their own: a sentence that also sets a stricter stand-alone
  ALT threshold does not make 10x ULN the threshold, and "before the studies are complete" does
  not say the studies are complete.

With the checker as it stood before this run, Sonnet scored about 88% and Haiku about 82%. The
saved open-model answers were scored again with the corrected checker and no verdict changed.

Three of Haiku's remaining failures are doubtful on reading and are left as scored, because the
sentences give a pattern nothing to hold on to: the two-deaths rule in one run, where the section
goes on to pause enrolment on the first death, and the Directive in two EU runs, where the
sentence that names it reads either way. Counted as passes they would put Haiku at about 86.5%.


## What this changes for the training decision

The review's last step was a go or no-go on fine-tuning once this baseline existed.

- **The target is now measured.** A fine-tuned model has to reach about 98% on these cases to
  match the model the application uses for sections, and about 84% to match its cheap one. The
  best open setup is at 76%.
- **"If the open model with reasoning off matches the commercial one, self-host it" does not
  apply.** It does not match: 57% against 98%. With low reasoning it is 8 points behind the cheap
  commercial model and costs more per job on OpenRouter. On price alone, through a hosted API,
  there is no case for the open model today. The case rests on control of the data, on running on
  owned hardware, and on what training can add.
- **The rule-findings experiment has not been run on the commercial models.** Handing the model
  the findings code can compute took Qwen with reasoning off from 23% to 97% on the hardest case
  (see [`08-review-and-follow-up.md`](08-review-and-follow-up.md)). If the application computes
  those findings, the gap that is left for a model to close is the silent problems and the "write
  on the safe basis" behaviour. That is the comparison to run next, on all five setups.
- **"Fix what you flag" is confirmed as a training target, and it is not an open-model problem.**
  Haiku flags the unsafe value and writes it in anyway, as the open models do. Sonnet's answers
  show the wanted behaviour: report what was supplied, mark it, write the safer rule.
- **Do not train the marking habit of the commercial models.** Four marks a section on a clean
  study is the over-flagging the review warned about. A trained model needs clean studies in its
  training data with no marks on them.
- **The case set is too easy to rank anything above Sonnet.** Harder cases are needed before a
  fine-tuned model is compared with it.
- **Before using any of these answers as training targets, check the provider's terms.** Whether
  a commercial model's output may be used to train another model is a licence question, and it
  has not been looked at here.

## Limits

- Three runs per case, and one case per document type for most types. A difference of a few points
  between two setups is within run-to-run spread.
- Every failure of the two commercial models was read in context for this page. The open-model
  failures were read when their checks were written and corrected, not all of them again.
- The answer keys have not been reviewed by a regulatory professional.
- One case was used to tune the prompt; the held-out mean leaves it out.
- The costs for the commercial models are worked out from list prices and token counts.
