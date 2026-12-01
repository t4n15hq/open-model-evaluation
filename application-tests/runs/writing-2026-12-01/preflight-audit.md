# Pre-flight audit of the application's Studio path on `main` (717e166), read only

## 1. Entry points

**Full protocol from a schema 1.2 study definition.** `runDocumentGeneration(input, ctx)` in
`services/documentGeneration.js`. The input the API validates (`validateJobInput('document_generation.v1', …)`):

```
{ docType: 'protocol', diseaseName, parameters,
  protocol: { templateId: 'app-protocol' | 'm11', templateVersion, sources: [], assumptions: [], definitionRevisionId },
  definition: { revisionId } }
```

The worker (`generationJobWorker.js`, lines 121-157) loads the revision, replaces `definition` with the
whole definition object, adds `definitionRef`, and sets the confidential-data gate from the model
profile (`withDataGate`). Planning mode is `standard` unless the front end is built with
`REACT_APP_TWO_TIER_GENERATION=true`.

- Sections are written 4 at a time (`DOCUMENT_SECTION_CONCURRENCY`, default 4). Each section's "previous
  sections context" is the titles and fixed summaries ("Section N focuses on …") of the sections already
  started. No generated text from another section reaches a section.
- Standard template: 10 sections. ICH M11 template (`m11-template@1.0.0`): 10 sections.
- US IND: 18 sections; CMC 1-7, nonclinical 8, clinical 9-18. NDA: 5 sections.

**Single-section revision.** `runRefinement(input, ctx)` in `services/documentRevision.js`, job
`document_section_refinement.v1`:

```
{ docType, sectionNumber, currentSection: { title, content }, instruction, diseaseName, parameters,
  previousSections: [{ title, summary }] }
```

Studio (`useStudioDocument.js` `handleRefine`) sends every other section's title and its stored summary,
which is the fixed "Section N focuses on …" text. **A refinement gets no study definition, no rule
findings and no marking of which part of the section is a fixed table.** The eligibility list or the
schedule of activities reaches the model only as text inside the current section.

## 2. Fixed tables

The renderers (`services/definitionRenderers.js`) produce the objectives and endpoints list, the
eligibility list, the arms table and the schedule of activities. In a protocol:

| Template | Section | Block |
|---|---|---|
| Standard | §2 Objectives & Endpoints | objectives and endpoints |
| Standard | §4 Population & Eligibility | eligibility |
| Standard | §6 Procedures & Schedule | schedule of activities |
| ICH M11 | §1 Protocol Summary | objectives and endpoints |
| ICH M11 | §4 Trial Population | eligibility |
| ICH M11 | §7 Assessments and Procedures | schedule of activities |

**The arms table is not a fixed block in either protocol template.** It is rendered only for the synopsis
and for regulatory "design" sections.

**The model never reproduces the block.** The server places it at the top of the section exactly as
rendered (`writeSection`, lines 499-502), and removes a copy the model writes at the start of its answer
(`withoutLeadingCopy`). Verbatim fidelity of the block itself is guaranteed by construction. What can still
go wrong, and what the checker measures:

- the model lists the same items again later in its prose;
- it writes its own table that differs from the block (other visit days, other criteria);
- the revision path rewrites the block, since there it is plain text.

## 3. Rule engine and gate

`studySafetyRules.js` (rules 1.5.0) has 15 safety rules, run through `studyRules.evaluateStudyRules`. A
section sees the findings only if its projection spec has `review: true`. It sees the starting-dose basis
only with `basis: true` and an open gate.

The gate (`sponsorConfidential`) comes from the model profile. In
`ops/deployment/policies/models/anthropic-current-v1.yaml` the primary is classified `sponsor-confidential`.
`openrouter-v1.yaml` is classified `tier0-synthetic, internal` only. **On production today, a model reached
through OpenRouter would not be shown the nonclinical and earlier human data, the starting-dose basis, or
the confidential findings.** This evaluation opens the gate for every setup: a self-hosted model would have
to be cleared for that data to be a candidate, and the data here are synthetic.

## 4. What protocol §3 and §4 are shown (`prompts/definitionProjections.js`, projections 1.10.0)

| Section | Definition parts | Safety plan | Animal and human data | Rule findings | Starting-dose basis |
|---|---|---|---|---|---|
| Standard §3 Study Design | design, arms, epochs, visits | yes | **no** | **no** | **no** |
| Standard §4 Eligibility | eligibility (rendered) | **no** | **no** | **no** | **no** |
| Standard §5 Treatment & Dosing | arms, interventions | yes | yes | yes | yes |
| Standard §7 Safety Monitoring | safety endpoints, activities | yes | yes | yes | no |
| M11 §3 Trial Design | as standard §3 | yes | **no** | **no** | **no** |
| M11 §4 Trial Population | as standard §4 | **no** | **no** | **no** | **no** |
| M11 §6 Discontinuation | none | yes | no | no | no |

**Finding, not patched:** §3 writes the dose-escalation scheme and the starting dose without the findings
or the starting-dose basis. §4 writes the eligibility justification without the animal findings (a target
organ that needs an exclusion) and without the findings (for example the hormonal-contraception finding,
whose fix is an eligibility criterion). The effect is measured on `docgen-studio-protocol-with-rules`.

## 5. What had to differ from `main` to run this at all

`main` cannot run Qwen 3.8 27B with reasoning off or low: its OpenAI-compatible adapter has no reasoning
effort or reasoning buffer setting. Those settings exist only on the evaluation branch. For this run the
scratch copy of `main` carries the branch's versions of five adapter and configuration files
(`nimProvider.js`, `providerConfig.js`, `generationJobExecutor.js`, `modelProfiles.js`, `config/env.js`). They
change only how a request is sent on the OpenAI-compatible path. The prompts, projections, renderers, rules,
input validation and the Anthropic adapter are byte-identical to `main`. Nothing was committed to the
application repository.

`main`'s open-item detector still misses input-issue marks longer than 400 characters (fixed only on the
branch). The writing checker counts marks with its own pattern.
