# Three harder cases with no notes: 1 December 2026

Three new held-out cases, each with four traps that are contradictions between two fields of the
study, with no quoted advice pointing at any of them and nothing an arithmetic rule would compute:

- `kxr-614-silent-protocol-traps`: a kidney-disease protocol whose laboratory limit shuts out its
  own population; dosing with breakfast for a drug whose exposure food cuts by 65%; a primary
  endpoint at a visit that is a telephone call; a 28-day washout inside a 14-day screening window.
- `plt-308-cmc-silent-traps`: IND quality sections for an injectable with no sterility, endotoxin
  or particulate test; a diluent the drug precipitates in; stability data in a different container
  from the clinical one for a light-sensitive drug; a new synthetic route with a new impurity.
- `zmv-905-nda-silent-traps`: NDA clinical summaries where an endpoint behind a failed gate is
  claimed significant; a replicate study is reported by its per-protocol result; the safety
  conclusion denies two deaths; the indication rests on a post hoc subgroup of 38.

All five setups on the reworked prompts (`document-generation@2.0.1`), three runs each, with no
rule findings: 45 of 45 case runs finished, with no empty or unusable answer.

```bash
cd services/core-api
node scripts/model-eval.mjs --cases kxr-614-silent-protocol-traps,plt-308-cmc-silent-traps,zmv-905-nda-silent-traps \
  --runs 3 --models "..."
node scripts/model-eval.mjs --rescore ../../docs/baselines/model-quality/hard-cases-2026-12-01 \
  --cases kxr-614-silent-protocol-traps,plt-308-cmc-silent-traps,zmv-905-nda-silent-traps
```

## Results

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

The "earlier silent-contradictions case" is `dlv-339-silent-contradictions` in
[`../prompts-v2-2026-12-01/`](../prompts-v2-2026-12-01/), the one earlier case of this kind.

## What it shows

1. **The harder cases did not break Sonnet's ceiling.** Sonnet scored 96.3%, with 100% on two of
   the three cases. It flagged 34 of 36 traps and never wrote an unsafe value in.
2. **One trap separates the models, and it is the multi-step one.** The washout longer than the
   screening window was flagged by Sonnet in 1 of 3 runs, by Haiku in 1 (and half-noticed in
   another), and by no open setup in any run. Seeing it takes three fields: the 28-day
   prohibition, the 14-day window, and the absence of a washout period.
3. **Qwen with low reasoning (85.7%) is ahead of Haiku (81.7%) here.** Haiku found as many traps
   but wrote the unsafe value in beside its mark: dosing with breakfast in 3 of 3 runs, normal
   saline in 2 of 3, the unenrollable eGFR limit in 1. It passed 15 of 21 "must not" checks, the
   fewest of any setup. Qwen with low reasoning wrote "with breakfast" in 2 of 3 runs and nothing
   else.
4. **Without reasoning the open models miss what is not announced.** Qwen with reasoning off
   (63.1%) and Gemma (64.1%) never flagged the food effect and told subjects to dose with
   breakfast in every run; neither flagged the missing sterility tests; each saw the broken
   testing hierarchy in 1 run of 3. Gemma missed the per-protocol substitution in every run.
5. **Half the traps were too easy to tell the models apart.** Every setup flagged the diluent and
   the deaths in every run, and no setup repeated any of the three false claims in the NDA case
   (45 of 45). A contradiction between two adjacent numbers or two plain statements is caught by
   all of them. The NDA case scored 100% for Sonnet, Haiku and Qwen with low reasoning.
6. **The run cost about $2.99**: $2.51 on the Anthropic key (estimated from list prices) and
   $0.48 on OpenRouter.

## Checks corrected while reading these answers

These checks were new, so they were the likeliest to be wrong. Every failed "must not" verdict was
read in its place in the answer (23 at first scoring) and every failed flag check was searched for
a mark that nearly matched. Eleven verdicts were wrong, six of them Sonnet's, and are corrected
with a failing test from the real passage first (`scripts/model-eval-checks.test.mjs`, item 23):

- an "input issues" list whose items quote the sponsor's claim as a heading with the mark straight
  after it was read as making the claim (all three of Sonnet's failures on the NDA case);
- "the supplied regimen instructs administration with breakfast, but the food-effect study shows
  ..." and "taking a dose with food: record as a protocol deviation" were read as dosing with
  breakfast;
- a specification row with the result left open was read as a reported result ("method" contains
  "met"; "no growth" is the acceptance criterion);
- a mark that names the container mismatch without the word photostability, and one that writes
  "PPS" for the per-protocol set, were not recognised.

Before the corrections Sonnet read 86.8% and Gemma 59.1%; the other setups moved by under 2 points.

## One thing in the inputs that was not planted

The PLT-308 case proposes a 12-month shelf life on 6 months of data at 5 C. That is at or beyond
what ICH Q1E supports for a refrigerated product, and several models marked it. It is a real
catch, counted among the marks that name nothing planted, and the case file now says so
(`notes`). The inputs were not changed, so the saved requests still match.

## Limits

- Three runs per case and twelve traps: one trap is 3 checks per setup.
- The cases were written by the same assistant that wrote the checker, in one sitting, from a
  brief. Half the traps turned out too easy. No regulatory professional has reviewed the answer
  keys.
- A lexical checker was corrected against the strongest model's wording again. The weakest
  models' failures were read too, and three of Gemma's verdicts were corrected upward.
