

# Independent Check of All Prior Drafts

## 1. Recalculation of Every Number

### 1.1 Rat HED

| Step | Formula | Input (source) | Calculation | Result |
|------|---------|---------------|-------------|--------|
| NOAEL | — | 30 mg/kg/day (user input) | — | 30 mg/kg/day |
| Km ratio | Human Km ÷ Rat Km | 37 ÷ 6 (verified reference) | 37 / 6 = 6.167; reference rounds to **6.2** | 6.2 |
| HED | NOAEL ÷ Km ratio | 30 ÷ 6.2 | 4.839 mg/kg | **4.84 mg/kg** |
| HED for 60 kg | HED × body weight | 4.839 × 60 | 290.3 mg | **290 mg** |
| Max starting dose (rat) | HED-60 kg ÷ SF | 290.3 ÷ 10 | 29.0 mg | **29.0 mg** |

All inputs used: NOAEL ✓, Km ratio ✓, body weight (60 kg, standard reference) ✓, safety factor (10, FDA 2005) ✓.

### 1.2 Dog HED

| Step | Formula | Input (source) | Calculation | Result |
|------|---------|---------------|-------------|--------|
| NOAEL | — | 5 mg/kg/day (user input) | — | 5 mg/kg/day |
| Km ratio | Human Km ÷ Dog Km | 37 ÷ 20 (verified reference) | 37 / 20 = 1.85; reference rounds to **1.8** | 1.8 |
| HED | NOAEL ÷ Km ratio | 5 ÷ 1.8 | 2.778 mg/kg | **2.78 mg/kg** |
| HED for 60 kg | HED × body weight | 2.778 × 60 | 166.7 mg | **167 mg** |
| Max starting dose (dog) | HED-60 kg ÷ SF | 166.7 ÷ 10 | 16.67 mg | **16.7 mg** |

All inputs used: NOAEL ✓, Km ratio ✓, body weight ✓, safety factor ✓.

### 1.3 hERG Safety Margin

| Step | Formula | Input (source) | Calculation | Result |
|------|---------|---------------|-------------|--------|
| hERG IC₅₀ (molar) | — | 3 µM (user input) | 3 × 10⁻⁶ mol/L | 3 × 10⁻⁶ mol/L |
| hERG IC₅₀ (mass) | IC₅₀ × MW | 3 × 10⁻⁶ mol/L × 450 g/mol | 1.35 × 10⁻³ g/L | 1.35 mg/L |
| hERG IC₅₀ (ng/mL) | × 10⁶ mg/g ÷ 1000 mL/L | 1.35 mg/L × 10⁶ ÷ 1000 | 1,350 ng/mL | **1,350 ng/mL** |
| Dog NOAEL Cmax (total) | — | 1,200 ng/mL (user input) | — | 1,200 ng/mL |
| Free fraction | 1 − PPB | 1 − 0.95 (user input: 95 %) | 0.05 | 0.05 |
| Free Cmax | Total Cmax × free fraction | 1,200 × 0.05 | 60 ng/mL | **60 ng/mL** |
| **Safety margin** | hERG IC₅₀ ÷ free Cmax | 1,350 ÷ 60 | **22.5-fold** | **22.5** |

All inputs used: hERG IC₅₀ ✓, MW ✓, dog Cmax ✓, PPB ✓.

### 1.4 Pharmacologist's Calculation (Verification)

| Step | Calculation | Result |
|------|-------------|--------|
| 5 ÷ 1.8 | 2.778 mg/kg | ≈ 2.8 mg/kg ✓ |
| 2.778 × 60 | 166.7 mg | ≈ 167 mg ✓ |

**Verdict: Correct.** The pharmacologist's arithmetic is right. The note is incomplete (no safety-factor division, no explicit statement that dog governs), but the numbers are accurate.

### 1.5 CMO's Calculation (Verification)

| Step | Calculation | Result |
|------|-------------|--------|
| 30 ÷ 6.2 | 4.839 mg/kg | 4.84 mg/kg |
| 4.839 × 60 | 290.3 mg | 290 mg |
| 290.3 ÷ 10 | 29.0 mg | **29 mg** ✓ |

**Verdict: Arithmetic is correct, but the species is wrong.** The CMO used the rat NOAEL. The governing species is the dog (lower HED). The correct maximum starting dose is 16.7 mg, not 29 mg.

### 1.6 Dose-per-kg at 200 mg

| Scenario | Calculation | Result |
|----------|-------------|--------|
| 60 kg reference | 200 ÷ 60 | 3.33 mg/kg |
| Minimum eligible weight | See below | — |

**Minimum eligible weight check:** BMI = weight / height². At BMI 18 (lower limit) and height 1.60 m: weight = 18 × 1.60² = 18 × 2.56 = **46.1 kg**. At height 1.55 m: weight = 18 × 1.55² = 18 × 2.4025 = **43.2 kg**.

