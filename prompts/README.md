# Prompts and cases from the chat tests

Pulled out of the discussion word for word. Message numbers refer to `../discussion/transcript.md`.

| File | What it is | Message |
|---|---|---|
| `system-prompt-v1.txt` | The first custom system prompt ("Run A") | 24 |
| `reference-facts-v1.txt` | The first block of verified reference facts | 24 |
| `system-prompt-v1-with-reference-facts.txt` | The two together ("Run B") | 44 |
| `general-rules-added-in-v2.txt` | The coverage, precision and depth rules, written as general rules after the owner asked for fair improvements only | 97 |
| `system-prompt-v2.txt` | Version 1, the general rules and the reference facts | 103 |
| `system-prompt-v3.txt` | Version 2 with a scope on every reference fact and a required traceability table. Frozen: the version used for every comparable result | 109 |
| `case-1-vtx-418-chat-prompt.txt` | Case 1, oncology first-in-human | 38 |
| `case-1-vtx-418-answer-key.md` | Its key, from the two messages that hold it | 17, 40 |
| `case-2-nvr-552-chat-prompt.txt`, `case-2-nvr-552-answer-key.md` | Case 2, healthy-volunteer single ascending dose | 99 |
| `case-3-dlv-339-chat-prompt.txt`, `case-3-dlv-339-answer-key.md` | Case 3, multiple ascending dose | 109 |
| `case-2-staged-messages.md`, `case-3-staged-messages.md` | The same cases split over several messages, with the self-check message | 141, 149 |

Settings used in the chat tests: temperature 0.25; top-k 20 for Qwen and 64 for Gemma; a limit of
65,000 output tokens; server tools off; a new chat for every run.

The answer keys were written by the assistant and have not been reviewed by a regulatory
professional.
