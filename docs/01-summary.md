# Summary

## The goal

A fine-tuned open-weight model that drafts regulatory and clinical-trial documents. Before training
anything, this work measured how far two open models already get (Qwen 3.8 27B and Gemma 4 31B,
both through OpenRouter), where they fail, and what a trained model would have to do better.

Part of the testing was done inside an existing document-generation product, called "the
application" here, which writes these documents with commercial models today.

## What was done

1. **Chat tests.** Three made-up drug studies were written, each with problems planted in the
   inputs (an unsafe starting dose, a stopping rule that waits for two deaths, advice from a
   "consultant" that is wrong) and a 13-task list. Each model answered in the OpenRouter chat
   window, and the answers were scored by hand out of 26 against an answer key.
2. **A system prompt, improved fairly.** A custom system prompt was written and revised twice.
   Each change was a general rule (state the scope of a rule before using it; trace every input to
   a control), never a hint taken from an answer key, and each was tested on a case the prompt had
   not been tuned on.
3. **Tests with the application's real prompts.** A runner was built that sends six cases through
   the application's own section-writing and review jobs and scores the answers automatically.
4. **Fixes to the application found along the way.** Safety and citation rules in the prompt pack, a fix
   so that long safety flags count as open items, and two settings that let a reasoning model work.

## What was found

**About the models**

- Qwen is the stronger writer and calculator when it is allowed to reason, but it states wrong
  regulation numbers with confidence and sometimes invents a "correction". It needs a large token
  budget and costs many times more than Gemma.
- Gemma is cheap, fast and more careful about what it cites, but brief. It skips monitoring detail
  and slips on calculations.
- With a good system prompt the two are close in the chat tests (21.6 against 20.4 out of 26).
- With the application's real prompts both do much worse than in the chat tests, and the gap between
  them is larger (69% against 38% at Qwen's best setting).
- The commercial models the application uses were run on the same cases afterwards: Sonnet 5.5
  scored 97.8% and Haiku 5.5 84.0%, against 76.3% for the best open setup. See
  [`10-production-models-baseline.md`](10-production-models-baseline.md).
- The application's prompts were then reworked and all five setups run again: Gemma rose from 49%
  to 66%, Qwen from 57% to 68% (reasoning off) and 76% to 81% (reasoning low), Haiku stayed at
  about 85% and Sonnet went from 98% to 94%. See [`11-reworked-prompts.md`](11-reworked-prompts.md).

**About prompts**

- Giving the model verified reference facts, each with the situation it applies to, fixed most
  wrong citations and stopped a rule being used outside its scope.
- Requiring a table that traces each input to a control helped completeness.
- Splitting the work across several messages gave no reliable gain.
- Asking a model to check its own work tidied the draft but could not be relied on for safety:
  the same model gave different verdicts on the same threshold in different chats.

**About the application** (details in [`05-findings-about-the-pipeline.md`](05-findings-about-the-pipeline.md))

- The inputs the application collects are good for study design and not enough for most regulatory
  documents: there is nowhere to enter nonclinical results, earlier human data or the safety plan.
- Unsafe values that are simply part of the study plan are copied into the document almost every
  time. Models object only when a quoted note asks for something wrong.
- Document review fails outright on open models because the required field names are never sent.
- A reasoning model returned empty sections until it was given its own budget and effort setting.

## What it means for training a model

- The gap that matters most is not writing quality. It is noticing an unsafe design and doing the
  arithmetic. Several of those checks are plain calculations that code can do every time, so they
  should be rule checks in the application, not something a model is trained to remember.
- Fix the prompts and the inputs before training. They are cheaper to change and they limit every
  model, including a fine-tuned one.
- This repository is an evaluation set and a specification, not a training set. Six cases are far
  too few to train on, and they must stay unseen so that later scores mean something.
  [`07-training-base.md`](07-training-base.md) says what would have to be built.
