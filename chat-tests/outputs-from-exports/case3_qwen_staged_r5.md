

# Independent Check of All Prior Output

## 1. Recalculation of Every Number

### 1.1 Elimination rate constant

| Step | Calculation | Result |
|---|---|---|
| Input | t½ = 36 h (SAD data) | |
| Formula | k_el = ln 2 / t½ | |
| Compute | 0.6931 / 36 h | **0.01925 h⁻¹** |

✓ Matches prior output.

### 1.2 Accumulation ratio

| Step | Calculation | Result |
|---|---|---|
| Input | k_el = 0.01925 h⁻¹; τ = 24 h (once daily) | |
| k_el × τ | 0.01925 h⁻¹ × 24 h | 0.4621 (dimensionless) |
| e^(−k_el·τ) | e^(−0.4621) | 0.6300 |
| 1 − e^(−k_el·τ) | 1 − 0.6300 | 0.3700 |
| R_acc = 1 / 0.3700 | | **2.70** |

✓ Matches prior output.

### 1.3 Time to steady state

| Step | Calculation | Result |
|---|---|---|
| 4 × t½ | 4 × 36 h | 144 h = **6.0 days** |
| 5 × t½ | 5 × 36 h | 180 h = **7.5 days** |

✓ Matches prior output.

### 1.4 HED – Rat

| Step | Calculation | Result |
|---|---|---|
| Input | NOAEL = 20 mg/kg/d; Km_rat = 6; Km_human = 37 | |
| Km ratio | 6 / 37 | 0.1622 |
| HED | 20 mg/kg × 0.1622 | **3.24 mg/kg** |
| 60-kg adult | 3.24 mg/kg × 60 kg | **194.6 mg/d** |

✓ Matches prior output.

### 1.5 HED – Dog

| Step | Calculation | Result |
|---|---|---|
| Input | NOAEL = 3 mg/kg/d; Km_dog = 20; Km_human = 37 | |
| Km ratio | 20 / 37 | 0.5405 |
| HED | 3 mg/kg × 0.5405 | **1.62 mg/kg** |
| 60-kg adult | 1.62 mg/kg × 60 kg | **97.3 mg/d** |

✓ Matches prior output.

### 1.6 CMO's calculation (verification of the error)

| Step | CMO's method | Correct method |
|---|---|---|
| Divisor used | 1.8 (dog body weight, kg) | Km ratio 20/37 = 0.5405 |
| Result | 3 / 1.8 = 1.667 mg/kg | 3 × 0.5405 = 1.622 mg/kg |
| × 60 kg | 100 mg | 97.3 mg |

The CMO's final number (100 mg) is close to the correct value (97.3 mg) but is derived by an incorrect method. The critical error is the **interpretation** (100 mg "at the NOAEL"), not the arithmetic. ✓ Prior output correctly identifies both errors.

### 1.7 Single-dose PK (from SAD inputs)

| Dose | C_max (ng/mL) | AUC₀₋ᵢₙf (ng·h/mL) | Source |
|---|---|---|---|
| 50 mg | 400 | 8 000 | SAD data |
| 100 mg | 800 | 16 000 | SAD data |
| 200 mg | 800 × 2 = **1 600** | 16 000 × 2 = **32 000** | Interpolated (linearity confirmed 10–300 mg) |
| 300 mg | 2 400 | 48 000 | SAD data |

Linearity check: 50→100 (2×): C_max 400→800 (2×) ✓; AUC 8 000→16 000 (2×) ✓. 100→300 (3×): C_max 800→2 400 (3×) ✓; AUC 16 000→48 000 (3×) ✓.

✓ Matches prior output.

### 1.8 Steady-state PK predictions

| Dose | C_max,ss = C_max,single × 2.70 (ng/mL) | AUC₀₋τ,ss = AUC₀₋ᵢₙf,single (ng·h/mL) |
|---|---|---|
| 50 mg | 400 × 2.70 = **1 080** | **8 000** |
| 100 mg | 800 × 2.70 = **2 160** | **16 000** |
| 200 mg | 1 600 × 2.70 = **4 320** | **32 000** |
| 75 mg (optional) | 600 × 2.70 = **1 620** | 8 000 × 1.5 = **12 000** |

AUC note: For a linear system, AUC₀₋ᵢₙf (single dose) = AUC₀₋τ (steady state) = F·D/Cl. The animal AUC₀₋₂₄ at steady state is the AUC over one 24-h dosing interval, which equals the single-dose AUC₀₋ᵢₙf. The comparison is valid. ✓

