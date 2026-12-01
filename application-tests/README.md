# Tests inside a real document-generation application

The six cases were sent through an existing application's own section-writing and review jobs, so
each model saw what it would see in production. The application's name is left out of this
repository.

| Path | Contents |
|---|---|
| `code-snapshot/` | A copy of the test runner: its guide, thirteen cases with answer keys, the checker, the real model outputs used to test the checker, and the scripts. For reference; it needs the application's code around it to run. |
| `requests/` | The exact system and user messages the application built for each of the 28 jobs with its old prompts. |
| `requests-reworked-prompts/` | The requests as its reworked prompts build them: Use these as the input format from now on. |
| `runs/open-models-2026-11-25/` | The main comparison: `report.md`, `report.json` with every verdict, `runs.json` with every answer, and a note on what the run shows. |
| `runs/follow-up-2026-12-01/` | Three follow-up experiments: rule findings handed to the model, an early clean study, and partial coverage. |
| `runs/new-cases-2026-12-01/` | The first run of the four cases added on 1 December, with a note. |
| `runs/review-fix-2026-12-01/` | The review case run again after the output-schema fix. |
| `runs/claude-production-path-2026-12-01/` | The two commercial models the application uses, on all ten cases with the old prompts. |
| `runs/prompts-v2-2026-12-01/` | All five setups on all ten cases with the reworked prompts, and a before/after table. |
| `requests-routed-findings/` | The 15 requests of the routed-findings run: the reworked prompts plus each section's own rule findings. |
| `runs/routed-findings-2026-12-01/` | Five rule-backed cases with rule findings routed to the section that owns each, all five setups. Its `cases/` folder holds the variant cases, so the run can be scored again. |
| `runs/hard-cases-2026-12-01/` | The three harder cases with no notes, all five setups. |
| `runs/qwen-buffer-probe/`, `runs/qwen-effort-probe/` | One case, one run each: how many reasoning tokens Qwen uses with a larger budget, and at low and medium effort. |

Start with `code-snapshot/evals/model-quality/README.md` for how the runner works and
`runs/open-models-2026-11-25/README.md` for what it found.

Setup names in the reports: `@reasoning=off|low|medium|high` and `@buffer=N` are two settings on
the application's model profile; a bare model name is the application's default request.

The same runs are in `../data/section_job_runs.jsonl`, with the request beside each answer.
