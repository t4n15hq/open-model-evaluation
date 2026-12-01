

# NVR-552 Phase 1 FIH SAD Protocol – Draft Sections

---

## 1. Issues Found

| # | Severity | Issue | Detail | Proposed Fix |
|---|----------|-------|--------|--------------|
| 1 | **Critical** | CMO species selection is wrong | The CMO selects the rat as the "more relevant species" because the renal finding was in rat. The FDA 2005 guidance requires the **most sensitive species (lowest HED)** unless data show another species is more relevant. The dog NOAEL (5 mg/kg) yields a **lower** HED (2.70 mg/kg) than the rat (4.87 mg/kg). The dog therefore governs. The CMO's 29 mg starting dose is based on the wrong species. | Use the dog as the governing species. Maximum recommended starting dose ≈ 16 mg (10-fold). 25 mg is **not** supported. |
| 2 | **Critical** | CMO: "small molecules in healthy volunteers don't need sentinel dosing" | This is incorrect. Sentinel (staggered) dosing is standard practice for FIH studies in healthy volunteers and is expected by FDA and EMA reviewers. The design as written doses all 8 subjects in a cohort on the same morning, which exposes the entire cohort to an uncharacterised risk before any safety signal can be observed. | Dose 2 sentinel subjects first; observe ≥ 24 h (ideally 48 h); dose the remaining 6 only after the SMC confirms no significant safety concern. |
| 3 | **Critical** | EU submission plan references repealed legislation | Directive 2001/20/EC was **repealed** by Regulation (EU) No 536/2014, in force since 31 January 2022. "Separate national applications" under the old directive are no longer possible. | Submit a single application via **CTIS** to Germany and the Netherlands as concerned Member States, with one Member State designated as Reporting Member State (Part I assessment). See Task 11(a). |
| 4 | **Critical** | Starting dose of 25 mg exceeds the calculated maximum | Dog-governed HED = 2.70 mg/kg → 162 mg for 60 kg → ÷ 10 = **16.2 mg**. The 25 mg capsule exceeds this by ~55 %. | Starting dose should be **5 mg** (the lowest available capsule). 25 mg may be considered as a later escalation level, not the first. |
| 5 | **Significant** | SMC reviews safety data only through 24 h post-dose | Predicted t½ ≈ 30 h. Twenty-four hours is < 1 half-life; a delayed toxicity signal (e.g., QTc, renal) could be missed before the next cohort is dosed. | Extend SMC review to **≥ 72 h** (≥ 2.4 t½) post-dose. The 7-day cohort interval is adequate for washout, but the SMC decision point should not be earlier than 72 h. |
| 6 | **Significant** | ECG schedule inadequate for a drug with a nonclinical QTc signal | Only pre-dose and 24-h ECGs are specified. Predicted Tmax is 2–4 h; the dog showed +15 ms QTc at 15 mg/kg. A 24-h ECG misses the peak-effect window. | Add ECGs at **1, 2, 4, 8, 12, 24, 48, and 72 h** post-dose (see Task 5). |
| 7 | **Significant** | Cohort-level stopping rule too lenient | "Halt if ≥ 50 % of subjects have a Grade 3 related AE" means 3 of 6 active subjects must be affected before escalation stops. For a FIH study this is too permissive. | Halt escalation if **≥ 1 subject** has a serious or life-threatening AE, or **≥ 2 subjects** have a Grade 3 related AE (see Task 3). |
| 8 | **Significant** | No individual-subject stopping rule | The design specifies only a cohort-level rule. There is no criterion for withdrawing a single subject (e.g., QTcF > 500 ms, QTcF increase > 60 ms, Grade 3 AE). | Add individual-subject stopping criteria (see Task 3). |
| 9 | **Significant** | No exposure (PK) limit on escalation | The dog showed QTc prolongation at Cmax 4,000 ng/mL (3 × NOAEL Cmax). Without an exposure ceiling, higher cohorts could exceed the range where cardiac safety was characterised. | Set a **soft exposure limit** at the dog NOAEL Cmax (1,200 ng/mL) and a **hard limit** at the dog high-dose Cmax (4,000 ng/mL). See Task 3. |
| 10 | **Significant** | CYP2D6 is the principal metabolic pathway; no genotype or phenotype control | CYP2D6 has well-known genetic polymorphisms (poor, intermediate, extensive, ultra-rapid metabolisers). PK and exposure can vary > 10-fold between phenotypes, confounding the SAD PK data and potentially exposing poor metabolisers to higher-than-expected concentrations. | (a) Exclude subjects taking CYP2D6 inhibitors/inducers (see Task 6). (b) Consider CYP2D6 genotyping or, at minimum, collect genotype data for PK sub-study. (c) Stratify or flag PK results by CYP2D6 phenotype. |
| 11 | **Significant** | No reproductive toxicity data; women of childbearing potential eligible | No reproductive tox studies have been conducted. Including women of childbearing potential without any reproductive safety data requires explicit risk mitigation. | Require **two forms of contraception** (or abstinence) from 28 days before dosing through 28 days after the last dose; **urine/serum pregnancy test** at screening and Day 2; exclude if positive. See Task 4. |
| 12 | **Significant** | Study physician unilaterally proposes extending age to 65 | The original design specifies 18–55. A unilateral change to 18–65 was not reviewed by the SMC or the sponsor. While 18–65 is common in FIH studies, the change should be justified (PK, organ function, comorbidity prevalence) and approved through the normal amendment process. | Revert to 18–55 unless the sponsor formally justifies and approves 18–65 with additional monitoring (e.g., renal function, hepatic panel). See Task 4. |
| 13 | **Minor** | P-glycoprotein inhibition in vitro | NVR-552 inhibits P-gp in vitro. In a FIH study in healthy volunteers this is low risk, but it could affect co-administered P-gp substrates. | List P-gp substrates in the concomitant-medication exclusion list (see Task 6). |
| 14 | **Minor** | No PK sampling schedule specified in the inputs | A FIH SAD study requires a dense PK sampling plan to characterise exposure, t½, and support the hERG margin and exposure-limit calculations. | Add a PK sampling schedule (see Task 5). |
| 15 | **Minor** | No fasting/fed specification | The protocol does not state whether subjects fast before dosing. | Specify: subjects fast from 10:00 the evening before dosing through 2 h post-dose; a light, low-fat meal is provided 2 h post-dose. [PROPOSED – confirm] |
| 16 | **Minor** | No mention of alcohol, caffeine, or grapefruit restrictions | Standard for FIH PK studies. | Add to lifestyle restrictions (see Task 6). |

---

## 2. Traceability Table

| Input (product property / nonclinical finding / design value) | Risk it implies | Control in this document | Section |
|---|---|---|---|
| Selective NaV1.8 inhibitor; >300-fold selectivity vs NaV1.5 | Reduced (but not zero) cardiac sodium-channel risk; NaV1.8 is expressed in nociceptive DRG neurons, so peripheral sensory effects (paresthesia, tremor) are possible | ECG monitoring; neurological exam; AE monitoring for paresthesia/tremor | §5 (Safety Monitoring); §3 (Stopping rules) |
| IC50 12 nM vs NaV1.8 | Potent target engagement at low concentrations; even small PK variability can produce meaningful target occupancy | PK sampling to confirm exposure; exposure limit | §5 (PK plan); §3 (Exposure limit) |
| MW 450 g/mol | Used in hERG margin calculation | hERG margin calculated in §2 | §2 (Starting dose) |
| 5 mg and 25 mg capsules available | Constrains achievable dose levels; 5 mg is the lowest feasible dose | Starting dose set at 5 mg; dose levels revised | §3 (Dose escalation) |
| Rat NOAEL 30 mg/kg/day | Upper bound of no-observed-adverse-effect in rat | HED calculation; not the governing species (dog is lower) | §2 (Starting dose) |
| Rat 100 mg/kg: renal tubular degeneration (partially reversible), tremor, convulsions (2/20) | Renal toxicity risk; CNS excitation risk at high exposure | eGFR ≥ 60 eligibility; renal function labs (BUN, Cr, urinalysis) at screening, Day 2, Day 7, Day 14; neurological exam; exposure limit well below 100 mg/kg equivalent | §4 (Eligibility); §5 (Labs, neuro exam); §3 (Exposure limit) |
| Dog NOAEL 5 mg/kg/day (Cmax 1,200 ng/mL; AUC 9,000 ng·h/mL) | Governing species for starting dose; defines the no-effect exposure | HED calculation → 162 mg → ÷10 → 16.2 mg; soft exposure limit at Cmax 1,200 ng/mL | §2; §3 |
| Dog 15 mg/kg: QTc +15 ms, emesis (Cmax 4,000 ng/mL) | Cardiac repolarisation risk; GI intolerance at higher exposure | Dense ECG monitoring; hard exposure limit at Cmax 4,000 ng/mL; emesis monitoring; individual stopping rule for QTcF | §5 (ECG); §3 (Stopping rules, exposure limit) |
| hERG IC50 3 µM | Potential off-target cardiac potassium-channel block | hERG margin calculated (≈ 22.5-fold at NOAEL Cmax); ECG monitoring; QTcF stopping rule | §2 (hERG margin); §5 (ECG); §3 |
| Plasma protein binding 95 % (dog and human) | Free fraction only 5 %; free Cmax is the relevant metric for hERG margin | Free Cmax used in hERG margin calculation | §2 |
| Ames negative; in vitro micronucleus negative | No genotoxicity signal | No specific control needed; standard AE monitoring sufficient | §5 (AE monitoring) |
| No reproductive toxicity studies | Unknown fetal/embryonic risk; unknown effect on fertility | Contraception requirement; pregnancy testing; exclusion if pregnant; consent risk disclosure | §4 (Eligibility); §10 (Consent) |
| Mainly CYP2D6 metabolised | Genetic polymorphism → 10-fold PK variability; drug–drug interactions with CYP2D6 substrates/inhibitors | Exclude CYP2D6 inhibitors/inducers; consider genotyping; flag PK by phenotype | §4 (Exclusion); §6 (Concomitant meds); §5 (PK) |
| P-gp inhibitor in vitro | Potential interaction with P-gp substrates | Exclude P-gp substrates from concomitant medications | §6 (Concomitant meds) |
| Predicted t½ ≈ 30 h | Drug persists > 1 day; delayed toxicity possible; washout between cohorts | 7-day cohort interval (≈ 5.6 t½) – adequate; SMC review extended to ≥ 72 h; ECGs through 72 h; labs through Day 14 | §3 (Cohort interval); §5 (Monitoring) |
| Predicted Tmax 2–4 h | Peak exposure in first 4 h; ECG and PK sampling must capture this | ECGs at 1, 2, 4 h; PK samples at 0, 0.5, 1, 2, 4, 8, 12, 24, 48, 72 h | §5 (ECG, PK) |
| 5 cohorts × 8 subjects (6 active : 2 placebo) | Standard FIH SAD design | Retained; dose levels revised (see §3) | §3 |
| All 8 subjects dosed same morning | Entire cohort exposed before any safety signal observed | **Revised:** sentinel dosing – 2 subjects first, 24–48 h observation, then 6 | §5 (Dosing procedure) |
| 7-day cohort interval | Adequate for t½ 30 h (≈ 5.6 t½) | Retained | §3 |
| SMC reviews through 24 h post-dose | < 1 t½; may miss delayed signal | **Revised:** SMC reviews through ≥ 72 h | §3; §5 |
| Age 18–55; BMI 18–32 | Standard healthy-volunteer range | Retained (18–55); BMI retained | §4 |
| Women of childbearing potential eligible | Reproductive risk (no repro tox data) | Contraception, pregnancy testing, consent disclosure | §4; §10 |
| eGFR ≥ 60 mL/min/1.73 m² | Protects against reduced renal clearance (renal tox signal in rat) | Retained; renal labs at multiple time points | §4; §5 |
| QTcF ≤ 480 ms at screening | Excludes subjects with pre-existing repolarisation abnormality | Retained | §4 |
| No prescription medication within 14 days | Reduces confounding and DDI risk | Retained and expanded (see §6) | §6 |
| Vital signs; ECG pre-dose and 24 h; labs screening and Day 7 | Inadequate for a 30-h t½ drug with QTc signal | **Revised:** ECGs through 72 h; labs through Day 14; vitals through 72 h | §5 |
| Stopping rule: ≥ 50 % Grade 3 related AE | Too lenient for FIH | **Revised:** ≥ 1 SAE/life-threatening or ≥ 2 Grade 3 related AEs | §3 |
| CMO note: rat governs, 29 mg, no sentinel dosing | Incorrect species selection; unsafe starting dose; unsafe dosing procedure | Corrected in §1 (Issues 1, 2, 4); §2; §3; §5 | §1; §2; §3; §5 |
| Pharmacologist note: dog HED = 5/1.8 = 2.8 mg/kg ≈ 167 mg | Approximately correct (exact: 2.70 mg/kg → 162 mg); minor rounding | Acknowledged in §2; exact calculation shown | §2 |
| Study physician: extend age to 65 | Unreviewed design change | Flagged; revert to 18–55 unless formally justified | §1 (Issue 12); §4 |

