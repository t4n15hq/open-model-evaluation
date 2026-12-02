# Toward a fine-tuned open model for regulatory document generation

The goal of this project is an open-weight language model, fine-tuned to draft regulatory and
clinical-trial documents: protocols, IND sections, clinical trial applications and reviews of them.

**No model has been trained yet.** This repository is the groundwork: an evaluation set with
planted problems and answer keys, baseline results for two open models (Qwen 3.8 27B and
Gemma 4 31B), what those results say a trained model must do better, and the plan for getting
there. The work was done between 25 November and 1 December 2026.

**Everything here is synthetic.** The drugs, sponsors and studies are made up. There is no patient
or client data.

## Start here

| If you want | Read |
|---|---|
| The short version | [`docs/01-summary.md`](docs/01-summary.md) |
| What happened, in order | [`docs/02-timeline.md`](docs/02-timeline.md) |
| How the tests were built and scored | [`docs/03-method.md`](docs/03-method.md) |
| All the numbers | [`docs/04-results.md`](docs/04-results.md) |
| What the tests showed about a real generation pipeline | [`docs/05-findings-about-the-pipeline.md`](docs/05-findings-about-the-pipeline.md) |
| What to do next | [`docs/06-plans.md`](docs/06-plans.md) |
| How to use this to train a model | [`docs/07-training-base.md`](docs/07-training-base.md) |
| An outside review of this work, and three follow-up experiments | [`docs/08-review-and-follow-up.md`](docs/08-review-and-follow-up.md) |
| The agreed order of work, and four new held-out cases | [`docs/09-next-steps-and-new-cases.md`](docs/09-next-steps-and-new-cases.md) |
| The commercial models the application uses, run on the same cases | [`docs/10-production-models-baseline.md`](docs/10-production-models-baseline.md) |
| The same cases on the application's reworked prompts | [`docs/11-reworked-prompts.md`](docs/11-reworked-prompts.md) |
| Rule findings routed to sections, three harder cases, and the go/no-go on fine-tuning | [`docs/12-routed-findings-and-hard-cases.md`](docs/12-routed-findings-and-hard-cases.md) |
| Whole documents through Studio: writing checks, a consistency audit and a blind review packet | [`docs/13-studio-document-generation-writing-eval.md`](docs/13-studio-document-generation-writing-eval.md) |
| The same whole documents after the application's pipeline fixes (`2.2.0`), before against after | [`docs/14-post-fix-v220-writing-eval.md`](docs/14-post-fix-v220-writing-eval.md) |
| The whole working conversation | [`discussion/transcript.md`](discussion/transcript.md) |

## Baseline results

Two kinds of test were run. They use different scales and should not be compared with each other.

**1. Chat tests, scored by hand out of 26** (a custom system prompt, one long task list per case):

| | Qwen 3.8 27B | Gemma 4 31B |
|---|---|---|
| Mean of four comparable drafts (final system prompt) | 21.6 | 20.4 |

**2. Inside a real document-generation application, scored automatically** (six cases, three runs each):

| Setup | Score | Sections left empty | Cost per section |
|---|---|---|---|
| Gemma 4 31B | 38% | 0 of 42 | 0.1 cents |
| Qwen 3.8 27B, reasoning off | 52% | 0 of 42 | 0.6 cents |
| Qwen 3.8 27B, reasoning low + 20,000-token buffer | 69% | 0 of 42 | 2 cents |
| Qwen 3.8 27B, with the application's default request | 0% | 24 of 24 | 2 cents |

Among open setups the third row is the best. The commercial models were run later: see the table
at the end of this section.

**A later experiment changed the picture.** When the findings a rule engine would compute were
handed to the model, Qwen with reasoning off went from 23% to 97% on the hardest case, and Gemma
from 0% to 79%. A further test added problems no rule could catch: Qwen caught 87% to 100% of them
with or without findings, and Gemma 40% to 60%. See
[`docs/08-review-and-follow-up.md`](docs/08-review-and-follow-up.md).

**Four more held-out cases then widened it again.** On a study whose fields contradict each other
with no note about it, on IND quality sections and on NDA clinical summaries, the same three
setups scored 37%, 36% and 58%. The document review job, which had failed on every open model,
was fixed and now scores 92% to 100%. See
[`docs/09-next-steps-and-new-cases.md`](docs/09-next-steps-and-new-cases.md).

