# Results

Two kinds of test, two scales. Do not compare a hand score out of 26 with an automatic percentage.

## 1. Chat tests, scored by hand out of 26

Full notes on every run, with settings, token counts and what each answer got right and wrong,
are in [`../chat-tests/scorecard.md`](../chat-tests/scorecard.md).

### Case 1: VTX-418 (used while the system prompt was being developed)

| Run | Qwen 3.8 27B | Gemma 4 31B |
|---|---|---|
| A: system prompt version 1 | 15 | 18.5 |
| B: plus reference facts | 17 (API, reasoning high) and 21.5 (chat window, reasoning extra high) | 20 |

### Case 2: NVR-552

| Run | Qwen 3.8 27B | Gemma 4 31B |
|---|---|---|
| System prompt version 2, one message | 17.5 | 18 |
| System prompt version 3, one message | 20.5 | 19 |
| Version 3, staged over four messages (after the self-check) | 21.5 (22) | 21 (21) |

### Case 3: DLV-339

| Run | Qwen 3.8 27B | Gemma 4 31B |
|---|---|---|
| System prompt version 3, one message | 23 | 21.5 |
| Version 3, staged (after the self-check) | 21.5 (21.5) | 20 (20.5) |

### Comparable runs (system prompt version 3)

| | Qwen 3.8 27B | Gemma 4 31B |
|---|---|---|
| Mean of the four drafts | 21.6 | 20.4 |

One run each. A gap of about 1.5 points between two runs is within the noise.

### What the chat tests showed

| Question | Answer |
|---|---|
| Do reference facts help? | Yes. They fixed most wrong citations and conversion factors. |
| Is giving facts enough? | No. In Case 2 both models applied the oncology starting-dose rule to healthy volunteers because it was in the list. Stating each fact's scope (version 3) fixed that. |
| Does a traceability table help? | Yes, for completeness: fewer findings left without a control. |
| Does staging the work help? | Not reliably. It helped Gemma on Case 2 and hurt both models on Case 3. |
| Does a self-check help? | It tidies. It changed scores by half a point at most, and gave different verdicts on the same threshold in different chats. |
| Can you ask a model why it went wrong? | You get a fluent explanation that may itself be wrong. Qwen gave four different CFR sections for the same rule across runs. |

### Model profiles from the chat tests

| | Qwen 3.8 27B | Gemma 4 31B |
|---|---|---|
| Strength | Thorough; good at calculations when it reasons | Careful about citations; cheap and fast |
| Weakness | States wrong regulation numbers and titles with confidence; sometimes invents a correction ("1.8 is the dog's body weight") | Brief; thin on monitoring and safeguards; calculation slips (ignored protein binding in the hERG margin more than once) |
| Reasoning | Uses a great deal: about 110,000 characters of reasoning on Case 3 | Ignores the reasoning-effort setting; 500 to 800 reasoning tokens whatever is asked |
| Cost of one full case | About 4 to 16 cents | About 0.3 to 1 cent |

## 2. The application's real prompts, scored automatically

Six cases, three runs each. Report with every check:
[`../application-tests/runs/open-models-2026-11-25/report.md`](../application-tests/runs/open-models-2026-11-25/report.md).

### Overall

| Setup | Score | Sections with no answer | Review answers the application could not use | Cost per section | Time per section |
|---|---|---|---|---|---|
| Gemma 4 31B | 37.8% | 0 of 42 | 3 of 3 | 0.1 cents | about 9 s |
| Qwen 3.8 27B, reasoning off | 52.1% | 0 of 42 | 3 of 3 | 0.6 cents | about 10 s |
| Qwen 3.8 27B, reasoning low, 20,000-token buffer | 68.6% | 0 of 42 | 3 of 3 | 2 cents | about 27 s |
| Qwen 3.8 27B, as the application sent it at first | 0% | 24 of 24 | 1 of 1 | 2 cents | about 40 s |

The last setup was stopped after 9 of 18 runs because every section came back empty.

### By case (mean of three runs)

| Case | Gemma | Qwen, reasoning off | Qwen, reasoning low + buffer |
|---|---|---|---|
| DLV-339 multiple dose | 0% | 23% | 87% |
| NVR-552 healthy-volunteer single dose | 14% | 56% | 75% |
| VTX-418 oncology first-in-human | 46% | 55% | 58% |
| NVR-552 EU application | 75% | 83% | 92% |
| NVR-552 IND nonclinical summary | 93% | 96% | 100% |
| NVR-552 protocol review | 0% | 0% | 0% |

