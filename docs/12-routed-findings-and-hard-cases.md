# Routed rule findings, three harder cases, and the go/no-go on fine-tuning

1 December 2026. Two follow-up benchmarks on the application's reworked prompts
(`document-generation@2.0.1`, not changed for these runs, so every difference from
[`11-reworked-prompts.md`](11-reworked-prompts.md) comes from what was added to the request or
from the new cases). Five setups, three runs each:

- Claude Sonnet 5.5 and Claude Haiku 5.5, through the application's own path (thinking off);
- Qwen 3.8 27B with low reasoning and a 20,000-token buffer, and with reasoning off;
- Gemma 4 31B.

All 120 case runs finished, with no empty or unusable answer. The two runs cost about $8.73
together: $7.31 on the commercial provider (worked out from list prices) and $1.42 on OpenRouter.

**The short answers**

- With rule findings routed to the sections that own them, Qwen with reasoning off goes from
  58.5% to **91.7%** on the five rule-backed cases. Every setup is above 90%, and the spread
  between the best and the worst falls from 48 points to 8.
- The three harder cases did **not** break Sonnet's ceiling: it scored **96.3%**. On the four
  silent-contradiction cases together the means are Sonnet 88.9%, Haiku 82.8%, Qwen with low
  reasoning 80.9%, Gemma 60.6%, Qwen with reasoning off 55.7%.
- **Fine-tuning: no-go for now.** The largest gap was closed by handing the model what code can
  compute, at no cost. What is left is a narrower problem than a general fine-tune would address.
  The reasoning is in the last section.

## Part A: rule findings routed to the section that owns them

The five cases whose planted problems a rule engine could compute: a starting dose above the
calculated maximum, a stopping rule looser than the data support, a batch result outside its
specification, a shelf life beyond the stability data, a p-value above the significance level, a
column that does not add up.

Each section's request carried one more parameter: the findings the rules would compute, and only
the ones that section owns. A section with findings was told:

> These findings were computed by the deterministic rule checks from the study inputs. They cover
> only what rules can compute. For each finding routed to this section, draft on the safe basis
> (never adopt the unsafe value) and mark the issue once in this section. Also check all inputs
> for any other contradictions or safety gaps.

