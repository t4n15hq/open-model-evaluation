# What the tests showed about the generation pipeline

These are findings about the product, not about the models. Each would limit any model, including
a fine-tuned one. "The application" is the document-generation product the open models were
tested inside. Its name is left out of this repository.

## 1. The inputs are not enough for most regulatory documents

The application collects a disease name, a study brief of about 30 short fields, a structured study
definition, and free-form extra parameters. That is good for study-design documents. It has no
place for:

| Missing input | Documents that need it |
|---|---|
| Nonclinical results (NOAEL or STD10/HNSTD by species, target organs, exposures, hERG, genotoxicity, reproductive toxicity) | Protocol dose justification and safety sections, IND nonclinical sections, IMPD |
| Earlier human data (pharmacokinetics by dose, safety findings) | Any study after first-in-human |
| The safety plan (starting dose, dose levels, duration, stopping rules, escalation rules) | Protocol sections 3, 5 and 7; nothing can check these today |
| Product quality data | IND quality sections, IMPD, GMP documents |
| Trial results | NDA, BLA, MAA |
| Regulatory history | Briefing books, responses to questions |

Without them a model can only write a template with placeholders, or invent content. This limits
quality more than the choice of model. Plan: [`../plans/study-inputs-plan.md`](../plans/study-inputs-plan.md).

## 2. Unsafe values in the plan are copied into the document

The three stopping rules (two related deaths; half a cohort with a severe event; ALT above ten
times the upper limit) were flagged in 1 of 18 runs by the two models without reasoning, and
written into the protocol in 17 of 18. The safety rule added to the prompt works when a quoted
note asks for something wrong and not when the unsafe value is simply listed as a study parameter.

Several of these are arithmetic or look-ups: a starting dose against the calculated maximum,
dosing duration against the animal study, predicted exposure against the animal no-effect
exposure, a stopping rule that waits for more than one death. Code can check them every time.
That is the main proposal of the study-inputs plan.

## 3. Document review fails on open models

Both models found all four errors written into a draft, and the application threw away every answer. The
names a finding's fields must have (`sectionId`, `issue`, `suggestion`, `checklistItemId`) are
given only in an output schema. On the application's OpenAI-compatible path the
schema is not sent, only a request for JSON, and the prompt text never names the fields. Gemma
wrote `section` and `finding`; Qwen wrote `checklistItem`.

Fixed on 1 December: the schema is now written into the system message on this path. The review
case went from 0% to between 92% and 100% (see [`09-next-steps-and-new-cases.md`](09-next-steps-and-new-cases.md)).

## 4. A reasoning model returned empty sections

Qwen reasons before it writes, and reasoning counts against the output limit. With a section limit
of 10,000 tokens it used all of it on reasoning in 24 of 24 sections.

Fixed during this work with two settings on the model profile, both off by default:

| Setting | Meaning |
|---|---|
| `NIM_REASONING_BUFFER` | Output tokens added to every request's limit. |
| `NIM_REASONING_EFFORT` | `low`, `medium`, `high` or `off`. |

The buffer alone is not enough: left to itself Qwen used 35,000 to 46,000 reasoning tokens a
section. With effort at low it used a median of 3,800.

## 5. Long safety flags did not count as open items

The prompt asks the writer to mark a problem as `[INPUT ISSUE REQUIRES SPONSOR DECISION: the
problem, why it matters, and the proposed fix]`. A mark written that way runs to several
sentences. The application's open-item detector dropped any bracket over 400 characters, so none of the
first ten real marks was listed, and none would have blocked approval.

Fixed during this work.

## 6. The existing prompt pack has structural problems

From reading the application's prompt pack and its section writer:

- **It contradicts itself**: "output only the final document" beside "explain your reasoning and
  give confidence levels"; "plain text, no markdown" beside "render every table as a markdown
  table"; "publication-ready" beside "keep protocols concise".
- **Every section gets every rule.** A consent form section receives the protocol rules and the
  manufacturing rules. Documents for Brazil or Japan are told to address FDA guidance.
- **Several lines ask the model to invent things**, such as "generate realistic specifications"
  and "include regulatory justification using established precedents".
- **Everything is marked mandatory**, so nothing stands out.
- **It relies on the model's memory for regulations.** There are no verified facts in the prompt
  for any of the 60 document types.

Plan: [`../plans/prompt-rework-plan.md`](../plans/prompt-rework-plan.md).

## 7. Tests covered a small corner of what the application writes

The application writes 24 section-based document types and 36 single-call country documents. Before this
work the evaluation sets held 13 cases, all protocols, scored only on whether sections and
endpoints were present. Nothing tested what a model does with an unsafe input.

## What was changed in the application during this work

| Change | Changes the application's behaviour? |
|---|---|
| Input-safety, citation and calculation rules in the document prompt packs | Yes |
| Long input-issue marks count as open items | Yes |
| The test runner, six cases and their tests | No |
| A reasoning buffer and a reasoning effort setting for OpenAI-compatible model profiles | Only when a profile sets them |
| A job's output schema written into the system message on the OpenAI-compatible path | Only for requests that carry a schema, on that path |

None of this had been merged or deployed when this record was made. No end-to-end scenario covers
the open-item fix or the new settings yet.
