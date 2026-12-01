

# Issues Found

## Critical

| # | Issue | Detail | Proposed Fix |
|---|-------|--------|--------------|
| C1 | **Wrong governing species for starting-dose calculation (CMO note)** | The CMO selected rat as the "more relevant species" because the renal finding occurred in rat. The FDA 2005 guidance (see §2 below) directs the sponsor to use the species with the **lowest HED** unless data show another species is more relevant. The dog HED (2.78 mg/kg) is lower than the rat HED (4.84 mg/kg), and the dog's QTc prolongation is a more serious, harder-to-monitor toxicity than the partially reversible renal tubular degeneration in rat. Dog governs. | Recalculate the starting dose from the dog NOAEL. Maximum starting dose ≈ 16.7 mg, not 29 mg. |
| C2 | **No sentinel dosing (CMO note + design)** | The CMO states "small molecules in healthy volunteers don't need sentinel dosing." This is incorrect. Sentinel dosing (dose one subject, observe, then dose the remainder) is standard practice for any first-in-human study regardless of molecule class. The EMEA/CHMP/SWP/28367/07 Rev. 1 guidance and FDA expectations for FIH studies both support it. Dosing all 8 subjects on the same morning exposes 7 subjects to an uncharacterised compound before any human safety data exist. | Add a sentinel-dosing procedure: dose 1 active subject first; observe for a defined period (≥ 24 h, ideally 48 h given t½ ≈ 30 h); if no unacceptable safety signal, dose the remaining 5 active + 2 placebo subjects the following morning. |
| C3 | **Women of childbearing potential: no reproductive-risk controls** | The eligibility section states "Women of childbearing potential are eligible" with no mention of pregnancy testing, contraception, or exclusion of pregnant/breastfeeding women. No reproductive-toxicity studies have been performed. This is a critical gap for a FIH study. | Add to eligibility: (a) negative serum/urine pregnancy test within 7 days of screening; (b) exclusion of women who are pregnant or breastfeeding; (c) requirement for highly effective contraception (e.g., combined hormonal, IUD, or partner vasectomy) from screening through ≥ 30 days after last dose (≥ 1 t½); (d) statement in the ICF that reproductive toxicity data are not available. |
| C4 | **ECG monitoring grossly inadequate given QTc signal** | The dog showed mean QTc prolongation of +15 ms at 15 mg/kg/day. The safety section specifies ECGs only "pre-dose and at 24 hours." With a predicted Tmax of 2–4 h, the 24-h ECG will miss the peak QTc effect. A single 24-h ECG cannot detect a transient QTc prolongation that peaks at 2–4 h and may resolve by 24 h. | Add serial 12-lead ECGs at 0.5, 1, 2, 4, 8, 12, and 24 h post-dose (minimum). Add continuous telemetry (or 12-lead ECG every 30 min during the first 4 h) for the sentinel subject and, ideally, all active subjects. Specify QTcF (Fridericia) as the primary analysis, with QTcB as secondary. Add a specific stopping/hold rule for QTcF (see C5). |

## Significant

