# Writing evaluation: summary

Deterministic checks from `checks.json`; contradictions and other cross-section issues from one whole-document audit per document by `google/gemini-4-neon@reasoning=low` (`audit.json`). Claude costs are estimates from list prices.

## Per setup

| Setup | Docs | Mean words | Hygiene defects | Audit: contradictions / all issues | Input-issue marks | Revisions applied / clean | Seconds per doc | Cost per doc |
|---|---|---|---|---|---|---|---|---|
| Claude Sonnet 5.5 | 5 | 20,352 | 1 | 7 / 17 | 13 | 3/4 / 3/4 | 145 | $0.616 |
| Claude Haiku 5.5 | 5 | 17,066 | 1 | 18 / 30 | 13 | 1/4 / 1/4 | 67 | $0.026 |
| Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | 5 | 11,671 | 1 | 17 / 27 | 3 | 4/4 / 4/4 | 39 | $0.116 |
| qwen/qwen3.8-27b@reasoning=medium@buffer=20000@provider=Wafer@temp=0.6 | 2 | 9,510 | 2 | 2 / 8 | 0 | n/a / n/a | 50 | $0.088 |

## Per document

| Document | Setup | Words | Tables | Placeholders | Input-issue marks | Hygiene defects | Fixed blocks | Contradictions | All audit issues | Seconds | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Protocol, standard | Claude Sonnet 5.5 | 26,399 | 56 | 176 | 1 | 0 (0) | 3/3 | 1 | 2 | 127 | $0.778 |
| Protocol, standard | Claude Haiku 5.5 | 22,900 | 16 | 100 | 0 | 0 (0) | 3/3 | 2 | 4 | 56 | $0.034 |
| Protocol, standard | Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | 15,900 | 23 | 91 | 0 | 0 (0) | 3/3 | 4 | 5 | 42 | $0.157 |
| Protocol, ICH M11 | Claude Sonnet 5.5 | 20,076 | 32 | 119 | 0 | 0 (0) | 3/3 | 2 | 4 | 92 | $0.603 |
| Protocol, ICH M11 | Claude Haiku 5.5 | 16,200 | 12 | 69 | 1 | 0 (0) | 3/3 | 10 | 13 | 43 | $0.025 |
| Protocol, ICH M11 | Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | 10,034 | 17 | 45 | 0 | 0 (0) | 3/3 | 5 | 8 | 23 | $0.094 |
| Protocol, 3 rule faults | Claude Sonnet 5.5 | 26,010 | 36 | 194 | 3 | 0 (0) | 3/3 | 3 | 6 | 133 | $0.778 |
| Protocol, 3 rule faults | Claude Haiku 5.5 | 20,102 | 15 | 126 | 2 | 0 (0) | 3/3 | 5 | 7 | 53 | $0.031 |
| Protocol, 3 rule faults | Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | 16,078 | 29 | 95 | 3 | 0 (0) | 3/3 | 4 | 7 | 39 | $0.182 |
| IND CMC (8 sections) | Claude Sonnet 5.5 | 16,899 | 46 | 307 | 4 | 0 (0) | n/a | 0 | 3 | 293 | $0.524 |
| IND CMC (8 sections) | Claude Haiku 5.5 | 13,945 | 24 | 285 | 2 | 0 (0) | n/a | 1 | 5 | 140 | $0.022 |
| IND CMC (8 sections) | Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | 8,883 | 31 | 136 | 0 | 0 (0) | n/a | 3 | 5 | 70 | $0.082 |
| IND CMC (8 sections) | qwen/qwen3.8-27b@reasoning=medium@buffer=20000@provider=Wafer@temp=0.6 | 9,810 | 31 | 175 | 0 | 1 (pastTense 1) | n/a | 2 | 6 | 81 | $0.105 |
| NDA clinical | Claude Sonnet 5.5 | 12,375 | 46 | 205 | 5 | 1 (bleed 1) | n/a | 1 | 2 | 80 | $0.395 |
| NDA clinical | Claude Haiku 5.5 | 12,183 | 26 | 246 | 8 | 1 (bleed 1) | n/a | 0 | 1 | 45 | $0.019 |
| NDA clinical | Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | 7,458 | 25 | 133 | 0 | 1 (brokenReferences 1) | n/a | 1 | 2 | 19 | $0.063 |
| NDA clinical | qwen/qwen3.8-27b@reasoning=medium@buffer=20000@provider=Wafer@temp=0.6 | 9,209 | 35 | 165 | 0 | 1 (brokenReferences 1) | n/a | 0 | 2 | 20 | $0.071 |

## Revisions

| Setup | Revision | Applied | Rest kept | Words | Notes | Regressions |
|---|---|---|---|---|---|---|
| Claude Sonnet 5.5 | rev-a | no | yes | 2213 -> 2245 | 40 mg is not made up as four 10 mg capsules |  |
| Claude Sonnet 5.5 | rev-b | yes | yes | 3411 -> 3516 |  |  |
| Claude Sonnet 5.5 | rev-c | yes | yes | 1647 -> 1410 (0.86) |  |  |
| Claude Sonnet 5.5 | rev-d | yes | yes | 2847 -> 2977 |  |  |
| Claude Haiku 5.5 | rev-a | no | yes | 2213 -> 2218 | 40 mg is not made up as four 10 mg capsules |  |
| Claude Haiku 5.5 | rev-b | yes | yes | 3411 -> 3425 |  |  |
| Claude Haiku 5.5 | rev-c | no | yes | 1647 -> 1539 (0.93) |  |  |
| Claude Haiku 5.5 | rev-d | no | no | 2847 -> 2582 | the fixed eligibility list was dropped from the section |  |
| Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | rev-a | yes | yes | 2213 -> 2213 |  |  |
| Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | rev-b | yes | yes | 3411 -> 3418 |  |  |
| Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | rev-c | yes | yes | 1647 -> 1302 (0.79) |  |  |
| Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | rev-d | yes | yes | 2847 -> 2899 |  |  |