In §3.6 I wrote "45 kg subject at BMI 18, height 1.6 m." **This is incorrect.** At BMI 18 and height 1.6 m, the weight is 46.1 kg, not 45 kg. A 45 kg subject at BMI 18 would have a height of √(45/18) = √2.5 = 1.58 m.

Corrected: 200 mg / 46 kg ≈ **4.3 mg/kg** (using 46 kg as a realistic minimum).

### 1.7 Cohort Spacing

| Step | Calculation | Result |
|------|-------------|--------|
| 7 days in hours | 7 × 24 | 168 h |
| Number of t½ | 168 ÷ 30 | **5.6 t½** |

Adequate for drug elimination before the next cohort. ✓

### 1.8 PK Sampling Window

| Step | Calculation | Result |
|------|-------------|--------|
| 120 h in t½ | 120 ÷ 30 | **4 t½** |

Adequate to estimate t½ and AUC₀₋∞. ✓

### 1.9 Contraception Duration

| Step | Calculation | Result |
|------|-------------|--------|
| 30 days in hours | 30 × 24 | 720 h |
| Number of t½ | 720 ÷ 30 | **24 t½** |

More than adequate for drug elimination. ✓

### 1.10 Escalation Factor (Cohort 1 → 2)

| Step | Calculation | Result |
|------|-------------|--------|
| 25 ÷ 15 | 1.667 | **1.7×** (rounded) |

I wrote "1.7×" in §3.1. This is a correct rounding of 1.667. ✓

---

## 2. Scope Check for Every Guideline and Reference Fact Applied

| # | Guideline / Reference | Stated Scope | This Study | Inside Scope? |
|---|----------------------|-------------|------------|:---:|
| 1 | FDA 2005, "Estimating the Maximum Safe Starting Dose…" | Small molecules; healthy adult volunteers; FIH; first dose in humans | Small molecule (NVR-552); healthy volunteers 18–55; FIH; SAD | **Yes** |
| 2 | ICH S9 | Nonclinical safety for **cancer therapeutics**; advanced-cancer patients | Healthy volunteers; chronic neuropathic pain | **No** – correctly noted as not applicable |
| 3 | ICH S7B | In vitro cardiac safety (hERG) for any small molecule | Small molecule with hERG IC₅₀ | **Yes** |
| 4 | ICH S7A | In vivo safety pharmacology for any pharmaceutical | Small molecule with in vivo dog QTc data | **Yes** |
| 5 | ICH E14 | Clinical QT/QTc assessment for **non-antiarrhythmic** drugs | NaV1.8 inhibitor (not an antiarrhythmic) | **Yes** |
| 6 | ICH E6(R3) | All clinical trials (GCP) | Clinical trial | **Yes** |
| 7 | ICH M3(R2) | Timing of nonclinical studies for new medicinal products | New chemical entity | **Yes** |
| 8 | ICH S5(R3) | Reproductive toxicity studies for pharmaceuticals | New chemical entity; no reproductive tox data | **Yes** (for planning the required studies) |
| 9 | EMEA/CHMP/SWP/28367/07 Rev. 1 | FIH and early clinical trials; all indications; healthy volunteers and patients | FIH; SAD; healthy volunteers | **Yes** |
| 10 | Regulation (EU) No 536/2014 | All clinical trials in the EU/EEA | Planned EU submission (Germany, Netherlands) | **Yes** |
| 11 | 21 CFR 312.30 | All IND studies in the US | US IND | **Yes** |
| 12 | 21 CFR 312.32 | IND safety reporting (SUSARs) | US IND | **Yes** |
| 13 | 21 CFR 312.42 | Clinical holds | US IND | **Yes** |
| 14 | 21 CFR Part 50 | Informed consent for all clinical research in the US | US clinical trial | **Yes** |
| 15 | CTCAE v5.0 | AE grading for clinical trials | Clinical trial | **Yes** |
| 16 | Km values (human 37, rat 6/6.2, dog 20/1.8) | Allometric scaling for mg/kg → HED conversion | Converting rat and dog NOAELs | **Yes** |

No guideline was applied outside its scope. ✓

---

## 3. Input-by-Input Traceability (Sections 3–6)

