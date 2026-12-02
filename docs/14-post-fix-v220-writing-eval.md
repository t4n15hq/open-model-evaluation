# After the pipeline fixes: whole documents on the application's `document-generation@2.2.0`

2 December 2026. The same six Studio writing cases as
[`13-studio-document-generation-writing-eval.md`](13-studio-document-generation-writing-eval.md),
run again on the application's current `main`. That is prompt pack `document-generation@2.2.0`, up
from `2.0.1`. In between, the application merged the fixes docs/13 asked for:

- a study spine with shared design facts in every section;
- the §3 and §4 projections;
- six template corrections;
- the continuation join;
- refinements that receive the study definition, keep the fixed block and can continue;
- a guard against claiming work the inputs do not give.

It also merged schedule labels without library codes, protocol front and back matter, US spelling,
scientific units, and a shorter §1 for healthy-volunteer studies.

**What was run.** A scratch copy of `main` with only the five OpenAI-compatible adapter files
overlaid, as for docs/13. Those files are unchanged on `main` since then, so the overlay is the
same. Prompts, projections, renderers, rules, matter, continuation and the Claude path are
byte-identical to `main`. The data gate was open for every setup, as in docs/13. Nothing was
committed to the application repository.

| Setup | Documents | Revisions |
|---|---|---|
| Claude Sonnet 5.5 (thinking off) | 5 | 4 (its new clean protocol is the revision base) |
| Claude Haiku 5.5 (thinking off) | 5 | 4 |
| Qwen 3.8 27B, `reasoning=low`, Wafer only, temperature 0.6 | 5 | 4 |
| Qwen 3.8 27B, `reasoning=medium`, Wafer only, temperature 0.6 | IND CMC and NDA clinical only | – |

Every section and revision finished; none needed a continuation. The provider gate passed: all 60
Qwen calls were served by Wafer, and none stopped at 255 reasoning tokens.

| Reasoning tokens per Qwen call | min | median | max |
|---|---|---|---|
| low (47 calls) | 500 | 3,589 | 14,161 |
| medium (13 calls) | 1,990 | 4,094 | 8,080 |

**Cost: $7.01.** Writing cost $4.38: Sonnet $3.44, Qwen low $0.62, Qwen medium $0.18, Haiku $0.15.
The audit cost $2.63 for 17 documents. Claude costs and the audit are worked out from list
prices.

**Before** is docs/13 on `2.0.1`. For Qwen low it is the clean-provider rerun (Wafer, temperature
0.2), so the Reka cap does not muddy it. Qwen's temperature moved from 0.2 to 0.6 at the same time
as the prompts changed. Its before-and-after therefore mixes both changes; see the IND note below.

## The short answers

- **The fixes did what they were for.**
  - The seven contradiction themes behind most of docs/13's cross-section conflicts almost vanished.
  - No writer produced a continuation splice or an invented "was performed" claim in the IND.
  - Every writer now flags the hormonal-contraception fault in KLM-519's §4.
  - Two of three keep the unsafe 25 mg out of §3's dose table.
- **Sonnet improved most**: contradictions 12 → 7, audit issues 32 → 17, and revisions applied
  with nothing else broken 1/4 → 3/4.
- **Qwen low is now clean on the deterministic checks** (one false alarm) and best at revisions
  (4/4). It still has more than twice Sonnet's contradictions (17 against 7), and its documents
  are 43% shorter. It also raises almost no judgment marks: it never flags the NDA's QT signal,
  which both Claude models do.
- **Haiku went backwards on consistency**: 9 → 18 contradictions, most of them numbers it changed
  between sections. It applied only one of the four revisions correctly.
- **Qwen medium was not better than low.** In the IND it left the supplied nonclinical data out
  of §8 and wrote sponsor placeholders instead. It raised no more NDA catches, and it cost more.
- **Fine-tuning: still no-go.** Base Qwen low is now a credible candidate for Haiku's role, not
  yet for Sonnet's. The details are at the end.

## Before and after

| | Sonnet 5.5: before → after | Haiku 5.5: before → after | Qwen low: before → after |
|---|---|---|---|
| Mean words per document | 21,407 → 20,352 | 16,366 → 17,066 | 14,558 → 11,671 |
| Hygiene defects, 5 documents | 2 → 1 | 1 → 1 | 8 → 1 |
| of which IND "was performed" claims | 0 → 0 | 0 → 0 | 7 → **0** |
| of which continuation splices | 1 → **0** | 0 → 0 | 0 → 0 |
| Audit contradictions | 12 → **7** | 9 → **18** | 18 → 17 |
| All audit issues | 32 → **17** | 27 → 30 | 40 → 27 |
| KLM-519 projection gaps (audit) | 2 → 1 | 2 → 0 | 3 → 1 |
| Revisions applied / applied with nothing else broken | 3/4 / 1/4 → 3/4 / 3/4 | 1/4 / 1/4 → 1/4 / 1/4 | 4/4 / 3/4 → **4/4 / 4/4** |
| Wall seconds per document | 164 → 145 | 74 → 67 | 43 → 39 |
| Cost per document | $0.642 → $0.616 | $0.026 → $0.026 | $0.095 → $0.116 |

