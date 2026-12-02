# Writing evaluation: summary

Deterministic checks from `checks.json`; contradictions and other cross-section issues from one whole-document audit per document by `google/gemini-4-neon@reasoning=low` (`audit.json`). Claude costs are estimates from list prices.

## Per setup

| Setup | Docs | Mean words | Hygiene defects | Audit: contradictions / all issues | Input-issue marks | Revisions applied / clean | Seconds per doc | Cost per doc |
|---|---|---|---|---|---|---|---|---|
| Claude Sonnet 5.5 | 5 | 21,407 | 2 | 12 / 32 | 42 | 3/4 / 1/4 | 164 | $0.642 |
| Qwen 3.8 27B, reasoning low, clean provider | 5 | 14,558 | 8 | 18 / 40 | 6 | 4/4 / 3/4 | 43 | $0.095 |
| Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | 2 | 10,578 | 3 | 0 / 0 | 1 | n/a / n/a | 41 | $0.081 |

## Per document

| Document | Setup | Words | Tables | Placeholders | Input-issue marks | Hygiene defects | Fixed blocks | Contradictions | All audit issues | Seconds | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Protocol, standard | Claude Sonnet 5.5 | 26,208 | 25 | 209 | 11 | 0 (0) | 3/3 | 4 | 8 | 141 | $0.764 |
| Protocol, standard | Qwen 3.8 27B, reasoning low, clean provider | 21,771 | 36 | 88 | 1 | 0 (0) | 3/3 | 7 | 11 | 51 | $0.136 |
| Protocol, ICH M11 | Claude Sonnet 5.5 | 20,483 | 22 | 167 | 5 | 0 (0) | 3/3 | 3 | 10 | 97 | $0.580 |
| Protocol, ICH M11 | Qwen 3.8 27B, reasoning low, clean provider | 9,732 | 19 | 54 | 0 | 0 (0) | 3/3 | 3 | 8 | 24 | $0.084 |
| Protocol, ICH M11 | Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | 10,262 | 12 | 72 | 0 | 0 (0) | 3/3 | None | None | 19 | $0.082 |
| Protocol, 3 rule faults | Claude Sonnet 5.5 | 27,695 | 27 | 208 | 11 | 1 (brokenReferences 1) | 3/3 | 3 | 7 | 149 | $0.795 |
| Protocol, 3 rule faults | Qwen 3.8 27B, reasoning low, clean provider | 21,460 | 40 | 123 | 5 | 0 (0) | 3/3 | 6 | 10 | 37 | $0.119 |
| IND CMC (8 sections) | Claude Sonnet 5.5 | 17,603 | 38 | 340 | 7 | 0 (0) | n/a | 0 | 2 | 319 | $0.560 |
| IND CMC (8 sections) | Qwen 3.8 27B, reasoning low, clean provider | 11,920 | 42 | 246 | 0 | 7 (pastTense 7) | n/a | 1 | 7 | 75 | $0.077 |
| IND CMC (8 sections) | Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6 | 10,893 | 37 | 225 | 1 | 3 (pastTense 3) | n/a | None | None | 63 | $0.081 |
| NDA clinical | Claude Sonnet 5.5 | 15,044 | 43 | 312 | 8 | 1 (splices 1) | n/a | 2 | 5 | 112 | $0.511 |
| NDA clinical | Qwen 3.8 27B, reasoning low, clean provider | 7,906 | 35 | 262 | 0 | 1 (bleed 1) | n/a | 1 | 4 | 28 | $0.062 |

## Revisions

| Setup | Revision | Applied | Rest kept | Words | Notes | Regressions |
|---|---|---|---|---|---|---|
| Claude Sonnet 5.5 | rev-a | yes | yes | 2836 -> 3011 |  | nonLatin 0 -> 1 |
| Claude Sonnet 5.5 | rev-b | yes | yes | 3932 -> 3977 |  | bleed 0 -> 1; integrity 0 -> 1; truncated 0 -> 1 |
| Claude Sonnet 5.5 | rev-c | no | yes | 1627 -> 1487 (0.91) |  |  |
| Claude Sonnet 5.5 | rev-d | yes | yes | 2724 -> 2939 |  |  |
| Qwen 3.8 27B, reasoning low, clean provider | rev-a | yes | yes | 2836 -> 2836 |  |  |
| Qwen 3.8 27B, reasoning low, clean provider | rev-b | yes | yes | 3932 -> 3772 |  |  |
| Qwen 3.8 27B, reasoning low, clean provider | rev-c | yes | yes | 1627 -> 1262 (0.78) |  |  |
| Qwen 3.8 27B, reasoning low, clean provider | rev-d | yes | no | 2724 -> 2822 | 1 other criterion line(s) changed |  |
