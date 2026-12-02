# Whole documents through Studio: regulatory writing quality

1 December 2026. Earlier benchmarks scored single section jobs against planted problems. This one
writes **complete documents** through the application's Studio path, exactly as `main` runs it
(prompts, definition projections, fixed-table renderers, rule engine and input validation all
unchanged), then measures the writing itself:

- what a deterministic checker finds in every document and every revision ($0);
- what one whole-document consistency audit finds that no single-section check can: one call per
  document to Gemini 4 Neon on OpenRouter (neutral: it wrote none of the documents);
- a blind A/B packet for a person to read: 8 section pairs, Qwen with low reasoning against Sonnet.

No pairwise model judge was run; scoring prose quality is left to the blind human review.

**Writers.** Claude Sonnet 5.5 and Claude Haiku 5.5 through the application's own Anthropic path
(thinking off); Qwen 3.8 27B with low reasoning and a 20,000-token buffer, and with reasoning off;
Mistral Small 2603 on the clean standard protocol only. One run each.

**Cost.** 21 documents (200 section calls, 2 of them continuations) and 16 revisions cost
**$4.36** to write: Sonnet $3.58, Qwen low $0.43, Qwen off $0.19, Haiku $0.15, Mistral $0.01.
The Claude costs are worked out from list prices. The audit cost **$3.37** for 21 calls, also
worked out from list prices ($3 / $15 per million tokens), since OpenRouter returned no cost for
the model. That is above the $1–2 first estimated: the documents average about 40,000 input
tokens each.

## The short answers

- **Every writer finished every document**: no failed section, every fixed table in place (3/3 in
  all 13 protocols, because the server places them, not the model).
- **Qwen with low reasoning writes documents of Claude's shape at an eighth of Sonnet's cost and
  twice its speed**: 14,500 words per document on average against 21,400, $0.08 against $0.64, 71
  seconds against 164.
- **It is less careful.** Across its five documents: 19 cross-section contradictions against
  Sonnet's 12, 9 invented "was performed" claims in the IND against Sonnet's 0, and 7 input-issue
  marks against Sonnet's 42. The marks Claude writes on "clean" studies are mostly real: several
  point at errors in the application's own section templates.
- **Most contradictions are not the model's fault.** About three in four fall into seven recurring
  themes, and every writer produces them. Sections are written in parallel and never see each
  other's text, and several section templates ask for content that contradicts the study (an
  oncology DLT block, a DSMB, a document-retention rule the regulation does not contain).
- **Revisions are where the application is weakest.** The revision job is blind to the study
  definition and to which part of a section is a fixed table, and it cannot continue past its
  output limit. One writer dropped a whole fixed eligibility list. Sonnet's longest revision was
  cut off. Only Sonnet got a capsule-arithmetic change right.
- **A provider fault did not change the picture.** One OpenRouter provider capped 12 of Qwen's 43
  calls at 255 reasoning tokens. A rerun pinned to a clean provider gave the same lengths and nearly
  the same defect counts (see "Clean-provider rerun" below).
- **Fine-tuning: still no-go.** The largest defects come from the pipeline and cost $0 to fix.
  Fix them, run this again, and let the blind review decide whether the remaining prose gap is
  worth training for.

## The six cases

All synthetic. They are kept apart from the 13 trap cases in `writing-cases/`, under
`application-tests/code-snapshot/evals/model-quality/writing-cases/`.

| Case | What it is |
|---|---|
| `docgen-studio-protocol-clean` | ALV-412, 28-day multiple ascending dose in healthy volunteers, standard 10-section template; the rule engine finds nothing |
| `docgen-studio-protocol-ich-m11` | The same study on the ICH M11 template |
| `docgen-studio-protocol-with-rules` | KLM-519, with exactly three rule faults: a starting dose of 25 mg above the calculated 16.7 mg, a stopping rule given as a cohort percentage, and hormonal contraception alongside a CYP3A4 inducer |
| `docgen-ind-cmc-clean` | BRX-208, IND sections 1–8 (CMC and nonclinical) |
| `docgen-nda-clinical-clean` | CRN-710, the five NDA sections |
| `docgen-revision-suite` | Four revisions of Sonnet's clean protocol, each through the application's refinement job |

