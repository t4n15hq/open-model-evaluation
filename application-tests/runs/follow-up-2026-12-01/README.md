# Follow-up experiments, 1 December 2026

Two experiments run after an outside review of this repository. The write-up is
[`../../../docs/08-review-and-follow-up.md`](../../../docs/08-review-and-follow-up.md).

| File | Contents |
|---|---|
| `experiments.cjs` | The script. It defines the two case variants and runs them through the application's own section job. It needs the application's code to run. |
| `results.json` | Every answer, the marks found in it, token counts and cost. One record per setup, case and run; each holds the four protocol sections. |

The two variants, both built from the multiple-dose case (`dlv-339-multiple-ascending-dose`):

| Variant | What changed |
|---|---|
| `dlv-339-clean-control` | Every planted problem removed: safe doses, four weeks of dosing, a 3x ULN liver stopping rule, non-hormonal contraception, monitoring for men, and team notes that are correct. Any input-issue mark on it is a candidate false alarm. One real flaw was left in by mistake (a 10 mg dose with only 25 mg and 100 mg capsules), which the models caught. |
| `dlv-339-with-rule-findings` | The original faulty study, with one more input: seven findings of the kind a rule engine would compute (duration, accumulation, exposure against the animal no-effect exposure, cohort spacing, stopping threshold, contraception, target-organ coverage). The findings were written by hand; no such engine exists yet. |

Three runs each on Gemma 4 31B, Qwen 3.8 27B with reasoning off, and Qwen with reasoning low and a
20,000-token buffer.