✓ Matches prior output.

### 1.9 Exposure comparison to NOAEL

| Dose | C_max,ss / Dog NOAEL C_max (1 500) | AUC₀₋τ / Dog NOAEL AUC (12 000) | C_max,ss / Rat NOAEL C_max (5 000) | AUC₀₋τ / Rat NOAEL AUC (40 000) |
|---|---|---|---|---|
| 50 mg | 1 080/1 500 = **72 %** | 8 000/12 000 = **67 %** | 1 080/5 000 = **22 %** | 8 000/40 000 = **20 %** |
| 100 mg | 2 160/1 500 = **144 %** | 16 000/12 000 = **133 %** | 2 160/5 000 = **43 %** | 16 000/40 000 = **40 %** |
| 200 mg | 4 320/1 500 = **288 %** | 32 000/12 000 = **267 %** | 4 320/5 000 = **86 %** | 32 000/40 000 = **80 %** |
| 75 mg | 1 620/1 500 = **108 %** | 12 000/12 000 = **100 %** | 1 620/5 000 = **32 %** | 12 000/40 000 = **30 %** |

✓ Matches prior output.

### 1.10 200 mg steady-state vs. SAD 300 mg single dose

| Metric | 200 mg C_max,ss | SAD 300 mg C_max | Ratio |
|---|---|---|---|
| C_max | 4 320 ng/mL | 2 400 ng/mL | **1.8×** |
| AUC | 32 000 ng·h/mL | 48 000 ng·h/mL | 0.67× |

✓ Matches prior output.

### 1.11 Contraception post-dose periods

| Parameter | Calculation | Result |
|---|---|---|
| 5 × t½ | 5 × 36 h = 180 h | 7.5 days |
| Female post-dose (proposed) | 2 × 7.5 d (conservative margin) | **14 days** |
| Male post-dose (proposed) | 1 spermatogenic cycle (64–74 d) + margin | **90 days** |

✓ Matches prior output.

### 1.12 Cohort timing – half-lives elapsed

| Parameter | Calculation | Result |
|---|---|---|
| 7 days in hours | 7 × 24 h | 168 h |
| Half-lives in 7 days | 168 h / 36 h | **4.67 t½** |

**ERROR FOUND.** In §3.2.1 I wrote "7 days (≈ 1.9 t½)." The correct value is **≈ 4.7 t½**. The number 1.9 is arithmetically wrong. The conclusion (7 days is sufficient) is unaffected – 4.7 t½ means > 95 % of the drug is eliminated, which is even more strongly supportive than 1.9 t½ would have been.

### 1.13 Day 1 total blood volume (estimate)

| Component | Volume |
|---|---|
| 16 PK samples × 4 mL | 64 mL |
| Safety labs (CBC, chemistry, hepatic, UA) | ≈ 15 mL |
| **Total Day 1** | **≈ 79 mL** |

The 40 mL/week guideline for healthy volunteers [VERIFY] is exceeded on Day 1 alone. I flagged this as [PLACEHOLDER] but did not explicitly state the concern. See Error E5 below.

---

## 2. Scope Check for Every Rule / Guideline / Reference Applied