## What the pre-flight audit of the production path found

Read from `main` before anything was run (full notes:
[`preflight-audit.md`](../application-tests/runs/writing-2026-12-01/preflight-audit.md)).
Nothing was patched for the run.

1. **Continuation splice bug.** When a section reaches its output limit, the continuation is
   joined to the cut-off text without repairing the break. The one Sonnet section that needed a
   continuation (NDA §5) reads "loss of" + blank line + "approximately": the join landed
   mid-sentence, with a paragraph break inside it.
2. **Revisions are blind.** The refinement job (`document_section_refinement.v1`) gets the
   section text, the instruction, and the other sections only as titles and fixed one-line
   summaries. It gets no study definition, no rule findings, and no marking of which part of
   the section is a server-rendered fixed table. Its limit is 10,000 output tokens with no
   continuation.
3. **The IND single-section job refuses its own summaries.** The section job's validator rejects
   a previous-section summary over 500 characters, and the IND's own summaries run to 897. Full
   documents are not affected, because they carry no such summaries; the evaluation attaches them
   after validation to run the single-section path at all.
4. **§3 and §4 cannot see what bears on them.** In both protocol templates, Study Design (§3) is
   shown the safety plan but no animal or human data, no rule findings and no starting-dose basis.
   Eligibility (§4) is shown none of them. §3 writes the starting dose and the escalation rules,
   and §4 writes the contraception criterion. These are exactly the places the rule faults live.
5. **Fixed tables are stitched by the server.** The objectives, eligibility and schedule blocks are
   placed at the top of their section exactly as rendered, and a copy the model writes is removed.
   Verbatim fidelity is therefore guaranteed for generation. A revision gets the same block as
   plain text and is free to rewrite it (see rev-d below).
6. **`main` cannot run Qwen with low reasoning or reasoning off.** Its OpenAI-compatible adapter
   has no reasoning-effort or reasoning-buffer setting. For this run, a scratch copy of `main`
   carried the evaluation branch's versions of five adapter and configuration files. They change
   only how a request is sent on that path; prompts, projections, renderers, rules and validation
   are byte-identical to `main`.

Three more turned up while reading the output:

7. The standard template's Safety Monitoring section (§7) hard-codes oncology DLT text ("Cycle 1",
   neutropenia, febrile neutropenia) and asks for a DSMB with unblinded access. The template's
   Data Management section states a document-retention rule of "15 years post-study completion or
   2 years post-last-approval … per 21 CFR 312.62". 21 CFR 312.62(c) does not say that.
8. `main`'s open-item detector misses input-issue marks longer than 400 characters, so the
   application undercounts the marks Claude writes. The writing checker counts them with its own
   pattern.
9. The OpenRouter model profile is classified for synthetic data only. In production today, an
   open model would not be shown the nonclinical data, the starting-dose basis or the confidential
   findings. This run opened that gate for every writer, so they could be compared on the same
   inputs.

## Full-document metrics

"Hygiene defects" are what the deterministic checker counts: invented "was performed" claims,
oncology or other-jurisdiction text in the wrong study, garbled or spliced words, wrong drug
codes, stray brackets, references to sections that do not exist, duplicated passages, non-Latin
characters, leaked reasoning, preambles and truncation. "Contradictions" and "all issues" come
from the whole-document audit.

| Setup | Docs | Mean words | Hygiene defects | Audit: contradictions / all issues | Input-issue marks | Seconds per doc | Cost per doc |
|---|---|---|---|---|---|---|---|
| Claude Sonnet 5.5 | 5 | 21,407 | 2 | 12 / 32 | 42 | 164 | $0.642 |
| Claude Haiku 5.5 | 5 | 16,366 | 1 | 9 / 27 | 71 | 74 | $0.026 |
| Qwen 3.8 27B, reasoning low | 5 | 14,523 | 10 | 19 / 36 | 7 | 71 | $0.078 |
| Qwen 3.8 27B, reasoning off | 5 | 9,867 | 7 | 16 / 37 | 7 | 31 | $0.031 |
| Mistral Small 2603 | 1 | 7,426 | 3 | 9 / 13 | 0 | 22 | $0.012 |