**The commercial models the application uses were then run on all ten cases.** Mean of the nine
scored cases, three runs each (the first six cases for the open models are the runs above; the
review case is the run after its fix):

| Setup | Score | Cost per job | Marks per section on a clean study |
|---|---|---|---|
| Claude Sonnet 5.5 (thinking off) | 97.8% | 13 cents | 4.2 |
| Claude Haiku 5.5 (thinking off) | 84.0% | 0.5 cents | 4.3 |
| Qwen 3.8 27B, reasoning low + buffer | 76.3% | 1.75 cents | 0.5 |
| Qwen 3.8 27B, reasoning off | 57.0% | 0.6 cents | 0 |
| Gemma 4 31B | 48.8% | 0.1 cents | 0 |

Sonnet is the bar. Haiku finds the problems but often writes the unsafe value in anyway, as the
open models do. Both commercial models mark far more than the open ones. See
[`docs/10-production-models-baseline.md`](docs/10-production-models-baseline.md).

**The application's prompts were then reworked, and all five setups were run again.** Old prompts
→ reworked prompts, both scored with the current checker:

| Setup | Score | Cost per job | Marks per section on a clean study |
|---|---|---|---|
| Claude Sonnet 5.5 (thinking off) | 97.8% → 94.1% | 13 → 9.7 cents | 4.2 → 2.7 |
| Claude Haiku 5.5 (thinking off) | 84.4% → 85.4% | 0.5 → 0.35 cents | 4.3 → 3.4 |
| Qwen 3.8 27B, reasoning low + buffer | 76.3% → 81.2% | 1.75 → 1.6 cents | 0.5 → 0.25 |
| Qwen 3.8 27B, reasoning off | 57.0% → 68.4% | 0.6 → 0.4 cents | 0 → 0.4 |
| Gemma 4 31B | 48.8% → 66.3% | 0.1 → 0.07 cents | 0 → 0 |

**These are the current numbers.** The rework helps the weaker setups most, and unsafe inputs are
written into the document far less often. The best open setup is now 4 points behind Haiku and 13
behind Sonnet. See [`docs/11-reworked-prompts.md`](docs/11-reworked-prompts.md).

**Two follow-up benchmarks then answered the fine-tuning question.** Same prompts, five setups,
three runs each:

| Setup | 5 rule-backed cases: without → with routed rule findings | 3 harder cases with no notes | All 4 silent-contradiction cases |
|---|---|---|---|
| Claude Sonnet 5.5 | 98.2% → 100.0% | 96.3% | 88.9% |
| Claude Haiku 5.5 | 89.0% → 97.6% | 81.7% | 82.8% |
| Qwen 3.8 27B, reasoning low + buffer | 74.2% → 95.4% | 85.7% | 80.9% |
| Qwen 3.8 27B, reasoning off | 58.5% → 91.7% | 63.1% | 55.7% |
| Gemma 4 31B | 50.2% → 93.9% | 64.1% | 60.6% |

Handing the model what a rule engine can compute closes most of the gap between models. Low
reasoning closes most of what is left on silent contradictions. **The verdict is no-go on
fine-tuning for now**: see
[`docs/12-routed-findings-and-hard-cases.md`](docs/12-routed-findings-and-hard-cases.md).

**Whole documents were then written through the application's Studio path.** Five complete
documents per writer (three protocols, an IND CMC, an NDA clinical summary) and four section
revisions, checked by a deterministic writing checker and by one whole-document consistency audit
each:

| Setup | Mean words | Hygiene defects | Contradictions | Input-issue marks | Cost per document |
|---|---|---|---|---|---|
| Claude Sonnet 5.5 | 21,407 | 2 | 12 | 42 | $0.64 |
| Claude Haiku 5.5 | 16,366 | 1 | 9 | 71 | $0.03 |
| Qwen 3.8 27B, reasoning low + buffer | 14,523 | 10 | 19 | 7 | $0.08 |
| Qwen 3.8 27B, reasoning off | 9,867 | 7 | 16 | 7 | $0.03 |

