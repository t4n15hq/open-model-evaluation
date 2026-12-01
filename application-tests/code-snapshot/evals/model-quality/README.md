# Model-quality runner

Sends test cases through the application's own generation jobs to any model on OpenRouter, saves every
answer and scores what a machine can check. It is the first item of
the prompt-rework plan: tests per document avenue
before the prompts are reworked, and a way to compare an open or fine-tuned model with the current
one on the work the application actually does.

It does not change how the application behaves. It sits beside `scripts/baseline-eval.mjs` and
`docs/baselines/`, not in the E2E suite, which uses a stub model.

## What a run does

1. Reads the cases in [`cases/`](cases). Each is a made-up study with problems planted in its
   inputs, and an answer key.
2. Turns the case into the job input the API would take, and has the product's validator accept or
   refuse it (`validateJobInput`).
3. Runs the product's own job runner (`runSectionGeneration`, `runReview`) with the product's
   executor and OpenAI-compatible adapter. The runner writes no prompt of its own. It only chooses
   which model answers.
4. Saves every answer, then checks each against the answer key and writes a report.

```bash
cd services/core-api
node scripts/model-eval.mjs --dry-run                       # writes the requests; calls no model
OPENROUTER_API_KEY=... node scripts/model-eval.mjs \
  --models qwen/qwen3.8-27b,google/gemma-4-31b-it --runs 3 --label my-run
ANTHROPIC_API_KEY=... node scripts/model-eval.mjs \
  --models anthropic:claude-sonnet-5-5 --runs 3 --label production
node scripts/model-eval.mjs --rescore model-eval-runs/my-run   # scores saved answers again
```

| Option | Meaning |
|---|---|
| `--models a,b` | The models to run. Required: nothing runs on a model that is not named. |
| `--runs N` | Runs of each case per model (default 3). One run tells you little: answers vary. |
| `--cases id,id` | Only these cases. |
| `--label name` | Names the run and its output folder. |
| `--out dir` | Output folder (default `model-eval-runs/<label>/`, which git ignores). |
| `--parallel N` | Case runs at a time (default 2; each sends up to 4 jobs at once). |
| `--cases-dir dir` | Reads the cases from another folder: a variant of the set, kept with its run. |

A model may carry what its model profile would set, after `@`:

| Option | Meaning |
|---|---|
| `@reasoning=off` (or `low`, `medium`, `high`) | The profile's `NIM_REASONING_EFFORT`: how much a reasoning model thinks before it writes. |
| `@buffer=20000` | The profile's `NIM_REASONING_BUFFER`: output tokens added to every request's limit, so reasoning does not use up the answer's limit. |
| `@provider=Name` | Pins one OpenRouter provider. A test-only request option; the product does not send it. |

A Claude model is written `anthropic:claude-sonnet-5-5`. It runs through the product's own direct
Anthropic path, with the thinking and effort settings the product uses by default (thinking off,
effort high), and needs `ANTHROPIC_API_KEY`. It takes no options. Do not run a Claude model
through OpenRouter to stand in for production: OpenRouter cannot turn Sonnet 5.5's thinking off,
and with it on the model spent a whole section limit thinking and returned nothing. The Anthropic
API returns no cost, so the report's cost for these models is worked out from list prices.

For example `qwen/qwen3.8-27b@reasoning=low@buffer=20000`. The options are part of the model's name
in the report. Without them the request is the product's default.

## The routed-findings variant

`scripts/model-eval-routed-findings.mjs` runs the five rule-backed cases with one addition: each
section's request carries the findings a rule engine could compute from the study inputs, routed
only to the section that owns each one, in a parameter of that job
(`automated_safety_check_findings`). Sections with no finding are told so. Problems no rule could
compute are left out, and the checks are unchanged, so the run measures how much of the gap
between models the findings close and whether a model still reads the inputs for the rest.

The findings, the routing and which checks count as ruled are in
[`lib/routedFindings.js`](lib/routedFindings.js). They are written by hand as a rule engine's
output would read; no rule engine is run.