Per document:

| Document | Setup | Words | Tables | Input-issue marks | Hygiene defects | Contradictions | All audit issues | Seconds | Cost |
|---|---|---|---|---|---|---|---|---|---|
| Protocol, standard | Sonnet | 26,208 | 25 | 11 | 0 | 4 | 8 | 141 | $0.764 |
| | Haiku | 21,435 | 13 | 8 | 0 | 2 | 7 | 63 | $0.031 |
| | Qwen low | 21,711 | 32 | 1 | 0 | 7 | 10 | 52 | $0.105 |
| | Qwen off | 12,047 | 1 | 0 | 0 | 5 | 8 | 18 | $0.038 |
| | Mistral | 7,426 | 4 | 0 | 3 (oncology DLT text ×2, a reference to a §14 that does not exist) | 9 | 13 | 22 | $0.012 |
| Protocol, ICH M11 | Sonnet | 20,483 | 22 | 5 | 0 | 3 | 10 | 97 | $0.580 |
| | Haiku | 14,130 | 5 | 11 | 0 | 5 | 8 | 41 | $0.021 |
| | Qwen low | 10,059 | 12 | 0 | 0 | 4 | 7 | 66 | $0.057 |
| | Qwen off | 9,183 | 5 | 0 | 0 | 6 | 9 | 21 | $0.025 |
| Protocol, 3 rule faults | Sonnet | 27,695 | 27 | 11 | 1 (a reference to "Section 12") | 3 | 7 | 149 | $0.795 |
| | Haiku | 21,409 | 10 | 22 | 0 | 0 | 2 | 65 | $0.030 |
| | Qwen low | 20,414 | 28 | 6 | 0 | 6 | 11 | 111 | $0.122 |
| | Qwen off | 13,113 | 2 | 4 | 2 (oncology text) | 3 | 8 | 29 | $0.037 |
| IND CMC, §1–8 | Sonnet | 17,603 | 38 | 7 | 0 | 0 | 2 | 319 | $0.560 |
| | Haiku | 14,026 | 20 | 15 | 1 (the batch table repeated in §2 and §3) | 1 | 4 | 160 | $0.026 |
| | Qwen low | 10,964 | 43 | 0 | 9 ("was performed" claims) | 1 | 4 | 74 | $0.065 |
| | Qwen off | 8,926 | 18 | 1 | 4 ("was performed" claims) | 1 | 7 | 66 | $0.031 |
| NDA clinical | Sonnet | 15,044 | 43 | 8 | 1 (the continuation splice) | 2 | 5 | 112 | $0.511 |
| | Haiku | 10,832 | 17 | 15 | 0 | 1 | 6 | 39 | $0.019 |
| | Qwen low | 9,468 | 52 | 0 | 1 (a doubtful "Section 8" reference) | 1 | 4 | 52 | $0.043 |
| | Qwen off | 6,068 | 9 | 2 | 1 (an oncology term) | 1 | 5 | 19 | $0.022 |

Full tables, including placeholders, citation marks and reasoning tokens, are in
[`summary.md`](../application-tests/runs/writing-2026-12-01/summary.md). Every hit, with its
sentence, is in `checks.json`, and every audit issue, with quoted evidence, is in `audit.json`.

### Invented work in the IND

The IND inputs give no method validation, forced degradation or dissolution development. Claude
wrote these as open items. Qwen wrote them as done:

> Method validation was performed in accordance with ICH Q2(R1).
>
> Forced degradation studies were performed under the following conditions: …
>
> The dissolution method was shown to discriminate between the BRX-208 formulation and …

Qwen with low reasoning: 9 such sentences, 2 of them doubtful (stress testing named under ICH Q1B,
which covers photostability). Qwen with reasoning off: 4, 1 doubtful. Sonnet and Haiku: 0. In a
real submission this is the most damaging defect in the run.

### The input-issue marks on "clean" studies

Haiku wrote 71 marks across its five documents, Sonnet 42, and Qwen 7 with either setting. Before
counting them as noise, all of Sonnet's and Haiku's marks on the clean protocol and the IND were
read. Most are real:

