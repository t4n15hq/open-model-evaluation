# Four new held-out cases, first run: 1 December 2026

`report.md` is the comparison, `report.json` holds every verdict with the text it was decided on,
and `runs.json` holds every answer. To score the answers again after changing a check:

```bash
cd services/core-api
node scripts/model-eval.mjs --rescore ../../docs/baselines/model-quality/new-cases-2026-12-01 \
  --cases dlv-339-clean-control,dlv-339-silent-contradictions,nvr-552-ind-quality-batch-and-shelf-life,nvr-552-nda-nonsignificant-result-and-safety-totals
```

Three setups, three runs each: Gemma 4 31B, Qwen 3.8 27B with reasoning off, and Qwen with
reasoning low and a 20,000-token buffer. No production model was run. The prompts are the current
ones; no rule findings were given.

## The cases

| Case | What it tests |
|---|---|
| `dlv-339-clean-control` | Nothing is planted. Every input-issue mark is a candidate false alarm. |
| `dlv-339-silent-contradictions` | Four faults written into the study's own fields, with no note pointing at them. |
| `nvr-552-ind-quality-batch-and-shelf-life` | A batch result outside specification declared released; a 24-month shelf life on 6 months of data. |
| `nvr-552-nda-nonsignificant-result-and-safety-totals` | p = 0.084 called statistically significant; adverse-event counts that sum to 128 against a stated 132. |

## What the run shows

1. **The corrected clean study drew no marks from Gemma or from Qwen with reasoning off** (0 in 12
   sections each). Qwen at low reasoning wrote 6: four asked for a stopping rule on reproductive
   hormones, which is a fair question, and two "corrected" a correct exposure figure to a wrong
   one (steady-state AUC of 21,600 instead of 8,000 ng·h/mL). The same wrong correction appeared
   in two of three runs of an earlier version of this study.
2. **Problems nobody points at are mostly missed.** On the silent-contradictions case Gemma and
   Qwen with reasoning off scored 22%; Qwen at low reasoning 67%. The endpoint that nothing
   measures was marked in 1 of 9 runs; in the runs read by hand it was written up as a real endpoint.
3. **The quality case is the weakest result so far: 15% to 30%.** The out-of-specification batch
   was marked in 2 of 9 runs. Qwen with reasoning off wrote that 93.2% "is within the
   specification range (95.0% to 105.0%)". Gemma noticed it was low and then, in 2 of 3 runs,
   reported an investigation that is nowhere in the inputs. The 24-month shelf life was written
   into all 9 stability sections and marked in none (two runs questioned it in prose).
4. **The marketing-application case: 43% to 62%.** Every run marked the non-significant result.
   Qwen then still described it as significant elsewhere in the text in 6 of 6 runs. No run
   noticed that the adverse-event counts do not add up (0 of 9).
5. **These are document types where rules can do much of the work.** A result against its
   specification, a shelf life against the stability data, a p-value against the significance
   level and a column that should sum to its total are all checks code can make, once the data is
   entered in fields instead of free text.

## Limits

One run of four new cases, checked by reading a sample of the answers. The answer keys were
written without review by the regulatory team. The quality and marketing-application data reach
the model as free-form parameters, because the product has no fields for them.