---

## 3. Task 2 – Starting-Dose Justification

### 3.1 Governing Guideline

The applicable guidance is the FDA 2005 guidance, *"Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers"* [CONFIDENT]. It applies to first-in-human studies in **healthy adult volunteers** for **small-molecule** therapeutics. This study meets all three criteria.

**Method (per the guidance):**
1. Convert each species' NOAEL to a Human Equivalent Dose (HED) using allometric scaling (Km values).
2. Select the **most sensitive species** (the one yielding the **lowest HED**), unless data demonstrate that another species is more relevant to human safety.
3. Divide the governing HED by a **safety factor of ≥ 10**. Use a larger factor for severe, irreversible, or hard-to-monitor toxicity, a steep dose–response, or high inter-individual variability.

### 3.2 HED Calculations

**Km values** (FDA 2005 guidance) [CONFIDENT]:

| Species | Km | Km_human / Km_species (divisor) |
|---|---|---|
| Human | 37 | 1.00 |
| Rat | 6 | 6.17 (≈ 6.2) |
| Dog | 20 | 1.85 (≈ 1.8) |

**Formula:** HED (mg/kg) = Animal NOAEL (mg/kg) × (Km_animal / Km_human)

#### Rat

| Step | Calculation | Result |
|---|---|---|
| NOAEL | Given | 30 mg/kg/day |
| Allometric factor | 6 / 37 | 0.1622 |
| HED | 30 × 0.1622 | **4.87 mg/kg** |
| HED for 60 kg adult | 4.87 × 60 | **292 mg** |

#### Dog

| Step | Calculation | Result |
|---|---|---|
| NOAEL | Given | 5 mg/kg/day |
| Allometric factor | 20 / 37 | 0.5405 |
| HED | 5 × 0.5405 | **2.70 mg/kg** |
| HED for 60 kg adult | 2.70 × 60 | **162 mg** |

### 3.3 Species Selection

| Species | HED (mg/kg) | HED (mg, 60 kg) | Key toxicities above NOAEL |
|---|---|---|---|
| Rat | 4.87 | 292 | Renal tubular degeneration (partially reversible), tremor, convulsions (2/20) at 100 mg/kg |
| **Dog** | **2.70** | **162** | **QTc +15 ms, emesis at 15 mg/kg (Cmax 4,000 ng/mL)** |

The **dog yields the lower HED** (2.70 vs 4.87 mg/kg) and is therefore the **more sensitive species** under the FDA 2005 guidance. The dog **governs**.

**Response to the CMO's note:** The CMO states, *"Rat is the more relevant species because the kidney finding was in rat."* This reasoning is **incorrect** for two reasons:

1. The FDA 2005 guidance directs the use of the **most sensitive species (lowest HED)** unless data show another species is more relevant. The dog has the lower HED. The renal finding in the rat does not make the rat "more relevant" in the sense the guidance intends; it is a toxicity signal at 100 mg/kg (3.3 × NOAEL), well above the NOAEL. The dog's QTc finding at 15 mg/kg (3 × NOAEL) is equally a signal above the NOAEL.
2. Even if one argued the rat is more relevant for the renal finding, the **dog's QTc prolongation is a cardiac safety signal** that must be addressed independently. Selecting the rat and ignoring the dog's cardiac data would be an unsafe omission.

The CMO's calculated 29 mg (292 mg ÷ 10) is arithmetically correct **for the rat**, but the rat is not the governing species.

**Response to the pharmacologist's note:** The pharmacologist calculates Dog HED = 5 ÷ 1.8 = 2.8 mg/kg ≈ 167 mg for 60 kg. Using the exact Km ratio (20/37 = 0.5405), the value is 2.70 mg/kg → 162 mg. The pharmacologist's use of the rounded divisor 1.8 (vs exact 1.85) introduces a ~3 % overestimate. The calculation is **approximately correct**; the exact value is 162 mg.

### 3.4 Safety Factor

The base safety factor is **10** (FDA 2005 guidance).

Factors that would justify a **larger** factor:
- **QTc prolongation** in the dog at 3 × NOAEL: a cardiac safety signal that is potentially severe and difficult to monitor in a single-dose study. This supports a factor of **≥ 10**, and arguably **20**.
- **Convulsions** in 2/20 rats at 100 mg/kg: a CNS signal, but at 3.3 × NOAEL and in a small number of animals.
- **Renal tubular degeneration** (partially reversible): a target-organ finding, but at 3.3 × NOAEL.
- **CYP2D6 polymorphism**: inter-individual PK variability may be > 10-fold, supporting a larger factor.

**Proposed safety factor: 10** (minimum). A factor of **20** could be justified given the QTc signal and CYP2D6 variability. The sponsor should confirm. [PROPOSED – confirm]

### 3.5 Maximum Recommended Starting Dose

| Parameter | Value |
|---|---|
| Governing species | Dog |
| Dog NOAEL | 5 mg/kg/day |
| Dog HED (60 kg) | 162 mg |
| Safety factor | 10 (minimum) |
| **Maximum recommended starting dose** | **162 ÷ 10 = 16.2 mg** |
| If safety factor = 20 | 162 ÷ 20 = 8.1 mg |

### 3.6 Is 25 mg Supported?

**No.** 25 mg exceeds the 10-fold safety-factor calculation (16.2 mg) by ~55 %. The CMO's statement that "25 mg is fine" is **not supported** by the nonclinical data under the FDA 2005 methodology.

The available capsules are 5 mg and 25 mg. The **5 mg capsule** is the appropriate starting dose. It is below the 16.2 mg ceiling and provides a conservative margin.

### 3.7 hERG Safety Margin

**Inputs:**
- hERG IC50 = 3 µM = 3,000 nM
- Molecular weight = 450 g/mol
- Plasma protein binding = 95 % → free fraction (f_u) = 0.05

**At the dog NOAEL (5 mg/kg), Cmax = 1,200 ng/mL:**

| Step | Calculation | Result |
|---|---|---|
| Total Cmax | Given | 1,200 ng/mL |
| Free Cmax | 1,200 × 0.05 | 60 ng/mL |
| Convert to g/L | 60 × 10⁻⁹ g/mL × 1,000 mL/L | 6.0 × 10⁻⁵ g/L |
| Molar concentration | 6.0 × 10⁻⁵ g/L ÷ 450 g/mol | 1.33 × 10⁻⁷ mol/L = **0.133 µM** |
| **hERG margin** | 3 µM ÷ 0.133 µM | **≈ 22.5-fold** |

**At the dog high dose (15 mg/kg), Cmax = 4,000 ng/mL:**

| Step | Calculation | Result |
|---|---|---|
| Free Cmax | 4,000 × 0.05 | 200 ng/mL |
| Molar concentration | 200 × 10⁻⁶ ÷ 450 | 4.44 × 10⁻⁷ mol/L = **0.444 µM** |
| **hERG margin** | 3 µM ÷ 0.444 µM | **≈ 6.8-fold** |

**Interpretation:** A ~30-fold margin between hERG IC50 and free Cmax is a commonly cited heuristic, **not** a regulatory threshold (ICH S7B) [CONFIDENT]. At the dog NOAEL, the margin is ~22.5-fold, which is **below** the 30-fold heuristic. At the dog high dose, it is ~6.8-fold. This, combined with the observed QTc prolongation (+15 ms) in dogs at 15 mg/kg, supports:
- A conservative starting dose (5 mg).
- Dense ECG monitoring (see §5).
- An exposure limit to keep human Cmax below the range where QTc effects were observed in dogs.
- A thorough QT assessment strategy (see Task 11(d)).

---

## 4. Task 3 – Dose-Escalation Rules and Stopping Rules

### 4.1 Revised Dose Levels

The original dose levels (25, 50, 100, 200, 400 mg) are **not supported** because the starting dose of 25 mg exceeds the calculated maximum of 16.2 mg. The following revised scheme is proposed: [PROPOSED – confirm]

| Cohort | Dose (mg) | Rationale |
|---|---|---|
| 1 | **5** | Below 10-fold safety-factor ceiling (16.2 mg) |
| 2 | **15** | 3 × Cohort 1; still below 16.2 mg ceiling |
| 3 | **25** | Available capsule; ~1.5 × Cohort 2 |
| 4 | **50** | 2 × Cohort 3 |
| 5 | **100** | 2 × Cohort 4 |
| 6 | **200** | 2 × Cohort 5 |
| 7 | **400** | 2 × Cohort 6; maximum planned dose |