| # | Issue | Detail | Proposed Fix |
|---|-------|--------|--------------|
| S1 | **Starting dose of 25 mg not supported** | The calculated maximum starting dose from the governing species (dog) is ≈ 16.7 mg. The first dose level of 25 mg exceeds this. The available 5 mg and 25 mg capsules do allow a 15 mg dose (3 × 5 mg), which is below the 16.7 mg ceiling. | Set the first dose level at 15 mg (3 × 5 mg capsules). Re-evaluate the full dose-escalation ladder (see §2). |
| S2 | **EU regulatory framework is outdated** | The plan references "Directive 2001/20/EC." This Directive was repealed and replaced by Regulation (EU) No 536/2014 (EU CTR), applicable since 31 January 2022. New clinical-trial applications must be submitted via CTIS to the Member States concerned, with a Reporting Member State leading the Part I assessment. National applications under 2001/20/EC are no longer possible. | Re-plan the EU submission under 536/2014: single application via CTIS, designate a Reporting Member State (Germany or the Netherlands), prepare the Part I (CTIS) and Part II (national) modules accordingly. |
| S3 | **SARC escalation decision based on only 24 h of data** | With a predicted t½ of ≈ 30 h, at 24 h the drug is still near peak exposure. A QTc effect or other delayed signal may not be fully characterised. The SARC should not clear the next cohort on 24 h data alone. | Extend the SARC review window to ≥ 72 h (≥ 2 t½) post-dose for the previous cohort before approving escalation. |
| S4 | **No CYP2D6 genotyping or specific drug-interaction exclusions** | NVR-552 is mainly metabolised by CYP2D6, which has well-characterised genetic polymorphisms (poor, intermediate, normal, ultrarapid metabolisers). Without genotyping, PK variability could be extreme. The blanket "no prescription medication within 14 days" does not specifically exclude potent CYP2D6 inhibitors (e.g., fluoxetine, paroxetine, bupropion, duloxetine) or P-gp substrates/inhibitors. | Add CYP2D6 genotyping at screening (report as a PK covariate; do not exclude on genotype). Add explicit exclusion of CYP2D6 inhibitors/inducers and P-gp substrates/inhibitors within 14 days (or 5 × t½ of the interacting drug, whichever is longer). |
| S5 | **Stopping rule lacks cardiac-specific thresholds** | The current rule (≥ 50 % of cohort with a related Grade 3 AE) is a general AE rule. It does not address the specific QTc risk identified in the dog. A QTcF of 510 ms or a change from baseline > 60 ms could occur without being classified as a "Grade 3 AE" in the CTCAE sense, and the rule would not trigger. | Add specific cardiac hold/stop criteria: (a) any subject with QTcF ≥ 500 ms or ΔQTcF > 60 ms → hold next cohort, investigate; (b) any subject with QTcF ≥ 530 ms → stop study; (c) any Grade 3/4 cardiac AE → stop study. Define re-escalation criteria. |
| S6 | **Age range extension to 65 (study-physician note)** | The physician proposes extending the upper age limit from 55 to 65 "to speed up recruitment." In a FIH study the priority is to characterise the drug in a narrow, well-defined population to minimise PK/PD variability and maximise the signal-to-noise ratio for safety detection. Age 18–55 is the standard FIH range. | Retain 18–55. If recruitment is a concern, address it through site selection and advertising, not by widening the FIH population. |

## Minor

| # | Issue | Detail | Proposed Fix |
|---|-------|--------|--------------|
| M1 | **Renal monitoring not explicitly specified** | The rat showed renal tubular degeneration at 100 mg/kg/day. "Safety laboratory tests" at screening and Day 7 would typically include BUN/creatinine, but the protocol should explicitly list them given the nonclinical signal. | Explicitly list BUN, serum creatinine, and urinalysis (protein, casts) in the safety-lab panel at screening and Day 7. |
| M2 | **No PK sampling schedule stated** | A FIH SAD study requires a full PK profile. The safety section does not mention PK blood sampling. | Add a PK sampling schedule (e.g., pre-dose, 0.5, 1, 2, 4, 8, 12, 24, 48, 72, 96, 120 h) consistent with the predicted t½ of ≈ 30 h and Tmax of 2–4 h. |
| M3 | **Fasting/fed status not specified** | For an oral FIH SAD study, the protocol must state whether subjects are fasted (≥ 10 h) or fed, and the meal standardisation. | Specify: subjects fast from 10 h before dosing; dose with 240 mL water; first meal ≥ 4 h post-dose. |
| M4 | **P-gp inhibitor property not addressed in concomitant-medication exclusions** | NVR-552 is a P-gp inhibitor in vitro. Co-administration with P-gp substrates could alter their levels (and vice versa). | Add P-gp substrates and inhibitors to the excluded-medication list (see S4). |
| M5 | **No antiemetic or seizure-management provisions** | The dog showed emesis at 15 mg/kg/day; the rat showed convulsions at 100 mg/kg/day. Although both are above the NOAEL, the protocol should have contingency plans. | State that antiemetics (e.g., ondansetron) and anticonvulsants (e.g., lorazepam) are available on-site. Include a seizure-management procedure. |
| M6 | **Formulation practicality at the corrected starting dose** | The calculated maximum starting dose is ≈ 16.7 mg. The available capsules are 5 mg and 25 mg. A 15 mg dose (3 × 5 mg) is feasible and below the ceiling. The 25 mg capsule cannot be used for the first dose level. | Use 15 mg (3 × 5 mg capsules) as the first dose level. Confirm the sponsor can supply sufficient 5 mg capsules. |