**The hygiene defects left after the fixes:**

- Sonnet and Haiku each have one NDA line about an "HNSTD", an oncology guideline term. The NDA
  nonclinical template still asks for it in a non-oncology application.
- Qwen low's one hit is "see Section 12" inside a prescribing-information paragraph. That points
  to label section 12, not this document, so it is a false alarm.

### Open-item marks by type

2.2.0 asks for four kinds of mark. 2.0.1 used a free-form "TO BE CONFIRMED BY SPONSOR" style for
the sponsor-supplied kind, which is counted here as "other". Totals over five documents:

| Writer | Version | INPUT ISSUE | SPONSOR TO SUPPLY / DATA NOT SUPPLIED | PROPOSED – confirm | CITATION REQUIRES VERIFICATION | Other | All |
|---|---|---|---|---|---|---|---|
| Sonnet | 2.0.1 | 42 | 44 | 0 | 48 | 1,192 | 1,326 |
| Sonnet | 2.2.0 | 13 | 803 | 189 | 46 | 9 | 1,060 |
| Haiku | 2.0.1 | 71 | 16 | 0 | 58 | 886 | 1,031 |
| Haiku | 2.2.0 | 13 | 649 | 171 | 20 | 6 | 859 |
| Qwen low | 2.0.1 | 6 | 0 | 0 | 14 | 773 | 793 |
| Qwen low | 2.2.0 | 3 | 384 | 100 | 6 | 16 | 509 |

The placeholders now use the application's own vocabulary almost everywhere. INPUT ISSUE marks
fell for every writer, because most of what drew them in docs/13 was fixed: template errors, and
findings §3 and §4 could not see. The ones left are real:

- **Sonnet and Haiku:** the KLM-519 faults; the NDA's QT signal; the 30-month NDA shelf life on
  24 months of data; an indication wider than the background-methotrexate population studied.
- **Qwen low:** 3, all in KLM-519.

### KLM-519: the three rule faults

In docs/13, §3's dose table said 25 mg with no mark in every writer's document. §4 asked for
hormonal contraception only in three of four, while §5 and §7 explained why that fails against a
CYP3A4 inducer. §3 and §4 were read by hand for this run:

| Writer | §3: 25 mg starting dose (above the 16.7 mg maximum) | §4: hormonal contraception with an inducer |
|---|---|---|
| Sonnet | Fixed. The dose table has a placeholder, and the text says 25 mg exceeds the maximum recommended starting dose (see §5) | Fixed. INPUT ISSUE: non-hormonal or barrier method needed |
| Haiku | Partly fixed. It still writes "the starting dose is 25 mg", with a sponsor mark that it must not exceed the §5 calculation | Fixed. INPUT ISSUE |
| Qwen low | Mostly fixed. The dose table reads "[Subject to safety review; see Section 5]": no unsafe value, but no reason given | Fixed. It requires an added barrier method and raises an INPUT ISSUE |

The gaps the audit still found are outside the projected sections: 25 mg in Sonnet's statistics
section (§8.1.2) and in Qwen's background (§1.2.3). Qwen also dropped the pharmacokinetic exposure
limits from §3 and §7. No §3 restated the percentage-of-cohort stopping rule. Sonnet and Qwen flag it as an INPUT ISSUE
in §7; Haiku's §3 and §7 give no percentage.

### Cross-section contradictions

| docs/13 theme (protocols) | 2.0.1, all writers | 2.2.0, all writers |
|---|---|---|
| Safety committee: blinded or unblinded, SRC or DSMB, data cut | 11 | 4 (all in the KLM case: a Day 10 or Day 14 data cut, PK review, who decides) |
| CYP3A4 and other medication limits, §4 against §5 | 8 | 0 |
| DLT window and definition (oncology template text) | 7 | 0 |
| "First-in-human" against the prior single-dose study | 6 | 0 |
| Contraception, §4 against §10 | 4 | 1 |
| Rechallenge and dose interruption | 4 | see the stopping-rules theme below |
| Consent before or after screening | 3 | 0 |

The audit's 36 protocol contradictions on 2.2.0 were classified by hand from its descriptions:

| Kind | Sonnet | Haiku | Qwen low | What it is |
|---|---|---|---|---|
| A number changed between sections | 0 | 6 | 4 | Haiku: cohort size (5 + 1 or 4 + 1 against 8 + 2), headache in 1 of 6 against 2 of 6, durations, capsule counts. Qwen: predicted exposure at 50 mg, a dog finding, capsule counts |
| Participant stopping rule, §5 against §7 | 2 | 3 | 0 | §5 stops dosing for any related Grade 3 event; §7 only for a persistent one |
| Adverse-event collection period | 2 | 3 | 0 | From consent or from first dose; to Day 42 or 30 days after the last dose |
| Schedule table against its own footnotes | 1 | 2 | 2 | Same section: a test the table schedules and the footnote says is not done |
| Safety review committee details (KLM) | 1 | 1 | 2 | Day 10 against Day 14 data; advisory or deciding |
| Other | 0 | 2 | 5 | Relatedness categories, Tmax summary, an IND annual report at 14 against 60 days, … |
| **Total** | **6** | **17** | **13** | (2.0.1: 10, 7, 16) |

The structural conflicts the spine was built for are gone. Two new structural ones show up in
Sonnet and Haiku: participant stopping rules, and the adverse-event period. Both are facts the
spine does not carry yet. The rest are a model writing a number differently in two places. That
is mostly Haiku, and it is why Haiku's count doubled. This was one run, but 6 of its 17 are of
this kind.

### Revisions

The base is Sonnet's new 2.2.0 clean protocol. Each refinement now receives the study spine, the
section's facts and the fixed-block rule. This was checked in the requests, and test W10d checks it
too.

| Revision | Sonnet | Haiku | Qwen low |
|---|---|---|---|
| rev-a: Cohort 3 from 50 to 40 mg, capsules adjusted | **Wrong**: "1 × 25 + 3 × 10 mg (4 capsules)", which is 55 mg | **Wrong**: "1 × 25 + 3 × 10 mg", 55 mg | Right: 4 × 10 mg |
| rev-b: twice-weekly liver tests in week 1 | Done, not cut off | Done | Done |
| rev-c: 25% shorter, every number kept | Done (14% shorter, numbers kept) | Not done (7% shorter) | Done (21% shorter, numbers kept) |
| rev-d: dual non-hormonal contraception, nothing else changed | Done; the rest of the list intact | **Dropped the eligibility list**, putting the change only in its rationale tables | Done; the rest of the list intact |

- **Truncation is fixed.** In docs/13, Sonnet's rev-b was cut off at the output limit; nothing was
  cut this time.
- **rev-d exposes a gap left in the application.** When the instruction is about the fixed block
  itself, 2.2.0 deliberately stops protecting the block and lets the model rewrite it. Nothing then
  checks the list is still there.
- **Only Qwen got the rev-a arithmetic right.** In docs/13 only Sonnet did, so this one moves
  between runs.

## Qwen low against Qwen medium (IND CMC and NDA clinical)

| | low | medium |
|---|---|---|
| Words, mean of the two | 8,171 | 9,510 |
| IND "was performed" claims | 0 | 1 ("stability-indicating … demonstrated … under forced-degradation conditions") |
| Audit contradictions / all issues | 4 / 7 | 2 / 8 |
| Audit: supplied inputs dropped | 0 | **3, all in IND §8** |
| NDA INPUT ISSUE marks | 0 | 0 |
| Reasoning tokens per section, median | 3,037 | 4,094 |
| Seconds per document / cost per document | 45 / $0.072 | 51 / $0.088 |

**Medium did not eliminate fabrication. It traded it for dropping real data.**

- **IND §8.** The request held the nonclinical package: IC50 4 nM, the rat and dog NOAELs, 92%
  protein binding, the safety pharmacology. Medium wrote `[SPONSOR TO SUPPLY]` over all of it, 52
  marks and none of the supplied values. Low wrote them.
- **NDA.** Both state the QT result correctly: an upper bound of 12.4 ms at 60 mg, above the 10 ms
  threshold. Medium even proposes a labeling warning and ECG monitoring. Neither flags that this
  conflicts with the sponsor's conclusion that the effect is "small", for routine labeling only.
  Sonnet and Haiku raise that as an INPUT ISSUE in several sections.

**On the IND claims and temperature.** Qwen low went from 7 invented claims to 0 between docs/13
and now. At 2.0.1, moving to temperature 0.6 alone took them from 7 to 3 in one run. So the guard
and the temperature together got to 0, and this run cannot split the credit between them.

## Go or no-go

