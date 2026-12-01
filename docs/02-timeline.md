# Timeline

Message numbers refer to [`../discussion/transcript.md`](../discussion/transcript.md).

## 25 November 2026

| Step | What happened | Messages |
|---|---|---|
| 1 | First tries with Qwen in a chat window, using a made-up oncology drug (VTX-418). An early run was thrown out because the answer-key hints had been pasted into the prompt by mistake; a clean prompt followed. | 0–17 |
| 2 | Moved to OpenRouter. Settings fixed: temperature 0.25, server tools off, a 65,000-token limit after a higher one was refused. | 18–37 |
| 3 | A custom system prompt was written (version 1). Run A used it alone; Run B added a block of verified reference facts. | 24, 38–44 |
| 4 | Case 1 results for Qwen and Gemma, Run A and Run B. A Qwen "Run B" in the chat window turned out to be Run A again because the system prompt had not saved, so Run B was repeated through the API. | 39–72 |
| 5 | The owner asked for the first change to the application: safety and citation rules in the document prompt packs. Done, with a live check on Qwen. | 73–90 |
| 6 | The owner asked for fair prompt improvements only: general rules, not answers. Version 2 of the system prompt and a new unseen case (NVR-552, a healthy-volunteer single-dose study). | 91–108 |
| 7 | Both models misused the oncology starting-dose rule in the healthy-volunteer case. Version 3 gave every reference fact its scope and required a traceability table. A third unseen case followed (DLV-339, a multiple-dose study with earlier human data). | 108–113, 120–123 |
| 8 | Qwen was asked why it had gone wrong. Its explanations were plausible and not reliable. | 124–127 |
| 9 | Staged runs (the task list split over four messages) and a self-check message, for both models on Cases 2 and 3. | 128–153 |
| 10 | Review of the application's own prompts and of the inputs it collects. Two plans were written: a prompt rework with tests first, and the missing study inputs with rule checks (see `../plans/`). | 114–119, 154–160 |
| 11 | The test runner was built, with six cases, and run on Gemma and Qwen. It exposed three problems in the application (review answers rejected, empty sections from a reasoning model, long safety flags not counted). The last was fixed. | 161–179 |
| 12 | Two settings were added for reasoning models (a token buffer and a reasoning effort), measured on Qwen. | 180–187 |

## 1 December 2026

| Step | What happened | Messages |
|---|---|---|
| 13 | Question about quantizing the model. Answer: it only matters once the model is self-hosted, it is not the same as specialising the model, and the runner can measure what it costs in quality. | 188–189 |
| 14 | This record was assembled. | 190 onward |

## Things that went wrong and were corrected

- Answer-key hints pasted into a test prompt (step 1). The run was discarded.
- A test case said "DLT window: Cycle 1 (21 days)" with 28-day cycles. The wording was the
  assistant's mistake and was fixed.
- A chat-window run that had silently lost its system prompt (step 4).
- Two conclusions the assistant withdrew when later runs contradicted them: that staging the work
  helps Gemma (it helped on Case 2 and hurt on Case 3), and that one of Qwen's readings of a case
  was a contradiction (it was a fair reading).
- A background run on a Claude model was started and then stopped when the owner said not to test
  Claude models.
