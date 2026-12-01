# Chat tests

The hand-scored tests, run by the owner in the OpenRouter chat window and scored by the assistant.

| Path | Contents |
|---|---|
| `scorecard.md` | Every run: model, settings, score out of 26, and notes on what the answer got right and wrong. Start here. |
| `openrouter-exports/` | The nine chat exports the owner uploaded, unchanged. They hold the system prompt, settings, reasoning text, answers, token counts and cost. |
| `outputs-from-exports/` | The answers pulled out of those exports as plain text, one file per chat or reply. |
| `pasted-outputs/` | Answers from the earlier runs, which the owner pasted into the discussion. |
| `api-run-b/` | Case 1 "Run B" for Qwen sent through the API, with the request and the response, after a chat-window run was found to have lost its system prompt. |
| `first-check-of-application-prompts/` | The first, hand-rolled check of an application's real section prompts on Qwen, before and after safety rules were added to them. The proper runner replaced it. The answers are here; the requests, which held the application's internal prompts, are left out. |

The same replies are in `../data/chat_test_replies.jsonl`.