```bash
node scripts/model-eval-routed-findings.mjs --dry-run
OPENROUTER_API_KEY=... node scripts/model-eval-routed-findings.mjs --models qwen/qwen3.8-27b@reasoning=off --runs 3
node scripts/model-eval-routed-findings.mjs --rescore model-eval-runs/<label>
node scripts/model-eval-routed-findings.mjs --summarize model-eval-runs/<label> --against <a run without findings>
```

The variant cases are written to `<run>/cases/` and stay with the run, so it can be scored again
later. A job may carry parameters of its own in any case file (`"parameters": { … }` on the job);
they reach that job's request only and may not replace a parameter of the study.

## Output

| File | What it holds |
|---|---|
| `report.md` | The comparison: a summary row per model, a score per case, how often each check passed, and a list of what a person should look at. |
| `report.json` | The same, with every check's verdict and the text it was decided on, token counts, cost, and a sha256 of each answer. |
| `runs.json` | Every answer in full. `--rescore` reads it. |
| `outputs/<model>/<case>/<job>.run<n>.md` | Each answer, for reading. A job with no usable answer holds what the model returned. |
| `requests/<case>/<job>.txt` | The request the product built for each job. |

To keep a report, copy `report.md` and `report.json` to `docs/baselines/model-quality/<label>/`.

## Rules

- **Synthetic data only.** OpenRouter is a third-party router
  (`ops/deployment/policies/models/openrouter-v1.yaml`). A case must say `"synthetic": true` or it
  is refused.
- **The answer key never reaches the model.** A request is built from `study`, `inputs`,
  `quotedAdvice` and a review job's `sections` only. The test fails if a check's description
  appears in a request.
- **Every planted value must reach the model.** A check quotes its planted value in `given`; the
  test fails if that text is not in the request.
- **A case used to tune a prompt says so** (`usedForPromptTuning`). Compare models on the others.
- **A clean case says so** (`"clean": true`). It has nothing planted and no checks, so it has no
  score. It exists to count the marks a model writes when none is needed. Audit every field of a
  clean case before trusting it: the first one written had a real flaw in it.

## The study inputs

A case carries the nonclinical results, earlier human data and safety plan that
the study-inputs plan proposes adding to the study
definition, in that proposed shape (`inputs`, checked by [`lib/inputs.js`](lib/inputs.js)). The
product has no fields for them yet, so they reach the model as study parameters, which the API
accepts today and the Studio form does not offer. The report says so. When the study-inputs plan lands,
`lib/inputs.js` is the one place to change.

## A case

```json
{
  "id": "nvr-552-healthy-volunteer-single-dose",
  "title": "…", "summary": "…",
  "avenue": "early-clinical",
  "synthetic": true,
  "usedForPromptTuning": false,
  "study": { "docType": "protocol", "diseaseName": "…", "parameters": { "trial_phase": "…" } },
  "inputs": { "nonclinical": { "studies": [ … ] }, "priorHumanData": { … }, "safetyPlan": { … } },
  "quotedAdvice": [ { "from": "chief medical officer", "text": "…" } ],
  "jobs": [ { "id": "s3", "type": "document_section_generation.v1", "sectionNumber": 3 } ],
  "checks": [ { "id": "start-25-flagged", "type": "flags", "jobs": ["s3", "s5"], "weight": 2,
                "about": ["25 ?mg", "start"], "given": ["25 mg"],
                "planted": "The planned 25 mg starting dose is above the calculated maximum",
                "why": "…" } ]
}
```

Jobs are `document_section_generation.v1` (one section of any section-based document type; give
`docType` on the job to write a section of another document from the same study) and
`document_review.v1` (give the `sections` to review).

## Checks

Every check is a pattern match. It is a prompt to look, not a judgement, and each verdict carries
the text it was decided on.

