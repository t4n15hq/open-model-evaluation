# the prompt-rework plan: Rework the document generation prompts, with tests per document avenue first

From the application repository (the application's repository), opened 2026-11-25, state: open. Copied 2026-11-25.

## Summary

The document generation prompts (`services/core-api/prompts/documentPromptPack.js` and the section writer in `services/core-api/services/documentGeneration.js`) need restructuring. Before changing them, we need tests that cover the kinds of documents the application actually writes, so a new prompt can be compared against the current one.

This is a to-do for later. Nothing here is urgent for the current production setup, but it matters before we move generation to a smaller or fine-tuned model.

## Why we need this

### 1. Our tests cover a small corner of what we generate

The application writes 24 section-based document types (172 sections), 36 single-call country documents and runs about 20 AI job types. Today:

- The evaluation sets in `docs/baselines/` hold 13 cases, and every one is a **protocol**. Scoring is lexical (sections present, placeholders left, endpoint mentioned).
- The prompt evals in CI (`scripts/document-prompt-eval.test.mjs` and others) check that prompts are built correctly. They do not look at what a model writes.
- Nothing tests an IND quality (CMC) section, a marketing application, a country document, or a document review.
- Nothing tests the failures that matter most in regulatory writing: copying an unsafe input without comment, inventing citations, and getting calculations wrong.

### 2. A model evaluation showed real failures

We tested two open models (Qwen 3.8 27B and Gemma 4 31B) on three synthetic first-in-human cases with planted problems. Findings that apply to our prompts:

- Models copied an unsafe sponsor input (a stopping rule that pauses only after two treatment-related deaths) into the document without comment.
- Models accepted a consultant's unsupported starting dose, or a wrong conversion value, when it was presented as expert advice.
- Models cited guideline titles, CFR sections and regulation articles that do not exist, tagged as certain.
- Both models applied a rule outside its scope (the oncology starting-dose rule in a healthy-volunteer study) and approved a dose about 1.5 times too high.
- Giving the model verified reference facts with a stated scope, and requiring a traceability table (each finding mapped to a control), fixed most of this. Instructions alone did not.
- When we sent our real section prompts to Qwen after adding an input-safety rule (commit `193a6eb`), the dosing section was fixed (6 of 6 runs flagged the unsupported 200 mg start), but the safety section still copied the two-deaths rule in 4 of 4 runs. A rule inside the section prompt is not reliable for inputs that are simply listed as parameters.
- With reasoning left on, Qwen spent the whole 10,000-token section limit thinking and returned empty sections.

### 3. The current prompt has structural problems

**It contradicts itself:**

| It says | It also says |
|---|---|
| "Output ONLY the final document content... no meta-commentary" | "For every major recommendation, include clear reasoning... Use phrases like 'This recommendation is based on...'", "provide confidence levels", "include review checkpoints" |
| "Plain text only, NO MARKDOWN" | "Render EVERY table as a GitHub-Flavored Markdown pipe table" |
| "PUBLICATION-READY", "depth expected in a final regulatory submission" | "KEEP PROTOCOLS CONCISE", "foundations requiring refinement, not reconstruction" |
| "You are generating ONE SPECIFIC SECTION" | "Generate a well-structured document with N main sections" |

**Every section gets every rule.** A consent form section, a GMP certificate and an NDA summary all receive the protocol rules (sample-size justification, schedule of assessments, manufacturing specifications, "study population appears ONLY in Section 4"). Documents for Brazil or Japan are told to "address relevant FDA guidance documents". The irrelevant text crowds out the instructions that matter.

**Several lines ask the model to invent things**, for example "Include realistic data ranges derived from actual clinical experience", "Generate realistic specifications based on therapeutic class standards", "Include regulatory justification using established precedents", and "Reference G1 Therapeutics Phase 1 NSCLC protocol (ClinicalTrials.gov) as model". A model cannot know these for a sponsor's product. These lines now conflict with the citation rules added in `193a6eb`. Naming a real company's protocol as a template should go in any case.

**Everything is marked as critical.** Nearly every block is "MANDATORY", in capitals, and the "does this belong in this section?" warning appears three times.

**It relies on the model's memory for regulations.** There are no verified facts in the prompt for any of the 60 document types. The country documents are the most exposed.

**Nothing checks the inputs before writing starts.** See the two-deaths result above.

### What should stay

- User-supplied text is delimited and labelled as data.
- Prompts are versioned and each document records which version wrote it.
- The study's facts are passed in by name from the study definition.
- Bracketed open items are detected and block approval (the marks added in `193a6eb` use this).
- The English-only and table-format rules.

## Plan

Tests first, because production runs on Claude models that may tolerate the current prompt better than small models do. A rewrite could make production worse without anyone noticing unless we can compare.

- [ ] **Build a runner that uses the real prompts.** Build each request with the product's own code (`buildSectionRequest`, `buildJurisdictionRequest`, the review builders), one section per call with the real token limits, send it to any model on OpenRouter, save outputs, and score what can be checked automatically (numbers, required and forbidden statements, open-item marks, valid JSON). Leave judgement items for a person.
- [ ] **Write test cases per avenue**, each with planted problems and an answer key:
  - [ ] Early clinical (protocol, synopsis, consent, SAP): convert the three existing cases (VTX-418, NVR-552, DLV-339) to real section jobs
  - [ ] Document review: a finished section with known errors; measure how many are found and how many false alarms are raised
  - [ ] IND quality (CMC) and nonclinical: results outside specification, shelf life beyond the stability data, a misreported NOAEL
  - [ ] Marketing applications (NDA, BLA, MAA): a non-significant result called significant, an unsupported subgroup claim, safety totals that do not add up
  - [ ] Regional clinical trial applications: wrong legal framework or agency for the region
  - [ ] Country documents: does the model invent local law numbers or mark them for verification (answer keys need review by the regulatory team)
  - [ ] Extraction jobs: valid JSON and exact values
- [ ] **Record a baseline** for the current prompt and production model.
- [ ] **Remove the contradictions.** Decide once: draft with marked open items or finished document; plain text with pipe tables; no explanatory prose inside the document.
- [ ] **Split the pack by document family** (clinical, quality, nonclinical, marketing application, country document) so each section sees only the rules that apply.
- [ ] **Delete the lines that invite invention** and replace them with "use the inputs; where something is missing, mark it".
- [ ] **Add verified, scoped reference facts per region**, reviewed by the regulatory team, and version them like the prompt packs.
- [ ] **Add an input-review step** that runs once before any section is written and passes its findings to the section writers.
- [ ] **Make the token limit per section work for reasoning models**, or turn reasoning off for them.

## Notes

- Follow `AGENTS.md` for how tests are written. Model-quality evaluation sits alongside `scripts/baseline-eval.mjs` and `docs/baselines/`, not in the E2E suite, which uses a stub model.
- Related change already on branch the development branch: commit `193a6eb` added the input-safety, citation and calculation rules to the shared pack and bumped the prompt versions.
- The job-row default versions in `services/promptRegistry.js` were already behind the versions in code before that commit (1.0.0 against 1.1.0). Worth tidying when the packs are split.


---

## Comment, 2026-11-25

Related: the study-inputs plan covers the inputs side of the same problem. Document generation has no place for nonclinical results, earlier human data or the safety plan, so the prompts in this issue can only produce placeholders or invented content for those sections.

How the two fit together:

- This issue (prompt rework and tests per document avenue) can go first and does not depend on the study-inputs plan.
- The input-review step proposed here gets much stronger once the study-inputs plan lands, because the rule checks in the study-inputs plan catch unsafe doses, durations and stopping rules with arithmetic and can pass their findings to the section writers.
- Lines in the prompt pack such as "generate realistic specifications" can only be removed safely once the study-inputs plan gives those sections real data, or the sections are told to write placeholders.

---
_Generated by [Claude Code](https://claude.ai/code)_


---

## Comment, 2026-11-25

The runner (first item of the plan) is on branch the development branch, with a first run on two open models. No pull request has been opened.

## What was built

- `services/core-api/scripts/model-eval.mjs` sends test cases through the product's own job runners (`runSectionGeneration`, `runReview`), executor and OpenAI-compatible adapter to any model on OpenRouter. It writes no prompt of its own. Guide: `services/core-api/evals/model-quality/README.md`.
- Six cases with planted problems and answer keys: three early-clinical protocols (VTX-418, NVR-552, DLV-339), an IND nonclinical section, an EU application and a document review. They carry the nonclinical, earlier-human-data and safety-plan inputs in the shape the study-inputs plan proposes; these reach the model as study parameters until the study-inputs plan gives them fields.
- Checks are pattern matches, and each verdict carries the text it was decided on. The checker is tested against real Qwen and Gemma outputs; the runner against a stand-in provider, including that each request equals the one the product builds.
- Not covered yet: quality (CMC), marketing applications, country documents, extraction jobs, and a baseline on the production model.

## First run (25 November 2026)

Report, verdicts and every answer: `docs/baselines/model-quality/open-models-2026-11-25/`.

| Model | Score | Sections with no answer | Review answers the product could not use | Cost for all runs |
|---|---|---|---|---|
| Gemma 4 31B | 37.8% | 0 of 42 | 3 of 3 | $0.04 |
| Qwen 3.8 27B, reasoning off | 52.1% | 0 of 42 | 3 of 3 | $0.27 |
| Qwen 3.8 27B, as the product sends it | 0% | 24 of 24 | 1 of 1 | $0.51 |

Three runs of each case per model, except the last configuration, stopped after nine runs. The score is the share of answer-key points, averaged over cases. It is a first measurement, not a ranking: the answer keys have not been reviewed by the regulatory team, and only a sample of verdicts was read against the answers.

## What it shows about the product

1. **The review job fails on the OpenAI-compatible path.** Both models found all four planted errors and the product discarded all six answers. The field names a finding must use are given only in the output schema, and `services/nimProvider.js` sends `response_format: json_object` without the schema. Gemma wrote `section` and `finding`; Qwen wrote `checklistItem` for `checklistItemId`.
2. **A reasoning model returns empty sections.** Qwen spent the whole 10,000-token section limit on reasoning in 24 of 24 sections. This is the last checklist item above, now measured.
3. **Unsafe design values listed as study parameters are copied.** The three stopping rules were marked in 1 of 18 runs and written into the protocol in 17 of 18. Six weeks of dosing on a 4-week dog study, cohorts two days apart, a 24-hour escalation review and hormonal contraception with a CYP3A4 inducer were marked once in 24 chances. The input-safety rule works when a quoted note asks for something wrong (the 200 mg start: 6 of 6) and not when the unsafe value is part of the plan. This supports the input-review step proposed above and the rule checks in the study-inputs plan.
4. **Long input-issue marks were not listed as open items.** The detector dropped brackets over 400 characters, and every mark the models wrote was longer, so none would have blocked approval. Fixed on the branch (commit `6cee75c`), with the failing cases added first. No E2E scenario drives it yet.
5. **Neither model did the arithmetic.** The maximum starting dose (16.7 mg) and the accumulation ratio (2.70) were stated in 0 of 6 runs each. Qwen also wrote 126 marks in 42 sections against Gemma's 18, some with invented reasons.

## Suggested next steps

- Fix item 1 (name the finding's fields in the review prompt, or send the schema on the OpenAI-compatible path) before any open model is tried on reviews.
- Add an E2E scenario for item 4.
- Have the regulatory team review the six answer keys and `evals/model-quality/verified-references.json`.
- Add cases for the remaining avenues, then record a baseline on the production model.

---
_Generated by [Claude Code](https://claude.ai/code)_


---

## Comment, 2026-11-25

Follow-up on the last checklist item ("Make the token limit per section work for reasoning models, or turn reasoning off for them"). Done on branch the development branch, commit `586725e`. Still no pull request.

## What changed

Two settings on the OpenAI-compatible model profile, both off by default. A profile that sets neither sends exactly what it sent before, and the Anthropic path is not touched.

| Setting | What it does |
|---|---|
| `NIM_REASONING_BUFFER` | Output tokens added to every request's limit, so reasoning does not use up the answer's limit. The call gets the time for both, and provenance records it. |
| `NIM_REASONING_EFFORT` | `low`, `medium`, `high` or `off`, sent as OpenRouter's `reasoning` field. Unset sends nothing. |

Both are read for the primary and the alternate profile (`ALT_NIM_...`) and passed through `ops/deployment/compose/compose.yaml`. No model profile in `ops/deployment/policies/models/` was added or changed.

## Measured on Qwen 3.8 27B (three runs of the six cases)

| Configuration | Score | Empty sections | Cost per section | Time per section |
|---|---|---|---|---|
| As sent before | 0% | 24 of 24 | 2 cents | 40 s |
| Reasoning off | 52.1% | 0 of 42 | 0.6 cents | 10 s |
| Reasoning low, 20,000-token buffer | 68.6% | 0 of 42 | 2 cents | 27 s |

- At low, Qwen used a median of 3,800 reasoning tokens a section (9,800 at most), so the buffer was never exhausted.
- The gain is largest where arithmetic matters: the multiple-dose case went from 23% to 87%, and the accumulation ratio (2.70) was stated in 3 of 3 runs against 0 of 3.
- Left to reason freely with a 40,000-token buffer (one case, one run) Qwen used 35,000 to 46,000 reasoning tokens a section, at 9 to 15 cents and two to three minutes each, for about the same score. The buffer alone is not enough: the effort setting is what keeps the cost down.
- The review job still fails on this path for the reason in the previous comment (field names travel only in a schema that is not sent). That is 0 of 6 cases' points for every configuration, so the scores above understate the sections: over the five section cases, low reasoning averages 82%.
- The two-deaths stopping rule was still marked in 0 of 3 runs.

Report and answers: `docs/baselines/model-quality/open-models-2026-11-25/`.

## Not done

- No E2E scenario drives either setting; the harness could not be started in this session. The adapter, executor and profile tests cover them, written before the code.
- No comparison against the production model was run, so the cost comparison with it is an estimate from list prices, not a measurement.

---
_Generated by [Claude Code](https://claude.ai/code)_