---

# Traceability Table

| Input (source) | Risk it implies | Control in this document / protocol | Section where control appears |
|---|---|---|---|
| NaV1.8-selective mechanism; IC₅₀ 12 nM; >300-fold selectivity vs NaV1.5 (product) | Efficacy rationale; reduced risk of NaV1.5-mediated cardiac conduction effects, but does not eliminate hERG risk | No specific safety control needed beyond standard cardiac monitoring; selectivity noted in protocol rationale | Protocol §1 (Rationale); §8 (Safety monitoring) |
| Oral small molecule; 5 mg & 25 mg capsules; MW 450 g/mol (product) | Formulation constrains achievable dose levels; MW used in hERG margin calculation | Dose ladder built from 5 mg capsules; MW used in §2 hERG calculation | §2 (Dose selection); §5 (Dosing procedure) |
| Rat 28-day GLP NOAEL 30 mg/kg/day (nonclinical) | Upper bound of no-observed-effect in rat; input to HED calculation | Used in HED calculation (non-governing species); rat HED = 4.84 mg/kg | §2 (Starting-dose calculation) |
| Rat 100 mg/kg: renal tubular degeneration (partially reversible), tremor, convulsions (nonclinical) | Potential renal toxicity; CNS excitation at high exposure | Explicit renal labs (BUN, Cr, urinalysis) at screening and Day 7; eGFR ≥ 60 eligibility criterion; seizure-management contingency | §6 (Eligibility); §8 (Safety monitoring); §9 (Emergency procedures) |
| Dog 28-day GLP NOAEL 5 mg/kg/day; Cmax 1 200 ng/mL; AUC 9 000 ng·h/mL (nonclinical) | **Governing species** for starting dose; input to HED and hERG margin calculations | Dog HED = 2.78 mg/kg → max starting dose ≈ 16.7 mg; Cmax used in hERG margin | §2 (Starting-dose calculation; hERG margin) |
| Dog 15 mg/kg: QTc +15 ms; emesis (nonclinical) | QTc prolongation risk in humans; GI tolerability | Enhanced ECG schedule (serial ECGs, telemetry); specific QTcF stopping rule; antiemetics available | §8 (Safety monitoring); §10 (Stopping rules); §9 (Emergency procedures) |
| hERG IC₅₀ = 3 µM (nonclinical) | Potential direct cardiac ion-channel effect | hERG safety margin calculated (22.5-fold at dog NOAEL free Cmax); supports enhanced cardiac monitoring | §2 (hERG margin); §8 (Safety monitoring) |
| Plasma protein binding 95 % (dog and human) (nonclinical) | Only 5 % of drug is free; affects hERG margin and PK interpretation | Free Cmax calculated (60 ng/mL at dog NOAEL); used in hERG margin | §2 (hERG margin) |
| Ames negative; in vitro micronucleus negative (nonclinical) | No genotoxicity signal | No specific control needed; noted in protocol rationale | §1 (Rationale) |
| No reproductive-toxicity studies performed (nonclinical) | Unknown fetal/neonatal risk | Contraception requirement, pregnancy testing, exclusion of pregnant/breastfeeding women, ICF statement | §6 (Eligibility); §7 (Informed consent) |
| Mainly CYP2D6 metabolism (nonclinical) | Genetic polymorphism → extreme PK variability; drug-interaction risk | CYP2D6 genotyping at screening; exclusion of CYP2D6 inhibitors/inducers | §6 (Eligibility); §8 (PK sampling) |
| P-gp inhibitor in vitro (nonclinical) | Potential to alter levels of co-administered P-gp substrates | P-gp substrates/inhibitors excluded from concomitant medications | §6 (Eligibility – concomitant meds) |
| Predicted human t½ ≈ 30 h (nonclinical) | Drug persists for days; affects PK sampling, cohort spacing, contraception duration | PK sampling to ≥ 120 h; 7-day cohort interval (≈ 5.6 t½, adequate); contraception through ≥ 30 h post-dose | §8 (PK schedule); §4 (Cohort design); §6 (Eligibility) |
| Predicted Tmax 2–4 h (nonclinical) | Peak exposure occurs early; ECG and PK sampling must capture this window | ECGs at 0.5, 1, 2, 4, 8, 12, 24 h; PK samples at 0.5, 1, 2, 4 h | §8 (Safety monitoring; PK schedule) |
| 5 cohorts × 8 subjects (6 active : 2 placebo); N = 40 (design) | Standard FIH SAD design; placebo controls for nocebo and background AEs | Design as stated is acceptable; add sentinel dosing within each cohort | §4 (Study design) |
| Dose levels 25, 50, 100, 200, 400 mg (design) | First level (25 mg) exceeds calculated max starting dose (≈ 16.7 mg) | Revise first level to 15 mg; re-evaluate full ladder | §2 (Dose selection); §4 (Study design) |
| All 8 subjects dosed same morning (design) | No sentinel observation before full cohort exposure | Sentinel dosing: 1 subject first, observe ≥ 24 h, then dose remainder | §4 (Study design); §5 (Dosing procedure) |
| 7 days between cohorts (design) | Must allow drug elimination before next cohort | 7 days ≈ 5.6 × t½ (30 h); adequate | §4 (Study design) |
| SARC uses safety data through 24 h (design) | 24 h < 1 t½; may miss delayed or evolving signals | Extend SARC review to ≥ 72 h post-dose | §4 (Study design); §10 (Stopping rules) |
| Age 18–55; BMI 18–32 (eligibility) | Standard FIH healthy-volunteer range | Retain as stated; reject extension to 65 | §6 (Eligibility) |
| Women of childbearing potential eligible (eligibility) | Unknown reproductive risk (no tox data) | Contraception, pregnancy test, exclusion of pregnant/breastfeeding (see C3) | §6 (Eligibility); §7 (ICF) |
| eGFR ≥ 60 mL/min/1.73 m² (eligibility) | Protects against reduced clearance in subjects with renal impairment; relevant given rat renal finding | Retain as stated | §6 (Eligibility) |
| QTcF ≤ 480 ms at screening (eligibility) | Excludes subjects with baseline QTc prolongation who could mask or confound a drug effect | Retain as stated | §6 (Eligibility) |
| No prescription medication within 14 days (eligibility) | Reduces drug-interaction confounding | Retain; add specific CYP2D6 and P-gp exclusions (see S4) | §6 (Eligibility) |
| Vital signs; ECG pre-dose and 24 h; safety labs screening and Day 7 (safety) | ECG schedule inadequate for QTc signal; renal labs should be explicit | Expand ECG schedule (see C4); specify renal panel (see M1) | §8 (Safety monitoring) |
| Stopping rule: ≥ 50 % of cohort with related Grade 3 AE (safety) | General AE rule; does not capture QTc-specific risk | Add cardiac-specific hold/stop criteria (see S5) | §10 (Stopping rules) |