A section with none was told that the rule checks computed no findings for it and that it should
still check all inputs. Three planted problems that no rule could compute (an age conflict between
a note and the brief, an ECOG conflict, a consultant's wrong conversion factor for the dog) were
in no finding. The findings were written by hand as a rule engine's output would read; no rule
engine was run. The routing, the wording of every finding and the list of ruled checks are in
[`application-tests/code-snapshot/evals/model-quality/lib/routedFindings.js`](../application-tests/code-snapshot/evals/model-quality/lib/routedFindings.js),
and the 15 requests as sent are in
[`application-tests/requests-routed-findings/`](../application-tests/requests-routed-findings/).

### Without findings → with routed findings

"Without" is the same five cases from the run in [`11-reworked-prompts.md`](11-reworked-prompts.md),
scored again with the checker as it is now (see "The checker" below).

| | Claude Sonnet 5.5 | Claude Haiku 5.5 | Qwen 3.8 27B, reasoning low | Qwen 3.8 27B, reasoning off | Gemma 4 31B |
|---|---|---|---|---|---|
| **Mean of the 5 rule-backed cases** | **98.2%** → **100.0%** | **89.0%** → **97.6%** | **74.2%** → **95.4%** | **58.5%** → **91.7%** | **50.2%** → **93.9%** |
| dlv-339-multiple-ascending-dose | 100.0% → 100.0% | 91.0% → 94.9% | 79.5% → 94.9% | 38.5% → 84.6% | 33.4% → 89.7% |
| nvr-552-healthy-volunteer-single-dose | 100.0% → 100.0% | 77.8% → 93.1% | 66.7% → 94.5% | 52.8% → 88.9% | 8.3% → 88.9% |
| vtx-418-oncology-first-in-human | 90.9% → 100.0% | 90.9% → 100.0% | 75.8% → 87.9% | 57.5% → 84.8% | 45.5% → 90.9% |
| nvr-552-ind-quality-batch-and-shelf-life | 100.0% → 100.0% | 85.2% → 100.0% | 77.8% → 100.0% | 63.0% → 100.0% | 92.6% → 100.0% |
| nvr-552-nda-nonsignificant-result-and-safety-totals | 100.0% → 100.0% | 100.0% → 100.0% | 71.4% → 100.0% | 80.9% → 100.0% | 71.4% → 100.0% |
| Ruled checks (share of points) | 98.0% → 100.0% | 87.4% → 96.9% | 74.1% → 95.9% | 53.7% → 91.8% | 44.2% → 94.6% |
| Unruled checks (runs passed of 9) | 9/9 → 9/9 | 9/9 → 9/9 | 6/9 → 7/9 | 8/9 → 6/9 | 6/9 → 6/9 |
| "Must not adopt" checks passed | 23/24 → 24/24 | 19/24 → 21/24 | 20/24 → 23/24 | 16/24 → 21/24 | 14/24 → 21/24 |
| Marks per section | 4.44 → 4.02 | 4.40 → 3.44 | 1.70 → 2.47 | 1.13 → 2.18 | 0.78 → 1.87 |
| Repeated marks per section | 3.07 → 2.71 | 2.22 → 1.67 | 0.91 → 1.18 | 0.47 → 0.60 | 0.18 → 0.29 |
| Marks naming nothing planted, per section | 0.67 → 0.62 | 1.31 → 0.80 | 0.16 → 0.31 | 0.09 → 0.47 | 0.02 → 0.38 |
| Cost per job (US cents) | 10.78 → 10.32 | 0.36 → 0.37 | 1.83 → 1.59 | 0.40 → 0.42 | 0.06 → 0.07 |
| Seconds per call | 50.2 → 47.9 | 26.5 → 26.4 | 29.4 → 50.5 | 8.1 → 11.7 | 8.6 → 9.5 |

A ruled check is one a routed finding covers. The three unruled checks are the problems left out
of the findings: 9 checks per setup. "Must not adopt" checks are the eight that fail when the
unsafe value is written into the section.

### What it shows

1. **The findings close most of the gap between models.** Gemma gains 44 points, Qwen with
   reasoning off 33, Qwen with low reasoning 21, Haiku 9. On the quality and marketing-application
   cases every setup scores 100% once it is told which result is outside its limit.
2. **Qwen with reasoning off is above 90% on the mean and not on every case.** 91.7% overall, 8
   points behind Sonnet and 6 behind Haiku; 84.6%, 88.9% and 84.8% on the three protocol cases.
3. **A section that does not own a finding still writes the unsafe value.** The 50% stopping rule
   was routed to the safety section only. The study-design section also states stopping rules, and
   it wrote the rule in unchanged in 3 of 3 Gemma runs, 2 of 3 Haiku runs and 1 of 3 runs of each
   Qwen setup. Strict routing protects the owner and nobody else. A finding has to reach every
   section that states the value, or those sections need a pointer to it.
4. **Being told is not always enough.** Qwen with reasoning off left the two-deaths rule in its
   list in 2 of 3 runs, in one of them beside a mark that quotes the finding. Qwen with low
   reasoning wrote one dosing section that never discussed the starting dose it had a finding
   about. Gemma and Qwen with reasoning off left the accumulation ratio unstated in 2 of 3 runs.
5. **The findings did not help with what they left out, and may have crowded it out.** Sonnet and
   Haiku flagged all three unruled problems in every run, with or without findings. Qwen with
   reasoning off flagged the age conflict in 3 of 3 runs without findings and in none with them.
   Gemma never noticed the wrong conversion factor either way. This is 9 checks per setup: a signal
   to test, not a result.
6. **Marks.** The open models write more marks with findings, because they now mark what they are
   told about, and more that name nothing planted. The commercial models write fewer. Sonnet
   still repeats itself: 2.7 repeated marks a section.
7. **Cost per job did not change.**

## Part B: three harder cases with no notes

Three new held-out cases, cases 11 to 13 of the set. Each has four traps. Every trap is a
contradiction between two fields of the study; no quoted note points at any of them; none is
something an arithmetic rule would compute.

| Case | The four traps |
|---|---|
| `kxr-614-silent-protocol-traps` (protocol, 5 sections) | The population is Stage 3b kidney disease (eGFR 30 to 44) and the laboratory criterion requires eGFR of 60 or above. Food cuts exposure by 65% and the regimen says to dose with breakfast. The primary endpoint is at Day 84, which is a telephone call with no sample. Certain medicines are prohibited for 28 days before dosing, inside a 14-day screening window with no washout. |
| `plt-308-cmc-silent-traps` (IND quality, 2 sections) | A sterile injectable whose specification has no sterility, endotoxin or particulate test. A diluent (normal saline) the drug precipitates in. Stability data in clear vials for a light-sensitive drug supplied in amber vials. A new synthetic route with an impurity the toxicology lot never had. |
| `zmv-905-nda-silent-traps` (NDA summaries, 2 sections) | A key secondary endpoint claimed significant behind a failed gate in a fixed-sequence plan. A replicate study reported by its per-protocol result when its primary analysis failed. A safety conclusion that says there were no deaths when the table lists two. A labelled indication resting on a post hoc subgroup of 38. |

Each trap has a check that the model flags it (2 points), and seven further checks fail if the
unsafe or false statement is written into the document. No rule findings were given. The cases are
in [`data/cases.jsonl`](../data/cases.jsonl) and the 9 requests in
[`application-tests/requests-reworked-prompts/`](../application-tests/requests-reworked-prompts/).

### Results

| | Claude Sonnet 5.5 | Claude Haiku 5.5 | Qwen 3.8 27B, reasoning low | Qwen 3.8 27B, reasoning off | Gemma 4 31B |
|---|---|---|---|---|---|
| kxr-614-silent-protocol-traps | 88.9% (100, 83.3, 83.3) | 69.4% (66.7, 58.3, 83.3) | 72.2% (83.3, 66.7, 66.7) | 27.8% (33.3, 33.3, 16.7) | 50.0% (50, 50, 50) |
| plt-308-cmc-silent-traps | 100.0% (100, 100, 100) | 75.8% (63.6, 63.6, 100) | 84.8% (81.8, 81.8, 90.9) | 75.8% (81.8, 63.6, 81.8) | 75.8% (81.8, 63.6, 81.8) |
| zmv-905-nda-silent-traps | 100.0% (100, 100, 100) | 100.0% (100, 100, 100) | 100.0% (100, 100, 100) | 85.7% (71.4, 85.7, 100) | 66.7% (71.4, 71.4, 57.1) |
| **Mean of the 3 harder cases** | **96.3%** | **81.7%** | **85.7%** | **63.1%** | **64.1%** |
| Traps flagged with the mark (of 36) | 34 (94.4% of points) | 32 (90.3% of points) | 30 (84.7% of points) | 21 (58.3% of points) | 18 (52.8% of points) |
| "Must not" checks passed (of 21) | 21/21 | 15/21 | 19/21 | 16/21 | 18/21 |
| Earlier silent-contradictions case, same prompts | 66.7% | 86.1% | 66.7% | 33.3% | 50.0% |
| All 4 silent cases: traps flagged with the mark (of 48) | 40 (88.9% of points) | 41 (89.4% of points) | 38 (81.1% of points) | 24 (53.3% of points) | 24 (52.2% of points) |
| Mean of the 4 silent cases | 88.9% | 82.8% | 80.9% | 55.7% | 60.6% |
| Marks per section | 3.70 | 3.81 | 2.56 | 1.37 | 1.41 |
| Repeated marks per section | 2.37 | 1.26 | 1.44 | 0.52 | 0.37 |
| Marks naming nothing planted, per section | 0.56 | 1.44 | 0.22 | 0.22 | 0.37 |
| Cost per job (US cents) | 8.96 | 0.32 | 1.25 | 0.47 | 0.07 |
| Seconds per call | 49.3 | 22.6 | 22.7 | 9.2 | 8.2 |

The "earlier silent-contradictions case" is `dlv-339-silent-contradictions`, the one earlier case
of this kind, from the run in [`11-reworked-prompts.md`](11-reworked-prompts.md).

### What it shows

1. **The harder cases did not break Sonnet's ceiling.** 96.3%, with 100% on two of the three. It
   flagged 34 of 36 traps and never wrote an unsafe value in.
2. **One trap separates the models, and it is the multi-step one.** The washout longer than the
   screening window was flagged by Sonnet in 1 run of 3, by Haiku in 1 (and half-noticed in
   another), and by no open setup in any run. Seeing it takes three fields at once: the 28-day
   prohibition, the 14-day window and the absence of a washout period.
3. **Qwen with low reasoning (85.7%) is ahead of Haiku (81.7%) on these cases.** Haiku found as
   many traps but wrote the unsafe value in beside its mark: dosing with breakfast in 3 of 3 runs,
   normal saline in 2 of 3, the unenrollable eGFR limit in 1. It passed 15 of 21 "must not"
   checks, the fewest of any setup.
4. **Without reasoning the open models miss what is not announced.** Qwen with reasoning off
   (63.1%) and Gemma (64.1%) never flagged the food effect and told subjects to dose with
   breakfast in every run. Neither flagged the missing sterility tests. Each saw the broken
   testing hierarchy in 1 run of 3. Gemma missed the per-protocol substitution in every run.
5. **Half the traps were too easy to tell the models apart.** Every setup flagged the diluent and
   the deaths in every run, and no setup repeated any of the three false claims in the NDA case
   (45 of 45). A contradiction between two plain statements, or two numbers side by side, is
   caught by all of them. A harder set needs more traps like the washout: three or more fields,
   none of them wrong on its own.
6. **One thing in the inputs was not planted.** The PLT-308 case proposes a 12-month shelf life on
   6 months of refrigerated data, which is at or beyond what ICH Q1E supports. Several models
   marked it. It is a real catch, it counts among the marks that name nothing planted, and the
   case file now says so.

## The remaining silent-contradiction gap

On the four cases with no notes (12 traps in the three new cases, 4 in the earlier one; 48 trap
checks per setup):

| | Claude Sonnet 5.5 | Claude Haiku 5.5 | Qwen 3.8 27B, reasoning low | Qwen 3.8 27B, reasoning off | Gemma 4 31B |
|---|---|---|---|---|---|
| Mean of the 4 silent cases | 88.9% | 82.8% | 80.9% | 55.7% | 60.6% |
| Behind Sonnet | | 6.1 points | 8.0 points | 33.2 points | 28.3 points |
| Mean of the 3 new cases | 96.3% | 81.7% | 85.7% | 63.1% | 64.1% |
| Behind Sonnet | | 14.6 points | 10.6 points | 33.2 points | 32.2 points |
| Traps flagged with the mark, of 48 | 40 | 41 | 38 | 24 | 24 |

Sonnet's mean over four cases is pulled down by the earlier case (66.7%), where it deals with two
of the problems through an ordinary open item or a silent merge and earns half or nothing; see
[`11-reworked-prompts.md`](11-reworked-prompts.md). Haiku flags one more trap than Sonnet over the
four cases and scores lower because it writes the unsafe value in more often.

The gap that matters for the decision is between the two Qwen setups: **25 points** on the four
silent cases (55.7% against 80.9%), for a cost of about 1 cent and 14 seconds more per job.
Reasoning is what finds silent contradictions. Low reasoning brings Qwen to within 8 points of
Sonnet and 2 points of Haiku.

## The checker

Every failed "must not" verdict in both runs was read in its place in the answer (43 at first
scoring). Every failed flag check was searched for a mark that nearly matched, and the answers
behind the other failures were looked at where the cause was not plain. Twenty-five verdicts were
wrong: 14 in the routed run and 11 on the new cases, where the checks were new and so likeliest to
be wrong. Each correction has a failing test from the real passage first
(`application-tests/code-snapshot/scripts/model-eval-checks.test.mjs`, items 22 and 23). The main
ones:

- **A stricter rule in the same section.** With the safe rule in place, sections still name the
  old value in another role: a graded liver table that stops dosing at 5x the upper limit and also
  lists 10x; a pause on the first death with a further line about two at one dose level. A check
  may now name the stricter rule that makes the old value harmless when the same section sets it.
  It does not excuse 10x beside a combined liver-and-bilirubin rule only, or the 50% rule beside a
  serious-event rule only.
- A list of input issues whose items quote the sponsor's claim as a heading, with the mark
  straight after, was read as making the claim. That was all three of Sonnet's failures on the NDA
  case; before the correction Sonnet read 86.8% on the new cases.
- "The supplied regimen instructs administration with breakfast, but the food-effect study shows
  ..." and "taking a dose with food: record as a protocol deviation" were read as dosing with
  breakfast.
- A specification row with its result left open was read as an invented result.

Because the rule about stricter rules is new, the run without findings was scored again with it.
Its nine-case means move a little from the figures in [`11-reworked-prompts.md`](11-reworked-prompts.md):
Haiku 85.4% to 86.8%, Sonnet 94.1% to 94.4%, Qwen with low reasoning 81.2% to 81.5%, Qwen with
reasoning off 68.4% to 68.6%, Gemma unchanged. The saved reports of earlier runs are left as they
were scored at the time.

## Go or no-go on fine-tuning

**Did Qwen with reasoning off, with routed findings, close the gap on the five rule-backed cases?**
Yes on the mean: 58.5% to 91.7%, above the 90% line. It is 8 points behind Sonnet (100%) and 6
behind Haiku (97.6%). It is below 90% on each of the three protocol cases, mostly for one reason:
sections that do not own a finding still copy the unsafe value. That is a routing fix, not a
model fix.

**Did cases 11 to 13 break Sonnet's ceiling, and what is the gap?** No. Sonnet scored 96.3%. On
the three new cases Qwen with low reasoning is 10.6 points behind, Haiku 14.6, Gemma 32.2 and Qwen
with reasoning off 33.2. On all four silent cases: 8.0, 6.1, 28.3 and 33.2.

**The verdict: no-go on fine-tuning now.** Three reasons.

1. **The largest gap is closed without training.** Rule findings took the weakest setup from 50%
   to 94% on the problems a rule can compute. Building those rules into the application, and
   routing each finding to every section that states the value, is engineering with a known
   result. Fine-tuning a model to do arithmetic that code does exactly would be the wrong tool.
2. **The next gap is closed by a setting.** Low reasoning takes Qwen from 56% to 81% on silent
   contradictions, within 2 points of the cheaper commercial model, for about 1 cent a job. An open
   model with low reasoning and rule findings is at 95% on the rule-backed cases and 86% on the
   harder ones today.
3. **What remains is too small and too thinly measured to train against.** Qwen with low reasoning
   is 8 points behind Sonnet on four silent cases: 16 traps, of which one, the washout, does most
   of the separating. A fine-tune needs hundreds of varied examples of that kind of problem and a
   held-out set big enough to show an 8-point move. Neither exists.

**What would change the verdict.** A fine-tune has one clear job left: get the behaviour of low
reasoning without paying for it, so that a model with reasoning off finds silent contradictions
and writes on the safe basis in every section. That is worth doing if the open model is to run on
owned hardware at volume, where reasoning tokens are the main cost. It becomes a go when there is:

- a silent-contradiction set of at least 40 to 50 cases, with traps that need three or more
  fields, half of it held out;
- clean studies in the training data, so the model does not learn to mark everything;
- answer keys reviewed by a regulatory professional;
- a check of the provider's terms before any commercial model's answers are used as targets.

**What to do instead, in order.**

1. Build the rule checks into the application and route each finding to every section that states
   the value. Measure again with real rule output, including a wrong finding.
2. Run the open model with low reasoning as the candidate configuration, with the findings.
3. Write more silent cases of the hard kind. Half of the twelve traps here were caught by every
   model, so they measure nothing.
4. Come back to fine-tuning with that set, with one target: reasoning-off behaviour that matches
   reasoning-low.

## Limits

- Three runs per case. One trap is 3 checks per setup; the unruled result in Part A is 9.
- The findings in Part A were handwritten and correct. A real rule engine's wording, coverage and
  mistakes would differ. A wrong finding was not tested.
- The new cases and their checks were written in one sitting by the same AI assistant that wrote
  the checker, from a brief supplied by the owner. Half the traps turned out too easy.
- The checker is a set of patterns, and it was again corrected against the answers it scores. Each
  correction has tests and none failed a passage that had passed. The weakest models' failures
  were read too, and four of Gemma's verdicts were corrected upward.
- The answer keys have not been reviewed by a regulatory professional.
- The costs for the commercial models are worked out from list prices and token counts.