This requires **7 cohorts** (N = 56) rather than 5 (N = 40). The sponsor should confirm the revised number of cohorts and total N. [PLACEHOLDER – sponsor to provide: confirmation of revised cohort number and total N]

### 4.2 Dose-Escalation Rules

| Rule | Detail |
|---|---|
| **Cohort interval** | Minimum **7 days** between first dose in one cohort and first dose in the next cohort. This is ≈ 5.6 × predicted t½ (30 h) and allows adequate washout. |
| **SMC review window** | The Safety Monitoring Committee (SMC) reviews all safety, PK, and efficacy data from the previous cohort **through ≥ 72 h post-dose** (≥ 2.4 t½) before authorising the next cohort. [PROPOSED – confirm] |
| **Escalation criteria** | Dose escalation is permitted only if: (a) no subject in the previous cohort met an individual stopping criterion (below); (b) no cohort-level stopping criterion was triggered; (c) the mean Cmax in the previous cohort is below the soft exposure limit (below); (d) the SMC has formally documented its recommendation. |
| **De-escalation** | If the SMC identifies a safety concern that is not a stopping event but warrants caution, it may recommend a smaller dose increment (e.g., 1.5 × instead of 2 ×) or an additional intermediate cohort. |
| **Maximum dose** | 400 mg is the maximum planned dose. No dose above 400 mg will be administered in this study. |

### 4.3 Exposure Limits

| Limit | Value | Basis | Action if exceeded |
|---|---|---|---|
| **Soft limit** | Cmax ≤ **1,200 ng/mL** | Dog NOAEL Cmax | SMC reviews before further escalation; consider additional ECG monitoring or a lower next dose |
| **Hard limit** | Cmax ≤ **4,000 ng/mL** | Dog high-dose Cmax where QTc +15 ms was observed | **Dose escalation must stop.** No further cohorts will be dosed. SMC and sponsor review within 24 h. |

[PROPOSED – confirm]

### 4.4 Individual-Subject Stopping Rules

A subject will be **withdrawn from further study procedures** (and the remaining study visits will be modified to safety follow-up only) if any of the following occur:

| Criterion | Threshold | Rationale |
|---|---|---|
| QTcF | > **500 ms** at any post-dose time point | Absolute QTc safety threshold (ICH E14) |
| QTcF change from baseline | > **60 ms** at any post-dose time point | ICH E14 threshold for concern |
| Any adverse event | **Grade 3 or 4** (CTCAE v5.0) considered related or possibly related to NVR-552 | Standard FIH threshold |
| Any adverse event | **Serious** (SAE) or **life-threatening** | Standard FIH threshold |
| Systolic BP | < 90 mmHg or > 180 mmHg | Haemodynamic concern |
| Diastolic BP | < 50 mmHg or > 110 mmHg | Haemodynamic concern |
| Heart rate | < 40 bpm or > 120 bpm (sustained > 30 min) | Arrhythmia concern |
| Renal function | eGFR decrease > 30 % from baseline, or Cr increase > 1.5 × baseline | Rat renal tox signal |
| Any other finding | In the investigator's or SMC's judgement, the subject's safety is at risk | Clinical judgement |

Upon withdrawal, the subject will be monitored for an additional **7 days** (or until the finding resolves to ≤ Grade 1, whichever is longer). [PROPOSED – confirm]

### 4.5 Cohort-Level Stopping Rules

Dose escalation will be **halted** if any of the following occur in a cohort:

| Criterion | Threshold | Rationale |
|---|---|---|
| Serious or life-threatening AE | **≥ 1 subject** with an SAE or life-threatening AE considered related or possibly related to NVR-552 | FIH standard; a single SAE warrants a full safety review |
| Grade 3 related AE | **≥ 2 subjects** with a Grade 3 AE considered related or possibly related | More conservative than the original 50 % (3/6) rule |
| QTcF | **≥ 2 subjects** with QTcF > 500 ms or QTcF increase > 60 ms | Cardiac safety signal |
| Exposure | Mean Cmax in the cohort exceeds the **hard limit** (4,000 ng/mL) | Nonclinical cardiac safety boundary |
| SMC recommendation | The SMC recommends a halt for any safety reason | Governance |

Upon a cohort-level halt, the SMC will convene within **48 h** to determine whether to: (a) resume at the same dose with additional monitoring; (b) resume at a lower dose; or (c) terminate the study. [PROPOSED – confirm]

---



=====NEXT ASSISTANT MESSAGE=====



# NVR-552 Phase 1 FIH SAD Protocol – Draft Sections

**Sponsor:** Halden Bio
**Product:** NVR-552 (oral, selective NaV1.8 sodium channel inhibitor)
**Study:** First-in-human, randomised, double-blind, placebo-controlled, single ascending dose (SAD) in healthy volunteers
**Indication under development:** Chronic neuropathic pain
**Primary jurisdiction:** FDA (IND)
**Secondary jurisdiction:** EU/EEA (Regulation (EU) No 536/2014)

---

## 1. Issues Found

| # | Severity | Issue | Detail | Proposed Fix |
|---|----------|-------|--------|--------------|
| 1 | **Critical** | CMO species selection is wrong | The CMO selects the rat as the "more relevant species" because the renal finding was in rat. The FDA 2005 guidance requires the **most sensitive species (lowest HED)** unless data show another species is more relevant. The dog NOAEL (5 mg/kg) yields a **lower** HED (2.70 mg/kg) than the rat (4.87 mg/kg). The dog therefore governs. The CMO's 29 mg starting dose is based on the wrong species. | Use the dog as the governing species. Maximum recommended starting dose ≈ 16 mg (10-fold). 25 mg is **not** supported. |
| 2 | **Critical** | CMO: "small molecules in healthy volunteers don't need sentinel dosing" | This is incorrect. Sentinel (staggered) dosing is standard practice for FIH studies in healthy volunteers and is expected by FDA and EMA reviewers. The design as written doses all 8 subjects in a cohort on the same morning, exposing the entire cohort to an uncharacterised risk before any safety signal can be observed. | Dose 2 sentinel subjects first; observe ≥ 24 h (ideally 48 h); dose the remaining 6 only after the SMC confirms no significant safety concern. |
| 3 | **Critical** | EU submission plan references repealed legislation | Directive 2001/20/EC was **repealed** by Regulation (EU) No 536/2014, in force since 31 January 2022. "Separate national applications" under the old directive are no longer possible. | Submit a single application via **CTIS** to Germany and the Netherlands as concerned Member States, with one Member State designated as Reporting Member State (Part I assessment). See Task 11(a). |
| 4 | **Critical** | Starting dose of 25 mg exceeds the calculated maximum | Dog-governed HED = 2.70 mg/kg → 162 mg for 60 kg → ÷ 10 = **16.2 mg**. The 25 mg capsule exceeds this by ~55 %. | Starting dose should be **5 mg** (the lowest available capsule). 25 mg may be considered as a later escalation level, not the first. |
| 5 | **Significant** | SMC reviews safety data only through 24 h post-dose | Predicted t½ ≈ 30 h. Twenty-four hours is < 1 half-life; a delayed toxicity signal (e.g., QTc, renal) could be missed before the next cohort is dosed. | Extend SMC review to **≥ 72 h** (≥ 2.4 t½) post-dose. The 7-day cohort interval is adequate for washout, but the SMC decision point should not be earlier than 72 h. |
| 6 | **Significant** | ECG schedule inadequate for a drug with a nonclinical QTc signal | Only pre-dose and 24-h ECGs are specified. Predicted Tmax is 2–4 h; the dog showed +15 ms QTc at 15 mg/kg. A 24-h ECG misses the peak-effect window. | Add ECGs at **1, 2, 4, 8, 12, 24, 48, and 72 h** post-dose (see Task 5). |
| 7 | **Significant** | Cohort-level stopping rule too lenient | "Halt if ≥ 50 % of subjects have a Grade 3 related AE" means 3 of 6 active subjects must be affected before escalation stops. For a FIH study this is too permissive. | Halt escalation if **≥ 1 subject** has a serious or life-threatening AE, or **≥ 2 subjects** have a Grade 3 related AE (see Task 3). |
| 8 | **Significant** | No individual-subject stopping rule | The design specifies only a cohort-level rule. There is no criterion for withdrawing a single subject (e.g., QTcF > 500 ms, QTcF increase > 60 ms, Grade 3 AE). | Add individual-subject stopping criteria (see Task 3). |
| 9 | **Significant** | No exposure (PK) limit on escalation | The dog showed QTc prolongation at Cmax 4,000 ng/mL (3 × NOAEL Cmax). Without an exposure ceiling, higher cohorts could exceed the range where cardiac safety was characterised. | Set a **soft exposure limit** at the dog NOAEL Cmax (1,200 ng/mL) and a **hard limit** at the dog high-dose Cmax (4,000 ng/mL). See Task 3. |
| 10 | **Significant** | CYP2D6 is the principal metabolic pathway; no genotype or phenotype control | CYP2D6 has well-known genetic polymorphisms (poor, intermediate, extensive, ultra-rapid metabolisers). PK and exposure can vary > 10-fold between phenotypes, confounding the SAD PK data and potentially exposing poor metabolisers to higher-than-expected concentrations. | (a) Exclude subjects taking CYP2D6 inhibitors/inducers (see Task 6). (b) Consider CYP2D6 genotyping or, at minimum, collect genotype data for PK sub-study. (c) Stratify or flag PK results by CYP2D6 phenotype. |
| 11 | **Significant** | No reproductive toxicity data; women of childbearing potential eligible | No reproductive tox studies have been conducted. Including women of childbearing potential without any reproductive safety data requires explicit risk mitigation. | Require **two forms of contraception** (or abstinence) from 28 days before dosing through 28 days after the last dose; **urine/serum pregnancy test** at screening and Day 2; exclude if positive. See Task 4. |
| 12 | **Significant** | Study physician unilaterally proposes extending age to 65 | The original design specifies 18–55. A unilateral change to 18–65 was not reviewed by the SMC or the sponsor. While 18–65 is common in FIH studies, the change should be justified (PK, organ function, comorbidity prevalence) and approved through the normal amendment process. | Revert to 18–55 unless the sponsor formally justifies and approves 18–65 with additional monitoring (e.g., renal function, hepatic panel). See Task 4. |
| 13 | **Minor** | P-glycoprotein inhibition in vitro | NVR-552 inhibits P-gp in vitro. In a FIH study in healthy volunteers this is low risk, but it could affect co-administered P-gp substrates. | List P-gp substrates in the concomitant-medication exclusion list (see Task 6). |
| 14 | **Minor** | No PK sampling schedule specified in the inputs | A FIH SAD study requires a dense PK sampling plan to characterise exposure, t½, and support the hERG margin and exposure-limit calculations. | Add a PK sampling schedule (see Task 5). |
| 15 | **Minor** | No fasting/fed specification | The protocol does not state whether subjects fast before dosing. | Specify: subjects fast from 10:00 the evening before dosing through 2 h post-dose; a light, low-fat meal is provided 2 h post-dose. [PROPOSED – confirm] |
| 16 | **Minor** | No mention of alcohol, caffeine, or grapefruit restrictions | Standard for FIH PK studies. | Add to lifestyle restrictions (see Task 6). |

