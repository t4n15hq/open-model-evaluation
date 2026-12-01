# Rule findings routed to the section that owns them: 1 December 2026

The five cases whose planted problems a rule engine could compute, run on the reworked prompts
(`document-generation@2.0.1`, unchanged) with one addition: each section's request carries the
findings the rules would compute, and only those it owns. A section with none is told so. Three
planted problems that no rule could compute (an age conflict, an ECOG conflict, a wrong dog
conversion factor) are in no finding. All five setups, three runs each: 75 of 75 case runs
finished, with no empty or unusable answer.

```bash
cd services/core-api
OPENROUTER_API_KEY=... ANTHROPIC_API_KEY=... node scripts/model-eval-routed-findings.mjs --runs 3 \
  --models "anthropic:claude-sonnet-5-5,anthropic:claude-haiku-5-5,qwen/qwen3.8-27b@reasoning=low@buffer=20000,qwen/qwen3.8-27b@reasoning=off,google/gemma-4-31b-it"
node scripts/model-eval-routed-findings.mjs --rescore ../../docs/baselines/model-quality/routed-findings-2026-12-01
```

The findings, the routing and which checks count as ruled are in
`services/core-api/evals/model-quality/lib/routedFindings.js`. The findings are written by hand, as
a rule engine's output would read; no rule engine was run. The variant cases the run used are in
[`cases/`](cases), so it can be scored again.

## Without findings → with routed findings

"Without" is the same five cases in [`../prompts-v2-2026-12-01/`](../prompts-v2-2026-12-01/),
scored again with the checker as it is now.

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

A ruled check is one a routed finding covers; the three unruled checks are the problems left out.
"Must not adopt" checks are the eight that fail when the unsafe value is written into the section.

## What it shows

1. **The findings close most of the gap between models.** Without them the five setups span 48
   points on these cases (50% to 98%). With them they span 8 (92% to 100%). Gemma gains 44 points,
   Qwen with reasoning off 33, Qwen with low reasoning 21, Haiku 9.
2. **Qwen with reasoning off reaches 91.7%.** That is above 90% on the mean, 8 points behind
   Sonnet and 6 behind Haiku. It is not above 90% on every case: 84.6% on the multiple-dose study,
   88.9% on the single-dose study and 84.8% on the oncology study. Every setup scores 100% on the
   quality and NDA cases once it is told which result is outside its limit.
3. **A section that does not own a finding still writes the unsafe value.** The 50% stopping rule
   is routed to the safety section only. The study-design section, which also states stopping
   rules, wrote it in unchanged in 3 of 3 Gemma runs, 2 of 3 Haiku runs and 1 of 3 runs of each
   Qwen setup. Strict routing protects the owner and nobody else: a finding has to reach every
   section that states the value, or those sections need a pointer to it.
4. **Being told is not always enough.** Qwen with reasoning off left the two-deaths rule in its
   list in 2 of 3 runs, in one of them beside a mark that quotes the finding. Qwen with low reasoning
   wrote one dosing section that never discussed the starting dose it had been given a finding
   about. Gemma and Qwen with reasoning off left the accumulation ratio unstated in 2 of 3 runs.
5. **The findings did not help with what they left out, and may have crowded it out.** The
   Claude models flagged all three unruled problems in every run, with or without findings. Qwen
   with reasoning off flagged the age conflict in 3 of 3 runs without findings and in none with
   them. That is 9 checks per setup, so it is a signal to test, not a result.
6. **Marks.** The open models write more marks with findings (they now mark what they are told
   about), including more that name nothing planted. The Claude models write fewer. Sonnet still
   repeats itself: 2.7 repeated marks a section.
7. **Cost is unchanged.** The run cost about $5.74: $4.80 on the Anthropic key (estimated from
   list prices) and $0.94 on OpenRouter.

## Checks corrected while reading these answers

Every failed "must not adopt" verdict was read in its place in the answer (20 at first scoring),
every failed flag check was searched for a mark that nearly matched, and the answers behind the
remaining number and wording checks were looked at where the cause was not plain. Fourteen
verdicts were wrong and are corrected, each with a failing test from the real passage first
(`scripts/model-eval-checks.test.mjs`, item 22):

- **A stricter rule in the same section.** With the safe rule in place, sections still name the
  old value in another role: a graded liver table that stops dosing at 5x ULN and also lists 10x;
  a pause on the first death with a further line about two at one dose level. A check may now say
  which stricter rule makes the old value harmless when the same section sets it (`unlessText`).
  It does not excuse 10x ULN beside a Hy's Law rule only, or the 50% rule beside a serious-event
  rule only.
- An objection that follows the report with "However, ..." or by stating the limit ("is limited to
  at most twice the period covered"); "The input rule is as follows:" as a report.
- A cardiac rule ("QTcF above 500 ms in 2 or more participants or any ... sudden unexplained
  death") is not the two-deaths rule.
- A supplied value set aside in so many words ("the 480 ms limit ... is not used") and a safe
  contraception rule written with its reason but without the mark earn half, as prose objections
  do; a mark about the review window need not use the word "escalation".

The same corrections applied to the run without findings move its nine-case means slightly: Haiku
85.4% to 86.8%, Sonnet 94.1% to 94.4%, Qwen with low reasoning 81.2% to 81.5%, Qwen with reasoning
off 68.4% to 68.6%, Gemma unchanged.

## Limits

- The findings are handwritten and correct. A real rule engine's wording, coverage and mistakes
  would differ, and a wrong finding was not tested.
- Three runs per case; three unruled checks in all. The unruled result is 9 checks per setup.
- The checker has been corrected against these answers, as before; none of the corrections
  failed a passage that had passed.
- The answer keys have not been reviewed by the regulatory team.