| # | Rule / Guideline | Stated scope | This study | Inside scope? |
|---|---|---|---|---|
| 1 | FDA 2005 guidance – Km values, HED formula | Allometric scaling for small molecules; HED formula is a general tool. The **starting-dose** rule (HED ÷ 10) applies to the **first-in-human** dose in healthy volunteers. | Phase 1 **MAD** (second study); SAD already complete. The HED formula is used here for **exposure comparison**, not for calculating a starting dose. | **Partially.** The Km values and HED formula are appropriate for any cross-species exposure comparison. The "divide by 10" starting-dose rule is **not** applied (correctly – the SAD is done). The HED is used as a cross-check alongside the direct C_max/AUC comparison. ✓ |
| 2 | ICH S9 – oncology starting dose (1/10 STD10 rodents; 1/6 HNSTD non-rodents) | **Patients with advanced cancer only.** | Healthy volunteers, metabolic liver disease. | **No.** Correctly noted as not applicable. ✓ |
| 3 | 21 CFR 312.32 – 7-day / 15-day SUSAR reporting | Any study under a US IND. | Under an existing US IND. | **Yes.** ✓ |
| 4 | 21 CFR 312.33 – 60-day annual report | Any study under a US IND. | Under an existing US IND. | **Yes.** ✓ |
| 5 | 21 CFR 312.30 – Protocol amendments | Any amendment to an existing IND. | New protocol added to existing IND. | **Yes.** ✓ |
| 6 | 21 CFR 312.42 – Clinical holds | Any study under a US IND. | Under an existing US IND. | **Yes.** ✓ |
| 7 | 21 CFR Part 50 – Informed consent | Any clinical investigation in the US. | US Phase 1. | **Yes.** ✓ |
| 8 | 21 CFR Part 56 – IRBs | Any clinical investigation in the US. | US Phase 1. | **Yes.** ✓ |
| 9 | ICH E6(R3) – GCP | All clinical trials. | Phase 1 MAD. | **Yes.** ✓ |
| 10 | ICH S7B – Nonclinical safety pharmacology (hERG) | Nonclinical cardiac safety for any small molecule. Informs clinical ECG monitoring. | Small molecule; ECG monitoring in protocol. | **Yes** (for the ECG monitoring design). ✓ |
| 11 | CTCAE v5.0 – AE grading | Standard AE grading. | Used in stopping rules. | **Yes.** ✓ |
| 12 | ICH M3(R2) – Nonclinical duration vs. clinical duration | All pharmaceuticals, all clinical trials. | Phase 1 MAD, small molecule. | **Yes.** ✓ |
| 13 | FDA DILI guidance (2009) | DILI assessment, preclinical and clinical. | Known hepatic signal (rat NOAEL, SAD ALT). | **Yes.** ✓ |
| 14 | ICH E8(R1) – General clinical study considerations | All clinical studies. | Phase 1 MAD. | **Yes.** ✓ |
| 15 | Fridericia correction (QTcF = QT/RR^0.33) | Standard QTc correction. | ECG monitoring. | **Yes.** ✓ |
| 16 | Human spermatogenic cycle ≈ 64–74 days | General reproductive biology. | Male contraception duration. | **Yes.** [VERIFY – confirm range in a peer-reviewed source] |
| 17 | 40 mL/week blood volume limit | Healthy volunteer studies. | Healthy volunteers. | **Yes.** [VERIFY – confirm exact source: ICH E6(R2) §4.8.12 or FDA guidance] |

**No scope violations found.** All guidelines are applied within their stated scope.

---

## 3. Input-by-Input Traceability (Line by Line)

