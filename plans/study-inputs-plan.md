# the study-inputs plan: Give document generation the data it needs: nonclinical, prior human data and safety-plan inputs, with rule checks

From the application repository (the application's repository), opened 2026-11-25, state: open. Copied 2026-11-25.

## Summary

The application's inputs are good for study-design documents and not enough for most regulatory documents. There is no place to enter nonclinical results, earlier human data, the safety plan, product quality data, trial results or regulatory history. Without them a model can only write a template with placeholders, or invent content.

This issue proposes adding those inputs in stages and, most importantly, adding checks to the rules engine that catch unsafe designs with arithmetic instead of relying on a model to notice them.

This is a to-do for later, written so another session can pick it up without the original conversation. It is related to the prompt-rework plan (prompt rework and tests per document avenue) and is the larger piece of work.

## What the application takes in today

| Source | What it holds | Where |
|---|---|---|
| Disease name | One line, up to 500 characters | `sanitizeDocumentInput` in `services/core-api/services/generationJobSchemas.js` |
| Study Brief (form) | About 30 short fields: drug class, mechanism, population, phase, design, blinding, sample size, ages, inclusion/exclusion text, route, dosing frequency, formulation, comparator, endpoints, power, duration, country, one free-text "clinical info" box, and a preclinical study-design block | `apps/frontend/src/components/Studio/lib/briefModel.js` (`DEFAULT_BRIEF`, `briefToRegulatoryPayload`) |
| Study definition (Studio) | Structured, validated design: indication, phase, design, objectives, endpoints, arms, interventions, eligibility, epochs, visits, activities, schedule, data elements, statistics, decision records, constraints, free text (background, rationale, clinicalInfo) | `contracts/study-definition/v1.json`, `services/core-api/services/studyDefinitionSchema.js` |
| Extra parameters | Up to 100 name/value pairs, 4,000 characters each, scalars only. The API accepts any key; the form offers fields for few of them | `sanitizeDocumentInput` |
| Rules engine | About 40 checks on the study definition (primary endpoint present, eligibility contradictions, sample size vs arms, schedule consistency, and so on) | `services/core-api/services/studyRules.js` |

## What it has no place for

| Missing input | Documents that need it |
|---|---|
| Nonclinical results: NOAEL or STD10/HNSTD per species, target organs, reversibility, exposure (Cmax, AUC) at the NOAEL, hERG and other safety pharmacology, genotoxicity, reproductive toxicity status, study durations | Protocol dose justification and safety sections, IND nonclinical sections, investigator's brochure content, IMPD |
| Earlier human data: PK by dose (Cmax, AUC, half-life, Tmax), dose proportionality, notable safety findings | Any study after first-in-human (multiple-dose studies, Phase 2 protocols), IND clinical sections |
| Safety plan: starting dose, dose levels, dosing duration, stopping rules, dose-escalation rules, DLT definition, exposure limits, sentinel dosing, review windows | Protocol sections 3, 5 and 7; nothing can check these today because they are not stored |
| Product quality data: specifications, batch results, stability, manufacturing | IND quality (CMC) sections, IMPD, GMP documents |
| Trial results: efficacy and safety outcomes | NDA, BLA, MAA |
| Regulatory history: meeting minutes, agency advice, agreements | Briefing books, responses to questions |
| Source documents: investigator's brochure, toxicology reports | All of the above; there is no way to attach them to a generation run |

The code already acknowledges the gap. `services/core-api/prompts/definitionProjections.js` (around lines 91 to 92) tells the model, for nonclinical sections, "No nonclinical results are given: write every result as a bracketed placeholder, never an invented one", and says the same for manufacturing, stability and quality.

## Why this matters

1. **The input gap limits quality more than the choice of model.** No model can write a toxicology summary without the toxicology data. Lines in the prompt pack such as "generate realistic specifications" exist because the inputs do not supply them (see the prompt-rework plan).
2. **Our model evaluation depended entirely on data the application cannot hold.** Three synthetic cases (a first-in-human oncology study, a healthy-volunteer single-dose study and a multiple-dose study) each turned on NOAELs, animal exposures, hERG data, earlier human PK and stopping rules. To send them through the application's real prompts we had to put them into free-form parameters, a path the form does not offer.
3. **Models miss unsafe designs unpredictably.** Across about 15 scored runs of two open models (Qwen 3.8 27B and Gemma 4 31B), each of the following was missed in at least one run, even with an explicit instruction to review inputs and a self-check step:
   - a starting dose about 1.5 times above the calculated maximum;
   - planned doses whose steady-state exposure exceeded the animal no-effect exposure;
   - dosing for 6 weeks on a 4-week animal study;
   - a stopping rule that pauses only after two treatment-related deaths, or only when half the cohort has a severe event;
   - a liver stopping threshold of 10 times the upper limit of normal in healthy volunteers.

   A model's own self-check also gave different verdicts on the same threshold in different chats. These are arithmetic or lookup problems, and code can catch them every time.

## Proposal, in order

### 1. Nonclinical data in the study definition

Add a section (new schema version) with one entry per animal study:

- species, study duration, GLP status;
- the reference dose and what it is (NOAEL, STD10, HNSTD), in mg/kg/day;
- exposure at that dose (Cmax, AUC, with units);
- findings above it (target organ, description, reversibility: yes, no, not assessed);

plus safety pharmacology (hERG IC50, in vivo QT findings), plasma protein binding, molecular weight, metabolism (enzymes it is a substrate of, inhibits, induces; transporters), genotoxicity results and reproductive toxicity status.

### 2. Earlier human data

PK by dose level (Cmax, AUC, half-life, Tmax), whether PK is dose-proportional, and notable safety findings with the dose at which they occurred.

### 3. Safety plan fields

Starting dose, planned dose levels, dosing frequency and duration, capsule or tablet strengths, sentinel dosing, cohort spacing and the data window used for escalation decisions, stopping rules as structured items (trigger, threshold, scope, action), exposure limits, population type (healthy volunteers or patients, and whether advanced cancer).

### 4. Rule checks that use those fields (highest value)

Add to `studyRules.js`. Each is deterministic. Candidates, with the reference behind each:

| Check | Logic |
|---|---|
| Starting dose vs calculated maximum, healthy volunteers | HED = animal dose divided by the species factor (rat 6.2, dog 1.8, mouse 12.3, monkey 3.1, rabbit 3.1, minipig 1.1; FDA 2005 guidance). Take the lowest HED across species, multiply by body weight (default 60 kg), divide by a safety factor of at least 10. Flag a starting dose above the result. |
| Starting dose vs calculated maximum, advanced-cancer patients, small molecules | 1/10 of the rodent STD10 HED or 1/6 of the non-rodent HNSTD HED (ICH S9). Never apply this rule outside oncology patient studies, and never apply the healthy-volunteer rule here. |
| Dosing duration vs animal study duration | Flag clinical dosing longer than the shortest repeat-dose toxicity study across the required species (ICH M3(R2)). Have the regulatory team confirm the exact table before coding it. |
| Predicted exposure vs animal no-effect exposure | With earlier human PK: accumulation ratio = 1 / (1 − e^(−0.693 × dosing interval / half-life)); steady-state Cmax ≈ single-dose Cmax × ratio; steady-state AUC over the interval = single-dose AUC0-inf (linear PK). Flag any planned dose whose predicted Cmax or AUC exceeds the lowest animal no-effect exposure. |
| Exposure limit placement | Flag an exposure limit set above the lowest animal no-effect exposure. |
| hERG margin | Free Cmax = total Cmax × (1 − protein binding); convert with molecular weight; margin = hERG IC50 / free Cmax. Flag a margin below about 30-fold as needing intensive ECG monitoring (a rule of thumb, not a regulatory threshold; ICH S7B). |
| Stopping rules | Flag a rule that needs more than one related death, or a cohort-wide percentage of severe events, before pausing. In healthy volunteers, flag a liver threshold above 3 times the upper limit of normal. |
| Escalation review window | Flag an escalation decision window shorter than a set number of half-lives, or, for multiple dosing, shorter than the time to steady state (about 5 half-lives). |
| Target-organ coverage | For each animal target organ, require at least one matching control: an eligibility criterion, a monitoring activity in the schedule, or a stopping rule. |
| Reproductive precautions | If reproductive toxicity studies are not done and women of childbearing potential are eligible, require pregnancy testing and contraception. If the product induces CYP3A4, flag hormonal contraception as the sole method. |
| Interaction coverage | If the product inhibits or induces an enzyme or transporter, require a restriction on sensitive substrates as well as on inhibitors and inducers of its own metabolism. |

Thresholds and tables must be reviewed by the regulatory team before they are coded. Findings from these rules should be passed to the section writers, which gives them the input-review step that the prompt-rework plan asks for.

### 5. Send the new data to the right sections

Update `definitionProjections.js` so nonclinical sections, dose justification, safety monitoring and consent receive the nonclinical and human data, and replace the "no results are given" notes where data exist.

### 6. Document upload with extraction

The application already extracts a study definition from protocol text (`services/core-api/services/definitionExtraction.js`). Extend the same approach to fill the nonclinical and human-data fields from a toxicology report or investigator's brochure, with the person confirming each extracted value.

### 7. Later: quality data and trial results

For the IND quality sections, IMPD and marketing applications. Scope separately.

## How to build and test this

- Read `AGENTS.md`, `services/core-api/CLAUDE.md` and `services/core-api/docs/ENGINEERING_STANDARDS.md` first.
- The rules engine is a deterministic engine: write the list of ways each rule can fail first, then the code, then the tests from that list, as `AGENTS.md` requires. Use the three synthetic cases as fixtures. Their expected values:
  - Healthy volunteers, rat NOAEL 30 mg/kg and dog NOAEL 5 mg/kg: HEDs 4.84 and 2.78 mg/kg; dog governs; maximum starting dose about 16.7 mg for 60 kg; a 25 mg start is flagged.
  - Oncology patients, rat STD10 60 mg/kg and dog HNSTD 10 mg/kg: about 58 mg and 56 mg; a 50 mg start passes and a 200 mg start is flagged.
  - Multiple dosing, half-life 36 h, once daily: accumulation ratio 2.70; at 100 mg (single-dose Cmax 800 ng/mL, AUC 16,000 ng·h/mL) steady-state Cmax about 2,160 and AUC 16,000, both above a dog no-effect exposure of 1,500 and 12,000; 6 weeks of dosing on a 4-week dog study is flagged.
  - hERG IC50 3 µM, Cmax 1,200 ng/mL, molecular weight 450, protein binding 95%: margin about 22.5-fold.
- New fields are a contract change: bump the study definition schema version, update `contracts/study-definition/v1.json` (or add a new version file), the validator and the OpenAPI contract, and follow the contract rules in `services/core-api/contracts/README.md`.
- Cover the Studio flow with an E2E scenario: a user enters nonclinical data, sets a starting dose above the limit, sees the finding, lowers the dose, and the generated protocol section carries the corrected value. End by checking stored state.
- Data classification: nonclinical and quality data are sponsor-confidential. Check the model profile's data-handling rules (`ops/deployment/policies/models/`) before sending them to any third-party router.

## Checklist

Status after the first slice, pull request 209 (stages 1 to 4, core API; open, not merged). A ticked box means the pull request does it.

- [ ] Agree the nonclinical, human-data and safety-plan fields with the regulatory team. *The fields are drafted as schema 1.2 in pull request 209; the regulatory team has not reviewed them.*
- [x] Schema version bump, validator, contract and OpenAPI updates. *Schema 1.2 in a new file `contracts/study-definition/v1.2.json`, contract 3.79.0. The three sections are optional and exist on 1.2 only.*
- [ ] Studio form sections for the new fields. *Not started. Until it exists, 1.2 definitions come through the API only, and republishing one from the Studio would drop the new sections.*
- [ ] Rule checks, failure list first, with the three cases as fixtures. *Partly done in pull request 209: starting dose in healthy volunteers, starting dose in advanced-cancer patients, dosing duration, predicted exposure, hERG margin and the three stopping-rule checks, plus a check that names a reference dose it could not convert. Still to build: exposure limit placement, escalation review window, target-organ coverage, reproductive precautions, interaction coverage.*
- [ ] Regulatory sign-off of every threshold and conversion table in the rule checks. *New item. None is confirmed. They are named constants in `services/core-api/services/studySafetyRules.js` (`REGULATORY_CONSTANTS`) and are listed, with the choices made where this issue was silent, in pull request 209.*
- [ ] Decide which model profiles may receive nonclinical and earlier human data. *New item, needed before the next two. No profile was changed. Until it is decided, agents cannot read those sections and get the safety findings without their messages.*
- [ ] Pass rule findings to the section writers
- [ ] Projections for nonclinical, dose, safety and consent sections
- [ ] Extraction from uploaded toxicology reports and investigator's brochures
- [ ] E2E scenario for the Studio flow. *Belongs with the Studio form; pull request 209 covers the API path in the integration suite.*
- [ ] Scope quality data and trial results as a follow-up
