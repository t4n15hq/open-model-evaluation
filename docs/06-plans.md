# Plans

> Updated by [`08-review-and-follow-up.md`](08-review-and-follow-up.md), which reorders the work after two
> further experiments: the rule checks come first. [`09-next-steps-and-new-cases.md`](09-next-steps-and-new-cases.md)
> has the order of work agreed after that and the first results on four new cases.

Nothing here is scheduled. This is the list of what was agreed, proposed or left open, in the
order it makes sense to do it.

## Decisions already made by the owner

- Open models are being evaluated because the owner intends to fine-tune one eventually.
- Tests must be fair: general prompt improvements only, tested on unseen cases.
- Do not run tests on Claude models for now. (Reversed on 1 December: see
  [`10-production-models-baseline.md`](10-production-models-baseline.md).)
- The prompt rework and the missing-inputs work are to-dos for later, tracked on GitHub.
- This repository is the base for training later.

## 1. Before any training: fix what limits every model

| Item | Why first | Where it is tracked |
|---|---|---|
| Name the review finding's fields in the prompt, or send the schema, on the OpenAI-compatible path | Review does not work at all on open models today | Comment on the prompt-rework plan |
| Add nonclinical, earlier-human-data and safety-plan inputs to the study definition | No model can write what it is not given | the study-inputs plan, stages 1 to 3 |
| Add rule checks that catch unsafe doses, durations and stopping rules with arithmetic | Models miss these unpredictably; code does not | the study-inputs plan, stage 4 |
| Add an input-review step that runs once before any section is written | A rule inside a section prompt does not work for values listed as parameters | the prompt-rework plan |
| Rework the prompt pack: remove contradictions, split by document family, delete lines that invite invention, add verified and scoped reference facts by region | The pack limits small models most | the prompt-rework plan |
| Add an end-to-end scenario for the open-item fix and the reasoning settings | Not covered yet | Comment on the prompt-rework plan |

## 2. Finish the measurement

| Item | Why |
|---|---|
| Have the regulatory team review the six answer keys and the list of verified references | Every score rests on them |
| Run the six cases on the production Claude model, and once on Claude Haiku 5.5 | There is no baseline to compare an open model with, and Haiku may be cheaper than Qwen |
| Add cases for quality (CMC), marketing applications, country documents and extraction jobs | Six cases cover a small part of what the application writes |
| Run each setup three times as a rule | One run tells you little |

## 3. Choosing a model setup

What the measurements support today:

- **Qwen 3.8 27B with reasoning at low and a 20,000-token buffer** is the best open setup tested:
  every section completes, 69% on the six cases (82% on the five section-writing cases), about
  2 cents and half a minute a section.
- **Do not raise the budget without setting the effort.** Left to itself Qwen spends 35,000 to
  46,000 tokens a section thinking, at 8 to 15 cents and two to three minutes, for about the same
  score.
- **Gemma 4 31B** is twenty times cheaper and scored 38%. It did not reason on these tasks.
- No model profile for Qwen exists in the application's deployment configuration. One would have to be
  added, with evaluation evidence, before it could be used.
- The OpenRouter profile is approved for synthetic and internal data only. **No client data may
  go through it.** Using an open model on real sponsor data means hosting it yourself.

## 4. Fine-tuning

The full reasoning is in [`07-training-base.md`](07-training-base.md). In short:

1. Do section 1 first. Training a model to work around a prompt that is about to change wastes
   the training.
2. Build a generator of synthetic studies with planted problems, whose correct answers are
   computed by the rule checks of the study-inputs plan.
3. Produce target documents for them and have regulatory staff review a sample.
4. Fine-tune (a low-rank adapter on Qwen is the obvious first try) on the application's real request
   format.
5. Evaluate with the runner, three runs, against the numbers in this repository. Keep the six
   cases out of the training data.

## 5. Quantization and self-hosting

Discussed on 1 December; nothing was run.

- Quantization stores the model at lower precision so it needs less memory. For a 27B model:
  about 54 GB at 16-bit, 27 GB at 8-bit, 14 to 16 GB at 4-bit.
- It only matters once the model is self-hosted. Through OpenRouter the provider chooses the
  precision.
- It is not the same as specialising the model. Being a one-task model does not make quantization
  safer; fine-tuning is what narrows a model.
- The likely cost is in arithmetic and multi-step reasoning, which is where reasoning lifted
  Qwen's score most. Measure it with the runner: 8-bit first, then 4-bit, three runs each, and
  keep 4-bit only if the scores on the arithmetic cases hold.
- Order: fine-tune, then quantize, and test after each.
- Self-hosting is unlikely to pay on cost alone at 2 cents a section. The reason to do it is
  client data.
- The runner points only at OpenRouter today. The application's adapter already accepts any compatible
  endpoint, so pointing the runner at a self-hosted model is a small change.

## Offers the assistant made that were not taken up

- Run the six cases once on Claude Haiku 5.5 for a quality and cost comparison. (Done later, on
  all ten cases with Sonnet 5.5 as well.)
- Check whether OpenRouter's providers serve Qwen at different precisions and run the cases on
  each, as a cheap preview of what 4-bit costs in quality.
- Build the first slice of the study-inputs plan (new fields and rule checks) in a separate session. A task
  card for it was queued.