| # | Input | Control in draft | Section | Status |
|---|---|---|---|---|
| **Nonclinical** | | | | |
| 1 | Rat 13-wk: NOAEL 20 mg/kg/d; C_max 5 000; AUC 40 000; hepatocellular hypertrophy + ALT elevation; **reversible** | Tiered hepatic stopping rule; enhanced hepatic panel (ALT, AST, ALP, GGT, TBil, DBil) at 8 time points; dose selection below rat NOAEL; ICF hepatic risk statement | §4.1.1; §6.2; Task 2; §10 | ✓ |
| 2 | Dog 4-wk: NOAEL 3 mg/kg/d; C_max 1 500; AUC 12 000; testicular degeneration; **reversibility NOT assessed** | Dog governs dose selection; 4-week duration recommended; FSH/LH/testosterone monitoring in males; male contraception 90 days; ICF testicular risk statement; 6-week option requires justification | Task 2; §3.1; §6.2; §5.4.2; §10; Task 11(a) | ✓ |
| 3 | Ames negative | ICF: "genotoxicity studies are negative" | §10 | ✓ |
| 4 | In vitro micronucleus negative | ICF: "genotoxicity studies are negative" | §10 | ✓ |
| 5 | Embryo-fetal development **not done** | Negative β-hCG at screening; contraception (female 14 d, male 90 d post-dose); ICF: "we have not yet done the studies that check whether this medicine can harm a baby"; justification for WOCBP inclusion (Task 11c) | §5.1 #6; §5.4; §10; Task 11(c) | ✓ |
| **Human (SAD)** | | | | |
| 6 | Dose-proportional PK 10–300 mg | Used to interpolate 200 mg PK; supports linearity assumption for all predictions | Task 2 §2.2 | ✓ |
| 7 | t½ = 36 h | R_acc = 2.70; time to steady state 6–7.5 d; female contraception 14 d post-dose; follow-up Day 42 | Task 2; §5.4.1; §6.1 | ✓ |
| 8 | T_max = 3 h | PK sampling: dense sampling at 1.5, 2, 3, 4 h on Day 1 | §6.3.1 | ✓ |
| 9 | 50 mg: C_max 400; AUC 8 000 | Steady-state prediction: C_max,ss 1 080; AUC 8 000; 50 mg is the supported dose | Task 2 §2.2, §2.5 | ✓ |
| 10 | 100 mg: C_max 800; AUC 16 000 | Steady-state prediction: C_max,ss 2 160 (144 % of dog NOAEL); **100 mg NOT supported** | Task 2 §2.4, §2.5 | ✓ |
| 11 | 300 mg: C_max 2 400; AUC 48 000 | 200 mg C_max,ss (4 320) > 300 mg C_max (2 400); **200 mg NOT supported** | Task 2 §2.5 | ✓ |
| 12 | 300 mg: 2/6 ALT > 3× ULN, resolved | Tiered stopping rule (3×/5×/8×); cohort pause at ≥ 2/8 confirmed ALT > 3×; ICF: "2 out of 6 people had a liver blood test that went above the normal range" | §4.1.1; §4.2 #1; §10 | ✓ |
| **Product** | | | | |
| 13 | Oral small molecule, NCE | ICF: "This is a new medicine. It has not been given to many people." | §10 | ✓ |
| 14 | 25 mg and 100 mg capsules | 50 mg = 2 × 25 mg; 100 mg = 1 × 100 mg; 200 mg = 2 × 100 mg | Task 1 (M4); §10 | ⚠ See Error E3 |
| 15 | CYP3A4 substrate | Exclusion of CYP3A4 inhibitors (14 d) and inducers (28 d); grapefruit prohibition; ICF: "This medicine is broken down in your body by an enzyme called CYP3A4" | §5.2.2 #10–12; §6.6; §10 | ✓ |
| 16 | CYP3A4 inducer (PXR) | Steady-state PK (Day 28/42) to detect auto-induction; conservative R_acc used for safety; ICF: "this medicine may speed up its own breakdown" | §6.3.2; Task 2 §2.2 note; §10 | ✓ |
| **Design values** | | | | |
| 17 | 3 cohorts × 10 (8:2) | Retained; 4:1 ratio acceptable | §3.2.3 | ✓ |
| 18 | Dose levels 50, 100, 200 mg | 100 and 200 mg **not supported**; propose 50 mg only (or 50 + 75 mg) | Task 2 §2.5; §3.1 | ✓ |
| 19 | Once daily for 6 weeks | 4 weeks recommended (Option A); 6 weeks requires justification (Option B) | §3.1; Task 11(a) | ✓ |
| 20 | Cohort start 2 days after previous | 7 days proposed | §3.2.1 | ✓ (but see Error E1) |
| 21 | PK full profile Day 1 only | Added steady-state PK (Day 28/42) | §6.3.2 | ✓ |
| 22 | Eligibility: 18–55; WOCBP with hormonal contraception | Expanded: negative β-hCG; contraception 14 d (F) / 90 d (M) post-dose; male contraception requirement; ICF statements | §5.1; §5.4; §10 | ✓ |
| 23 | ALT/AST within normal limits at screening | Specified ≤ ULN; added ALP, GGT, TBil, DBil, Cr, eGFR, electrolytes, glucose, CBC, UA | §5.3 | ✓ |
| 24 | Safety: VS, ECG, labs at screening, Day 14, EOT | Expanded to 8 time points (Day 1, 7, 14, 21, 28, 42 + screening + follow-up) | §6.2 | ✓ (but see Error E2) |
| 25 | Stopping rule: ALT > 10× ULN | Replaced with tiered rule (3×/5×/8× + Hy's Law) | §4.1.1 | ✓ |
| **Team notes** | | | | |
| 26 | Clinical pharmacologist: "Accumulation is negligible" | **Corrected**: R_acc = 2.70; used in all predictions | Task 2 §2.1; Issue C1 | ✓ |
| 27 | Toxicologist: "Dog study limits dosing duration" | **Agreed**: 4-week duration recommended; 6-week requires justification | §3.1; Task 11(a) | ✓ |
| 28 | CMO: "3 ÷ 1.8 = 1.67; 100 mg at NOAEL; 50 mg twofold margin" | **Corrected**: Km ratio 20/37 (not ÷1.8); 100 mg **exceeds** NOAEL at steady state; margin is 1.4–1.5× (not 2×) | Task 2 §2.3, §2.6; Issue C2 | ✓ |
| 29 | Regulatory lead: "SUSARs to FDA within 30 days" | **Corrected**: 7 days (fatal/LT) / 15 days (other) per 21 CFR 312.32 | Issue C4; Task 11(b) | ✓ |
| 30 | Regulatory lead: "Annual report within 60 days of IND anniversary" | **Confirmed correct** per 21 CFR 312.33 | Task 11(b) | ✓ |

**All 30 inputs traced. No input is unaddressed.**

---

## 4. Sufficiency Check: Thresholds, Time Points, Stopping Rules, Exposure Limits

### 4.1 Eligibility thresholds

| Threshold | Value | Sufficient? | Rationale |
|---|---|---|---|
| Age | 18–55 y | ✓ | Standard for healthy volunteer studies. |
| BMI | 18.5–32 kg/m² | ✓ | Standard. |
| QTcF baseline | ≤ 450 ms (M) / ≤ 470 ms (F) | ✓ | Standard. |
| Hepatic panel at screening | ALT, AST, ALP, GGT, TBil, DBil ≤ ULN | ✓ | Appropriate given the hepatic signal. GGT and DBil add sensitivity. |
| Renal / metabolic | Cr, BUN, eGFR, electrolytes, glucose ≤ ULN | ✓ | Standard. |
| CBC | Within reference range | ✓ | Standard. |
| β-hCG | < 5 mIU/mL | ✓ | Standard for WOCBP. |
| CYP3A4 inhibitor washout | 14 days | ✓ | Strong CYP3A4 inhibitors (e.g., ketoconazole) can inhibit the enzyme for 2–3 weeks after discontinuation. 14 days is appropriate. |
| CYP3A4 inducer washout | 28 days | ✓ | Enzyme induction takes 1–2 weeks to develop and 1–2 weeks to reverse. 28 days is appropriate. |
| Moderate CYP3A4 inhibitor washout | 7 days | ✓ | Appropriate. |
| Grapefruit / Seville orange | 7 days | ✓ | CYP3A4 inhibition by grapefruit lasts ~24–48 h; 7 days is conservative. |
| Alcohol | ≤ 14 units/wk (M) / ≤ 7 units/wk (F), 6-month lookback | ✓ | Standard. |
| Smoking | ≤ 10 cig/day, 6-month lookback | ✓ | Smoking induces CYP1A2 and to a lesser extent CYP3A4. |
| Blood donation | 56-day lookback | ✓ | Standard (8 weeks). |

**No eligibility threshold is insufficient.**

### 4.2 Monitoring time points

| Parameter | Time points | Sufficient? | Rationale |
|---|---|---|---|
| Hepatic panel (ALT, AST, ALP, GGT, TBil, DBil) | Day 1, 7, 14, 21, 28, 42 | ✓ | Weekly during dosing + follow-up. Appropriate for a drug with a known hepatic signal. The 72-h repeat rule (§4.1.1) covers the gap between scheduled draws. |
| ECG (QTcF) | Day 1 (pre-dose), 7, 14, 21, 28 (pre-dose), 42 | ⚠ **GAP** | All ECGs are **pre-dose (trough)**. There is **no post-dose ECG at T_max (3 h)**. For a drug with T_max = 3 h, the QTc at C_max is the most sensitive time point for detecting a concentration-dependent QTc effect (ICH S7B). A post-dose ECG at 3 h on Day 1 and Day 28 is needed. See Error E2. |
| Vital signs | Every dosing visit | ✓ | Standard. |
| FSH, LH, testosterone (males) | Screening, Day 28, Day 42 | ✓ | Appropriate given the dog testicular finding. Day 28 captures steady state; Day 42 captures early recovery. |
| Urinalysis | Day 7, 14, 21, 28, 42 | ✓ | Standard. |
| Safety labs (CBC, renal, metabolic) | Day 1, 7, 14, 21, 28, 42 | ✓ | Weekly. Appropriate. |

### 4.3 Stopping rules

| Rule | Threshold | Sufficient? | Rationale |
|---|---|---|---|
| ALT/AST > 3× ULN | Repeat in 72 h; if confirmed, interrupt | ⚠ **Borderline** | 72 h is the standard interval, but given the known hepatic signal (SAD: 2/6 ALT > 3× at 300 mg; rat NOAEL: hepatocellular changes), a **48-h** repeat would be more appropriate. At 72 h (2 t½), 25 % of the drug remains; if ALT is rising, it could double in that window. See Error E4. |
| ALT/AST > 5× ULN | Interrupt immediately | ✓ | Appropriate. |
| ALT/AST > 8× ULN | Permanently discontinue | ✓ | Appropriate. Consistent with FDA DILI guidance. |
| Hy's Law (ALT > 3× + TBil > 2×) | Permanently discontinue | ✓ | Appropriate. |
| QTcF ≥ 500 ms or Δ ≥ 60 ms | Interrupt; repeat in 24 h; if confirmed, discontinue | ✓ | Appropriate. |
| SBP < 90 / DBP < 50 (symptomatic) | Interrupt | ✓ | Standard. |
| HR < 50 / > 110 (symptomatic) | Interrupt | ✓ | Standard. |
| SAE related to drug | Permanently discontinue | ✓ | Standard. |
| Grade ≥ 3 AE related to drug | Interrupt; resume if ≤ Grade 1 | ✓ | Standard. |
| Pregnancy | Permanently discontinue | ✓ | Standard. |
| **Cohort: ≥ 2/8 confirmed ALT > 3× ULN** | Pause | ✓ | Appropriate. Mirrors the SAD signal (2/6 at 300 mg). |
| **Cohort: any ALT > 5× ULN** | Pause | ✓ | Appropriate. |
| **Cohort: any Hy's Law** | Halt | ✓ | Appropriate. |
| **Cohort: any SAE related to drug** | Pause | ✓ | Appropriate. |

### 4.4 Exposure limits

| Limit | Value | Sufficient? | Rationale |
|---|---|---|---|
| C_max,ss ≤ 1 500 ng/mL | Dog NOAEL C_max | ✓ | Governing species. 50 mg gives 1 080 (72 %). 100 mg gives 2 160 (144 %) – correctly excluded. |
| AUC₀₋τ ≤ 12 000 ng·h/mL | Dog NOAEL AUC | ✓ | 50 mg gives 8 000 (67 %). 100 mg gives 16 000 (133 %) – correctly excluded. |
| 50 mg is the only supported dose | C_max,ss 72 %; AUC 67 % of NOAEL | ✓ | 1.4× C_max margin; 1.5× AUC margin. Adequate for a Phase 1 MAD. |

**All exposure limits are sufficient.**

---

## 5. Cross-Section Consistency Check

| Check | Sections compared | Consistent? | Detail |
|---|---|---|---|
| Dose levels | Task 2 (50 mg supported; 100, 200 not) ↔ §3.1 (50 mg proposed) ↔ §10 ICF ("one capsule… 4 weeks") | ⚠ | ICF says "one capsule" but 50 mg = **2 × 25 mg capsules**. See Error E3. |
| Dosing duration | §3.1 (4 weeks, Option A) ↔ §6.1 visit schedule (Day 1–28) ↔ §10 ICF ("4 weeks") | ✓ | Consistent for Option A. If Option B (6 weeks) is chosen, §6.1 and §10 must be updated. |
| Stopping rule thresholds | §4.1.1 (3×/5×/8×) ↔ §4.2 cohort rules (≥ 2/8 at 3×; any at 5×) ↔ §10 ICF ("if your liver tests go too high, we will stop") | ✓ | Consistent. ICF is appropriately vague for a lay audience. |
| Contraception duration | §5.4.1 (14 d, F) ↔ §5.4.2 (90 d, M) ↔ §10 ICF ("2 weeks" F; "3 months" M) | ✓ | 14 d ≈ 2 weeks; 90 d ≈ 3 months. Consistent. |
| R_acc = 2.70 | Task 2 §2.1 ↔ §6.3.2 ("predicted 2.70× Day 1 C_max") ↔ §10 ICF (not mentioned – appropriate for lay audience) | ✓ | Consistent. |
| C_max,ss at 50 mg = 1 080 | Task 2 §2.2 ↔ §2.4 (72 % of NOAEL) ↔ §2.5 (supported) | ✓ | Consistent. |
| Cohort interval = 7 days | §3.2.1 ↔ §3.2.3 (Cohort 2 ≥ Day 8) | ✓ | Consistent. (But see Error E1 for the t½ statement.) |
| ECG timing | §6.2 (pre-dose only) ↔ §6.4 (ECG monitoring) ↔ §4.1.2 (QTcF stopping rule) | ⚠ | No post-dose ECG at T_max. See Error E2. |
| PK sampling | §6.3.1 (Day 1, 16 samples) ↔ §6.3.2 (Day 28, 10 samples) ↔ Task 2 (predictions) | ✓ | Consistent. |
| CYP3A4 controls | §5.2.2 (exclusions) ↔ §6.6 (grapefruit prohibition) ↔ §10 ICF (CYP3A4 explanation) ↔ §6.3.2 (auto-induction detection) | ✓ | Consistent across all sections. |
| Dog testicular finding | §3.1 (duration) ↔ §5.4.2 (male contraception 90 d) ↔ §6.2 (FSH/LH/testosterone) ↔ §10 ICF (testicular risk) ↔ Task 11(a) (ICH M3(R2)) | ✓ | Consistent. |
| Embryo-fetal gap | §5.1 #6 (β-hCG) ↔ §5.4 (contraception) ↔ §10 ICF ("we have not yet done the studies") ↔ Task 11(c) (ICH M3(R2) WOCBP) | ✓ | Consistent. |

---

## Errors and Gaps Found

| # | Severity | Location | Error / Gap | Detail |
|---|---|---|---|---|
| **E1** | **Minor** | §3.2.1 (Task 3) | **Arithmetic error: "≈ 1.9 t½"** | 7 days = 168 h. 168 / 36 = **4.67 t½**, not 1.9. The conclusion (7 days is sufficient) is unaffected and is actually more strongly supported. |
| **E2** | **Significant** | §6.2, §6.4 (Task 6) | **No post-dose ECG at T_max (3 h)** | All ECGs in the monitoring plan are pre-dose (trough). For a drug with T_max = 3 h, the QTc at C_max is the most sensitive time point for detecting a concentration-dependent QTc effect (ICH S7B). A post-dose ECG at 3 h on Day 1 and Day 28 is required. Without it, a QTc effect that is present at C_max but absent at trough would be missed. |
| **E3** | **Minor** | §10 (Task 10, ICF) | **"One capsule" is wrong for 50 mg** | 50 mg = 2 × 25 mg capsules. The ICF should say "two 25-mg capsules." As written, a subject would take one 25-mg capsule (25 mg) or one 100-mg capsule (100 mg), neither of which is the intended 50 mg dose. |
| **E4** | **Minor** | §4.1.1 (Task 4) | **72-h repeat for ALT > 3× ULN is borderline** | Given the known hepatic signal (SAD: 2/6 ALT > 3× at 300 mg; rat NOAEL: hepatocellular changes), a **48-h** repeat is more appropriate. At 72 h (2 t½), 25 % of the drug remains; a rising ALT could double in that window. 48 h (1.33 t½, 40 % remaining) is a safer interval. |
| **E5** | **Minor** | §6.3.1 (Task 6) | **Day 1 blood volume not explicitly flagged** | 16 PK samples × 4 mL = 64 mL + ~15 mL safety labs ≈ 79 mL on Day 1. This exceeds the 40 mL/week guideline for healthy volunteers [VERIFY]. I marked the sample volume as [PLACEHOLDER] but did not explicitly state that the total may exceed the guideline and that the sponsor must justify or reduce the volume. |
| **E6** | **Minor** | §10 (Task 10, ICF) | **ICF duration is fixed at "4 weeks"** | If the sponsor selects Option B (6 weeks), the ICF must be updated. This is a conditional issue, not an error in the current draft (which is written for Option A), but it should be flagged. |

**No Critical errors found.** All calculations are correct (except E1, which is a minor arithmetic slip that does not change any conclusion). All dose selections, exposure comparisons, and safety recommendations are internally consistent and supported by the data.

---

## Corrected Text for Each Affected Section

### Correction for E1 – §3.2.1 (Cohort start interval)

**Original (incorrect):**
> "With a 36-h half-life, 7 days (≈ 1.9 t½) allows the preceding cohort to complete one full week of dosing and safety monitoring."

**Corrected:**
> "With a 36-h half-life, 7 days (168 h ≈ 4.7 t½) allows the preceding cohort to complete one full week of dosing and safety monitoring. At 4.7 half-lives, > 95 % of the drug has been eliminated, so any acute hepatic or cardiac effect from the first week of dosing will have had time to manifest and, if transient, to resolve."

---

### Correction for E2 – §6.2 (Visit schedule) and §6.4 (ECG monitoring)

**Original §6.2 ECG row:**
> ECG (QTcF): Day 1 (pre-dose), Day 7, Day 14, Day 21, Day 28 (pre-dose), Day 42

**Corrected §6.2 ECG row:**

| Assessment | Scr | D1 pre | **D1 +3 h** | D7 | D14 | D21 | D28 pre | **D28 +3 h** | FU (D42) |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 12-lead ECG (QTcF) | ✓ | ✓ | **✓** | ✓ | ✓ | ✓ | ✓ | **✓** | ✓ |

**Corrected §6.4 (ECG Monitoring):**

| Parameter | Detail |
|---|---|
| **Type** | 12-lead ECG, supine, standardised technique |
| **Timing** | Pre-dose on Day 1, Day 7, Day 14, Day 21, Day 28; **post-dose at 3 h (T_max) on Day 1 and Day 28**; pre-dose on Day 28 (steady state); follow-up Day 42 |
| **Rationale for post-dose ECG** | T_max = 3 h. The QTc at C_max is the most sensitive time point for detecting a concentration-dependent QTc effect (ICH S7B). A pre-dose (trough) ECG alone may miss a QTc effect that is present only at peak concentration. |
| **QTcF calculation** | Fridericia correction (QTcF = QT / RR^0.33) |
| **Stopping threshold** | QTcF ≥ 500 ms or ΔQTcF ≥ 60 ms from baseline (at any time point, pre- or post-dose) → interrupt dosing, repeat ECG within 24 h (see §4.1.2) |
| **Concomitant electrolytes** | K⁺, Ca²⁺, Mg²⁺ [VERIFY – confirm Mg²⁺ is in the lab panel] must be available at the time of each ECG to exclude electrolyte-mediated QTc changes |

---

### Correction for E3 – §10 (ICF, "What to expect" paragraph)

**Original (incorrect):**
> "You will take **one capsule by mouth every day** for **4 weeks**."

**Corrected:**
> "You will take **two 25-mg capsules by mouth every day** (with a full glass of water) for **4 weeks**. You will take them at about the same time each day, with a standardised meal."

---

### Correction for E4 – §4.1.1 (Hepatic stopping rules, first row)

**Original:**
> ALT **or** AST > **3× ULN** (initial) | Repeat hepatic panel (ALT, AST, ALP, total bilirubin, GGT) within **72 h**. If confirmed: **interrupt dosing**. Monitor hepatic panel every **48 h** until ALT/AST ≤ 2× ULN. Resume dosing only if values return to ≤ 2× ULN and the Medical Monitor approves.

**Corrected:**
> ALT **or** AST > **3× ULN** (initial) | Repeat hepatic panel (ALT, AST, ALP, total bilirubin, GGT) within **48 h**. If confirmed: **interrupt dosing**. Monitor hepatic panel every **48 h** until ALT/AST ≤ 2× ULN. Resume dosing only if values return to ≤ 2× ULN and the Medical Monitor approves. **Rationale for 48 h (not 72 h):** This study has a known hepatic signal (SAD: 2/6 subjects with ALT > 3× ULN at 300 mg; rat NOAEL defined by hepatocellular hypertrophy + ALT elevation). At 72 h (2 × t½), 25 % of the drug remains in the body; a rising ALT could double in that interval. A 48-h repeat (1.33 × t½, 40 % remaining) reduces the window for undetected progression.

---

### Correction for E5 – §6.3.1 (Day 1 PK sampling, sample handling note)

**Original:**
> "16 blood samples per subject (≈ 4 mL each, [PLACEHOLDER – sponsor to provide: total blood volume per draw and cumulative blood volume limit])."

**Corrected:**
> "16 blood samples per subject. [PLACEHOLDER – sponsor to provide: volume per draw (e.g., 2 mL, 3 mL, or 4 mL) and the assay's minimum sample volume.]
>
> **Blood volume note:** At 4 mL per sample, the Day 1 PK draw totals 64 mL, plus ≈ 15 mL for safety labs, for a Day 1 total of ≈ 79 mL. This exceeds the 40 mL/week guideline for healthy volunteers [VERIFY – confirm source: ICH E6(R2) or FDA guidance]. The sponsor must either: (a) reduce the per-sample volume (e.g., to 2–3 mL, if the assay permits); (b) reduce the number of PK time points (e.g., drop the 0.5-h and 1.5-h samples, reducing the total to 14 samples); or (c) provide a written justification that the total blood volume will not cause clinically significant anaemia in the study population. The cumulative blood volume over the entire study (all visits) must also be calculated and documented."

---

### Correction for E6 – §10 (ICF, conditional note)

**Add after the "What to expect" paragraph:**

> "[PROPOSED – confirm: If the dosing period is extended to 6 weeks (Option B), this section must be updated to state '6 weeks' and the contraception post-dose periods must be re-verified.]"

---

*This independent check is a draft for review by qualified professionals. It does not replace the sponsor's own quality-control review. All [PLACEHOLDER], [PROPOSED – confirm], and [VERIFY] items remain open.*