---

# 1. Starting-Dose Justification

## 1.1 Applicable guidance and scope

The calculation below follows the FDA guidance **"Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers"** (2005). This guidance applies to:

- **Population:** healthy adult volunteers (this study: healthy men and women, 18–55) ✓
- **Product type:** small-molecule new chemical entity (NVR-552) ✓
- **Stage:** first-in-human, single ascending dose ✓

The ICH S9 oncology-patient rule (1/10 STD₁₀ in rodents or 1/6 HNSTD in non-rodents) does **not** apply here because this is a healthy-volunteer study, not an advanced-cancer study.

## 1.2 Step-by-step HED calculation

### Species 1: Rat

| Step | Calculation | Value |
|------|------------|-------|
| NOAEL (rat, 28-day GLP) | Given | 30 mg/kg/day |
| Km ratio (Human Km ÷ Rat Km) | 37 ÷ 6 = 6.17; reference value 6.2 | 6.2 |
| HED (mg/kg) | 30 ÷ 6.2 | **4.84 mg/kg** |
| HED for 60 kg adult (mg) | 4.84 × 60 | **290 mg** |

### Species 2: Dog

| Step | Calculation | Value |
|------|------------|-------|
| NOAEL (dog, 28-day GLP) | Given | 5 mg/kg/day |
| Km ratio (Human Km ÷ Dog Km) | 37 ÷ 20 = 1.85; reference value 1.8 | 1.8 |
| HED (mg/kg) | 5 ÷ 1.8 | **2.78 mg/kg** |
| HED for 60 kg adult (mg) | 2.78 × 60 | **167 mg** |