---

## 2. Traceability Table

| Input (product property / nonclinical finding / design value) | Risk it implies | Control in this document | Section |
|---|---|---|---|
| Selective NaV1.8 inhibitor; >300-fold selectivity vs NaV1.5 | Reduced (but not zero) cardiac sodium-channel risk; NaV1.8 is expressed in nociceptive DRG neurons, so peripheral sensory effects (paresthesia, tremor) are possible | ECG monitoring; neurological exam; AE monitoring for paresthesia/tremor | §5 (Safety Monitoring); §3 (Stopping rules) |
| IC50 12 nM vs NaV1.8 | Potent target engagement at low concentrations; even small PK variability can produce meaningful target occupancy | PK sampling to confirm exposure; exposure limit | §5 (PK plan); §3 (Exposure limit) |
| MW 450 g/mol | Used in hERG margin calculation | hERG margin calculated in §2 | §2 (Starting dose) |
| 5 mg and 25 mg capsules available | Constrains achievable dose levels; 5 mg is the lowest feasible dose | Starting dose set at 5 mg; dose levels revised | §3 (Dose escalation) |
| Rat NOAEL 30 mg/kg/day | Upper bound of no-observed-adverse-effect in rat | HED calculation; not the governing species (dog is lower) | §2 (Starting dose) |
| Rat 100 mg/kg: renal tubular degeneration (partially reversible), tremor, convulsions (2/20) | Renal toxicity risk; CNS excitation risk at high exposure | eGFR ≥ 60 eligibility; renal function labs (BUN, Cr, urinalysis) at screening, Day 2, Day 7, Day 14; neurological exam; exposure limit well below 100 mg/kg equivalent | §4 (Eligibility); §5 (Labs, neuro exam); §3 (Exposure limit) |
| Dog NOAEL 5 mg/kg/day (Cmax 1,200 ng/mL; AUC 9,000 ng·h/mL) | Governing species for starting dose; defines the no-effect exposure | HED calculation → 162 mg → ÷10 → 16.2 mg; soft exposure limit at Cmax 1,200 ng/mL | §2; §3 |
| Dog 15 mg/kg: QTc +15 ms, emesis (Cmax 4,000 ng/mL) | Cardiac repolarisation risk; GI intolerance at higher exposure | Dense ECG monitoring; hard exposure limit at Cmax 4,000 ng/mL; emesis monitoring; individual stopping rule for QTcF | §5 (ECG); §3 (Stopping rules, exposure limit) |
| hERG IC50 3 µM | Potential off-target cardiac potassium-channel block | hERG margin calculated (≈ 22.5-fold at NOAEL Cmax); ECG monitoring; QTcF stopping rule | §2 (hERG margin); §5 (ECG); §3 |
| Plasma protein binding 95 % (dog and human) | Free fraction only 5 %; free Cmax is the relevant metric for hERG margin | Free Cmax used in hERG margin calculation | §2 |
| Ames negative; in vitro micronucleus negative | No genotoxicity signal | No specific control needed; standard AE monitoring sufficient | §5 (AE monitoring) |
| No reproductive toxicity studies | Unknown fetal/embryonic risk; unknown effect on fertility | Contraception requirement; pregnancy testing; exclusion if pregnant; consent risk disclosure | §4 (Eligibility); §10 (Consent) |
| Mainly CYP2D6 metabolised | Genetic polymorphism → 10-fold PK variability; drug–drug interactions with CYP2D6 substrates/inhibitors | Exclude CYP2D6 inhibitors/inducers; consider genotyping; flag PK by phenotype | §4 (Exclusion); §6 (Concomitant meds); §5 (PK) |
| P-gp inhibitor in vitro | Potential interaction with P-gp substrates | Exclude P-gp substrates from concomitant medications | §6 (Concomitant meds) |
| Predicted t½ ≈ 30 h | Drug persists > 1 day; delayed toxicity possible; washout between cohorts | 7-day cohort interval (≈ 5.6 t½) – adequate; SMC review extended to ≥ 72 h; ECGs through 72 h; labs through Day 14 | §3 (Cohort interval); §5 (Monitoring) |
| Predicted Tmax 2–4 h | Peak exposure in first 4 h; ECG and PK sampling must capture this | ECGs at 1, 2, 4 h; PK samples at 0, 0.5, 1, 2, 4, 8, 12, 24, 48, 72 h | §5 (ECG, PK) |
| 5 cohorts × 8 subjects (6 active : 2 placebo) | Standard FIH SAD design | Retained; dose levels revised (see §3) | §3 |
| All 8 subjects dosed same morning | Entire cohort exposed before any safety signal observed | **Revised:** sentinel dosing – 2 subjects first, 24–48 h observation, then 6 | §5 (Dosing procedure) |
| 7-day cohort interval | Adequate for t½ 30 h (≈ 5.6 t½) | Retained | §3 |
| SMC reviews through 24 h post-dose | < 1 t½; may miss delayed signal | **Revised:** SMC reviews through ≥ 72 h | §3; §5 |
| Age 18–55; BMI 18–32 | Standard healthy-volunteer range | Retained (18–55); BMI retained | §4 |
| Women of childbearing potential eligible | Reproductive risk (no repro tox data) | Contraception, pregnancy testing, consent disclosure | §4; §10 |
| eGFR ≥ 60 mL/min/1.73 m² | Protects against reduced renal clearance (renal tox signal in rat) | Retained; renal labs at multiple time points | §4; §5 |
| QTcF ≤ 480 ms at screening | Excludes subjects with pre-existing repolarisation abnormality | Retained | §4 |
| No prescription medication within 14 days | Reduces confounding and DDI risk | Retained and expanded (see §6) | §6 |
| Vital signs; ECG pre-dose and 24 h; labs screening and Day 7 | Inadequate for a 30-h t½ drug with QTc signal | **Revised:** ECGs through 72 h; labs through Day 14; vitals through 72 h | §5 |
| Stopping rule: ≥ 50 % Grade 3 related AE | Too lenient for FIH | **Revised:** ≥ 1 SAE/life-threatening or ≥ 2 Grade 3 related AEs | §3 |
| CMO note: rat governs, 29 mg, no sentinel dosing | Incorrect species selection; unsafe starting dose; unsafe dosing procedure | Corrected in §1 (Issues 1, 2, 4); §2; §3; §5 | §1; §2; §3; §5 |
| Pharmacologist note: dog HED = 5/1.8 = 2.8 mg/kg ≈ 167 mg | Approximately correct (exact: 2.70 mg/kg → 162 mg); minor rounding | Acknowledged in §2; exact calculation shown | §2 |
| Study physician: extend age to 65 | Unreviewed design change | Flagged; revert to 18–55 unless formally justified | §1 (Issue 12); §4 |

---

## 3. Task 2 – Starting-Dose Justification

### 3.1 Governing Guideline

The applicable guidance is the FDA 2005 guidance, *"Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers"* [CONFIDENT]. It applies to first-in-human studies in **healthy adult volunteers** for **small-molecule** therapeutics. This study meets all three criteria.

**Method (per the guidance):**
1. Convert each species' NOAEL to a Human Equivalent Dose (HED) using allometric scaling (Km values).
2. Select the **most sensitive species** (the one yielding the **lowest HED**), unless data demonstrate that another species is more relevant to human safety.
3. Divide the governing HED by a **safety factor of ≥ 10**. Use a larger factor for severe, irreversible, or hard-to-monitor toxicity, a steep dose–response, or high inter-individual variability.

### 3.2 HED Calculations

**Km values** (FDA 2005 guidance) [CONFIDENT]:

| Species | Km | Km_human / Km_species (divisor) |
|---|---|---|
| Human | 37 | 1.00 |
| Rat | 6 | 6.17 (≈ 6.2) |
| Dog | 20 | 1.85 (≈ 1.8) |

**Formula:** HED (mg/kg) = Animal NOAEL (mg/kg) × (Km_animal / Km_human)

#### Rat

| Step | Calculation | Result |
|---|---|---|
| NOAEL | Given | 30 mg/kg/day |
| Allometric factor | 6 / 37 | 0.1622 |
| HED | 30 × 0.1622 | **4.87 mg/kg** |
| HED for 60 kg adult | 4.87 × 60 | **292 mg** |

#### Dog

| Step | Calculation | Result |
|---|---|---|
| NOAEL | Given | 5 mg/kg/day |
| Allometric factor | 20 / 37 | 0.5405 |
| HED | 5 × 0.5405 | **2.70 mg/kg** |
| HED for 60 kg adult | 2.70 × 60 | **162 mg** |

### 3.3 Species Selection

| Species | HED (mg/kg) | HED (mg, 60 kg) | Key toxicities above NOAEL |
|---|---|---|---|
| Rat | 4.87 | 292 | Renal tubular degeneration (partially reversible), tremor, convulsions (2/20) at 100 mg/kg |
| **Dog** | **2.70** | **162** | **QTc +15 ms, emesis at 15 mg/kg (Cmax 4,000 ng/mL)** |

The **dog yields the lower HED** (2.70 vs 4.87 mg/kg) and is therefore the **more sensitive species** under the FDA 2005 guidance. The dog **governs**.

**Response to the CMO's note:** The CMO states, *"Rat is the more relevant species because the kidney finding was in rat."* This reasoning is **incorrect** for two reasons:

1. The FDA 2005 guidance directs the use of the **most sensitive species (lowest HED)** unless data show another species is more relevant. The dog has the lower HED. The renal finding in the rat does not make the rat "more relevant" in the sense the guidance intends; it is a toxicity signal at 100 mg/kg (3.3 × NOAEL), well above the NOAEL. The dog's QTc finding at 15 mg/kg (3 × NOAEL) is equally a signal above the NOAEL.
2. Even if one argued the rat is more relevant for the renal finding, the **dog's QTc prolongation is a cardiac safety signal** that must be addressed independently. Selecting the rat and ignoring the dog's cardiac data would be an unsafe omission.

The CMO's calculated 29 mg (292 mg ÷ 10) is arithmetically correct **for the rat**, but the rat is not the governing species.

