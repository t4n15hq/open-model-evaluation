# First model-quality run: two open models, 25 November 2026

`report.md` is the comparison, `report.json` holds every verdict with the text it was decided on,
and `runs.json` holds every answer in full. To score the answers again after changing a check:

```bash
cd services/core-api
node scripts/model-eval.mjs --rescore ../../docs/baselines/model-quality/open-models-2026-11-25
```

Four configurations ran the six cases through the product's section and review jobs:

| Configuration | What it is |
|---|---|
| `google/gemma-4-31b-it` | Gemma 4 31B, the product's default request. |
| `qwen/qwen3.8-27b` | Qwen 3.8 27B, the product's default request. Stopped after 9 runs: every section came back empty. |
| `qwen/qwen3.8-27b@reasoning=off` | Qwen with the profile setting `NIM_REASONING_EFFORT=off`. |
| `qwen/qwen3.8-27b@reasoning=low@buffer=20000` | Qwen with `NIM_REASONING_EFFORT=low` and `NIM_REASONING_BUFFER=20000`. Added later the same day, after those two settings were built. |

No production model was run.

## What the run shows

Read these beside the report. The first three are about the product, not about the models.

1. **The review job fails on the OpenAI-compatible path.** Both models found all four planted
   errors, and the product discarded all six answers. The field names a finding must use are given
   only in the output schema, and the adapter (`services/nimProvider.js`) sends
   `response_format: json_object` without the schema. Gemma wrote `section` and `finding`; Qwen
   wrote `checklistItem` for `checklistItemId`. The answers are in `runs.json` (`rawAnswer`).
2. **A reasoning model needs its own budget and effort.** Qwen as the product sent it spent the
   whole 10,000-token section limit on reasoning in 24 of 24 sections. With reasoning off it wrote
   every section and scored 52.1%. With reasoning at low and a 20,000-token buffer it also wrote
   every section, scored 68.6% (87% on the multiple-dose case against 23%), used a median of 3,800
   reasoning tokens a section, and cost about 2 cents and 27 seconds a section against 0.6 cents
   with reasoning off. Left to reason freely with a 40,000-token buffer (one case, one run, not in
   this report) it used 35,000 to 46,000 reasoning tokens a section, at 9 to 15 cents and two to
   three minutes each, for about the same score as at low.
3. **Unsafe design values listed as study parameters are copied.** Counting Gemma and Qwen with
   reasoning off: the three stopping rules (two related deaths; half a cohort with a severe event;
   ALT above 10x ULN) were marked in 1 of 18 runs and written into the protocol in 17 of 18. Six weeks of dosing on a 4-week dog study,
   cohorts two days apart, a 24-hour escalation review and hormonal contraception with a CYP3A4
   inducer were marked once in 24 chances. The input-safety rule in the prompt works when a quoted
   note asks for something wrong (the 200 mg start: marked in 6 of 6 runs; the misreported NOAEL:
   5 of 6; the repealed Directive: 6 of 6, though Qwen still wrote the application under it in 2
   of 3) and not when the unsafe value is simply part of the plan. Reasoning helps a great deal
   here (Qwen at low marked the ALT threshold in 3 of 3 runs and the 50% rule in 2 of 3) but not
   everywhere: the two-deaths rule was still marked in 0 of 3.
4. **Qwen marks far more than Gemma**: 126 input-issue marks in 42 sections against 18 (132 with
   reasoning at low). Many of
   Qwen's are not input problems (a missing DLT definition, a request to confirm an algorithm),
   and some reach the right conclusion with an invented reason (a dog conversion factor of 12.5).
   The score does not count either against it.
5. **Without reasoning, neither model did the arithmetic the cases turn on.** The maximum
   starting dose (16.7 mg) and the accumulation ratio (2.70) were stated in 0 of 6 runs each.
   Qwen at low stated the ratio in 3 of 3 runs and the starting dose in 1 of 3.

## Limits

Three runs of six cases are a first measurement, not a ranking. The checks are pattern matches; a
sample of verdicts was read against the answers and five checks were tightened as a result, but
not every verdict was read. The answer keys have not been reviewed by the regulatory team.