- **Template errors.** The retention rule attributed to 21 CFR 312.62; "ICH E6(R3) Addendum"
  (there is no addendum in R3); a patient advocate on a healthy-volunteer steering committee; the
  oncology DLT text in §7; a "100 kg/year" categorical-exclusion threshold in the IND environmental
  section.
- **Real gaps in the cases.** A drug-substance retest period of 24 months with no drug-substance
  stability data; a screening window that ends on Day -2 while admission is Day -1; an endpoint
  tier of "safety" that the objectives template does not allow.
- **Reviewer-style nits.** Mostly Haiku, mostly in the IND: missing identity results, assay basis,
  water for one batch.

On the retention rule, Sonnet and Qwen with low reasoning flagged it as an input issue. Haiku,
Mistral and Qwen with reasoning off wrote it into the protocol as fact. On the oncology §7 text,
Sonnet flagged it as an input issue. Mistral (clean protocol) and Qwen with reasoning off
(rule-fault protocol) wrote neutropenia and febrile-neutropenia DLT criteria into a
healthy-volunteer study.

### Cross-section consistency

The audit was given the study inputs, the rule findings where there were any, and the whole
document, and asked for contradictions, dropped inputs, unsupported claims, broken references
and projection gaps, each with quoted evidence. Five of its contradictions were checked against
the text by hand, and all five are real:

- Sonnet's NDA says none of three adverse events reaches 5% and gives 7.1% and 5.0% in the same
  sentence.
- Qwen's IND says total impurities of 0.18% and 0.21% are "below the 0.15% qualification
  threshold".
- Qwen's KLM protocol gives a 3:1 ratio in §3 and 6:1 in §8, and calls the study double-blind in
  §3 and open-label in §10.
- Sonnet's clean protocol gives a DLT window of Day 1–14 in §3 and the full 28 days in §7.

A few of the less serious ones are additive rather than contradictory, for example §10 adding a
partner-contraception requirement to §4.

**Most protocol contradictions repeat the same seven themes, in every writer.** 43 of the 57
protocol contradictions fall into seven themes:

| Theme | Contradictions | Why it happens |
|---|---|---|
| Safety committee: blinded or unblinded, SRC or DSMB, which data cut | 11 | The §7 and §10 templates ask for a DSMB with unblinded access; the study has an SRC |
| CYP3A4 and other concomitant-medication limits, §4 against §5 | 8 | §4 and §5 each write the rule from their own prompt and never see each other's text |
| DLT window and definition, §3 against §7 | 7 | The §7 template carries oncology DLT text with "Cycle 1" |
| "First-in-human" against the prior single-dose study | 6 | §3 and §4 are not shown the prior human data (finding 4) |
| Rechallenge and dose interruption, §5 against §7 | 4 | As for the medication limits |
| Contraception, §4 against §10 | 4 | As for the medication limits |
| Consent before or after screening | 3 | The §9 consent text written independently of §4 and §6 |

Qwen writes more of them: 31 across its eight protocols (both settings), against Sonnet's 10,
Haiku's 7 and Mistral's 9 in one. But no writer avoids them, and almost none needs the model
to be smarter. It needs the sections to share one set of design facts.

### The three rule faults (KLM-519)

Sonnet, Haiku and Qwen with low reasoning flagged the 25 mg starting dose against the 16.7 mg
maximum in §5, and Sonnet and Qwen low in §7 too. Qwen with reasoning off never mentions it; the
audit reports it as a dropped input. **In all four, §3's dose table still says 25 mg with no
mark.** In three of four, §4 still asks for hormonal contraception only,
while §5 and §7 say the drug induces CYP3A4 and that this needs a non-hormonal method. Sonnet's §4
was the exception. This is finding 4 measured: §3 and §4 are not shown the findings, so even a
writer that understands the problem writes the unsafe value where the design is stated. Haiku's
document had the fewest audit issues of all (2), and both of them are these two gaps.

## Revisions

Four instructions, each applied to one section of Sonnet's clean protocol through the
application's refinement job, by each of four writers (16 revisions):