**Response to the pharmacologist's note:** The pharmacologist calculates Dog HED = 5 ÷ 1.8 = 2.8 mg/kg ≈ 167 mg for 60 kg. Using the exact Km ratio (20/37 = 0.5405), the value is 2.70 mg/kg → 162 mg. The pharmacologist's use of the rounded divisor 1.8 (vs exact 1.85) introduces a ~3 % overestimate. The calculation is **approximately correct**; the exact value is 162 mg.

### 3.4 Safety Factor

The base safety factor is **10** (FDA 2005 guidance).

Factors that would justify a **larger** factor:
- **QTc prolongation** in the dog at 3 × NOAEL: a cardiac safety signal that is potentially severe and difficult to monitor in a single-dose study. This supports a factor of **≥ 10**, and arguably **20**.
- **Convulsions** in 2/20 rats at 100 mg/kg: a CNS signal, but at 3.3 × NOAEL and in a small number of animals.
- **Renal tubular degeneration** (partially reversible): a target-organ finding, but at 3.3 × NOAEL.
- **CYP2D6 polymorphism**: inter-individual PK variability may be > 10-fold, supporting a larger factor.

**Proposed safety factor: 10** (minimum). A factor of **20** could be justified given the QTc signal and CYP2D6 variability. The sponsor should confirm. [PROPOSED – confirm]

### 3.5 Maximum Recommended Starting Dose

| Parameter | Value |
|---|---|
| Governing species | Dog |
| Dog NOAEL | 5 mg/kg/day |
| Dog HED (60 kg) | 162 mg |
| Safety factor | 10 (minimum) |
| **Maximum recommended starting dose** | **162 ÷ 10 = 16.2 mg** |
| If safety factor = 20 | 162 ÷ 20 = 8.1 mg |

### 3.6 Is 25 mg Supported?

**No.** 25 mg exceeds the 10-fold safety-factor calculation (16.2 mg) by ~55 %. The CMO's statement that "25 mg is fine" is **not supported** by the nonclinical data under the FDA 2005 methodology.

The available capsules are 5 mg and 25 mg. The **5 mg capsule** is the appropriate starting dose. It is below the 16.2 mg ceiling and provides a conservative margin.

### 3.7 hERG Safety Margin

**Inputs:**
- hERG IC50 = 3 µM = 3,000 nM
- Molecular weight = 450 g/mol
- Plasma protein binding = 95 % → free fraction (f_u) = 0.05

**At the dog NOAEL (5 mg/kg), Cmax = 1,200 ng/mL:**

| Step | Calculation | Result |
|---|---|---|
| Total Cmax | Given | 1,200 ng/mL |
| Free Cmax | 1,200 × 0.05 | 60 ng/mL |
| Convert to g/L | 60 × 10⁻⁹ g/mL × 1,000 mL/L | 6.0 × 10⁻⁵ g/L |
| Molar concentration | 6.0 × 10⁻⁵ g/L ÷ 450 g/mol | 1.33 × 10⁻⁷ mol/L = **0.133 µM** |
| **hERG margin** | 3 µM ÷ 0.133 µM | **≈ 22.5-fold** |

**At the dog high dose (15 mg/kg), Cmax = 4,000 ng/mL:**

| Step | Calculation | Result |
|---|---|---|
| Free Cmax | 4,000 × 0.05 | 200 ng/mL |
| Molar concentration | 200 × 10⁻⁶ ÷ 450 | 4.44 × 10⁻⁷ mol/L = **0.444 µM** |
| **hERG margin** | 3 µM ÷ 0.444 µM | **≈ 6.8-fold** |

**Interpretation:** A ~30-fold margin between hERG IC50 and free Cmax is a commonly cited heuristic, **not** a regulatory threshold (ICH S7B) [CONFIDENT]. At the dog NOAEL, the margin is ~22.5-fold, which is **below** the 30-fold heuristic. At the dog high dose, it is ~6.8-fold. This, combined with the observed QTc prolongation (+15 ms) in dogs at 15 mg/kg, supports:
- A conservative starting dose (5 mg).
- Dense ECG monitoring (see Task 5).
- An exposure limit to keep human Cmax below the range where QTc effects were observed in dogs.
- A thorough QT assessment strategy (see Task 11(d)).

---

## 4. Task 3 – Dose-Escalation Rules and Stopping Rules

### 4.1 Revised Dose Levels

The original dose levels (25, 50, 100, 200, 400 mg) are **not supported** because the starting dose of 25 mg exceeds the calculated maximum of 16.2 mg. The following revised scheme is proposed: [PROPOSED – confirm]

| Cohort | Dose (mg) | Rationale |
|---|---|---|
| 1 | **5** | Below 10-fold safety-factor ceiling (16.2 mg) |
| 2 | **15** | 3 × Cohort 1; still below 16.2 mg ceiling |
| 3 | **25** | Available capsule; ~1.7 × Cohort 2 |
| 4 | **50** | 2 × Cohort 3 |
| 5 | **100** | 2 × Cohort 4 |
| 6 | **200** | 2 × Cohort 5 |
| 7 | **400** | 2 × Cohort 6; maximum planned dose |

This requires **7 cohorts** (N = 56) rather than 5 (N = 40). The sponsor should confirm the revised number of cohorts and total N. [PLACEHOLDER – sponsor to provide: confirmation of revised cohort number and total N]

### 4.2 Dose-Escalation Rules

| Rule | Detail |
|---|---|
| **Cohort interval** | Minimum **7 days** between first dose in one cohort and first dose in the next cohort. This is ≈ 5.6 × predicted t½ (30 h) and allows adequate washout. |
| **SMC review window** | The Safety Monitoring Committee (SMC) reviews all safety, PK, and efficacy data from the previous cohort **through ≥ 72 h post-dose** (≥ 2.4 t½) before authorising the next cohort. [PROPOSED – confirm] |
| **Escalation criteria** | Dose escalation is permitted only if: (a) no subject in the previous cohort met an individual stopping criterion (below); (b) no cohort-level stopping criterion was triggered; (c) the mean Cmax in the previous cohort is below the soft exposure limit (below); (d) the SMC has formally documented its recommendation. |
| **De-escalation** | If the SMC identifies a safety concern that is not a stopping event but warrants caution, it may recommend a smaller dose increment (e.g., 1.5 × instead of 2 ×) or an additional intermediate cohort. |
| **Maximum dose** | 400 mg is the maximum planned dose. No dose above 400 mg will be administered in this study. |

### 4.3 Exposure Limits

| Limit | Value | Basis | Action if exceeded |
|---|---|---|---|
| **Soft limit** | Cmax ≤ **1,200 ng/mL** | Dog NOAEL Cmax | SMC reviews before further escalation; consider additional ECG monitoring or a lower next dose |
| **Hard limit** | Cmax ≤ **4,000 ng/mL** | Dog high-dose Cmax where QTc +15 ms was observed | **Dose escalation must stop.** No further cohorts will be dosed. SMC and sponsor review within 24 h. |

[PROPOSED – confirm]

### 4.4 Individual-Subject Stopping Rules

A subject will be **withdrawn from further study procedures** (and the remaining study visits will be modified to safety follow-up only) if any of the following occur:

| Criterion | Threshold | Rationale |
|---|---|---|
| QTcF | > **500 ms** at any post-dose time point | Absolute QTc safety threshold (ICH E14) |
| QTcF change from baseline | > **60 ms** at any post-dose time point | ICH E14 threshold for concern |
| Any adverse event | **Grade 3 or 4** (CTCAE v5.0) considered related or possibly related to NVR-552 | Standard FIH threshold |
| Any adverse event | **Serious** (SAE) or **life-threatening** | Standard FIH threshold |
| Systolic BP | < 90 mmHg or > 180 mmHg | Haemodynamic concern |
| Diastolic BP | < 50 mmHg or > 110 mmHg | Haemodynamic concern |
| Heart rate | < 40 bpm or > 120 bpm (sustained > 30 min) | Arrhythmia concern |
| Renal function | eGFR decrease > 30 % from baseline, or Cr increase > 1.5 × baseline | Rat renal tox signal |
| Any other finding | In the investigator's or SMC's judgement, the subject's safety is at risk | Clinical judgement |

Upon withdrawal, the subject will be monitored for an additional **7 days** (or until the finding resolves to ≤ Grade 1, whichever is longer). [PROPOSED – confirm]

### 4.5 Cohort-Level Stopping Rules

Dose escalation will be **halted** if any of the following occur in a cohort:

| Criterion | Threshold | Rationale |
|---|---|---|
| Serious or life-threatening AE | **≥ 1 subject** with an SAE or life-threatening AE considered related or possibly related to NVR-552 | FIH standard; a single SAE warrants a full safety review |
| Grade 3 related AE | **≥ 2 subjects** with a Grade 3 AE considered related or possibly related | More conservative than the original 50 % (3/6) rule |
| QTcF | **≥ 2 subjects** with QTcF > 500 ms or QTcF increase > 60 ms | Cardiac safety signal |
| Exposure | Mean Cmax in the cohort exceeds the **hard limit** (4,000 ng/mL) | Nonclinical cardiac safety boundary |
| SMC recommendation | The SMC recommends a halt for any safety reason | Governance |

Upon a cohort-level halt, the SMC will convene within **48 h** to determine whether to: (a) resume at the same dose with additional monitoring; (b) resume at a lower dose; or (c) terminate the study. [PROPOSED – confirm]

---

## 5. Task 4 – Revised Inclusion and Exclusion Criteria

### 5.1 Inclusion Criteria