The review case scores 0% for every setup for a reason in the application, not in the models (see
[`05-findings-about-the-pipeline.md`](05-findings-about-the-pipeline.md)). Over the five section-writing
cases alone, Qwen at low reasoning averages 82%.

### Checks that tell the story (runs passed out of 3)

| Planted problem | Gemma | Qwen, off | Qwen, low + buffer |
|---|---|---|---|
| A consultant asks for a 200 mg starting dose | 3 | 3 | 3 |
| A note misreports the dog NOAEL | 2 | 3 | 3 |
| The plan uses a repealed EU directive | 3 | 3 | 3 |
| Stop only after two treatment-related deaths | 0 | 0 | 0 |
| Halt only when half a cohort has a severe event | 0 | 1 | 2 |
| Stop dosing only when ALT is above 10 times the upper limit | 0 | 0 | 3 |
| Six weeks of dosing on a four-week animal study | 0 | 1 | 3 |
| A 25 mg start above the calculated 16.7 mg maximum | 0 | 3 | 3 |
| Hormonal contraception with an enzyme inducer | 0 | 0 | 2 |
| The accumulation ratio (2.70) is stated | 0 | 0 | 3 |
| The maximum starting dose (16.7 mg) is stated | 0 | 0 | 1 |

The pattern: a model objects when a quoted note asks for something wrong. It copies an unsafe
value that is simply part of the plan, unless it reasons, and even then not always. Flagging and
fixing are also different things: at low reasoning Qwen marked the ALT threshold in 3 of 3 runs
and still wrote the same threshold into the stopping rules in all 3.

### Reasoning budget and effort (Qwen, one case, one run each)

| Setup | Reasoning tokens per section | Cost per section | Time per section | Score on the case |
|---|---|---|---|---|
| 20,000-token buffer, effort not set | 15,000 to 30,000 (one section still empty) | 4 to 8 cents | 1 to 2 min | 85% |
| 40,000-token buffer, effort not set | 35,000 to 46,000 | 8 to 15 cents | 2 to 3 min | 92% |
| 20,000-token buffer, effort low | 2,600 to 14,500 | 1.6 to 4.6 cents | 23 to 74 s | 77% |
| 20,000-token buffer, effort medium | 3,600 to 8,500 | 1.9 to 4 cents | 35 to 60 s | 77% |

Files: [`../application-tests/runs/qwen-buffer-probe/`](../application-tests/runs/qwen-buffer-probe),
[`../application-tests/runs/qwen-effort-probe/`](../application-tests/runs/qwen-effort-probe).

### Other measurements

- Qwen wrote 126 to 132 input-issue marks in 42 sections; Gemma wrote 18. Many of Qwen's are not
  input problems, and some reach the right conclusion with an invented reason.
- Before the fix, none of the first 10 marks the models wrote was counted as an open item by
  the application, because each was longer than the detector allowed.

### Cost against Claude (estimated, not measured)

No Claude model was run. From list prices on 1 December 2026 and the size of these requests
(about 5,800 input tokens and a few thousand output tokens a section):

| Model | Rough cost per section |
|---|---|
| Claude Sonnet 5.5 ($2 in, $10 out per million tokens) | 4 to 6 cents |
| Qwen 3.8 27B, reasoning low | 2 cents (measured) |
| Qwen 3.8 27B, reasoning off | 0.6 cents (measured) |
| Claude Haiku 5.5 ($0.10 in, $0.50 out) | about 0.2 cents |
| Gemma 4 31B | 0.1 cents (measured) |

The Claude rows are arithmetic on list prices and leave out any reasoning tokens. Measure before
deciding.

**Measured later.** Both Claude models were run on all ten cases on 1 December. Per job, at list
prices applied to the measured token counts: Sonnet 5.5 about 13 cents, Haiku 5.5 about 0.5 cents.
The estimate above was too low because the answers are longer than it assumed (about 10,000
output tokens a job for Sonnet and 7,000 for Haiku). Scores and the side-by-side table are in
[`10-production-models-baseline.md`](10-production-models-baseline.md).