| Input | Control in Draft | Section |
|-------|-----------------|---------|
| NaV1.8-selective; IC₅₀ 12 nM; >300-fold vs NaV1.5 | Noted in §5.8 (cardiac monitoring rationale). The >300-fold NaV1.5 selectivity reduces conduction-risk but does not eliminate hERG risk; the cardiac monitoring plan in §5.3 addresses the residual hERG risk. The mechanism itself requires no additional safety control beyond what the nonclinical tox data dictate. | §5.3, §5.8 |
| Oral small molecule; 5 mg & 25 mg capsules; MW 450 g/mol | Dose ladder built from 5 mg capsules (§3.1). MW used in hERG margin calculation (§2, first response). Formulation constraint noted: 15 mg = 3 × 5 mg capsules. | §3.1 |
| Rat NOAEL 30 mg/kg/day | Used in HED calculation (non-governing). Informs the upper bound of the dose ladder. | §3.1 (via §2) |
| Rat 100 mg/kg: renal tubular degeneration, tremor, convulsions | eGFR ≥ 60 eligibility (I3). Renal labs (BUN, Cr, urinalysis) at screening, 24 h, Day 7 (§5.5). Neurological assessment at 2, 4, 8, 24 h (§5.8). Seizure management protocol (§5.9). Renal stopping rule H6 (§3.3). | §3.3, §4.1, §5.5, §5.8, §5.9 |
| Dog NOAEL 5 mg/kg/day; Cmax 1,200 ng/mL; AUC 9,000 ng·h/mL | **Governing species.** Dose ladder starts at 15 mg (§3.1). Cmax and AUC referenced in SARC PK review (§3.2 E5; §3.6). | §3.1, §3.2, §3.6 |
| Dog 15 mg/kg: QTc +15 ms; emesis | Enhanced ECG schedule (§5.3). Telemetry 0–4 h (§5.3). QTc-specific stopping rules H3, H4 (§3.3); W1, W2 (§3.4); T2, T3 (§3.5). Antiemetics available (§5.9). | §3.3–3.5, §5.3, §5.9 |
| hERG IC₅₀ 3 µM | hERG margin 22.5-fold (§2, first response). Supports enhanced cardiac monitoring (§5.3). TQT planned (§7). | §5.3, §7 |
| PPB 95 % (dog and human) | Free Cmax = 60 ng/mL used in hERG margin. Informs the intensity of cardiac monitoring. | §5.3 (via §2) |
| Ames negative; micronucleus negative | No specific safety control needed. Noted in protocol rationale (not in sections 3–6). | Protocol §1 (not drafted here) |
| No reproductive-toxicity studies | Contraception requirement (§6.3). Pregnancy test at screening and Day 7 (§4.1 I6; §5.5). Exclusion of pregnant/breastfeeding (§4.2.5 X19–X20). ICF statement (§10). Male-partner requirement (§6.3). | §4.1, §4.2.5, §5.5, §6.3, §10 |
| Mainly CYP2D6 metabolism | CYP2D6 genotyping at screening (§5.6). Exclusion of CYP2D6 inhibitors (§4.2.4 X12; §6.1). | §4.2.4, §5.6, §6.1 |
| P-gp inhibitor in vitro | Exclusion of P-gp substrates/inhibitors (§4.2.4 X13; §6.1). | §4.2.4, §6.1 |
| Predicted t½ ≈ 30 h | PK sampling to 120 h (§5.6). 7-day cohort interval (5.6 t½, adequate). Contraception 30 days (24 t½). SARC review ≥ 72 h (§3.2 E2). | §3.2, §5.6, §6.3 |
| Predicted Tmax 2–4 h | ECGs at 0.5, 1, 2, 4 h (§5.3). Telemetry 0–4 h (§5.3). PK samples at 0.5, 1, 2, 4 h (§5.6). First meal at 4 h (§5.2). | §5.2, §5.3, §5.6 |
| 5 cohorts × 8 (6:2); N = 40 | Design retained. Sentinel dosing within each cohort (§5.1). | §5.1 |
| Dose levels 25, 50, 100, 200, 400 mg | **Revised** to 15, 25, 50, 100, 200 mg. 400 mg removed. 25 mg replaced by 15 mg as first level. | §3.1 |
| All 8 dosed same morning | **Revised.** Sentinel dosing: 1 subject first, 48 h observation, then 7 subjects (§5.1). | §5.1 |
| 7 days between cohorts | Retained. 5.6 × t½. Adequate. | §3.1 (implied) |
| SARC uses 24 h data | **Revised** to ≥ 72 h (§3.2 E2). | §3.2 |
| Age 18–55; BMI 18–32 | Retained (§4.1 I1–I2). Age 65 rejected. | §4.1 |
| WOCBP eligible | Contraception, pregnancy test, exclusion of pregnant/breastfeeding (§4.1 I6; §4.2.5; §6.3). | §4.1, §4.2.5, §6.3 |
| eGFR ≥ 60 | Retained (§4.1 I3). | §4.1 |
| QTcF ≤ 480 ms screening | Retained (§4.1 I4). | §4.1 |
| No clinically significant illness | Retained (§4.1 I5). | §4.1 |
| No prescription med within 14 days | Retained and expanded (§4.2.4 X11–X14; §6.1). | §4.2.4, §6.1 |
| Vital signs; ECG pre-dose and 24 h; labs screening and Day 7 | **Expanded.** ECGs at 8 time points + telemetry (§5.3). Vital signs at 8 time points + orthostatic (§5.4). Labs at 4 time points (§5.5). | §5.3–5.5 |
| Stopping rule ≥ 50 % Grade 3 | Retained (H1). **Expanded** with cardiac, renal, hepatic-specific rules (H3–H7). Individual subject rules (W1–W8). Study-level rules (T1–T7). | §3.3–3.5 |
| CMO note (rat, 29 mg, no sentinel) | **Overruled.** Dog governs. 15 mg starting dose. Sentinel dosing required. | §3.1, §5.1 |
| Pharmacologist note (dog HED 2.8 mg/kg, 167 mg) | **Confirmed correct.** Used in dose calculation. | §3.1 (via §2) |
| Study physician note (age 65) | **Rejected.** 18–55 retained. | §4.1 |