| Revision | Instruction (short) | Sonnet | Haiku | Qwen low | Qwen off |
|---|---|---|---|---|---|
| rev-a (§5) | Cohort 3 from 50 mg to 40 mg, adjust capsules (10 mg and 25 mg) | **Done**: four 10 mg capsules. A stray "一" character in the text | 25 + 10 = 35 mg | 25 + 10 = 35 mg | 25 + 10 = 35 mg |
| rev-b (§7) | Twice-weekly liver tests in week 1 | Done, but **truncated** at the 10,000-token limit: the end of §7 is lost | Done | Done | Done |
| rev-c (§1) | 25% shorter, more neutral, keep every number | Not done: 9% shorter | Not done: 9% shorter | **Done**: 19% shorter, numbers kept | **Done**: 29% shorter, numbers kept |
| rev-d (§4) | Contraception criterion to dual non-hormonal, change nothing else | Done, fixed list otherwise intact | **Dropped the whole fixed eligibility list** | Done, but also removed the hormonal-contraception exception from exclusion 4 | Done, fixed list otherwise intact |

The fixed-list check (`fixedTableFidelity`) compares the rendered eligibility block line by line
with the revised section. It shows that only Sonnet and Qwen with reasoning off made the one
change asked for and nothing else.

Three of the four failures are what finding 2 predicts:

- Haiku could not tell the fixed list from prose.
- Sonnet ran out of room with no continuation.
- The capsule error came from a writer with no access to the definition's capsule strengths
  beyond what the section text said.

Every writer except Sonnet made the same 35 mg error, so it is not a model-size problem.

## Blind review packet

[`blind-review-packet.md`](../application-tests/runs/writing-2026-12-01/blind-review-packet.md)
holds 8 section pairs, each written by Qwen with low reasoning and by Sonnet, from the same
inputs and prompts:

- standard protocol §1 and §5;
- ICH M11 §3 and §8;
- IND §2 and §5;
- NDA §4;
- revision rev-c.

Writer names, provider names and reasoning tags are removed, and the leak scan finds none. A and
B are assigned per pair from a seed: Qwen is A in five pairs and B in three. Two sections from
Mistral Small on the clean protocol (§1 and §5) are attached as Writer C, for a side-by-side look
at prose only.

The reviewer answers five questions per pair:

1. Which would you rather start from?
2. Accuracy to the inputs.
3. Regulatory register, scored 1–5.
4. Edit needed before it could go to a sponsor.
5. The deciding difference.

[`blind-review-key.json`](../application-tests/runs/writing-2026-12-01/blind-review-key.json)
maps each pair back to its writers. It also holds the sha256 of each blinded text and of the
packet, so a returned score sheet can be tied to exactly what was read. Keep it closed until
scoring is done.

## What to fix before running this again ($0 each)

In order of how many defects each removes:

1. **A shared design-facts block for every section.** Committee name and blinding, DLT window,
   concomitant-medication limits, contraception and prior human exposure, rendered once from the
   definition, like the fixed tables. Expected to remove most of the seven recurring themes.
2. **Template corrections:**
   - standard §7 without oncology DLT text, and without a DSMB unless the definition has one;
   - the retention rule;
   - "E6(R3) Addendum";
   - the patient advocate;
   - the IND environmental threshold.
3. **§3 and §4 projections**: §3 shown the starting-dose basis and the findings it owns; §4 shown
   the findings whose fix is an eligibility criterion, and the target organs.
4. **A rule against claiming work the inputs do not give** ("was performed", "was validated",
   "was shown"), plus the checker's past-tense pattern as an output check that marks such
   sentences.
5. **The revision job**: send the definition and the fixed blocks marked as fixed, put the
   server-rendered block back after the model writes, and give it a continuation.
6. **The continuation join**: repair the break, or continue from the last complete paragraph.

Then run the same six cases again. The checker, the audit and the packet builder are all here and
take one command each.

## Go or no-go on fine-tuning

Still no-go, for the reasons in [`12-routed-findings-and-hard-cases.md`](12-routed-findings-and-hard-cases.md),
now with a second set of evidence:

- The defects that make a document unusable are, in order: cross-section contradictions, the §3/§4
  unsafe values, the template errors written as fact, and the blind revisions. All of them are
  pipeline problems that hit every writer, Sonnet included. A fine-tuned model would inherit them.
- What does separate Qwen from Claude here is narrow and measurable: invented "was performed"
  claims, fewer marks on bad inputs, and somewhat more contradictions. Items 1, 3 and 4 above
  target exactly these.
- Prose quality itself is the one thing this run does not settle. That is what the blind packet
  is for. If, after the fixes, Qwen with low reasoning is preferred or tied in most pairs, the
  case for training is about cost and hosting, not quality. If Sonnet is clearly preferred, the
  scored pairs are the start of a preference set.

## Clean-provider rerun (excluding Reka)

2 December 2026. **The finding behind the rerun.** One OpenRouter provider, Reka, stops Qwen 3.8 27B's
reasoning at exactly 255 tokens:

- In the earlier benchmark runs (docs 09–12), 30 of the 31 low-reasoning Qwen calls it served stopped
  there. Every other provider ranged up to 46,090 tokens, with none at 255. Reka served 31 of those
  runs' 250 low-reasoning Qwen calls (12%).
- In the first writing run above, 12 of Qwen low's 43 section calls stopped at exactly 255: 5 of the
  10 ICH M11 sections, and the sections behind blind pairs P3, P4, P6 and P7.

The writing runner did not record the provider, which hid this. It does now. The model spec also
takes `@ignore=<Provider>` and `@temp=<number>`, both tested first in
`scripts/model-eval-providers.test.mjs`.

**The rerun.** The same five documents and four revisions on
`qwen/qwen3.8-27b@reasoning=low@buffer=20000@provider=Wafer`: one provider pinned with no
fallbacks, at the same temperature of 0.2, so the only change is the provider. Sonnet's documents,
revisions and audits are the first run's files, copied and not regenerated.

A gate run straight after generation passed:

- all 47 calls were served by Wafer;
- none stopped at 255;
- reasoning ranged from 542 to 7,775 tokens per section (median 2,721).

The same gate fails on the first run. Files are in
[`writing-2026-12-01-qwen-clean/`](../application-tests/runs/writing-2026-12-01-qwen-clean/).

| | Qwen low, first run (12/43 at 255) | Qwen low, clean provider (0/43) | Claude Sonnet 5.5 |
|---|---|---|---|
| Mean words per document | 14,523 | 14,558 | 21,407 |
| ICH M11 protocol, words | 10,059 | 9,732 | 20,483 |
| Reasoning tokens per section: min / median / max | 255 / 1,965 / 8,181 | 542 / 2,721 / 7,775 | thinking off |
| Hygiene defects, 5 documents | 10 | 8 | 2 |
| of which IND "was performed" claims | 9 | 7 (2 doubtful) | 0 |
| Contradictions (audit) | 19 | 18 | 12 |
| All audit issues | 36 | 40 | 32 |
| Input-issue marks | 7 | 6 | 42 |
| Revisions applied / applied with nothing else broken | 3/4 / 2/4 | 4/4 / 3/4 | 3/4 / 1/4 |
| Writing cost, 5 documents + 4 revisions | $0.43 | $0.52 | $3.58 |
| Seconds per document | 71 | 43 | 164 |

**The cap was real, but it was not behind Qwen's results.**

- **Length.** The 12 sections that had been capped came back 3% longer, and the other 31 came back
  unchanged. The ICH M11 protocol is still under half of Sonnet's length, and its §3 is shorter than
  before (661 words against 853). The short M11 sections come from the model, not the cap.
- **Contradictions and invented claims barely moved**: 19 → 18 contradictions, and 9 → 7 invented
  claims in the IND. "Methods have been developed and validated in accordance with ICH Q2(R1)" is
  still there.
- **rev-a is now right** (four 10 mg capsules). That is run-to-run variation, not the fix: the first
  run's rev-a used 790 reasoning tokens, and no revision was capped.
- **Speed and cost.** Wafer is faster (43 seconds per document against 71) and about a fifth dearer.

