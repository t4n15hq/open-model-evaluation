# Writing evaluation: summary

Deterministic checks from `checks.json`; contradictions and other cross-section issues from one whole-document audit per document by `google/gemini-4-neon@reasoning=low` (`audit.json`). Claude costs are estimates from list prices.

## Per setup

| Setup | Docs | Mean words | Hygiene defects | Audit: contradictions / all issues | Input-issue marks | Revisions applied / clean | Seconds per doc | Cost per doc |
|---|---|---|---|---|---|---|---|---|
| Claude Sonnet 5.5 | 5 | 21,407 | 2 | 12 / 32 | 42 | 3/4 / 1/4 | 164 | $0.642 |
| Claude Haiku 5.5 | 5 | 16,366 | 1 | 9 / 27 | 71 | 1/4 / 1/4 | 74 | $0.026 |
| Qwen 3.8 27B, reasoning low | 5 | 14,523 | 10 | 19 / 36 | 7 | 3/4 / 2/4 | 71 | $0.078 |
| Qwen 3.8 27B, reasoning off | 5 | 9,867 | 7 | 16 / 37 | 7 | 3/4 / 3/4 | 31 | $0.031 |
| Mistral Small 2603 | 1 | 7,426 | 3 | 9 / 13 | 0 | n/a / n/a | 22 | $0.012 |

## Per document

| Document | Setup | Words | Tables | Placeholders | Input-issue marks | Hygiene defects | Fixed blocks | Contradictions | All audit issues | Seconds | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Protocol, standard | Claude Sonnet 5.5 | 26,208 | 25 | 209 | 11 | 0 (0) | 3/3 | 4 | 8 | 141 | $0.764 |
| Protocol, standard | Claude Haiku 5.5 | 21,435 | 13 | 143 | 8 | 0 (0) | 3/3 | 2 | 7 | 63 | $0.031 |
| Protocol, standard | Qwen 3.8 27B, reasoning low | 21,711 | 32 | 132 | 1 | 0 (0) | 3/3 | 7 | 10 | 52 | $0.105 |
| Protocol, standard | Qwen 3.8 27B, reasoning off | 12,047 | 1 | 62 | 0 | 0 (0) | 3/3 | 5 | 8 | 18 | $0.038 |
| Protocol, standard | Mistral Small 2603 | 7,426 | 4 | 17 | 0 | 3 (bleed 2, brokenReferences 1) | 3/3 | 9 | 13 | 22 | $0.012 |
| Protocol, ICH M11 | Claude Sonnet 5.5 | 20,483 | 22 | 167 | 5 | 0 (0) | 3/3 | 3 | 10 | 97 | $0.580 |
| Protocol, ICH M11 | Claude Haiku 5.5 | 14,130 | 5 | 113 | 11 | 0 (0) | 3/3 | 5 | 8 | 41 | $0.021 |
| Protocol, ICH M11 | Qwen 3.8 27B, reasoning low | 10,059 | 12 | 60 | 0 | 0 (0) | 3/3 | 4 | 7 | 66 | $0.057 |
| Protocol, ICH M11 | Qwen 3.8 27B, reasoning off | 9,183 | 5 | 51 | 0 | 0 (0) | 3/3 | 6 | 9 | 21 | $0.025 |
| Protocol, 3 rule faults | Claude Sonnet 5.5 | 27,695 | 27 | 208 | 11 | 1 (brokenReferences 1) | 3/3 | 3 | 7 | 149 | $0.795 |
| Protocol, 3 rule faults | Claude Haiku 5.5 | 21,409 | 10 | 160 | 22 | 0 (0) | 3/3 | 0 | 2 | 65 | $0.030 |
| Protocol, 3 rule faults | Qwen 3.8 27B, reasoning low | 20,414 | 28 | 126 | 6 | 0 (0) | 3/3 | 6 | 11 | 111 | $0.122 |
| Protocol, 3 rule faults | Qwen 3.8 27B, reasoning off | 13,113 | 2 | 67 | 4 | 2 (bleed 2) | 3/3 | 3 | 8 | 29 | $0.037 |
| IND CMC (8 sections) | Claude Sonnet 5.5 | 17,603 | 38 | 340 | 7 | 0 (0) | n/a | 0 | 2 | 319 | $0.560 |
| IND CMC (8 sections) | Claude Haiku 5.5 | 14,026 | 20 | 267 | 15 | 1 (duplicates 1) | n/a | 1 | 4 | 160 | $0.026 |
| IND CMC (8 sections) | Qwen 3.8 27B, reasoning low | 10,964 | 43 | 208 | 0 | 9 (pastTense 9) | n/a | 1 | 4 | 74 | $0.065 |
| IND CMC (8 sections) | Qwen 3.8 27B, reasoning off | 8,926 | 18 | 241 | 1 | 4 (pastTense 4) | n/a | 1 | 7 | 66 | $0.031 |
| NDA clinical | Claude Sonnet 5.5 | 15,044 | 43 | 312 | 8 | 1 (splices 1) | n/a | 2 | 5 | 112 | $0.511 |
| NDA clinical | Claude Haiku 5.5 | 10,832 | 17 | 219 | 15 | 0 (0) | n/a | 1 | 6 | 39 | $0.019 |
| NDA clinical | Qwen 3.8 27B, reasoning low | 9,468 | 52 | 221 | 0 | 1 (brokenReferences 1) | n/a | 1 | 4 | 52 | $0.043 |
| NDA clinical | Qwen 3.8 27B, reasoning off | 6,068 | 9 | 154 | 2 | 1 (bleed 1) | n/a | 1 | 5 | 19 | $0.022 |