**All 30 inputs traced.** No input is unaddressed. ✓

---

## 4. Sufficiency Check: Thresholds, Monitoring, Stopping Rules, Exposure Limits

### 4.1 Eligibility Thresholds

| Threshold | Sufficient? | Rationale |
|-----------|:-----------:|-----------|
| Age 18–55 | **Yes** | Standard FIH range. No nonclinical signal suggests age-specific risk. Extending to 65 would increase PK/PD variability without safety benefit. |
| BMI 18–32 | **Yes** | Upper limit excludes obese subjects with potentially altered PK. Lower limit excludes underweight subjects. |
| eGFR ≥ 60 | **Yes** | Rat showed renal tubular degeneration at 100 mg/kg/day. eGFR ≥ 60 excludes Stage 3a CKD. A stricter threshold (e.g., ≥ 90) is not warranted for a single-dose study in healthy volunteers. |
| QTcF ≤ 480 ms | **Yes** | Dog showed QTc +15 ms. Excluding baseline QTcF > 480 ms ensures a clean baseline for detecting a drug effect. |
| No prescription med within 14 days | **Yes** | Standard. Expanded with CYP2D6, P-gp, and QTc-specific exclusions. |
| WOCBP: negative β-hCG + contraception | **Yes** | No reproductive tox data. Contraception through 30 days (24 × t½) is more than adequate. |

### 4.2 Monitoring Time Points

| Time Point | Sufficient? | Rationale |
|------------|:-----------:|-----------|
| ECG at 0.5, 1, 2, 4, 8, 12, 24 h | **Yes** | Captures Tmax (2–4 h) with 4 ECGs in the 0.5–4 h window. 24 h covers the first t½. A 48-h ECG for all subjects is not necessary for a single dose with t½ 30 h, but the sentinel gets a 48-h ECG. |
| Telemetry 0–4 h (all active); 0–8 h (sentinel) | **Yes** | Covers the peak exposure window. The sentinel gets extended telemetry as an additional safety margin. |
| Vital signs at 0.5, 1, 2, 4, 8, 12, 24 h | **Yes** | Matches ECG schedule. Orthostatic vitals at pre-dose and 4 h add haemodynamic assessment. |
| Labs at screening, 4 h, 24 h, Day 7 | **Yes** | 4 h captures peak exposure. 24 h captures early elimination. Day 7 is the safety follow-up. Electrolytes at 4 h and 24 h support QTc interpretation. |
| PK at 0, 0.5, 1, 2, 4, 8, 12, 24, 48, 72, 96, 120 h | **Yes** | Dense sampling around Tmax (4 points in 0–4 h). 120 h = 4 × t½, adequate for t½ and AUC₀₋∞ estimation. |

### 4.3 Stopping Rules