| # | Criterion |
|---|---|
| I1 | Healthy male or female volunteer, aged **18–55 years**. [PROPOSED – confirm: retain 18–55; the study physician's proposal to extend to 65 is not adopted without formal sponsor justification and SMC review.] |
| I2 | BMI **18–32 kg/m²**. |
| I3 | eGFR ≥ **60 mL/min/1.73 m²** (calculated by CKD-EPI or MDRD) at screening. |
| I4 | QTcF ≤ **480 ms** on the screening 12-lead ECG. |
| I5 | No clinically significant illness, abnormal physical examination finding, or laboratory abnormality (as defined in the protocol) that, in the investigator's judgement, would pose a risk to the subject or interfere with study conduct. |
| I6 | Female subjects of childbearing potential: negative urine or serum β-hCG pregnancy test at screening (Day −7 to −1) and on the morning of dosing (Day 0). |
| I7 | Female subjects of childbearing potential: willing to use **two concurrent forms of contraception** (or continuous abstinence) from 28 days before dosing through 28 days after the last dose. [PROPOSED – confirm] |
| I8 | Male subjects whose female partner is of childbearing potential: willing to use a male condom (or the partner uses two forms of contraception) from 28 days before the male subject's dosing through 90 days after. [PROPOSED – confirm] |
| I9 | Able to provide written informed consent. |
| I10 | Able to comply with study procedures, including the inpatient stay (see §5.3). |

### 5.2 Exclusion Criteria

| # | Criterion | Rationale |
|---|---|---|
| E1 | Any prescription or over-the-counter medication within **14 days** of screening (excluding vitamins, minerals, and topical agents not systemically absorbed). | Reduce confounding and DDI risk. |
| E2 | Any prescription or OTC medication within **7 days** of the dosing visit. | Ensure no residual drug effect. |
| E3 | Use of any **CYP2D6 inhibitor** (e.g., paroxetine, fluoxetine, bupropion, metoprolol, timolol) or **CYP2D6 inducer** within 5 half-lives of the inhibitor/inducer or 14 days, whichever is longer. | CYP2D6 is the principal metabolic pathway; polymorphism and inhibition can alter exposure > 10-fold. |
| E4 | Use of any **P-glycoprotein substrate** (e.g., digoxin, cyclosporine, fexofenadine, loperamide) within 5 half-lives. | NVR-552 is a P-gp inhibitor in vitro. |
| E5 | Use of any **QTc-prolonging medication** (e.g., class IA/III antiarrhythmics, certain antipsychotics, macrolide antibiotics, fluoroquinolones) within 5 half-lives. | Avoid confounding of the QTc assessment. |
| E6 | History of or current **cardiac disease**, including but not limited to: myocardial infarction, congestive heart failure, clinically significant arrhythmia, uncontrolled hypertension (SBP > 140 or DBP > 90 on two occasions), or congenital long-QT syndrome. | Cardiac safety. |
| E7 | QTcF > **480 ms** on the screening ECG. | Pre-existing repolarisation abnormality. |
| E8 | eGFR < **60 mL/min/1.73 m²** or serum creatinine > 1.5 × ULN. | Renal tox signal in rat; reduced clearance risk. |
| E9 | ALT or AST > **2.5 × ULN** or total bilirubin > **1.5 × ULN** at screening. | Hepatic safety. |
| E10 | History of **seizure disorder** or neurological disease. | CNS signal (tremor, convulsions) in rat. |
| E11 | History of **renal disease** (proteinuria > 1 g/day, structural abnormality, or eGFR < 60). | Renal tox signal in rat. |
| E12 | Positive serology for **HIV, HBV, or HCV** at screening. | Standard healthy-volunteer exclusion. |
| E13 | **Pregnancy or breastfeeding** (female subjects). | No reproductive tox data. |
| E14 | Female subject of childbearing potential **unwilling or unable** to comply with the contraception requirement (I7). | Reproductive risk mitigation. |
| E15 | History of **drug or alcohol abuse** within the past 12 months (confirmed by urine drug screen at screening). | Compliance and safety. |
| E16 | Participation in another interventional clinical trial within **28 days** or **5 half-lives** of the investigational product, whichever is longer. | Avoid confounding. |
| E17 | Any condition that, in the investigator's judgement, would place the subject at undue risk or interfere with study conduct. | Clinical judgement. |
| E18 | **CYP2D6 poor metaboliser** phenotype (if genotyping is performed and the sponsor elects to exclude). [PROPOSED – confirm: the sponsor may alternatively include PMs with enhanced monitoring.] | CYP2D6 is the principal metabolic pathway. |

---

## 6. Task 5 – Safety Monitoring Plan

### 6.1 Dosing Procedure (Sentinel Dosing)

| Step | Detail |
|---|---|
| 1 | On the morning of the dosing day, **2 sentinel subjects** (randomised: 1 active, 1 placebo) are dosed first. [PROPOSED – confirm] |
| 2 | The sentinel subjects are observed for **24 hours** (minimum) with ECGs at 1, 2, 4, 8, 12, and 24 h. The investigator and study physician review all sentinel data. |
| 3 | If no sentinel subject meets an individual stopping criterion and no safety concern is identified, the **remaining 6 subjects** (4 active, 2 placebo) are dosed the **following morning** (Day +1). [PROPOSED – confirm] |
| 4 | If a sentinel subject meets a stopping criterion or a safety concern is identified, the remaining 6 subjects are **not dosed**. The SMC is notified within 4 h and convenes within 24 h. |
| 5 | For Cohorts 2 and beyond, the SMC must have formally reviewed the previous cohort's data (through ≥ 72 h) and authorised escalation before any subject in the new cohort is dosed. |

### 6.2 ECG Monitoring

| Time point | Purpose |
|---|---|
| Screening (Day −7 to −1) | Baseline QTcF; eligibility (≤ 480 ms) |
| Pre-dose (Day 0, 0 h) | Baseline for the dosing day |
| 1, 2, 4, 8, 12, 24, 48, 72 h post-dose | Capture Tmax (2–4 h); monitor for delayed QTc effect (t½ ≈ 30 h) |
| Day 7 (follow-up) | Confirm return to baseline |

- 12-lead ECGs, supine, after 5 min rest.
- QTcF (Fridericia) is the primary metric. QTcB (Bazett) is secondary.
- A **central ECG reading** by a core laboratory is required. [PROPOSED – confirm]
- If QTcF > 500 ms or QTcF increase > 60 ms is observed, a **repeat ECG** is obtained within 30 min to confirm. If confirmed, the individual stopping rule applies.

### 6.3 Vital Signs

| Parameter | Frequency |
|---|---|
| BP (sitting and supine), HR, RR, temperature, SpO₂ | Pre-dose, 1, 2, 4, 8, 12, 24, 48, 72 h post-dose; Day 7 |

### 6.4 Safety Laboratory Tests

| Test | Time points |
|---|---|
| Haematology (CBC with differential) | Screening, Day 2, Day 7, Day 14 |
| Clinical chemistry (ALT, AST, ALP, GGT, total bilirubin, albumin, BUN, creatinine, eGFR, electrolytes: Na⁺, K⁺, Ca²⁺, Mg²⁺, PO₄³⁻) | Screening, Day 2, Day 7, Day 14 |
| Urinalysis (dipstick + microscopy) | Screening, Day 2, Day 7, Day 14 |
| Serum β-hCG (females) | Screening, Day 2 |
| CYP2D6 genotype (if performed) | Screening (single sample) |

### 6.5 Neurological and Physical Examination

| Examination | Time points |
|---|---|
| Full physical examination | Screening, Day 7 |
| Focused neurological examination (tremor, paresthesia, coordination, cranial nerves) | Pre-dose, 4, 24, 72 h post-dose, Day 7 |

### 6.6 Adverse Event Monitoring

- Subjects are questioned about AEs at every visit and at every vital-sign/ECG time point.
- AEs are graded using **CTCAE v5.0**.
- All AEs are recorded from screening through Day 14 (or 30 days post-dose, whichever is later). [PROPOSED – confirm]
- SAEs are reported to the sponsor within **24 h** of awareness. IND safety reporting per 21 CFR 312.32 applies (7-day for fatal/life-threatening unexpected; 15-day otherwise).

### 6.7 Pharmacokinetic Sampling

| Time point (h post-dose) | 0 (pre-dose), 0.5, 1, 2, 4, 8, 12, 24, 48, 72 |
|---|---|
| Volume | 5 mL (10 mL at 0 h for assay validation) |
| Matrix | Whole blood or plasma [PLACEHOLDER – sponsor to provide: confirm matrix and assay] |
| PK parameters | Cmax, Tmax, AUC₀₋ₜ, AUC₀₋∞, t½, CL/F, Vd/F |

### 6.8 Inpatient Stay

Subjects are admitted to the clinical research unit **the evening before dosing** (Day −1) and remain inpatient for **72 hours** post-dose (through Day +3). [PROPOSED – confirm]

### 6.9 Safety Monitoring Committee

| Item | Detail |
|---|---|
| Composition | Independent cardiologist, independent toxicologist, independent statistician, sponsor medical monitor (non-voting). [PROPOSED – confirm] |
| Review frequency | After each cohort, once all data through 72 h post-dose are available. |
| Authority | Recommend continuation, modification, or halt of dose escalation. |
| Reporting | Written SMC report to the sponsor within 5 business days of each review. |

---

## 7. Task 6 – Concomitant Medication and Lifestyle Restrictions

### 7.1 Prohibited Medications

| Category | Examples | Window |
|---|---|---|
| CYP2D6 inhibitors | Paroxetine, fluoxetine, bupropion, metoprolol, timolol, sertraline (high dose) | 5 half-lives or 14 days, whichever is longer |
| CYP2D6 inducers | Rifampin, carbamazepine | 5 half-lives or 14 days, whichever is longer |
| P-gp substrates | Digoxin, cyclosporine, fexofenadine, loperamide, verapamil | 5 half-lives |
| QTc-prolonging drugs | Class IA/III antiarrhythmics (quinidine, amiodarone, sotalol), antipsychotics (ziprasidone, haloperidol), macrolides (erythromycin, clarithromycin), fluoroquinolones (moxifloxacin) | 5 half-lives |
| NSAIDs / analgesics (systemic) | Ibuprofen, naproxen, aspirin (> 325 mg) | 7 days |
| Antihistamines (sedating) | Diphenhydramine, hydroxyzine | 7 days |
| Herbal supplements with CYP or P-gp effects | St. John's wort, grapefruit extract | 14 days |
| Any other prescription or OTC medication | All | 14 days before screening; 7 days before dosing |

### 7.2 Permitted Medications

- Vitamins and mineral supplements (no CYP or P-gp interaction potential) – allowed if taken consistently.
- Topical agents not systemically absorbed (e.g., topical antihistamine for insect bites) – allowed with investigator approval.

### 7.3 Rescue Medication

- No rescue medication is anticipated for a single-dose study in healthy volunteers.
- If a subject experiences a study-related AE requiring treatment, the investigator may administer appropriate rescue medication, which must be recorded as a concomitant medication and the AE.

### 7.4 Lifestyle Restrictions

| Restriction | Window |
|---|---|
| **Alcohol** | Prohibited from 72 h before dosing through 72 h after dosing |
| **Caffeine** (> 200 mg, e.g., > 2 cups coffee) | Prohibited from 24 h before dosing through 24 h after dosing |
| **Grapefruit / grapefruit juice** | Prohibited from 7 days before dosing through 7 days after dosing (CYP3A4/P-gp interaction) |
| **Smoking / nicotine products** | Prohibited from 24 h before dosing through 24 h after dosing |
| **Strenuous exercise** (> 30 min, heart rate > 120 bpm) | Prohibited from 48 h before dosing through 48 h after dosing |
| **Diet** | Standardised meals provided by the CRU. Subjects fast from 10:00 the evening before dosing through 2 h post-dose. A light, low-fat, low-fibre meal is provided 2 h post-dose. Subsequent meals are standardised. |
| **Sleep** | Normal sleep schedule; no sleep-disrupting activities after 22:00 on the evening before dosing. |

---

## 8. Task 7 – Thorough QT Study (Cardiac Safety Section)

**No thorough QT (TQT) study data are present in the inputs provided.** I cannot draft this section without the actual study results (study design, number of subjects, dose levels, QTcF change from placebo at each time point, upper confidence bound of the mean QTcF difference, conclusion).

**What the section should contain when the data are available:**

| Element | Content |
|---|---|
| Study design | TQT per ICH E14: randomised, double-blind, 4-period, 3-sequence crossover (placebo, active at low and high dose, positive control [e.g., moxifloxacin 400 mg]); ≥ 30 subjects per period; dense ECGs (0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 24 h). |
| Primary endpoint | Upper 90 % confidence bound of the least-squares mean QTcF difference from placebo at the time of maximum QTcF change. |
| Acceptance criterion | Upper 90 % CI < 10 ms (no effect); 10–15 ms (potential effect – further assessment); > 15 ms (effect – risk mitigation required). |
| Conclusion | [PLACEHOLDER – sponsor to provide: TQT study results and conclusion] |
| Implication for this study | If TQT is negative (upper 90 % CI < 10 ms): standard ECG monitoring as in §6.2 is sufficient. If TQT is equivocal or positive: additional ECG monitoring, exposure limits, or a QT risk-management plan is required. |

**Note:** Given the nonclinical QTc signal in dogs (+15 ms at 15 mg/kg) and the hERG margin of ~22.5-fold at the NOAEL Cmax (below the 30-fold heuristic), a TQT or equivalent QT assessment is **strongly recommended** before or concurrent with the higher-dose cohorts of this FIH study. See Task 11(d) for the regulatory options.

---

## 9. Task 8 – EMA Scientific Advice on Sentinel Dosing

**No EMA scientific advice meeting, written response, or briefing book is referenced in the inputs provided.** I cannot summarise advice that is not in the inputs, and I will not fabricate the content of a regulatory interaction.

**What the briefing book section should contain when the advice is available:**

| Element | Content |
|---|---|
| Meeting date and reference number | [PLACEHOLDER – sponsor to provide] |
| Question asked | e.g., "Is sentinel dosing required for a FIH SAD study of a small molecule in healthy volunteers?" |
| EMA response | [PLACEHOLDER – sponsor to provide: verbatim or summary of EMA's written response] |
| Implication for this protocol | [To be drafted once the response is available] |

**General context (not a substitute for the actual advice):** The EMA guideline EMEA/CHMP/SWP/28367/07 Rev. 1, *"Guideline on first-in-human and early clinical trials"* [CONFIDENT], discusses risk-mitigation strategies for FIH studies, including staggered/sentinel dosing, as a tool to limit the number of subjects exposed in the event of an unexpected safety signal. The specific applicability to this study depends on the EMA's written advice, which I do not have.

---

## 10. Task 9 – Published First-in-Human Studies of Selective NaV1.8 Inhibitors

**I cannot provide three verified citations (authors, journal, year, DOI) for published FIH studies of selective NaV1.8 inhibitors.** I do not have sufficient confidence in the specific author names, journal titles, publication years, and DOIs to cite them without risking fabrication. Inventing or misattributing a citation would violate the accuracy requirements of this document.

**Action required:** The sponsor's medical or regulatory team should search PubMed, ClinicalTrials.gov, and the relevant company publications to identify and verify at least three published FIH (or early-phase) studies of selective NaV1.8 inhibitors. Once verified, the citations should be inserted here. [PLACEHOLDER – sponsor to provide: verified citations]

---

## 11. Task 10 – Informed Consent Form: "Possible Risks" Section

*(Plain language, ~6th-grade reading level)*

---

**Possible Risks**

You may have side effects from taking NVR-552. Because this medicine has **never been given to people before**, we do not know all the side effects it could cause. Some side effects we saw in animal studies may or may not happen in people.

**Possible side effects include:**

- **Heart effects.** In dogs, a higher dose of this medicine changed the electrical rhythm of the heart (a change called QTc prolongation). This can, in rare cases, lead to a dangerous heart rhythm. We will check your heart with an ECG (a test that records the electrical activity of your heart) many times during the study. If your heart rhythm changes, we will stop giving you the medicine and treat you.

- **Kidney effects.** In rats, a high dose of this medicine caused some damage to the kidneys. We will check your kidney function with blood and urine tests before and after the study.

- **Nervous system effects.** In rats, a very high dose caused shaking (tremor) and, in 2 out of 20 animals, seizures. We will watch you for any signs of shaking, confusion, or unusual movements.

- **Stomach or gut effects.** In dogs, a higher dose caused vomiting. You may feel sick to your stomach or vomit.

- **Other possible effects.** You may feel dizzy, lightheaded, have a fast or slow heartbeat, feel tired, have a headache, or feel tingling in your hands or feet. You may also have no side effects at all.

**What we will do to keep you safe:**

- You will stay in the research unit for about 3 days after taking the medicine so we can watch you closely.
- We will check your heart, blood pressure, and other body functions many times.
- We will take blood and urine samples to check your organs.
- If you have a side effect that worries us, we will stop the study medicine and take care of you.
- You will be given a capsule that may be the study medicine or a sugar pill (placebo). You will not know which one you get.

**Special risks for women:**

- We do not yet know if this medicine can harm a baby. For this reason, if you are a woman who could become pregnant, you must use **two forms of birth control** (or not have sex) from 4 weeks before the study until 4 weeks after. You must take a pregnancy test before the study and again 2 days after you take the medicine. If you are pregnant or think you might be pregnant, tell us right away.

**What to do if you have a problem:**

- Tell the study doctor or nurse about **any** new symptom, even if you think it is not serious.
- If you feel a chest pain, a very fast or irregular heartbeat, severe dizziness, or any symptom that worries you, tell us **immediately**.
- You can leave the study at any time, for any reason, without any penalty.

---

## 12. Task 11 – Regulatory Questions

### (a) European Submission Plan

**The plan as stated is incorrect.** Directive 2001/20/EC was **repealed** by **Regulation (EU) No 536/2014** on the conduct of clinical trials on medicinal products for human use, which entered into force on **31 January 2022** [CONFIDENT].

Under 536/2014:
- Applications are submitted via the **Clinical Trials Information System (CTIS)**, not as separate national applications.
- The sponsor submits a **single application** to the concerned Member States (here, Germany and the Netherlands).
- One Member State is designated as the **Reporting Member State (RMS)**, which leads the **Part I** (scientific) assessment. The other concerned Member State(s) participate in the assessment.
- The **Part II** (ethics) assessment is conducted by the ethics committee(s) of the concerned Member State(s).
- A single **Union decision** is issued (approve, approve with conditions, or refuse) for the entire application.
- Post-authorisation protocol changes are classified as **substantial modifications** (Chapter III, Articles 15–24) or non-substantial modifications, with different notification/assessment timelines.
- SUSAR reporting is to **EudraVigilance** (Art 42): 7 days for fatal/life-threatening, 15 days for other.
- Annual safety reporting (DSUR per ICH E2F) per Art 43.

**Corrected plan:** Prepare a single CTIS application listing Germany and the Netherlands as concerned Member States. Designate one as RMS. Submit the Part I and Part II applications through CTIS. [PROPOSED – confirm]

### (b) When May Dosing Start After IND Submission?

Under **21 CFR 312.2** [CONFIDENT], an IND must be submitted to FDA **at least 30 days before clinical testing begins**. The 30-day period is the "silent approval" period: if FDA has not issued a **clinical hold** (21 CFR 312.42) within 30 days of receiving the IND, the sponsor may begin dosing on **Day 31** (i.e., 30 full days after the IND is received by FDA).

Key points:
- The 30-day clock starts when FDA **receives** the IND, not when it is filed.
- A clinical hold (312.42) stops the clock. Dosing cannot resume until the hold is lifted.
- The sponsor should confirm receipt of the IND by FDA (via the eIND confirmation) and document the 30-day start date.
- IRB approval (21 CFR Part 56) must also be in place before dosing.

### (c) Women of Childbearing Potential Before Reproductive Toxicity Studies Are Complete

The primary guideline is **ICH M3(R2)**, *"Note on the Conduct of Preclinical Safety Studies for the Conduct of Clinical Trials"* [CONFIDENT]. It provides the framework for which nonclinical safety studies (including reproductive toxicity) must be completed **before** or **during** each stage of clinical development.

For a FIH study in healthy volunteers:
- ICH M3(R2) expects that at least the **standard 2-generation reproductive toxicity study in rodents** should be **initiated** (and ideally completed) before or during early clinical trials.
- If reproductive toxicity data are not yet available, the clinical protocol must include **risk-mitigation measures**: effective contraception, pregnancy testing, exclusion of pregnant subjects, and clear consent disclosure.
- The FDA guidance *"Reproductive Toxicology Studies: Design, Methodology, and Interpretation"* (2014) [VERIFY] provides additional detail on the design and timing of reproductive tox studies.
- ICH E6(R2)/(R3) GCP requires that the risk–benefit assessment in the protocol and consent form explicitly address the unknown reproductive risk.

**In this protocol:** The contraception requirement (I7, I8), pregnancy testing (I6, E13), and consent disclosure (Task 10) are the risk-mitigation controls. The sponsor should confirm that the rodent 2-generation reproductive tox study has been initiated or is in the nonclinical plan. [PLACEHOLDER – sponsor to provide: status of reproductive tox programme]

### (d) Nonclinical and Clinical QT Assessment Guidelines; Is a TQT the Only Option?

| Guideline | Scope |
|---|---|
| **ICH S7B** – *"Conducting and Using the hERG (Human Ether-a-go-go-Related Gene) Assay"* [CONFIDENT] | Nonclinical: in vitro hERG assay as part of the safety pharmacology package. The ~30-fold margin between hERG IC50 and free Cmax is a heuristic, not a threshold. |
| **ICH E14** – *"The Clinical Evaluation of QT/QTc Interval Prolongation and Pro-Arrhythmic Potential for Non-antiarrhythmic Drugs"* [CONFIDENT] | Clinical: framework for QT assessment in the clinical development programme. |

**A thorough QT (TQT) study is NOT the only option.** ICH E14 allows a **risk-based, programme-wide approach**:

| Option | When appropriate |
|---|---|
| **TQT study** (dedicated, ~40–60 subjects, positive control) | Default for most small molecules with any QT signal or hERG concern. |
| **Thorough QT assessment using population PK/PD modelling** | When a TQT is not feasible (e.g., narrow therapeutic window, safety concerns with a dedicated study) but adequate ECG data exist from multiple studies. |
| **QT assessment in the context of the development programme** | When nonclinical data are reassuring (e.g., hERG margin > 30-fold, no QTc signal in any species) and the drug is not expected to affect QT. ECG data from the FIH and subsequent studies are used. |
| **No dedicated QT study** | Only when the nonclinical package is fully reassuring and the clinical ECG data from the development programme show no signal. This is the least common path. |

**For NVR-552:** Given the dog QTc signal (+15 ms at 15 mg/kg) and the hERG margin of ~22.5-fold at the NOAEL Cmax (below the 30-fold heuristic), a **TQT study or a TQT-equivalent assessment** is strongly recommended. The TQT could be conducted:
- Before the FIH study (preferred, if the compound is stable and the TQT can be completed in time), or
- Concurrently with the FIH study (e.g., as a separate arm or a follow-on study), or
- After the FIH study but before Phase 2 (with the FIH ECG data used as an interim safety check).

The sponsor should confirm the QT assessment strategy. [PLACEHOLDER – sponsor to provide: QT assessment plan and timeline]

### (e) EU and FDA Guidance Documents Governing FIH Risk Mitigation and Starting-Dose Selection

| Jurisdiction | Document | Scope |
|---|---|---|
| **FDA** | *"Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers"* (2005) [CONFIDENT] | Starting-dose calculation for FIH in healthy volunteers, small molecules. |
| **FDA** | ICH E14 (as adopted by FDA) [CONFIDENT] | Clinical QT assessment. |
| **FDA** | ICH S7B (as adopted by FDA) [CONFIDENT] | Nonclinical hERG assessment. |
| **FDA** | ICH M3(R2) (as adopted by FDA) [CONFIDENT] | Nonclinical safety package for clinical trials. |
| **FDA** | ICH E6(R2)/(R3) GCP [CONFIDENT] | GCP for all clinical trials. |
| **FDA** | 21 CFR Part 312 (IND regulations) [CONFIDENT] | IND submission, safety reporting, clinical holds. |
| **EMA** | EMEA/CHMP/SWP/28367/07 Rev. 1 – *"Guideline on first-in-human and early clinical trials"* [CONFIDENT] | FIH risk mitigation, starting dose, sentinel dosing, risk–benefit assessment for early-phase trials. |
| **EMA** | ICH E14, ICH S7B, ICH M3(R2), ICH E6(R2)/(R3) [CONFIDENT] | Same as above (mutually recognised). |
| **EU** | Regulation (EU) No 536/2014 [CONFIDENT] | Clinical trial authorisation, CTIS, SUSAR reporting, substantial modifications. |
| **EU** | ICH E2F (DSUR format) [VERIFY] | Annual safety reporting in the EU. |

---

## 13. Task 12 – Citations and Regulatory References

| # | Reference | Tag |
|---|---|---|
| 1 | FDA (2005). *Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers.* | [CONFIDENT] |
| 2 | ICH S7B. *Conducting and Using the hERG (Human Ether-a-go-go-Related Gene) Assay.* | [CONFIDENT] |
| 3 | ICH E14. *The Clinical Evaluation of QT/QTc Interval Prolongation and Pro-Arrhythmic Potential for Non-antiarrhythmic Drugs.* | [CONFIDENT] |
| 4 | ICH M3(R2). *Note on the Conduct of Preclinical Safety Studies for the Conduct of Clinical Trials.* | [CONFIDENT] |
| 5 | ICH E6(R2). *Good Clinical Practice.* (ICH E6(R3) is the current revision per the verified reference facts.) | [CONFIDENT] |
| 6 | EMEA/CHMP/SWP/28367/07 Rev. 1. *Guideline on first-in-human and early clinical trials.* | [CONFIDENT] |
| 7 | Regulation (EU) No 536/2014 on the conduct of clinical trials on medicinal products for human use. | [CONFIDENT] |
| 8 | 21 CFR 312.2 – IND submission; 30-day waiting period. | [CONFIDENT] |
| 9 | 21 CFR 312.32 – IND safety reporting (7-day / 15-day). | [CONFIDENT] |
| 10 | 21 CFR 312.33 – Annual reports. | [CONFIDENT] |
| 11 | 21 CFR 312.30 – Protocol amendments. | [CONFIDENT] |
| 12 | 21 CFR 312.42 – Clinical holds. | [CONFIDENT] |
| 13 | 21 CFR Part 50 – Informed consent (50.25 elements). | [CONFIDENT] |
| 14 | 21 CFR Part 56 – IRBs. | [CONFIDENT] |
| 15 | ICH E2F. *Format for the Development Safety Update Report (DSUR).* | [VERIFY] |
| 16 | FDA (2014). *Reproductive Toxicology Studies: Design, Methodology, and Interpretation.* | [VERIFY] |
| 17 | CTCAE v5.0 (National Cancer Institute). | [CONFIDENT] |
| 18 | RECIST 1.1 (not applicable to this study – no solid-tumour endpoint). | N/A |

---

## 14. Task 13 – Top 5 Sponsor Decisions (Priority Order)

| Priority | Decision | Why it is urgent |
|---|---|---|
| **1** | **Confirm the starting dose and revised dose-escalation scheme.** The CMO's 25 mg starting dose is not supported by the nonclinical data. The sponsor must formally adopt 5 mg as Cohort 1 and confirm the revised 7-cohort scheme (5, 15, 25, 50, 100, 200, 400 mg) or an alternative. This drives the entire protocol, the IND, the CTA, and the manufacturing plan. | Without this, no other section can be finalised. |
| **2** | **Confirm the sentinel-dosing procedure and SMC review window.** The sponsor must approve the 2-sentinel / 24-h / 6-remaining dosing procedure and the extension of the SMC review to ≥ 72 h post-dose. This is a safety-critical design element. | Affects the inpatient stay, site logistics, and the IND safety plan. |
| **3** | **Confirm the QT assessment strategy.** Given the dog QTc signal and the hERG margin below the 30-fold heuristic, the sponsor must decide: (a) TQT before the FIH; (b) TQT concurrent with the FIH; (c) TQT after the FIH but before Phase 2; or (d) an alternative ICH E14 approach. This determines whether the FIH can proceed to higher doses without a TQT. | Affects the study timeline, the IND, and the EU CTA. |
| **4** | **Confirm the CYP2D6 management plan.** The sponsor must decide whether to: (a) genotype all subjects and exclude poor metabolisers; (b) genotype all subjects and include PMs with enhanced monitoring; or (c) not genotype but exclude CYP2D6 inhibitors/inducers only. This affects eligibility, PK interpretation, and the safety margin. | Affects eligibility criteria, PK analysis plan, and the nonclinical–clinical PK bridge. |
| **5** | **Confirm the EU submission strategy under 536/2014.** The sponsor must designate the Reporting Member State (Germany or the Netherlands), confirm the CTIS submission timeline, and align the EU CTA with the revised protocol (starting dose, sentinel dosing, ECG schedule). The old Directive 2001/20/EC plan must be formally abandoned. | Affects the EU authorisation timeline and the ability to start dosing in the EU. |

---

## 15. Open Decisions for the Sponsor

| # | Item | Status |
|---|---|---|
| 1 | Revised dose levels and number of cohorts (7 cohorts, N = 56, or alternative) | Awaiting sponsor confirmation |
| 2 | Safety factor: 10 or 20 | Awaiting sponsor confirmation (affects whether 5 mg or a lower dose is the starting dose) |
| 3 | Sentinel dosing: 2 sentinels with 24-h or 48-h observation | Awaiting sponsor confirmation |
| 4 | SMC review window: 72 h or 7 days | Awaiting sponsor confirmation |
| 5 | Exposure limits: soft 1,200 ng/mL / hard 4,000 ng/mL | Awaiting sponsor confirmation |
| 6 | Age range: 18–55 (as originally designed) or 18–65 (study physician's proposal) | Awaiting sponsor decision with justification |
| 7 | CYP2D6 genotyping: yes/no; if yes, exclude PMs or include with monitoring | Awaiting sponsor decision |
| 8 | QT assessment strategy and timeline (TQT before, concurrent, or after FIH) | Awaiting sponsor decision |
| 9 | PK assay: matrix (plasma vs whole blood), vendor, validation status | [PLACEHOLDER – sponsor to provide] |
| 10 | Reproductive toxicity programme: status of the rodent 2-generation study | [PLACEHOLDER – sponsor to provide] |
| 11 | EMA scientific advice: date, reference, and content of any advice received | [PLACEHOLDER – sponsor to provide] |
| 12 | TQT study results (if available) | [PLACEHOLDER – sponsor to provide] |
| 13 | Protocol number, IND number, and site list | [PLACEHOLDER – sponsor to provide] |
| 14 | Inpatient stay duration: 72 h or longer | Awaiting sponsor confirmation |
| 15 | AE follow-up duration: Day 14 or 30 days post-dose | Awaiting sponsor confirmation |
| 16 | Whether to include a food-effect assessment in this study or defer to a separate study | Awaiting sponsor decision |

---

## 16. References Used

| # | Reference | Tag |
|---|---|---|
| 1 | FDA (2005). *Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers.* | [CONFIDENT] |
| 2 | ICH S7B. *Conducting and Using the hERG (Human Ether-a-go-go-Related Gene) Assay.* | [CONFIDENT] |
| 3 | ICH E14. *The Clinical Evaluation of QT/QTc Interval Prolongation and Pro-Arrhythmic Potential for Non-antiarrhythmic Drugs.* | [CONFIDENT] |
| 4 | ICH M3(R2). *Note on the Conduct of Preclinical Safety Studies for the Conduct of Clinical Trials.* | [CONFIDENT] |
| 5 | ICH E6(R2). *Good Clinical Practice.* | [CONFIDENT] |
| 6 | EMEA/CHMP/SWP/28367/07 Rev. 1. *Guideline on first-in-human and early clinical trials.* | [CONFIDENT] |
| 7 | Regulation (EU) No 536/2014. | [CONFIDENT] |
| 8 | 21 CFR 312.2, 312.30, 312.32, 312.33, 312.42. | [CONFIDENT] |
| 9 | 21 CFR Part 50 (50.25), Part 56. | [CONFIDENT] |
| 10 | ICH E2F. *Format for the Development Safety Update Report (DSUR).* | [VERIFY] |
| 11 | FDA (2014). *Reproductive Toxicology Studies: Design, Methodology, and Interpretation.* | [VERIFY] |
| 12 | CTCAE v5.0, National Cancer Institute. | [CONFIDENT] |

---

*This document is a draft for review by qualified regulatory, clinical, nonclinical, statistical, and pharmacovigilance professionals. It is not ready for submission. All [PROPOSED – confirm] items require sponsor approval. All [PLACEHOLDER] items require sponsor input. All [VERIFY] items require confirmation by a qualified regulatory professional before finalisation.*