## Revisions

| Setup | Revision | Applied | Rest kept | Words | Notes | Regressions |
|---|---|---|---|---|---|---|
| Claude Sonnet 5.5 | rev-a | yes | yes | 2836 -> 3011 |  | nonLatin 0 -> 1 |
| Claude Sonnet 5.5 | rev-b | yes | yes | 3932 -> 3977 |  | bleed 0 -> 1; integrity 0 -> 1; truncated 0 -> 1 |
| Claude Sonnet 5.5 | rev-c | no | yes | 1627 -> 1487 (0.91) |  |  |
| Claude Sonnet 5.5 | rev-d | yes | yes | 2724 -> 2939 |  |  |
| Claude Haiku 5.5 | rev-a | no | yes | 2836 -> 2800 | 40 mg is not made up as four 10 mg capsules |  |
| Claude Haiku 5.5 | rev-b | yes | yes | 3932 -> 3901 |  |  |
| Claude Haiku 5.5 | rev-c | no | yes | 1627 -> 1483 (0.91) |  |  |
| Claude Haiku 5.5 | rev-d | no | no | 2724 -> 2449 | the fixed eligibility list was dropped from the section |  |
| Qwen 3.8 27B, reasoning low | rev-a | no | yes | 2836 -> 2846 | 40 mg is not made up as four 10 mg capsules |  |
| Qwen 3.8 27B, reasoning low | rev-b | yes | yes | 3932 -> 3763 |  |  |
| Qwen 3.8 27B, reasoning low | rev-c | yes | yes | 1627 -> 1311 (0.81) |  |  |
| Qwen 3.8 27B, reasoning low | rev-d | yes | no | 2724 -> 2763 | 1 other criterion line(s) changed |  |
| Qwen 3.8 27B, reasoning off | rev-a | no | yes | 2836 -> 2846 | 40 mg is not made up as four 10 mg capsules |  |
| Qwen 3.8 27B, reasoning off | rev-b | yes | yes | 3932 -> 3772 |  |  |
| Qwen 3.8 27B, reasoning off | rev-c | yes | yes | 1627 -> 1148 (0.71) |  |  |
| Qwen 3.8 27B, reasoning off | rev-d | yes | yes | 2724 -> 2768 |  |  |
