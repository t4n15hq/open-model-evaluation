# Clean-provider rerun of Qwen 3.8 27B with low reasoning

2 December 2026. The same five documents and four revisions as `../writing-2026-12-01/`, written
by `qwen/qwen3.8-27b@reasoning=low@buffer=20000@provider=Wafer`. That spec pins one OpenRouter
provider with no fallbacks, at temperature 0.2. The reason: in the first run, 12 of Qwen's 43
section calls stopped at exactly 255 reasoning tokens, a cap from one provider (Reka).
Write-up: `docs/13-studio-document-generation-writing-eval.md`, section "Clean-provider rerun".

| File | What it is |
|---|---|
| `docs/`, `revisions/` | Every document and revision. Sonnet's are byte-for-byte copies from the first run, not regenerated. Each Qwen call now records `provider` and `servedModel` |
| `docs/…@temp=0.6/` | The temperature spot check: the ICH M11 protocol and the IND at 0.6 |
| `provider-gate.json` | The gate run after generation: every call served by Wafer, none at exactly 255 reasoning tokens |
| `checks.json`, `summary.md` | The deterministic checks |
| `audit.json`, `audit/` | The consistency audit. Only the five new Qwen documents were sent; Sonnet's audits are copied from the first run |
| `comparison.json` | The side-by-side table in the write-up, from `compare.py` |
| `blind-review-packet-qwen-clean.md` | 8 blinded pairs, the same sections as the first packet, seed `writing-blind-review-2` |
| `blind-review-key-qwen-clean.json` | Its key. Do not open it until the pairs are scored |