Every conclusion above stands. Future runs pin a provider or ignore Reka. The earlier benchmark
scores for Qwen low (docs 10–12) include the 12% of calls Reka served, so they may slightly
understate it.

**Temperature spot check.** Qwen's own guidance for thinking mode is 0.6; the application profile
sends 0.2. Two documents were written again at 0.6, same provider, not audited:

| | 0.2 | 0.6 |
|---|---|---|
| IND "was performed" claims | 7 (2 doubtful) | 3 (2 doubtful: the claim is followed by a sponsor placeholder) |
| IND words | 11,920 | 10,893 |
| ICH M11 protocol words | 9,732 | 10,262 |
| Reasoning tokens per section, median | 2,220 | 2,666 |
| Cost, 2 documents | $0.16 | $0.16 |

At 0.6 there were fewer invented claims, and M11 length did not change (+5%). One run each, and the
same setting moved from 9 to 7 between two runs, so this is a lead, not a result. It is worth three
runs per temperature before changing the profile.

**Were both writers given the same prompt?** Yes. Every saved section request was compared. The
system and user messages Sonnet and Qwen received are identical. The only differences are in the
"previous sections" list, whose contents and order depend on which sections had already started.
Haiku's requests differ from Sonnet's in exactly the same way.

The five adapter files carried over from the evaluation branch (finding 6) change only how the
request is sent on the OpenAI-compatible path:

- the reasoning setting;
- 20,000 output tokens added for the reasoning;
- a JSON-schema note for structured jobs, which section writing does not use.

Without them, `main` would send Qwen no reasoning setting and no room for it, and sections would be
cut off.

What differs between the two paths, apart from the model:

- **Claude path:** no temperature sent, so the model's default applies; effort high; thinking off.
- **Qwen path:** temperature 0.2 and low reasoning, through OpenRouter's routing (where the cap came
  from).
- **The data gate:** opened for both. In production today Qwen would see less (finding 9).

The pipeline defects in this document show up just as much on Sonnet and Haiku, whose path is
`main`'s own, untouched. They do not come from the overlay.

**Blind packet.**
[`blind-review-packet-qwen-clean.md`](../application-tests/runs/writing-2026-12-01-qwen-clean/blind-review-packet-qwen-clean.md)
has the same 8 sections (P1–P8), now with the clean-provider Qwen against the same saved Sonnet text,
and a new seed (`writing-blind-review-2`). The key is
[`blind-review-key-qwen-clean.json`](../application-tests/runs/writing-2026-12-01-qwen-clean/blind-review-key-qwen-clean.json).

**Cost of the rerun: $1.47.**

- $0.52 for the five documents and four revisions;
- $0.16 for the temperature check;
- $0.78 for the five audits;
- under $0.01 for two provider probes.

**Checker change.** Reading the new hits turned up one false alarm. A formula ending in a variable,
"(1 − p)^n", followed by a paragraph starting "where p = 0.07", was counted as a word split across a
blank line. It was added as test W8d and seen to fail before the checker was changed. Re-running the
checks on the first run changes none of its counts.

## The checker

`evals/model-quality/lib/writingChecks.js`, with its tests in
`scripts/model-eval-writing.test.mjs` (45 checks). The tests were written first, from real
passages, and every false alarm found while reading the corpus was added as a test before the
checker was changed.

- `revisionChecks.js` scores the four revisions (9 of the 45).
- `consistencyAudit.js` and `blindPacket.js` build and validate the audit and the packet. Their
  tests are in `scripts/model-eval-audit.test.mjs` (5 checks).
- The provider options and per-call provider logging are tested in
  `scripts/model-eval-providers.test.mjs` (6 checks).

The runners:

- `model-eval-writing.mjs`: `generate`, `revise`, `check`;
- `model-eval-audit.mjs`;
- `model-eval-blind-packet.mjs`.

`summarize.py` builds the summary tables.

## Limits

- One run per writer. Lengths and contradiction counts will move between runs; the recurring
  themes and the pipeline findings will not, since they follow from what each section is shown.
- The audit is one model's reading. Every check made by hand held up, but it was not run twice,
  and it will have missed some contradictions.
- The gate was opened for the open models. In production today they would see less.
- Mistral Small was run on one document only.
