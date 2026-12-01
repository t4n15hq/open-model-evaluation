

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

