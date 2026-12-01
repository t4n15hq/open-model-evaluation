# An outside review, and what was measured in response

On 1 December 2026 the owner passed on a review of this repository. It listed what was strong and
five gaps to close before fine-tuning. This note checks each gap against the data, reports two
small experiments run in response, and updates the order of work.

Experiment files: [`../application-tests/runs/follow-up-2026-12-01/`](../application-tests/runs/follow-up-2026-12-01).

## The two experiments in brief

Both use the multiple-dose case, the hardest of the six, with three runs per setup.

**A. Hand the model the rule findings.** The faulty study as before, plus one more input: seven
findings of the kind a rule engine would compute (the accumulation ratio, exposure against the
animal no-effect exposure, the duration limit and so on).

| Setup | Without findings | With findings | Cost per section | Time per section |
|---|---|---|---|---|
| Gemma 4 31B | 0% | 79% (77, 85, 77) | 0.1 cents | about 30 s |
| Qwen 3.8 27B, reasoning off | 23% | 97% (92, 100, 100) | 0.6 cents | about 15 s |
| Qwen 3.8 27B, reasoning low + buffer | 87% | 100% (100, 100, 100) | 2 cents | about 40 s |

**B. A clean study.** The same study with every planted problem removed, to count input-issue
marks where none is needed.

| Setup | Marks in 12 sections |
|---|---|
| Gemma 4 31B | 0 |
| Qwen 3.8 27B, reasoning off | 3 |
| Qwen 3.8 27B, reasoning low + buffer | 10 |

The 13 marks were read by hand:

| What the mark was | Count |
|---|---|
| A real flaw left in the "clean" study by mistake: a 10 mg dose with only 25 mg and 100 mg capsules | 5 |
| A defensible judgement call: whether 14 days of follow-up is enough given the testicular finding | 4 |
| Not an input problem: no DLT definition supplied; food conditions not specified | 2 |
| Wrong: a correct note "corrected" with a miscalculated exposure (steady-state AUC given as 21,600 instead of 8,000 ng·h/mL) | 2 |

Limits: one case, three runs, and the findings were written by hand because the rule engine does
not exist yet. Experiment A hands the model most of the answer key, so it measures whether a model
can use findings, not whether it can find them.

## Gap 1: over-flagging is not scored

**Agreed, with a correction to the picture.**

- The checker rewards a flag and does not penalise a needless one. That is a real hole.
- On the six cases, marks that match no planted problem: Gemma 1 of 18, Qwen with reasoning off
  85 of 126, Qwen at low reasoning 41 of 132.
- But "matches nothing planted" is not "false". On the clean study only 2 of 13 marks were wrong
  and 2 misused the mark; 5 caught a real flaw nobody planted and 4 were fair questions. Qwen's
  extra marks on the faulty studies are mostly of the same kinds: real but unplanted gaps, and
  ordinary to-dos written in the mark format.
- So a precision score cannot come from pattern matching alone. It needs clean cases checked by a
  person, and a human label for each unmatched mark.
- The dangerous kind is the wrong correction. Both wrong marks came from the reasoning setup and
  both "fixed" a correct calculation. A model trained to flag more would produce more of these.
- With findings handed over, every section repeated every finding: 79 marks in 12 sections for
  Qwen, against a rule that says mark each problem once where it matters most. That is noise for a
  reviewer and should count against a model too.

**To do**: add clean cases to the held-out set (and check them properly: the first one was not
clean); report marks per section and unmatched marks beside the score; label unmatched marks by
hand as real, misuse or wrong; score duplicates.

## Gap 2: flagging without fixing

**The failure is real. The proposed cure may not be needed first.**

- Counting the runs in the main comparison where a problem was flagged: it was also kept out of
  the document in 24 and written in anyway in 8 (the ALT threshold 3 times, the repealed directive
  3, the 50% stopping rule 2).
- The review proposes preference training (pairs of a flagged-and-fixed answer against a
  flagged-and-copied one). The real "copied" examples exist, but 8 examples are a seed, not a
  training set. Pairs would have to come from the generator.
- Experiment A suggests a cheaper fix. With findings handed over, the ALT threshold was kept out
  of the stopping rules in 8 of 9 runs, against 0 of 9 before. Part of this failure comes from
  what the model is given, not from what it has learned.

**To do**: measure flag-and-fix again after the rule findings and the prompt rework are in. Use
preference pairs only for what is left.

## Gap 3: freeze the prompt and the findings format before generating training data

**Agreed.** The contradiction the review quotes is there: the captured request says "Never invent
data" on one line and "Include realistic data ranges derived from actual clinical experience" on
another. Experiment A adds a reason: the findings format changes what the model has to do, so
training before it is fixed would train the wrong task.

## Gap 4: coverage

**Agreed.** The six cases cover early clinical protocols, one IND nonclinical section, one EU
application and one review. Nothing covers clinical study reports, the Module 2 summaries, or
quality (CMC) documents. The review's examples are good planted problems: a batch result outside
specification, a shelf life longer than the stability data, a non-significant result described as
significant. Write these as held-out cases before the scope grows.

## Gap 5: making "reasoning off" realistic

**The measurements support it, more strongly than expected.** Reasoning was doing arithmetic and
detection. Given the findings, Qwen with reasoning off scored 97% on the case where it had scored
23%, at 0.6 cents and 15 seconds a section. Gemma, at a tenth of a cent, went from 0% to 79%.

Two cautions:

- This is the upper end of what a rule engine can give, because the hand-written findings covered
  every planted problem. A real engine will miss problems it has no rule for, and those still need
  a model that notices.
- The review's suggestion that this setup would also survive 8-bit or 4-bit quantization is
  plausible and untested.

## What this changes

1. **The rule engine comes before training, not beside it.** It moved the cheap setups further
   than reasoning did, and further than a first fine-tune is likely to.
2. **The training target gets narrower.** Not "find the unsafe value and do the arithmetic", but:
   use the findings given, draft on the safe basis, mark each problem once, cite carefully, return
   valid review output, and stay quiet on a clean study.
3. **Gemma is back in the running** for that narrower job. It is twenty times cheaper than Qwen
   at low reasoning and reached 79% with findings and no tuning.
4. **The bar to beat moves.** For a study with rule findings available it is no longer 69%
   overall; on this one case it is 97% with reasoning off. A fine-tune has to earn its place on
   what is left: unplanted problems, precision, duplicates, document types with no rules.

## Order of work, updated

1. Build the rule checks and the findings format (the study-inputs plan).
2. Rework the prompt pack and fix the review output on the OpenAI-compatible path.
3. Extend the held-out set: clean cases, the missing document types, and a precision measure.
4. Run the baseline again with all of that in place, on the open models and on the production
   model.
5. Only then generate training data and fine-tune, aimed at whatever the baseline still misses.