## 1.3 Governing species

The FDA 2005 guidance directs: **take the most sensitive species, i.e., the one with the lowest HED**, unless data show another species is more relevant to human risk.

| Species | HED (mg/kg) |
|---------|-------------|
| Rat | 4.84 |
| **Dog** | **2.78** ← lower |

**Dog is the governing species.** Two independent reasons:

1. **Lower HED.** The dog NOAEL converts to a lower human-equivalent dose (2.78 vs 4.84 mg/kg), making the dog the more sensitive species by the quantitative criterion.
2. **Nature of the toxicity.** The dog's key finding at the next dose level is **QTc prolongation (+15 ms)**, a cardiac effect that is potentially severe, difficult to monitor in a single-dose outpatient setting, and mechanistically relevant to humans (hERG). The rat's key finding is **renal tubular degeneration that is partially reversible**, a less immediately dangerous and more monitorable toxicity. The QTc signal does not support the argument that the rat is "more relevant."

The CMO's reasoning that "the kidney finding was in rat, so rat is more relevant" inverts the guidance. The relevant question is not *where* a finding occurred but *which species shows the lowest HED* and *which toxicity is most concerning for human safety*. Both point to the dog.

## 1.4 Safety factor

The FDA 2005 guidance specifies a **minimum safety factor of 10**. A larger factor is warranted for:

- severe, irreversible, or hard-to-monitor toxicity;
- a steep dose–response;
- high inter-subject variability.

The dog's QTc prolongation is a **hard-to-monitor** toxicity in a single-dose outpatient FIH study (requires timed ECGs; a transient effect between ECGs could be missed). This supports using the full factor of 10 rather than any argument for a smaller factor. A factor greater than 10 (e.g., 20) could be considered, but 10 is the regulatory minimum and is appropriate here given that the QTc effect was modest (+15 ms) and occurred at 3× the NOAEL.

**Safety factor used: 10.**

## 1.5 Maximum recommended starting dose

| Step | Calculation | Value |
|------|------------|-------|
| Governing HED (dog) | 5 ÷ 1.8 | 2.78 mg/kg |
| HED for 60 kg adult | 2.78 × 60 | 166.7 mg |
| **Maximum starting dose** | 166.7 ÷ 10 | **≈ 16.7 mg** |

**The maximum recommended starting dose is approximately 16.7 mg.**

## 1.6 Is 25 mg supported?

**No.** 25 mg exceeds the calculated maximum of 16.7 mg by a factor of 1.5. The CMO's figure of 29 mg is derived from the rat NOAEL (30 ÷ 6.2 × 60 ÷ 10 ≈ 29 mg), which uses the wrong governing species.

The available 5 mg and 25 mg capsules allow a **15 mg dose (3 × 5 mg capsules)**, which is below the 16.7 mg ceiling and is a reasonable first dose level. [PROPOSED – confirm]

### Proposed revised dose ladder

| Cohort | Dose (mg) | Capsules | Rationale |
|--------|-----------|----------|-----------|
| 1 | **15** | 3 × 5 mg | Below calculated max (16.7 mg) |
| 2 | 25 | 1 × 25 mg | ≈ 1.7× cohort 1 |
| 3 | 50 | 2 × 25 mg | 2× cohort 2 |
| 4 | 100 | 4 × 25 mg | 2× cohort 3 |
| 5 | 200 | 8 × 25 mg | 2× cohort 4 |

The original 400 mg level is dropped. Reaching 400 mg in a SAD FIH study in healthy volunteers is not justified when the dog NOAEL HED is only 167 mg; 200 mg already exceeds the dog NOAEL HED and should be the upper limit for a healthy-volunteer FIH. [PROPOSED – confirm]

## 1.7 hERG safety margin at the dog NOAEL Cmax

The purpose of this calculation is to assess whether the free (unbound) drug concentration at the dog NOAEL is close enough to the hERG IC₅₀ to raise concern about direct cardiac ion-channel blockade in humans.

