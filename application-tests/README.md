# Tests inside a real document-generation application

The six cases were sent through an existing application's own section-writing and review jobs, so
each model saw what it would see in production. The application's name is left out of this
repository.

| Path | Contents |
|---|---|
| `code-snapshot/` | A copy of the test runner: its guide, six cases with answer keys, the checker, the real model outputs used to test the checker, and the scripts. For reference; it needs the application's code around it to run. |
| `requests/` | The exact system and user messages the application builds for each of the 15 jobs. |
| `runs/open-models-2026-11-25/` | The main comparison: `report.md`, `report.json` with every verdict, `runs.json` with every answer, and a note on what the run shows. |
| `runs/qwen-buffer-probe/`, `runs/qwen-effort-probe/` | One case, one run each: how many reasoning tokens Qwen uses with a larger budget, and at low and medium effort. |

Start with `code-snapshot/evals/model-quality/README.md` for how the runner works and
`runs/open-models-2026-11-25/README.md` for what it found.

Setup names in the reports: `@reasoning=off|low|medium|high` and `@buffer=N` are two settings on
the application's model profile; a bare model name is the application's default request.

The same runs are in `../data/section_job_runs.jsonl`, with the request beside each answer.
