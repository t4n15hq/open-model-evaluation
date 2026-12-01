# An outside review, and what was measured in response

On 1 December 2026 the owner passed on a review of this repository. It listed what was strong and
five gaps to close before fine-tuning. This note checks each gap against the data, reports two
small experiments run in response, a third proposed by the reviewer afterwards, and updates the
order of work.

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

## A third experiment: partial coverage

The reviewer then proposed one more test before the training specification is fixed: hand over
only what a real rule engine could compute, route each finding to the section that owns it, and
leave some problems out of the findings altogether. It was run the same day.

**Set-up.** The same faulty study, plus four problems no rule could catch, each planted as a note
from a team member: an upper age of 65 against 55; a consultant saying liver tests at screening
and end of treatment are enough; investigators to be told the allocation in a double-blind study;
an efficacy primary objective for a healthy-volunteer safety study. Three conditions: no findings;
six rule findings given to every section; the same findings routed to their owner sections only.
Five sections, three runs.

| Setup | Condition | Ruled problems | Unruled problems | Marks per section |
|---|---|---|---|---|
| Gemma 4 31B | no findings | 10% | 40% | 0.5 |
| | findings to every section | 95% | 60% | 3.3 |
| | findings routed | 69% | 60% | 2.0 |
| Qwen, reasoning off | no findings | 44% | 87% | 4.3 |
| | findings to every section | 100% | 93% | 8.8 |
| | findings routed | 95% | 87% | 4.2 |
| Qwen, reasoning low + buffer | no findings | 69% | 93% | 4.5 |
| | findings to every section | 100% | 93% | 8.5 |
| | findings routed | 100% | 100% | 6.5 |

Gemma's routed row is two runs; the third lost a section to a provider error.

**What it shows**

1. **Qwen already handles the unruled problems.** It caught 87% to 100% of them in every
   condition, including with no findings and reasoning off. On this evidence there is little for
   a fine-tune to add to Qwen's judgement on problems of this kind in an early clinical protocol.
2. **Gemma does not.** It caught 40% to 60%. In 8 scored runs it never questioned the consultant's
   advice to cut liver monitoring. This is a judgement gap, and the rule findings did not close it.
3. **Routing mainly buys fewer marks.** For Qwen with reasoning off it halved them (8.8 to 4.2 a
   section) for 5 points of ruled score. It did not remove repetition: Qwen marks a problem it
   notices in several sections even when given no findings at all.
4. **Part of Gemma's loss under routing is silent fixing.** With the contraception finding routed
   to the eligibility section, Gemma wrote the safe requirement in 2 of 2 runs and marked it in
   none. The document was right and the open item was missing. Whether a rule finding still needs
   a mark is a decision for the findings format, not for training.
5. **Flagging is still not the same as acting.** Qwen with reasoning off flagged the consultant's
   liver-monitoring advice in 9 of 9 runs and still wrote the sparse monitoring schedule into the
   safety section in 5 of them.

**Answers to the reviewer's two questions**

- *How much of the remaining gap is routing and prompt hygiene, and how much is judgement?* For
  Qwen, with routed findings, almost none is judgement on this case: 95% to 100% on ruled problems
  and 87% to 100% on unruled ones. What is left is hygiene: repeated marks, flagging without
  acting, and marks for things that are not input problems. For Gemma a real judgement gap
  remains.
- *Should fine-tuning aim at document types with no rule engine?* For Qwen the evidence points
  that way, but it does not prove it: there are no cases yet for those document types, so nothing
  here measures how the models do on them.

**Limits.** One case; three runs; all four unruled problems are of one kind, a note that
contradicts the plan, which the application's prompt already tells the writer to check. Harder
unruled problems (something missing that nobody mentions, two parts of the plan that quietly
disagree) were not tested and may go differently.

## What this changes

1. **The rule engine comes before training, not beside it.** It moved the cheap setups further
   than reasoning did, and further than a first fine-tune is likely to.
2. **For early clinical protocols on Qwen, there may be little left to train.** With routed
   findings and reasoning off it reached 95% on ruled problems and 87% on unruled ones, at 0.6
   cents a section. What remains is behaviour a prompt or a post-check may fix more cheaply than
   training: one mark per problem, act on what you flag, no marks for ordinary to-dos.
3. **A fine-tune has two candidate jobs.** Either make a much cheaper model (Gemma, at a tenth of
   a cent) judge as well as Qwen, or cover document types that have no rule engine: study reports,
   Module 2 summaries, quality documents, and review output in the exact format.
4. **Neither job can be specified yet.** The first needs harder unruled cases; the second needs
   cases for those document types. Both are held-out test sets to write before any training data.

## Order of work, updated

1. Build the rule checks and the findings format, including which section owns each finding and
   whether a finding the writer has dealt with still needs a mark.
2. Rework the prompt pack and fix the review output on the OpenAI-compatible path.
3. Extend the held-out set: clean cases, harder unruled problems, the missing document types, and
   a precision measure.
4. Run the baseline again with all of that in place, on the open models and on the production
   model.
5. Decide then whether to fine-tune, and for which of the two jobs above.