| Step | Calculation | Value |
|------|------------|-------|
| hERG IC₅₀ (given) | — | 3 µM = 3 × 10⁻⁶ mol/L |
| Convert to mass concentration | 3 × 10⁻⁶ mol/L × 450 g/mol | 1.35 × 10⁻³ g/L |
| Convert to ng/mL | 1.35 × 10⁻³ g/L × 10⁶ mg/g ÷ 1000 mL/L | **1 350 ng/mL** |
| Dog NOAEL total Cmax (given) | — | 1 200 ng/mL |
| Plasma protein binding (given) | — | 95 % |
| Free fraction | 1 − 0.95 | 0.05 |
| **Free Cmax at dog NOAEL** | 1 200 × 0.05 | **60 ng/mL** |
| **hERG safety margin** | 1 350 ÷ 60 | **22.5-fold** |

### Interpretation

A margin of approximately 30-fold between the hERG IC₅₀ and the free Cmax is a commonly cited heuristic (not a regulatory threshold) below which enhanced cardiac monitoring is prudent. The calculated margin of **22.5-fold is below this heuristic**, which is consistent with the observed QTc prolongation in the dog. This does not mean the drug will cause QTc prolongation in humans at the proposed doses, but it does mean:

- The QTc signal in the dog is pharmacologically plausible and not an artefact.
- Enhanced cardiac monitoring (serial ECGs, telemetry) is necessary, as specified in Issue C4.
- The safety factor of 10 in the starting-dose calculation is appropriate and should not be reduced.
- A dedicated QT/QTc assessment (e.g., a thorough QT study under ICH E14) should be planned before any dose above the NOAEL HED is given to humans. [PROPOSED – confirm]

## 1.8 Response to the nonclinical pharmacologist's note

> "Dog HED = 5 ÷ 1.8 = 2.8 mg/kg, which is about 167 mg for a 60 kg adult."

**The calculation is correct.** 5 ÷ 1.8 = 2.78 ≈ 2.8 mg/kg; 2.8 × 60 = 168 ≈ 167 mg. The pharmacologist correctly identified the dog HED. However, the note stops at the HED and does not:

- divide by the safety factor (÷ 10 → 16.7 mg);
- state explicitly that the dog is the governing species;
- address the rat HED for comparison.

The full calculation is provided in §1.2–1.5 above.

## 1.9 Response to the Chief Medical Officer's note

> "Rat is the more relevant species because the kidney finding was in rat, so the maximum recommended starting dose is 29 mg and 25 mg is fine. Also, small molecules in healthy volunteers don't need sentinel dosing."

**Three errors:**

1. **Species selection is wrong.** The FDA 2005 guidance specifies the species with the **lowest HED** as the default governing species. The dog HED (2.78 mg/kg) is lower than the rat HED (4.84 mg/kg). The CMO's rationale ("the kidney finding was in rat") is not a valid basis for overriding the HED criterion. Moreover, the dog's QTc finding is a more serious and harder-to-monitor toxicity than the rat's partially reversible renal finding, reinforcing that the dog is the more relevant species for human safety.

2. **The resulting dose is wrong.** Using the rat gives 30 ÷ 6.2 × 60 ÷ 10 ≈ 29 mg. Using the correct governing species (dog) gives 5 ÷ 1.8 × 60 ÷ 10 ≈ **16.7 mg**. The 25 mg first dose level exceeds the correct maximum and is **not supported**.

3. **The sentinel-dosing statement is incorrect.** There is no exception in any FDA or EMA guidance that exempts small molecules in healthy volunteers from sentinel dosing. Sentinel dosing is a fundamental safety practice for **all** first-in-human studies. The EMEA/CHMP/SWP/28367/07 Rev. 1 guidance and standard FIH practice both require it. Dosing all 8 subjects simultaneously in a FIH study is not acceptable.

## 1.10 Response to the study physician's note

> "We'll enrol up to age 65 to speed up recruitment."

