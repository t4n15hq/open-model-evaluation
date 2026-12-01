# The review case after the output-schema fix: 1 December 2026

Before the fix, the document review job returned nothing usable on any open model: 0 of 10 answers
in `../open-models-2026-11-25/`. The models had found the planted errors but named the fields of a
finding wrongly, because on the OpenAI-compatible path the output schema never reached them.

The adapter (`services/core-api/services/nimProvider.js`) now writes a job's output schema into
the system message. This is the review case run again, three runs per setup.

| Setup | Before | After | Usable answers |
|---|---|---|---|
| Gemma 4 31B | 0% | 100% | 3 of 3 |
| Qwen 3.8 27B, reasoning off | 0% | 92% | 3 of 3 |
| Qwen 3.8 27B, reasoning low + buffer | 0% | 100% | 3 of 3 |

All four planted errors were found in 8 of 9 runs; one Qwen run missed the contradiction between
sentinel dosing and same-morning dosing. The findings that match nothing planted are listed in
`report.md` for a person to judge.

One check was loosened after reading the answers: a finding that the stopping rules contradict the
study parameters on the trigger threshold is the planted error, whether or not it quotes "50%".

The fix applies to every job that sends an output schema on this path (the document planner,
definition extraction and the analysis jobs as well as review). Only the review case was run.
