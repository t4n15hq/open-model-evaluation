# Whole documents on `document-generation@2.2.0`

2 December 2026. The six writing cases run again on the application's `main` after its pipeline
fixes. Write-up: `docs/14-post-fix-v220-writing-eval.md`.

| File | What it is |
|---|---|
| `docs/<setup>/<case>.json` | Every document: the body sections and, for a default-template protocol, the front and back matter the application renders. Each call records its provider and served model |
| `revisions/<setup>/rev-*.json` | The four revisions per setup, on Sonnet's 2.2.0 clean protocol |
| `provider-gate.json` | The gate run after generation: every Qwen call was served by Wafer, and none stopped at 255 reasoning tokens |
| `checks.json`, `summary.md` | The deterministic checks |
| `audit.json`, `audit/` | The whole-document consistency audit, one call per document |
| `comparison.json` | Before (docs/13, 2.0.1) against after, from `compare-v220.mjs` |
| `blind-review-packet-v220-qwen.md`, `blind-review-key-v220-qwen.json` | 8 blinded pairs, Sonnet 5.5 against Qwen low. Do not open the key until the pairs are scored |
| `blind-review-packet-v220-haiku.md`, `blind-review-key-v220-haiku.json` | 8 blinded pairs, Sonnet 5.5 against Haiku 5.5. Do not open the key until the pairs are scored |