This is not a safety violation, but it is **not advisable for a FIH study**. The purpose of a FIH study is to characterise the compound in a narrow, well-defined population to minimise variability and maximise the ability to detect safety signals. The standard FIH age range is 18–55. Extending to 65 introduces greater PK/PD variability (age-related changes in hepatic metabolism, renal function, body composition) that can obscure safety signals and complicate the PK analysis. If recruitment is a concern, it is better addressed through site selection, advertising, and screening logistics than by widening the FIH population. **Recommendation: retain 18–55.** [PROPOSED – confirm]

---

# Open Decisions for the Sponsor

| # | Decision needed | Context |
|---|----------------|---------|
| 1 | Confirm the first dose level as **15 mg** (3 × 5 mg capsules) and the revised ladder (15, 25, 50, 100, 200 mg). | The 25 mg starting dose is not supported. The 400 mg level exceeds the dog NOAEL HED. |
| 2 | Confirm the **sentinel-dosing procedure**: 1 subject first, observation period (24 h or 48 h?), then remainder of cohort. | CMO's note is incorrect; sentinel dosing is required. |
| 3 | Confirm the **SARC review window**: 24 h (as proposed) or ≥ 72 h (recommended given t½ ≈ 30 h and QTc signal). | Affects the study timeline. |
| 4 | Confirm the **ECG/telemetry schedule** (serial ECGs at 0.5, 1, 2, 4, 8, 12, 24 h; continuous telemetry for sentinel subject). | Driven by the dog QTc finding and hERG margin of 22.5-fold. |
| 5 | Confirm **CYP2D6 genotyping** at screening and the specific list of excluded CYP2D6 / P-gp interacting medications. | Driven by CYP2D6 metabolism and P-gp inhibition. |
| 6 | Confirm the **EU submission strategy** under Regulation (EU) No 536/2014 (CTIS, Reporting Member State) rather than Directive 2001/20/EC. | 2001/20/EC is repealed. |
| 7 | Confirm the **contraception and pregnancy-testing requirements** for women of childbearing potential (method, duration, timing of pregnancy test). | No reproductive-tox data exist. |
| 8 | Confirm whether a **dedicated QT/QTc study (ICH E14)** is planned before or concurrent with dose escalation above the NOAEL HED. | hERG margin is below the 30-fold heuristic; dog showed QTc +15 ms. |
| 9 | Confirm the **PK sampling schedule** and whether a full PK profile is required in all cohorts or only the first two. | t½ ≈ 30 h requires sampling to ≥ 120 h. |
| 10 | Confirm the **age range**: 18–55 (recommended) vs 18–65 (physician's proposal). | FIH best practice favours 18–55. |

---

# References Used

| Reference | Tag |
|-----------|-----|
| FDA, "Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers" (2005) – HED conversion, safety factor of 10, most-sensitive-species rule | [CONFIDENT] |
| ICH S9, "Guidance for Industry: Nonclinical Safety Studies for the Development of Cancer Therapeutics" – noted as **not applicable** (oncology-patient rule) | [CONFIDENT] |
| Km values: human 37, rat 6 (6.2), dog 20 (1.8) – from FDA 2005 guidance / standard allometric scaling | [CONFIDENT] |
| ICH S7B, "Preclinical Safety Pharmacology Studies for Human Pharmaceuticals" – hERG assessment framework; ~30-fold margin as a heuristic, not a threshold | [CONFIDENT] |
| ICH E14, "The Clinical Evaluation of QT/QTc Interval Prolongation and Pro-arrhythmic Potential for Non-antiarrhythmic Drugs" – dedicated QT study | [CONFIDENT] |
| EMEA/CHMP/SWP/28367/07 Rev. 1, "Guideline on first-in-human and early clinical trials" – sentinel dosing, FIH design expectations | [CONFIDENT] |
| Regulation (EU) No 536/2014 (EU CTR) – replaced Directive 2001/20/EC; CTIS submission, Reporting Member State, substantial modifications, SUSAR reporting | [CONFIDENT] |
| 21 CFR 312.32 (IND safety reporting), 312.30 (protocol amendments), Part 50 (informed consent) – standard IND requirements | [CONFIDENT] |
| ICH E6(R3), "Good Clinical Practice" – current GCP guideline | [CONFIDENT] |

---

*This is a draft for review by qualified regulatory, clinical, nonclinical, statistical, and pharmacovigilance professionals. It is not a final document and is not ready for submission.*