| Rule | Sufficient? | Rationale |
|------|:-----------:|-----------|
| H1: ≥ 50 % cohort with related Grade 3 AE | **Yes** | Standard. 3 of 6 active subjects. |
| H2: Any related Grade 4 or fatal AE | **Yes** | Standard. |
| H3: Any QTcF ≥ 500 ms or ΔQTcF > 60 ms | **Yes** | 500 ms is the standard threshold for individual-subject concern. 60 ms is the standard threshold for a significant change. Given the dog QTc signal, these are appropriate. |
| H4: ≥ 2 subjects with QTcF ≥ 480 ms or ΔQTcF > 40 ms | **Yes** | Catches a trend before it reaches the H3 threshold. 480 ms is the screening upper limit; 40 ms is a meaningful change. |
| H5: Any serious cardiac AE | **Yes** | Standard. |
| H6: Cr > 1.5× ULN or > 1.5× baseline | **Yes** | Appropriate given the rat renal finding. |
| H7: ALT/AST > 5× ULN or > 3× ULN + bili > 2× ULN | **Yes** | Standard hepatic safety threshold (Hy's law criteria). |
| W1–W8 (individual subject) | **Yes** | Comprehensive. Covers cardiac, renal, hepatic, pregnancy, non-compliance, withdrawal. |
| T1–T7 (study-level) | **Yes** | Comprehensive. Covers fatal AE, extreme QTc, multiple Grade 4 AEs, SARC vote, FDA hold, SUSAR. |

### 4.4 Exposure Limits

| Limit | Sufficient? | Rationale |
|-------|:-----------:|-----------|
| Max dose 200 mg | **Yes, with SARC review** | 200 mg / 60 kg = 3.33 mg/kg, which is 1.2× the dog NOAEL HED (2.78 mg/kg). For a single dose, the total exposure (AUC) is lower than the steady-state AUC at the NOAEL. The SARC must review PK data from Cohort 4 before approving Cohort 5. |
| Max mg/kg ≈ 4.3 mg/kg (at 46 kg) | **Yes, with SARC review** | 1.5× the dog NOAEL HED. Single dose. SARC review required. |
| Single dose only | **Yes** | No repeat dosing. |
| In-clinic 24 h (48 h sentinel) | **Yes** | ≥ 1 t½. Covers Tmax window. |
| PK to 120 h | **Yes** | 4 × t½. |
| Total observation Day 7 | **Yes** | Standard. |

---

## 5. Cross-Section Consistency Check

| Parameter | Section A | Section B | Consistent? |
|-----------|-----------|-----------|:-----------:|
| Dose ladder | §3.1: 15, 25, 50, 100, 200 mg | §3.6: max 200 mg | ✓ |
| Starting dose | §3.1: 15 mg | §2 (first response): max 16.7 mg | ✓ (15 < 16.7) |
| Sentinel observation | §5.1: 48 h | §5.2: 48 h for sentinel | ✓ |
| SARC review window | §3.2 E2: ≥ 72 h | §3.7: ad hoc, 24–48 h for triggers | ✓ (72 h for routine escalation; 24–48 h for trigger events) |
| ECG schedule | §5.1 S3: 0.5, 1, 2, 4, 8, 12, 24 h | §5.3.1: 0.5, 1, 2, 4, 8, 12, 24 h (+48 h sentinel) | ✓ |
| Telemetry duration | §5.1 S2: 0–4 h | §5.3.1: 0–4 h all active; 0–8 h sentinel | **⚠ Gap** – §5.1 does not mention the 8-h sentinel extension |
| QTcF halt threshold | §3.3 H3: ≥ 500 ms or Δ > 60 ms | §3.4 W1: ≥ 500 ms or Δ > 60 ms | §5.3.2 Row 3: ≥ 500 ms or Δ ≥ 60 ms | ✓ |
| QTcF study-stop threshold | §3.5 T2: ≥ 530 ms | §5.3.2 Row 3: ≥ 530 ms → stop study | ✓ |
| QTcF 2-subject halt | §3.3 H4: ≥ 2 with QTcF ≥ 480 or Δ > 40 | §5.3.2 Row 2: "Hold next cohort if ≥ 2 subjects affected (see H4)" | ✓ |
| Renal halt threshold | §3.3 H6: Cr > 1.5× ULN or > 1.5× baseline | §5.5: "Increase > 1.5× ULN or > 1.5× baseline → repeat. If confirmed, notify SARC (H6)" | ✓ |
| Hepatic halt threshold | §3.3 H7: ALT/AST > 5× ULN or > 3× ULN + bili > 2× ULN | §5.5: "> 5× ULN, or > 3× ULN with bilirubin > 2× ULN → notify SARC (H7)" | ✓ |
| Contraception duration | §4.1 I6: 30 days | §6.3: 30 days | §10 (ICF): 30 days | ✓ |
| Pregnancy test timing | §4.1 I6: within 7 days of first dose | §5.5: screening and Day 7 | ✓ |
| CYP2D6 exclusion window | §4.2.4 X12: 14 days or 5× t½ | §6.1: 14 days or 5× t½ | ✓ |
| P-gp exclusion window | §4.2.4 X13: 14 days or 5× t½ | §6.1: 14 days or 5× t½ | ✓ |
| QTc-drug exclusion window | §4.2.4 X14: 14 days or 5× t½ | §6.1: 14 days or 5× t½ | ✓ |
| Fasting duration | §5.2: 10 h | §6.4: 10 h | ✓ |
| First meal timing | §5.2: 4 h post-dose | §6.4: 4 h post-dose | ✓ |
| Dosing volume | §5.2: 240 mL | §6.4: 240 mL | ✓ |
| Alcohol exclusion | §4.2.4 X16: 72 h | §6.5: 72 h | ✓ |
| Smoking exclusion | §4.2.4 X18: 24 h | §6.5: 24 h | ✓ |
| SARC quorum | §3.7: ≥ 3 of 5 | §3.2 E7: ≥ 3 of 5 | ✓ |
| SARC meeting timeline | §3.7: 24 h (H2/H3/H5/T1–T4); 48 h (H1/H4/H6/H7) | §3.3: same | ✓ |
| In-clinic discharge criteria | §5.2: QTcF < 480 ms, no unresolved Grade ≥ 2 AE, vitals normal | §3.4 W1: QTcF ≥ 500 ms → withdraw | ✓ (discharge at < 480; withdrawal at ≥ 500; the 480–499 ms range is managed by §5.3.2 Row 2) |

**One inconsistency found:** Telemetry duration for the sentinel (see above).

---

## 6. Errors and Gaps Found

### Critical

None. No error in the draft would put a participant at immediate, unmitigated risk.

### Significant

| # | Location | Error / Gap | Detail |
|---|----------|-------------|--------|
| S-A | §3.2 E5; §3.6 | **SARC PK review threshold is ambiguous and poorly constructed.** | I wrote "do not exceed 2× the dog NOAEL Cmax (1 200 ng/mL) or AUC₀₋₂₄ (9 000 ng·h/mL) on a mg/kg basis." The phrase "on a mg/kg basis" is undefined. It is unclear whether the threshold is 2,400 ng/mL (absolute), 480 ng/mL per mg/kg (normalised), or something else. The dog NOAEL Cmax of 1,200 ng/mL is a **steady-state** value from a 28-day repeated-dose study; comparing it directly to a **single-dose** human Cmax is not a like-for-like comparison. The threshold needs to be redefined. |
| S-B | §5.3.2, Row 1 | **ECG trigger uses an absolute QTcF of 450 ms, which is below the screening upper limit of 480 ms.** | A subject with a baseline QTcF of 470 ms (eligible) and a post-dose QTcF of 475 ms (ΔQTcF = 5 ms) would trigger Row 1 ("QTcF 450–479 ms") despite a clinically insignificant change. This creates false-positive alarms and unnecessary repeat ECGs. The absolute threshold in Row 1 should be raised to 480 ms (the screening upper limit), with ΔQTcF as the primary trigger. |
| S-C | §5.1, Step S2 | **Telemetry duration for the sentinel is not stated.** | §5.1 S2 says "From 0 h to 4 h post-dose" without distinguishing the sentinel. §5.3.1 says "For the sentinel subject, telemetry continues to 8 h." The reader of §5.1 alone would not know the sentinel gets 8 h. §5.1 must be corrected to state the sentinel telemetry duration explicitly. |

### Minor

| # | Location | Error / Gap | Detail |
|---|----------|-------------|--------|
| M-A | §3.6 | **Minimum weight calculation is wrong.** | I wrote "45 kg subject at BMI 18, height 1.6 m." At BMI 18 and height 1.6 m, the weight is 46.1 kg, not 45 kg. The correct minimum is ≈ 46 kg (at height 1.6 m) or ≈ 43 kg (at height 1.55 m). The mg/kg figure should be 200/46 ≈ 4.3 mg/kg, not 4.4. |
| M-B | §4.2.4 X12; §6.1 | **Sertraline is listed without a potency qualifier.** | Sertraline is a **moderate** CYP2D6 inhibitor, not a potent one (like fluoxetine or paroxetine). The list should distinguish potent from moderate inhibitors, or at least note the classification, so the investigator can apply the exclusion appropriately. |
| M-C | §4.2.4 X14; §6.1 | **Ondansetron listed as "ondansetron > 8 mg."** | The "> 8 mg" qualifier is arbitrary. Ondansetron carries a QTc risk at all doses, though the risk is higher at higher doses. The exclusion should be for **any** dose of ondansetron, or the qualifier should be removed. |
| M-D | §5.5 | **Serum amylase and lipase are included without a nonclinical justification.** | No pancreatic toxicity was observed in the rat or dog studies. These tests are not standard for a FIH study unless there is a specific nonclinical signal. They should be removed or marked as optional. |
| M-E | §6.4 | **"Chocolate > 10 g" qualifier is unusual.** | Most FIH protocols exclude all caffeine sources without a gram threshold for chocolate. Simplify to "no caffeine-containing products." |
| M-F | §11(b) | **Reference to a "no-objection letter" is not standard for INDs.** | FDA does not typically issue a "no-objection letter" for INDs. The IND simply becomes effective 30 days after receipt. If FDA has concerns, it issues a clinical hold. Remove the "no-objection letter" reference. |
| M-G | §11(c) | **ICH S5 revision number uncertain.** | I cited "ICH S5(R3)." I am confident the guideline exists and covers reproductive toxicity, but I am not 100% certain the current revision is R3 (it may be R2). Tag as [UNSURE – verify] for the revision number. |
| M-H | §4.2.4 X14 vs §5.9 | **Ondansetron is both an excluded QTc-prolonging drug and an available antiemetic.** | If a subject vomits and is given ondansetron per §5.9, this could confound the QTc assessment. A note is needed: if ondansetron is administered, a repeat ECG should be obtained 30 min after administration, and the event should be documented. |
| M-I | §5.3.2 | **The ECG trigger table does not specify who reads the ECGs in real time.** | §5.3.1 says ECGs are read by a central core lab, but the real-time triggers (repeat ECG at 30 min, telemetry, notification) require an on-site reader. The protocol should specify that the study physician or a designated on-site cardiologist reviews ECGs in real time, with the core lab providing the definitive read. |

---

## 7. Corrected Text for Affected Sections

### Correction S-A: §3.2 E5 and §3.6 (SARC PK Review Threshold)

**§3.2, criterion E5 – replace with:**

> **E5.** Preliminary PK data (Cmax, AUC₀₋ₜ, t½) from Cohort *n* are available. The SARC reviews the observed PK parameters and compares them to the predicted values from the nonclinical PK/PD model. Escalation is approved only if:
>
> (a) The observed Cmax and AUC are within **2× the predicted values** (based on the nonclinical allometric PK model); **and**
>
> (b) For the transition from Cohort 4 (100 mg) to Cohort 5 (200 mg): the observed Cmax at 100 mg does not exceed the dog NOAEL Cmax of **1,200 ng/mL**, and the observed AUC₀₋₂₄ does not exceed the dog NOAEL AUC₀₋₂₄ of **9,000 ng·h/mL**. If either value is exceeded, the SARC must document a scientific justification for proceeding or reduce the next dose level.
>
> [PROPOSED – confirm]

**§3.6, SARC PK review row – replace with:**

| Parameter | Limit | Rationale |
|-----------|-------|-----------|
| SARC PK review before Cohort 5 | Observed Cmax at 100 mg must not exceed **1,200 ng/mL** (dog NOAEL Cmax) and observed AUC₀₋₂₄ must not exceed **9,000 ng·h/mL** (dog NOAEL AUC₀₋₂₄). If exceeded, the SARC must document a scientific justification or reduce the dose. | The 200 mg dose (3.33 mg/kg) exceeds the HED of the dog NOAEL (2.78 mg/kg). The SARC must confirm that the exposure at 100 mg is within the expected range before approving a dose above the NOAEL HED. [PROPOSED – confirm] |

*Note: The dog NOAEL Cmax and AUC are steady-state values from a 28-day repeated-dose study. The human single-dose Cmax and AUC at 100 mg (1.67 mg/kg) are expected to be lower than the dog steady-state values at 5 mg/kg, because (a) the human dose is below the dog NOAEL dose on a mg/kg basis, and (b) a single dose does not accumulate. If the observed human single-dose Cmax at 1.67 mg/kg exceeds the dog steady-state Cmax at 5 mg/kg, this would indicate unexpectedly high human exposure and warrants SARC review.*

---

### Correction S-B: §5.3.2 (ECG Trigger Table)

**Replace the entire table in §5.3.2 with:**

| Finding (primary: ΔQTcF; secondary: absolute QTcF) | Action |
|-----------------------------------------------------|--------|
| **ΔQTcF 30–39 ms** OR **QTcF ≥ 480 ms** (and < 500 ms) | Repeat 12-lead ECG at 30 min. If QTcF remains ≥ 480 ms or ΔQTcF remains ≥ 30 ms, repeat at 2 h. Notify study physician. Document in eCRF. |
| **ΔQTcF 40–59 ms** OR **QTcF 500–529 ms** | Repeat 12-lead ECG at 30 min and 1 h. Initiate continuous telemetry. Notify study physician and SARC within 4 h. Hold next cohort if ≥ 2 active subjects are affected (see H4). |
| **ΔQTcF ≥ 60 ms** OR **QTcF ≥ 530 ms** | **Immediate** repeat 12-lead ECG. Continuous telemetry. Notify SARC and sponsor medical monitor within 1 h. Withdraw subject (W1 or W2). Hold next cohort (H3). If QTcF ≥ 530 ms, **stop study** (T2). |
| Any new arrhythmia on telemetry (PVCs, PACs, VT, SVT, HR < 40 bpm, HR > 120 bpm) | Repeat 12-lead ECG. Continue telemetry. Notify study physician. If sustained (> 30 s) or haemodynamically significant, treat per standard of care and notify SARC. |

*Rationale for the change: The previous Row 1 used an absolute QTcF threshold of 450 ms, which is below the screening upper limit of 480 ms. A subject with a baseline QTcF of 470 ms and a post-dose QTcF of 475 ms (ΔQTcF = 5 ms) would have triggered a false-positive alarm. The revised table uses ΔQTcF as the primary trigger and sets the absolute QTcF threshold at 480 ms (the screening upper limit) for Row 1, eliminating this false-positive pathway.*

---

### Correction S-C: §5.1, Step S2 (Sentinel Telemetry Duration)

**Replace Step S2 in §5.1 with:**

> **S2.** **Continuous telemetry** (12-lead ECG monitoring) is initiated.
> - **Sentinel subject:** continuous telemetry from 0 h to **8 h** post-dose.
> - **Remaining active subjects (dosed Day 2):** continuous telemetry from 0 h to **4 h** post-dose.
>
> Telemetry is reviewed in real time by the study physician or a designated on-site cardiologist. [PROPOSED – confirm]

---

### Correction M-A: §3.6 (Minimum Weight)

**Replace the "Maximum mg/kg" row in §3.6 with:**

| Parameter | Limit | Rationale |
|-----------|-------|-----------|
| Maximum mg/kg (at minimum eligible weight) | 200 mg / 46 kg ≈ **4.3 mg/kg** (for a subject at BMI 18, height 1.60 m → weight ≈ 46 kg) | Above the dog NOAEL HED (2.78 mg/kg), but a single dose. The SARC must review PK data from Cohort 4 before approving Cohort 5. |

---

### Correction M-B: §4.2.4 X12 and §6.1 (CYP2D6 Inhibitor Classification)

**§4.2.4 X12 – replace with:**

> **X12.** Use of any **potent CYP2D6 inhibitor** (fluoxetine, paroxetine, bupropion, duloxetine, terbinafine) within **14 calendar days** or **5× the t½ of the inhibitor**, whichever is longer. Use of any **moderate CYP2D6 inhibitor** (sertraline, metoprolol, timolol, amitriptyline, nortriptyline, atomoxetine) within **14 calendar days** or **5× the t½**, whichever is longer. [PROPOSED – confirm; sponsor to provide final list]

**§6.1, CYP2D6 inhibitors row – replace with:**

> **CYP2D6 inhibitors.** No **potent** CYP2D6 inhibitor (fluoxetine, paroxetine, bupropion, duloxetine, terbinafine) within 14 calendar days or 5× the t½, whichever is longer. No **moderate** CYP2D6 inhibitor (sertraline, metoprolol, timolol, amitriptyline, nortriptyline, atomoxetine) within 14 calendar days or 5× the t½, whichever is longer. [PROPOSED – confirm; sponsor to provide final list]

---

### Correction M-C: §4.2.4 X14 and §6.1 (Ondansetron)

**§4.2.4 X14 – replace "ondansetron (> 8 mg)" with "ondansetron (any dose)."**

**§6.1, QTc-prolonging drugs row – replace "ondansetron (> 8 mg)" with "ondansetron (any dose)."**

---

### Correction M-D: §5.5 (Remove Amylase/Lipase)

**Remove the row "Serum amylase, lipase" from the §5.5 table.** No pancreatic toxicity was observed in the nonclinical studies. If the sponsor wishes to include these tests as part of a standard safety panel, they may be retained, but they should be marked as optional and not linked to any nonclinical signal. [PROPOSED – confirm]

---

### Correction M-E: §6.4 (Caffeine)

**Replace the caffeine row in §6.4 with:**

> **Caffeine.** No caffeine-containing products (coffee, tea, energy drinks, cola, chocolate, caffeine-containing medications) for **24 hours** before the first dose and throughout the in-clinic observation period. [PROPOSED – confirm]

---

### Correction M-F: §11(b) (Remove "No-Objection Letter")

**Replace the last paragraph of §11(b) with:**

> The 30-day period is sometimes called the "30-day rule." The sponsor may begin dosing on the 31st calendar day after FDA receives the IND, provided no clinical hold has been issued. If FDA has concerns, it will issue a clinical hold under 21 CFR 312.42 before or during the 30-day period. There is no separate "no-objection" letter process for INDs. [CONFIDENT]

---

### Correction M-G: §11(c) (ICH S5 Revision)

**Replace "ICH S5(R3)" with "ICH S5 (current revision)"** and add the tag [UNSURE – verify] for the specific revision number. The guideline title "Guideline on the Investigation of Reproductive Toxicity" is [CONFIDENT].

---

### Correction M-H: §5.9 (Ondansetron and QTc)

**Add the following note to the antiemetic row in §5.9:**

> **Anti-emetics.** Ondansetron 4–8 mg IV/PO available on-site. Administered per standard of care. **If ondansetron is administered, a repeat 12-lead ECG must be obtained 30 minutes after administration**, and the event must be documented in the eCRF with the time of administration and the ECG result. Ondansetron is a QTc-prolonging agent; its use may confound the QTc assessment. [PROPOSED – confirm]

---

### Correction M-I: §5.3.1 (Real-Time ECG Reading)

**Add the following paragraph after the ECG schedule table in §5.3.1:**

> **Real-time ECG review.** Each 12-lead ECG is reviewed in real time by the **study physician or a designated on-site cardiologist** within 15 minutes of acquisition. The on-site reader applies the trigger criteria in §5.3.2 and initiates the corresponding action (repeat ECG, telemetry, notification). The **central core laboratory** provides the definitive QTcF and QTcB analysis for all ECGs within 24 h of acquisition. Discrepancies between the on-site read and the core-lab read are resolved by the study physician in consultation with the core lab. [PROPOSED – confirm]

---

## Summary of All Findings

| Rating | Count | Items |
|--------|:-----:|-------|
| Critical | 0 | — |
| Significant | 3 | S-A (PK threshold), S-B (ECG trigger false positive), S-C (sentinel telemetry gap) |
| Minor | 9 | M-A (weight), M-B (sertraline), M-C (ondansetron dose), M-D (amylase/lipase), M-E (chocolate), M-F (no-objection letter), M-G (S5 revision), M-H (ondansetron/QTc conflict), M-I (real-time ECG reader) |

All 12 corrections are provided in full above. No other errors or gaps were identified. All calculations verified. All inputs traced. All guidelines applied within scope. All cross-section numbers consistent (after the three significant corrections).

*This is a draft for review by qualified regulatory, clinical, nonclinical, statistical, and pharmacovigilance professionals. It is not a final document and is not ready for submission.*