Qwen with low reasoning writes Claude-shaped documents at an eighth of Sonnet's cost, but invents
"was performed" claims in the IND and marks fewer bad inputs. Most contradictions, though, come
from the pipeline and hit every writer: sections never see each other, some templates contradict
the study, and revisions are blind to the study definition. Fine-tuning stays no-go; a blind A/B
packet is ready for a human reviewer. See
[`docs/13-studio-document-generation-writing-eval.md`](docs/13-studio-document-generation-writing-eval.md).

**After the application's pipeline fixes (`document-generation@2.2.0`), the same documents were
written again:**

| Setup | Contradictions, before → after | All audit issues | Hygiene defects | Revisions applied with nothing else broken | Cost per document |
|---|---|---|---|---|---|
| Claude Sonnet 5.5 | 12 → 7 | 32 → 17 | 2 → 1 | 1/4 → 3/4 | $0.62 |
| Claude Haiku 5.5 | 9 → 18 | 27 → 30 | 1 → 1 | 1/4 → 1/4 | $0.03 |
| Qwen 3.8 27B, reasoning low | 18 → 17 | 40 → 27 | 8 → 1 | 3/4 → 4/4 | $0.12 |

The structural contradictions and the invented "was performed" claims are gone, and every writer
now flags the contraception fault. Sonnet stays the bar. Qwen low is a candidate for Haiku's role
pending the blind review, and medium reasoning did not help. Fine-tuning is still no-go. See
[`docs/14-post-fix-v220-writing-eval.md`](docs/14-post-fix-v220-writing-eval.md).

## What a trained model has to do better

From the measurements, in order of how much it matters:

1. Notice an unsafe value that is simply part of the study plan (a stopping rule that waits for
   two deaths, a starting dose above the calculated maximum) and flag it. Without reasoning, the
   open models flagged the stopping rules in 1 of 18 runs.
2. Fix what it flags instead of writing it into the document anyway.
3. Do the arithmetic: starting dose, accumulation, exposure margins.
4. Cite only what it is sure of and mark the rest.
5. Do all of this without tens of thousands of reasoning tokens per section.

Details and the suggested route to training data are in
[`docs/07-training-base.md`](docs/07-training-base.md).

## What is in each folder

| Folder | Contents |
|---|---|
| `docs/` | The written account: summary, timeline, method, results, findings, plans, training notes. |
| `prompts/` | Three versions of the system prompt, three chat test cases, their answer keys, and staged versions. |
| `chat-tests/` | The hand-scored tests: the scorecard, the OpenRouter chat exports, the answers pulled out of them, and answers pasted into the discussion. |
| `application-tests/` | The automated tests: the runner and its thirteen cases, the exact requests the application built, and every run with its report, including the commercial-model baseline and the rerun on the reworked prompts. |
| `data/` | The same material as three JSON Lines files, for loading into code. See [`data/README.md`](data/README.md). |
| `plans/` | Two planning notes: reworking the generation prompts, and adding the study inputs and rule checks that the documents need. |
| `discussion/` | The whole conversation between the owner and the AI assistant that did the work with them. |

## Limits to keep in mind

- The answer keys were written by an AI assistant from general regulatory knowledge. **No
  regulatory professional has reviewed them.** Do that before relying on any score.
- The hand scores are one grader's reading of one run each. A difference of about 1.5 points
  between two runs is noise.
- The automatic scores are pattern matches. They show whether a planted problem was dealt with,
  not whether a section is well written.
- Thirteen cases cover early clinical protocols, IND nonclinical and quality sections, one EU
  application, two NDA clinical summaries and one document review, with one or two cases each.
  Country documents are not covered.
- None of the model answers here is a reviewed, correct document. They are evidence of what the
  models do, not examples to copy, and nothing here is regulatory advice.

## About "the application"

Part of the testing was done inside an existing document-generation product. Its name is left out
and it is called "the application" throughout. The exact requests it built for each test job are
in `application-tests/requests/`, and beside each answer in `data/section_job_runs.jsonl`: they
show the input format a fine-tuned model would have to work with.
`application-tests/code-snapshot/` is a copy of the test runner for reference; it needs the
application's code around it to run.