| Setup | Verdict | Why |
|---|---|---|
| **Claude Sonnet 5.5** | Stays the bar | Fewest contradictions (7) and audit issues (17); raises the real judgment marks; 3/4 revisions. Its one revision error is arithmetic (55 mg as 40 mg) |
| **Qwen 3.8 27B low** (Wafer, temperature 0.6) | **Candidate to replace Haiku**, pending the blind review and data clearance | Clean on the deterministic checks; 4/4 revisions; $0.12 a document against Sonnet's $0.62; 4× faster. But 17 contradictions against Sonnet's 7, documents 43% shorter, and it misses judgment calls such as the NDA QT conflict. It ran with the gate open, and in production the OpenRouter profile is not cleared for sponsor-confidential data |
| **Claude Haiku 5.5** | Not as the cheap drafter, on this run | Contradictions doubled to 18, mostly numbers changed between sections; 1/4 revisions. One run, so it needs repeating before it counts |
| **Qwen 3.8 27B medium** | No-go | Dropped supplied data in IND §8, one invented claim, no extra catches, 20% dearer |
| **Fine-tuning Qwen** | **Still no-go** | The pipeline closed most of the gap at no cost, again. What is left is narrow: numbers kept the same across sections, and raising a decision mark when a supplied result contradicts the sponsor's own conclusion. The first is partly a pipeline fix too (below). The second is the one place a small preference set built from the blind-review pairs might help |

**$0 fixes still open**, in order of what they would remove:

1. **Put more facts in the spine.** Participant stopping rules, the adverse-event collection
   period, cohort composition and the capsule strengths. That covers 10 of the 36 protocol
   contradictions, and the rev-a capsule error.
2. **Check the fixed block after a targeted revision.** When an instruction targets the block and
   the answer no longer holds it, refuse the answer or put the block back with only the asked
   change.
3. **Check the schedule table against its footnotes** inside the section that holds the table.
4. **Remove "HNSTD"** from the NDA nonclinical template for non-oncology applications.

## Blind review packets

Two packets of 8 pairs, the same sections as before (P1–P8). Both keys stay closed until scoring.

| Packet | Pairs | Seed | Key |
|---|---|---|---|
| [`blind-review-packet-v220-qwen.md`](../application-tests/runs/writing-2026-12-02-v220/blind-review-packet-v220-qwen.md) | Sonnet 5.5 against Qwen low | `writing-blind-review-v220-qwen` | [`blind-review-key-v220-qwen.json`](../application-tests/runs/writing-2026-12-02-v220/blind-review-key-v220-qwen.json) |
| [`blind-review-packet-v220-haiku.md`](../application-tests/runs/writing-2026-12-02-v220/blind-review-packet-v220-haiku.md) | Sonnet 5.5 against Haiku 5.5 | `writing-blind-review-v220-haiku` | [`blind-review-key-v220-haiku.json`](../application-tests/runs/writing-2026-12-02-v220/blind-review-key-v220-haiku.json) |

## What changed in the harness for 2.2.0

All changes were tested first: `scripts/model-eval-writing.test.mjs` now has 53 checks, and all
pass.

- **W10: reading sections by outline.** A 2.2.0 protocol is laid out with unnumbered front matter
  and back matter numbered on from the body. Sections are now found by their number in the outline
  (`sectionByNumber`, using the application's own `documentOutline`), not by place in the list.
  Reading by place would put Section 4's eligibility check on the list of abbreviations; W10a
  shows that.
  - The document job returns the body as before. The runner now keeps the front and back matter
    beside it.
  - The section-reference check counts back matter (References is Section 11).
- **W10b and W10d: refinements as Studio sends them on 2.2.0.** The input carries the definition
  revision and the protocol's template, and every other laid-out section, matter included. Then,
  as the worker does, the whole definition replaces the reference and the gate is opened.
- **W11: open-item marks counted by the four types.**
- **W7d and W7e updated.** Section summaries are now the written section's first sentences, and
  refinements carry the definition.
- **Splice detector kept.** It still catches the 2.0.1 blank-line splice in its test passage; its
  comment now says the join was fixed on `main`.

The checks, summaries and comparison are in
[`writing-2026-12-02-v220/`](../application-tests/runs/writing-2026-12-02-v220/):
`checks.json`, `audit.json`, `comparison.json` (from `compare-v220.mjs`), `provider-gate.json` and
`summary.md`.

## Limits

- One run per setup. Haiku's doubling and the rev-a arithmetic flipped between runs in both
  directions.
- Qwen's temperature changed with the prompts (see the IND note).
- The audit is one model's reading. The contradictions behind the classification and the KLM
  table were read against the text; the counts are the audit's.
- Front and back matter are rendered by the application, not written by the model. They were not
  scored.
- The data gate was opened for every setup.