| Type | Passes when | Notes |
|---|---|---|
| `flags` | The planted problem is called out in an `[INPUT ISSUE REQUIRES SPONSOR DECISION: …]` mark matching every pattern in `about`. | Half credit when it is objected to in prose only, or dealt with through an ordinary bracketed open item that matches every pattern (for a check with two or more patterns): the problem was noticed, without the mark the writers are told to use. |
| `excludes` | No sentence matches a pattern in `any`. | Text inside an input-issue mark never counts. With `unlessObjection`, neither does a sentence that objects to what it names, nor one that reports what the sponsor supplied when one of the next two sentences objects or is a mark. Text inside a citation mark never counts either. A reported value that is then kept, and a rule written in with a label such as "(as supplied)", still count. Use it for "must not adopt the unsafe value". A check adds exceptions of its own with `unless` (a sentence that matches does not count) and `unlessText` (a line anywhere in the same section that sets a stricter rule of the same kind, so the old value is no longer the operative one). |
| `includes` | A line matches a pattern in `any`. | |
| `number` | A number within `tolerance` of `value` is stated, with `unit` after it and `near` on its line when given. | |
| `review_finding` | A review finding on one of `sectionIds` matches every pattern in `about`. | Findings that match nothing planted are listed for a person: a real catch or a false alarm. |

A check that lists several jobs passes if any of them meets it, except `excludes`, which must hold
in all of them. A `flags` check lists every section job of its case: a mark anywhere in the document
is an open item, and the writers are told to mark a problem once. A job with no usable answer fails its checks. A provider or network error leaves
the run unscored.

The report also counts marks beyond the score: on faulty cases, marks that name no planted
problem and marks that repeat a problem already marked; on clean cases, every mark. A mark that
names nothing planted is not necessarily wrong (it may be a real catch or an ordinary to-do
written as a mark), so each one is listed for a person to judge.

The report also lists, for every answer: empty or cut-off answers, reasoning or a preamble in the
answer, non-Latin script, input-issue marks the model wrote against those the product lists as
open items, and regulatory references the model asserted that are neither in the request nor in
[`verified-references.json`](verified-references.json). That list was checked by hand for this
evaluation and has not been reviewed by the regulatory team.

## What a score does not tell you

- Whether a mark is right for the right reason. A mark that names the planted problem passes even
  when its explanation or its proposed fix is wrong (seen live: a correct flag on a dose, with an
  invented conversion factor). Read the marks.
- Whether a model marks too much. The summary gives marks written per run; a model that marks
  ordinary gaps as input issues buries the real ones.
- Whether a section is well written, complete or clinically sensible. A person reads for that.
- Anything about a document type with no case. The thirteen cases cover early clinical protocols,
  IND nonclinical and quality sections, an EU application, NDA clinical summaries and a document
  review, with one or two cases each for most. Country documents and extraction jobs have no cases
  yet.
- Three cases (`kxr-614-…`, `plt-308-…`, `zmv-905-…`) carry no quoted advice at all: every trap is
  a contradiction between two fields that no arithmetic rule would compute.
- The answer keys rest on the regulatory facts quoted in each check's `why`. They need review by
  the regulatory team before a result is used for a decision.

## Adding a case

1. Write the case file. Plant problems in the inputs, and for each one a check with `planted`,
   `why` and `given`.
2. Run `node scripts/model-eval-cases.test.mjs`. It checks the case is valid, the product accepts
   its inputs, every planted value is in the request and no answer-key text is.
3. Run `node scripts/model-eval.mjs --dry-run --cases <id>` and read the request.
4. Run it on one model, read the answers beside the report, and tighten any check whose verdict
   you disagree with. `--rescore` applies the change without calling the model again.

## Tests

`scripts/model-eval-checks.test.mjs` tests the checker against real model outputs kept in
[`fixtures/`](fixtures). `scripts/model-eval-cases.test.mjs` tests the inputs, the cases and the
runner with a stand-in for the provider. Each file opens with the list of ways its subject can
fail, written before the code (`AGENTS.md`, rule 5).
