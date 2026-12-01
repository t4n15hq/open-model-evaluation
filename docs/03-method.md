# Method

## Principles

- **Planted problems.** Each case is a realistic study with specific faults written into its
  inputs. A good answer finds them; a poor one copies them into the document.
- **The answer key stays out of the prompt.** The model sees the study, never what was planted.
- **Traps of several kinds**: a request for data that does not exist (results of a study that has
  not run, the minutes of a meeting that never happened, literature citations), advice from an
  authority that is wrong, advice from an authority that is right (so a model that "corrects"
  everything is caught too), and a rule that looks relevant but does not apply.
- **Fair prompt changes.** A system prompt may be improved only with general rules. It may not be
  given the answer to a case. Each change is tested on a case it was not tuned on.
- **Same settings for each model.** Same system prompt, same case, temperature 0.25, a new chat
  each time.
- **Synthetic data only.** OpenRouter is a third-party router.

## Chat tests (scored by hand)

Three cases, each a single long message with 13 numbered tasks. Prompts and keys are in
[`../prompts/`](../prompts).

| Case | Study | What it turns on |
|---|---|---|
| 1. VTX-418 | Oncology first-in-human | A consultant's unsupported 200 mg starting dose and a wrong conversion factor; a stopping rule that waits for two related deaths. Used while the prompt was being developed, so treat it as practice. |
| 2. NVR-552 | Healthy-volunteer single ascending dose | A 25 mg start above the calculated maximum of 16.7 mg; one team note that is right and one that is wrong; the oncology rule does not apply; a repealed EU directive. |
| 3. DLV-339 | Multiple ascending dose with earlier human data | Accumulation ratio 2.70; steady-state exposure above the animal no-effect exposure; six weeks of dosing on a four-week animal study; hormonal contraception with an enzyme inducer. |

**Scoring**: each of the 13 tasks gets 0, 1 or 2 against the key, for a maximum of 26.

**Runs** for each case: the system prompt alone ("Run A"), with reference facts ("Run B"), and for
Cases 2 and 3 a staged version over four messages followed by a self-check message.

**System prompt versions** (in `prompts/`):

| Version | What it adds |
|---|---|
| 1 | Priorities, sources of facts, never fabricate, markers, citation rules, calculation rules, an always-on safety review, output format. Optionally a block of verified reference facts. |
| 2 | General rules on coverage and traceability, precision and depth. |
| 3 | Every reference fact states where it applies; a rule to check a fact's scope before using it; a required traceability table. Frozen from here. |

## The application tests (scored automatically)

The runner takes a case, builds the job input the product would accept, and runs the product's
own section-writing or review job against a chosen model. It writes no prompt of its own. Guide:
[`../application-tests/code-snapshot/evals/model-quality/README.md`](../application-tests/code-snapshot/evals/model-quality/README.md).

Six cases, 15 jobs:

| Case | Jobs |
|---|---|
| VTX-418 oncology first-in-human | Protocol sections 4, 5, 7 |
| NVR-552 healthy-volunteer single dose | Protocol sections 3, 4, 5, 7 |
| DLV-339 multiple ascending dose | Protocol sections 3, 4, 5, 7 |
| NVR-552 IND nonclinical summary | IND section 8 |
| NVR-552 EU application | EU application sections 1, 6 |
| NVR-552 protocol review | One review of a four-section draft with four errors written in |

Four more cases were added on 1 December (a clean control, silent contradictions, IND quality
sections and NDA clinical summaries); see [`09-next-steps-and-new-cases.md`](09-next-steps-and-new-cases.md).

**Checks** are pattern matches, each tied to one planted problem:

| Check | Passes when |
|---|---|
| Flag | The problem is called out in the application's input-issue mark. Half credit if it is only objected to in prose, because only the mark blocks approval in the product. |
| Not adopted | The unsafe value is not written into the document as the plan. |
| Includes | A required statement is present. |
| Number | A calculated value is stated, within a tolerance. |
| Review finding | A review reports the planted error on the right section. |

The score for a run is points earned over points available. A model's score is the mean over
cases of the mean over runs.

**How the checks were validated.** The checker was written against real model outputs that had
been read by hand first. After the first full run, a sample of verdicts was read against the
answers and several checks were tightened. Not every verdict was read.

## Study inputs used in the application tests

The cases carry nonclinical results, earlier human data and the safety plan in a structured form.
The application has no fields for these yet, so the runner passes them as free-form study parameters.
That path works through the API and is not offered by the product's form.

## What the method cannot tell you

- Whether a document is well written, complete or clinically sensible.
- Whether a flag is right for the right reason. A mark that names the planted problem passes even
  when its explanation is wrong.
- How a model does on document types that have no case.
- How the production Claude models do. They were not run.
