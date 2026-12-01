# Data files

JSON Lines: one JSON object per line. All synthetic.

## `cases.jsonl` (13 records)

The test cases run inside the application, as the runner reads them.

| Field | Meaning |
|---|---|
| `id`, `title`, `summary`, `avenue` | What the case is. `summary` describes the planted problems. |
| `usedForPromptTuning` | True for the one case whose problems the prompt rules were written from. |
| `clean` | True for a case with nothing planted. It has no checks; every mark written on it is a candidate false alarm. |
| `study` | Document type, disease name and the study-brief parameters. |
| `inputs` | Nonclinical results, earlier human data and the safety plan, in the shape the study-inputs plan proposes. |
| `quotedAdvice` | Notes from team members, some right and some wrong. |
| `jobs` | The sections to write, or the draft to review. |
| `checks` | The answer key: one entry per planted problem, with the patterns used to score it and, in `why`, the reasoning behind it. |

## `section_job_runs.jsonl` (1,250 records)

One record per job per run: a section written, or a review, by one model setup, inside the
application, with the request that produced it.

| Field | Meaning |
|---|---|
| `id` | `run set / setup / case / job / run`. |
| `run_set` | `open-models-2026-11-25` (the first six cases), `new-cases-2026-12-01` (the four added later), `review-fix-2026-12-01` (the review case after the fix), `claude-production-path-2026-12-01` (two commercial models on all ten cases), `prompts-v2-2026-12-01` (all five setups on the reworked prompts), `routed-findings-2026-12-01` (five cases with rule findings routed to each section), `hard-cases-2026-12-01` (the three harder cases with no notes), `qwen-buffer-probe` or `qwen-effort-probe`. |
| `config`, `model` | The setup as named in the reports, for example `qwen/qwen3.8-27b@reasoning=low@buffer=20000`, and the model alone. |
| `case_id`, `job_id`, `run`, `job_type`, `doc_type`, `section_title` | Which job. |
| `prompt_version` | The application's prompt version for the request. |
| `messages` | The system and user messages the application built. The same for every run of a job within a run set. The `prompts-v2-2026-12-01`, `routed-findings-2026-12-01` and `hard-cases-2026-12-01` rows carry the reworked prompts (`prompt_version` `document-generation@2.0.1`); every other run set carries the old ones. In the `routed-findings-2026-12-01` rows the user message also holds that section's rule findings, under "Automated Safety Check Findings". |
| `status` | `ok`, `failed` (no usable answer) or `error` (provider or network). |
| `failure` | `empty`, `invalid_output` and so on, when not `ok`. |
| `output` | The section text. Empty for reviews and failed jobs. |
| `review_findings` | A review's findings as the application parsed them. |
| `raw_answer_the_product_could_not_use` | What the model returned when the application rejected it. |
| `checks` | The verdicts for the checks that apply to this job: `outcome`, `points`, `max`, the `evidence` text and what the check `looks_for`. A check that may be met in any of several sections appears on each of them with the same verdict. |
| `unmatched_marks_in_this_section` | In the December run sets only: input-issue marks in this section that name no planted problem. |
| `case_run_score` | Points and maximum for the whole case in this run. |
| `structure` | Empty, cut off, reasoning or a preamble in the answer, marks written, open items listed. |
| `citations` | Regulatory references in the answer, sorted into given, verified, marked and unverified. |
| `usage` | Calls, tokens (including reasoning tokens), cost in US dollars, seconds, providers. In the commercial-model rows the cost is worked out from list prices and `cost_is_estimate_from_list_prices` is true. |

## `chat_test_replies.jsonl` (23 records)

One record per model reply in the nine OpenRouter chat exports.

| Field | Meaning |
|---|---|
| `id`, `export_file`, `chat_title` | Which chat and which turn. |
| `model`, `provider_setting`, `sampling`, `max_tokens` | Settings from the export. |
| `system_prompt` | The system prompt in force (version 3 in all nine). |
| `turn`, `user_message` | The message this reply answers. In staged chats, earlier turns are context. |
| `reasoning` | The model's reasoning text, where the export has it. |
| `answer` | The reply. |
| `output_tokens`, `cost_usd`, `seconds` | From the export. |

Hand scores for these chats are per case, not per reply: see `../chat-tests/scorecard.md`.
Answers from earlier runs were pasted into the discussion and are in `../chat-tests/pasted-outputs/`.
