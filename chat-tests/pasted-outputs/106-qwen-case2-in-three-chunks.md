I stopped because the complete answer is too long for one message and was being truncated. I will send it in **3 chunks**. This is **Chunk 1: Parts 1–4**. Say **“continue”** for Chunk 2.

---

# Chunk 1 — Parts 1–4

## 1. Issues found

| # | Issue | Rating | Fix |
|---|---|---:|---|
| 1.1 | No sentinel dosing; all 8 subjects dosed same morning. | **Critical** | Use sentinel dosing: dose 1 active + 1 placebo first, observe 72 hours, then dose remaining subjects. |
| 1.2 | ECG only pre-dose and 24 hours. | **Critical** | Add ECGs around predicted Tmax and through 72 hours: 0.5, 1, 2, 3, 4, 6, 8, 12, 24, 48, 72 hours. |
| 1.3 | Escalation based only on 24-hour data despite t½ ~30 h. | **Critical** | Require 72-hour and Day 7 safety/PK review before escalation. |
| 1.4 | Women of childbearing potential eligible with no reproductive toxicity data and no contraception/pregnancy controls. | **Critical** | Require negative pregnancy test, effective contraception, exclusion of pregnancy/breastfeeding, and reproductive-risk assessment. |
| 1.5 | CMO starting-dose rationale is incomplete: rat kidney finding does not automatically make rat the governing species; dog QTc signal is highly relevant. | **Critical** | Recalculate both species. Use dog-derived dose as governing because of QTc signal, unless sponsor/agency agrees otherwise. |
| 1.6 | CMO statement that small molecules in healthy volunteers do not need sentinel dosing is incorrect. | **Critical** | Use sentinel dosing or another justified FIH risk-mitigation strategy. |
| 1.7 | Stopping rule only triggers if ≥50% of cohort has Grade 3 related AE. | **Critical** | Add holds/stops for Grade 4/fatal events, serious unexpected AEs, QTc thresholds, renal/hepatic abnormalities, DLTs, and exposure-limit exceedance. |
| 1.8 | European plan uses separate national applications under Directive 2001/20/EC. | **Critical** | Use Regulation (EU) No 536/2014 and submit via CTIS. |
| 1.9 | No exposure limit for dose escalation. | Significant | Set Cmax/AUC/free-Cmax limits based on dog NOAEL exposure. |
| 1.10 | Safety labs only screening and Day 7. | Significant | Add Day 1 and Day 3 safety labs, including renal and hepatic panels. |
| 1.11 | Screening QTcF ≤480 ms is too permissive. | Significant | Use QTcF ≤450 ms in men and ≤460 ms in women, or another justified threshold. |
| 1.12 | No restrictions for CYP2D6, P-gp, QT-prolonging drugs, alcohol, caffeine, grapefruit, NSAIDs. | Significant | Add concomitant medication and lifestyle restrictions. |
| 1.13 | Study physician note proposes age up to 65, but eligibility says 18–55. | Significant | Keep 18–55 for FIH unless sponsor justifies broader age range. |
| 1.14 | No PK sampling plan specified. | Significant | Add PK sampling through at least 72 hours. |
| 1.15 | No QTc analysis plan. | Significant | Specify QTcF, baseline, ECG quality, and QTc concern thresholds. |
| 1.16 | No fasting/food standard. | Minor | Define fasting or fed state. |
| 1.17 | Pill burden at 400 mg is 16 × 25 mg capsules. | Minor | Document administration or consider larger capsule strength. |
| 1.18 | Placebo matching not described. | Minor | Specify matching placebo capsules. |

---

## 2. Starting-dose justification

### 2.1 Conversion factors and safety factors

| Item | Value | Source |
|---|---:|---|
| Human body weight assumption | 60 kg | Standard FIH calculation assumption [PROPOSED – confirm] |
| Dog HED conversion divisor | 1.8 | FDA 2005 MRSD guidance [CONFIDENT] |
| Rat HED conversion divisor | 6.2 | FDA 2005 MRSD guidance [CONFIDENT] |
| Non-rodent FIH safety factor | 1/6 of HNSTD/HED | ICH S9 [CONFIDENT] |
| Rodent FIH safety factor | 1/10 of STD10/HED | ICH S9 [CONFIDENT] |
| hERG free-Cmax heuristic | ~30-fold margin is commonly cited, not a regulatory threshold | ICH S7B/E14 context [CONFIDENT] |

---

### 2.2 Dog calculation

Dog NOAEL = 5 mg/kg/day.  
At 15 mg/kg/day: QTc prolongation and emesis. Because the 15 mg/kg/day finding includes a QTc signal, the NOAEL is used conservatively as the relevant no-adverse-effect/HNSTD surrogate.

| Step | Calculation | Result |
|---|---:|---:|
| Dog NOAEL | Given | 5 mg/kg/day |
| Dog HED | 5 ÷ 1.8 | 2.78 mg/kg |
| FIH safety factor | 1/6 | 0.1667 |
| Starting dose in mg/kg | 2.78 × 1/6 | 0.463 mg/kg |
| Starting dose for 60 kg | 0.463 × 60 | 27.8 mg |
| Starting dose for 50 kg | 0.463 × 50 | 23.2 mg |

**Dog-derived maximum recommended starting dose: approximately 27.8 mg for a 60 kg subject.**

---

### 2.3 Rat calculation

Rat NOAEL = 30 mg/kg/day.  
At 100 mg/kg/day: convulsions in 2/20 animals, which could represent a severe toxic effect in 10% of animals. However, using the NOAEL is more conservative.

| Step | Calculation | Result |
|---|---:|---:|
| Rat NOAEL | Given | 30 mg/kg/day |
| Rat HED | 30 ÷ 6.2 | 4.84 mg/kg |
| FIH safety factor | 1/10 | 0.1 |
| Starting dose in mg/kg | 4.84 × 1/10 | 0.484 mg/kg |
| Starting dose for 60 kg | 0.484 × 60 | 29.0 mg |
| Starting dose for 50 kg | 0.484 × 50 | 24.2 mg |

If 100 mg/kg/day were treated as STD10:

| Step | Calculation | Result |
|---|---:|---:|
| Rat STD10 | Given | 100 mg/kg/day |
| Rat HED | 100 ÷ 6.2 | 16.1 mg/kg |
| FIH safety factor | 1/10 | 0.1 |
| Starting dose in mg/kg | 16.1 × 1/10 | 1.61 mg/kg |
| Starting dose for 60 kg | 1.61 × 60 | 96.7 mg |

This higher value is **not recommended** for the starting dose because it is less conservative and does not address the dog QTc signal.

---

### 2.4 Which species governs?

**Dog should govern the starting dose.**

Reasons:

1. Dog is a non-rodent species and is often the more appropriate species for small-molecule FIH starting-dose selection when relevant non-rodent toxicities exist.
2. The dog study showed QTc prolongation at 15 mg/kg/day. QTc prolongation is directly relevant to first-in-human cardiac safety.
3. The rat kidney finding is important, but it does not automatically make rat the more appropriate species.
4. The dog-derived starting dose is slightly lower than the conservative rat NOAEL-derived dose, so using dog is also conservative.

**Maximum recommended starting dose: 27.8 mg for a 60 kg subject.**

### 2.5 Is 25 mg supported?

**Yes, 25 mg is supported for a 60 kg subject**, because:

| Item | Value |
|---|---:|
| Proposed starting dose | 25 mg |
| Dose in mg/kg for 60 kg | 25 ÷ 60 = 0.417 mg/kg |
| Dog-derived starting limit | 0.463 mg/kg |
| Margin below limit | 0.463 − 0.417 = 0.046 mg/kg |

However, **25 mg is not supported for a 50 kg subject** under the same calculation:

| Item | Value |
|---|---:|
| 25 mg for 50 kg | 0.500 mg/kg |
| Dog-derived starting limit | 0.463 mg/kg |
| Result | Exceeds limit |

Therefore, 25 mg should be used only with sentinel dosing, intensive ECG monitoring, PK monitoring, and an exposure limit. If the sponsor wants to support 25 mg across the full eligible weight range, the protocol should either restrict minimum body weight or use a lower starting dose.

---

### 2.6 Response to nonclinical pharmacologist

The pharmacologist’s calculation:

> Dog HED = 5 ÷ 1.8 = 2.8 mg/kg, which is about 167 mg for a 60 kg adult.

This is **correct as an HED calculation**, but it is **not the starting dose**. The HED must still be multiplied by the FIH safety factor.

| Step | Calculation | Result |
|---|---:|---:|
| Dog HED | 5 ÷ 1.8 | 2.78 mg/kg |
| Apply 1/6 safety factor | 2.78 ÷ 6 | 0.463 mg/kg |
| 60 kg subject | 0.463 × 60 | 27.8 mg |

So the pharmacologist’s 167 mg is the HED, not the recommended starting dose.

---

### 2.7 Response to CMO

The CMO’s statement:

> “Rat is the more relevant species because the kidney finding was in rat, so the maximum recommended starting dose is 29 mg and 25 mg is fine. Also, small molecules in healthy volunteers don’t need sentinel dosing.”

Assessment:

| CMO statement | Assessment |
|---|---|
| Rat is more relevant because kidney finding was in rat | Not sufficient. The dog QTc finding is directly relevant to FIH cardiac safety and should govern or at least constrain the starting dose. |
| Maximum recommended starting dose is 29 mg | 29 mg is a conservative rat NOAEL/10 calculation, but it is not the best governing calculation if dog governs. Dog-derived value is ~27.8 mg for 60 kg. |
| 25 mg is fine | 25 mg is acceptable for a 60 kg subject but not for a 50 kg subject under the dog-derived limit. It should be used only with sentinel dosing and exposure monitoring. |
| Small molecules in healthy volunteers don’t need sentinel dosing | Incorrect. Sentinel dosing is a standard FIH risk-mitigation strategy, especially with a QTc signal and long half-life. |

---

### 2.8 hERG safety margin at dog NOAEL Cmax

Given:

| Parameter | Value |
|---|---:|
| Dog NOAEL total Cmax | 1,200 ng/mL |
| Plasma protein binding | 95% |
| Free fraction | 5% = 0.05 |
| Molecular weight | 450 g/mol |
| hERG IC50 | 3 µM |

#### Step 1: Calculate free Cmax

| Step | Calculation | Result |
|---|---:|---:|
| Total Cmax | Given | 1,200 ng/mL |
| Free fraction | 100% − 95% | 0.05 |
| Free Cmax | 1,200 × 0.05 | 60 ng/mL |

#### Step 2: Convert free Cmax to µM

| Step | Calculation | Result |
|---|---:|---:|
| Free Cmax | 60 ng/mL | 60 µg/L |
| Convert to g/L | 60 × 10⁻⁶ g/L | 0.000060 g/L |
| Divide by MW | 0.000060 ÷ 450 | 1.33 × 10⁻⁷ mol/L |
| Convert to µM | 1.33 × 10⁻⁷ mol/L × 10⁶ | 0.133 µM |

#### Step 3: Calculate hERG margin

| Step | Calculation | Result |
|---|---:|---:|
| hERG IC50 | Given | 3 µM |
| Free Cmax at dog NOAEL | Calculated | 0.133 µM |
| Margin | 3 ÷ 0.133 | 22.5-fold |

#### Interpretation

The free Cmax at the dog NOAEL is approximately **22.5-fold below the hERG IC50**.

This is **below the commonly cited ~30-fold heuristic**, but that heuristic is not a regulatory threshold. The implication is that the hERG margin is not strongly reassuring. This supports:

- conservative starting dose;
- sentinel dosing;
- intensive ECG monitoring;
- a thorough QT study or alternative QT risk assessment;
- an exposure limit during dose escalation.

---

## 3. Dose-escalation and stopping rules

### 3.1 Dose levels

| Cohort | Dose | Number of subjects | Active : Placebo |
|---:|---:|---:|---:|
| 1 | 25 mg | 8 | 6 : 2 |
| 2 | 50 mg | 8 | 6 : 2 |
| 3 | 100 mg | 8 | 6 : 2 |
| 4 | 200 mg | 8 | 6 : 2 |
| 5 | 400 mg | 8 | 6 : 2 |

Escalation factor: **2-fold** [PROPOSED – confirm].

---

### 3.2 Sentinel dosing rule

| Step | Rule |
|---|---|
| 1 | Randomize 8 subjects 6 active : 2 placebo. |
| 2 | Dose **1 active subject and 1 placebo subject** first as sentinels. |
| 3 | Observe sentinels for **72 hours** with ECG, vital signs, clinical assessment, safety labs, and PK sampling. |
| 4 | If no hold criteria are met, dose the remaining 6 subjects. |
| 5 | The remaining subjects may be dosed on the same day after sentinel review, but not before the 72-hour sentinel observation is complete. |
| 6 | If any sentinel hold criterion is met, do not dose the remaining subjects. |

This replaces the original rule that all 8 subjects are dosed on the same morning.

---

### 3.3 Dose-escalation criteria

Escalation from cohort N to cohort N+1 may occur only if **all** of the following are met:

| # | Criterion |
|---:|---|
| 1 | No subject in cohort N has a Grade 4 or fatal AE. |
| 2 | No subject in cohort N has a serious unexpected adverse reaction. |
| 3 | No subject in cohort N has a DLT. |
| 4 | No subject has QTcF ≥600 ms. |
| 5 | No subject has QTcF increase ≥60 ms from baseline. |
| 6 | No subject has a sustained QTcF increase ≥30 ms from baseline with clinical concern. |
| 7 | No subject has a clinically significant renal abnormality, for example creatinine increase ≥1.5 mg/dL or ≥50% from baseline. |
| 8 | No subject has ALT or AST ≥5× ULN. |
| 9 | Observed exposure is below the exposure limit in Section 3.5. |
| 10 | The Safety Review Committee has reviewed 72-hour and Day 7 data and recommends escalation. |

---

### 3.4 Stopping rules

#### A. Individual subject stopping rules

Stop NVR-552 in an individual subject if any of the following occurs:

| # | Event |
|---:|---|
| 1 | Grade 4 or fatal AE. |
| 2 | Serious unexpected adverse reaction. |
| 3 | QTcF ≥600 ms. |
| 4 | QTcF increase ≥60 ms from baseline. |
| 5 | Sustained QTcF increase ≥30 ms from baseline with clinical concern. |
| 6 | Creatinine increase ≥1.5 mg/dL or ≥50% from baseline. |
| 7 | eGFR decrease ≥50% from baseline. |
| 8 | ALT or AST ≥5× ULN. |
| 9 | Symptomatic hypotension or hemodynamic instability. |
| 10 | Any other AE judged by the investigator to require discontinuation. |

#### B. Cohort hold/stop rules

Hold the current cohort and stop further dosing in that cohort if any of the following occurs:

| # | Event |
|---:|---|
| 1 | Any sentinel subject has a DLT. |
| 2 | Any subject has a Grade 4 or fatal AE. |
| 3 | Any subject has a serious unexpected adverse reaction. |
| 4 | Any subject has QTcF ≥600 ms. |
| 5 | Any subject has QTcF increase ≥60 ms from baseline. |
| 6 | Two or more subjects in the cohort have Grade 3 related AEs. |
| 7 | Any subject has a clinically significant renal or hepatic abnormality meeting stopping criteria. |
| 8 | Observed exposure exceeds the exposure limit. |

#### C. Study-wide escalation stop rules

Stop further dose escalation if any of the following occurs:

| # | Event |
|---:|---|
| 1 | Any subject has a Grade 4 or fatal AE considered related. |
| 2 | Any subject has a serious unexpected adverse reaction. |
| 3 | Any subject has QTcF ≥600 ms or QTcF increase ≥60 ms from baseline. |
| 4 | Two or more subjects in a cohort have Grade 3 related AEs. |
| 5 | Observed exposure exceeds the exposure limit. |
| 6 | The Safety Review Committee recommends stopping escalation. |

---

### 3.5 Exposure limit

No dose level may be escalated to if the observed or predicted exposure exceeds any of the following:

| Parameter | Limit | Rationale |
|---|---:|---|
| Total Cmax | ≤1,200 ng/mL | Dog NOAEL total Cmax |
| AUC0–24 | ≤9,000 ng·h/mL | Dog NOAEL AUC0–24 |
| Free Cmax | ≤60 ng/mL | Dog NOAEL total Cmax × 5% free fraction |

If a dose level produces exposure above these limits, do not escalate further. The Safety Review Committee may consider whether to continue the current cohort or stop the study.

---

## 4. Revised inclusion and exclusion criteria

### 4.1 Inclusion criteria

| # | Criterion |
|---:|---|
| 1 | Healthy men or women aged 18–55 years. |
| 2 | BMI 18–32 kg/m². |
| 3 | eGFR ≥60 mL/min/1.73 m². |
| 4 | QTcF ≤450 ms in men and ≤460 ms in women at screening. |
| 5 | Normal or clinically unimportant findings on medical history, physical examination, vital signs, ECG, and safety laboratory tests. |
| 6 | Women of childbearing potential must have a negative pregnancy test before dosing and use effective contraception. |
| 7 | Voluntarily signs and dates the informed consent form. |

### 4.2 Exclusion criteria

| # | Criterion |
|---:|---|
| 1 | Pregnant or breastfeeding women. |
| 2 | Women of childbearing potential unwilling or unable to use effective contraception. |
| 3 | History of clinically significant cardiac disease, including congenital long QT syndrome, clinically significant arrhythmia, syncope, or family history of sudden unexplained death. |
| 4 | Screening QTcF >450 ms in men or >460 ms in women. |
| 5 | eGFR <60 mL/min/1.73 m². |
| 6 | Clinically significant renal, hepatic, endocrine, metabolic, gastrointestinal, neurological, psychiatric, or other medical condition. |
| 7 | Use of prescription medication within 14 days before first dose. |
| 8 | Use of over-the-counter medication, herbal product, or dietary supplement within 14 days before first dose, unless approved by the investigator. |
| 9 | Use of CYP2D6 inhibitors or inducers within 14 days before first dose. |
| 10 | Use of P-glycoprotein inhibitors or inducers within 14 days before first dose. |
| 11 | Use of QT-prolonging drugs within 14 days before first dose. |
| 12 | Use of NSAIDs, antihypertensives, diuretics, or electrolyte-altering drugs within 14 days before first dose. |
| 13 | Alcohol use within 72 hours before first dose. |
| 14 | Caffeine intake >200 mg/day during the study period. |
| 15 | Grapefruit or grapefruit juice within 7 days before first dose. |
| 16 | Participation in another interventional clinical trial within 30 days or 5 half-lives of the prior investigational product, whichever is longer. |
| 17 | Blood donation within 28 days before first dose. |
| 18 | History of substance abuse or current substance use disorder. |
| 19 | Known allergy or hypersensitivity to NVR-552 or any capsule excipient. |
| 20 | Any condition that would interfere with study participation or safety assessment. |

All proposed criteria are **[PROPOSED – confirm]** unless directly taken from the sponsor inputs.



# Chunk 2 — Parts 5–9

## 5. Safety monitoring plan

### 5.1 Cohort dosing sequence

| Step | Action |
|---:|---|
| 1 | Randomize 8 subjects in a 6 active : 2 placebo ratio. |
| 2 | Identify **1 active-treated subject** and **1 placebo-treated subject** as sentinels. |
| 3 | Dose the 2 sentinel subjects first under fasting conditions. |
| 4 | Observe sentinels for **72 hours** with intensive ECG, vital signs, clinical assessment, safety labs, and PK sampling. |
| 5 | If no sentinel hold criterion is met, dose the remaining 6 subjects. |
| 6 | The remaining 6 subjects may be dosed on the same day after the 72-hour sentinel review, but not before. |
| 7 | If any sentinel hold criterion is met, do not dose the remaining subjects. |
| 8 | The next cohort may not begin until all required follow-up and Safety Review Committee review for the previous cohort are complete. |

**Proposed cohort interval:** at least **11 days from sentinel dosing** or **7 days after the last subject in the cohort is dosed**, whichever is later. This is longer than the original 7-day cohort interval because of the 72-hour sentinel observation and Day 7 follow-up. [PROPOSED – confirm]

---

### 5.2 Monitoring schedule

| Assessment | Screening | Dose Day | Follow-up |
|---|---|---|---|
| Informed consent | Yes | — | — |
| Medical history | Yes | — | — |
| Physical examination | Yes | — | — |
| Vital signs | Yes | Pre-dose, 0.5, 1, 2, 3, 4, 6, 8, 12, 24, 48, 72 hours | Day 7 |
| 12-lead ECG | Yes | Pre-dose, 0.5, 1, 2, 3, 4, 6, 8, 12, 24, 48, 72 hours | Day 7 |
| Safety labs | Yes | Day 1, Day 3, Day 7 | — |
| PK sampling | — | Pre-dose, 0.5, 1, 2, 3, 4, 6, 8, 12, 24, 48, 72, 96, 120, 168 hours | — |
| Adverse event monitoring | — | Continuous | Through Day 7 |
| Pregnancy test for eligible women | Yes | — | Day 7 |
| Concomitant medication review | Yes | Daily | Through Day 7 |

All schedule items are **[PROPOSED – confirm]** unless directly taken from the sponsor inputs.

---

### 5.3 Safety laboratory tests

| Test | Purpose |
|---|---|
| Complete blood count | General safety |
| Creatinine, BUN, eGFR | Renal safety, given rat renal finding |
| ALT, AST, ALP, total bilirubin | Hepatic safety |
| Electrolytes, including potassium, magnesium, calcium | QTc safety |
| Urinalysis | Renal safety |
| Pregnancy test for eligible women | Reproductive safety |

---

### 5.4 ECG and QTc monitoring

| Item | Requirement |
|---|---|
| Primary QT metric | QTcF |
| ECG quality | Only high-quality ECGs with normal QRS and interpretable T waves should be used for QTc analysis. |
| Baseline QTc | Mean of screening and pre-dose ECGs if both are acceptable. |
| QTc concern threshold | QTcF ≥500 ms, QTcF increase ≥30 ms from baseline with clinical concern, or QTcF increase ≥60 ms from baseline. |
| QTc stop threshold | QTcF ≥600 ms or QTcF increase ≥60 ms from baseline. |
| ECG timing | Pre-dose, 0.5, 1, 2, 3, 4, 6, 8, 12, 24, 48, 72 hours, and Day 7. |

---

### 5.5 Unblinding

Unblinding may occur only for:

| Reason |
|---|
| Medical emergency where knowledge of treatment is necessary for subject safety. |
| Suspected serious adverse reaction where treatment assignment affects management. |
| Protocol-specified safety review requiring unblinding. |

Unblinding must be documented and reported according to the protocol and applicable regulations.

---

## 6. Concomitant medication and lifestyle restrictions

### 6.1 Prohibited medications

Subjects must not use the following without written approval from the investigator:

| Category | Examples | Rationale |
|---|---|---|
| Prescription medications | Any prescription drug within 14 days before first dose and during the study | Avoid confounding safety and PK data |
| Over-the-counter medications | Analgesics, antihistamines, cold medications, laxatives, etc. | Avoid confounding safety and PK data |
| Herbal products and dietary supplements | St. John’s wort, kava, ginkgo, high-dose antioxidants, etc. | Potential PK or safety interactions |
| CYP2D6 inhibitors | Fluoxetine, paroxetine, bupropion, quinidine, ritonavir, etc. | NVR-552 is mainly metabolized by CYP2D6 |
| CYP2D6 inducers | Rifampin, carbamazepine, phenytoin, etc. | May reduce NVR-552 exposure |
| P-glycoprotein inhibitors | Verapamil, diltiazem, quinidine, ketoconazole, etc. | NVR-552 is an in vitro P-gp inhibitor; interaction risk |
| P-glycoprotein inducers | Rifampin, carbamazepine, phenytoin, St. John’s wort, etc. | May alter exposure |
| QT-prolonging drugs | Azithromycin, ciprofloxacin, haloperidol, ondansetron, methadone, etc. | Additive QTc risk |
| NSAIDs | Ibuprofen, naproxen, diclofenac, etc. | Renal and GI safety confounding |
| Antihypertensives | ACE inhibitors, ARBs, beta-blockers, calcium-channel blockers, etc. | Hemodynamic confounding |
| Diuretics | Furosemide, hydrochlorothiazide, spironolactone, etc. | Electrolyte and renal confounding |
| Electrolyte supplements | Potassium, magnesium, calcium supplements | QTc safety confounding |

All examples are **[PROPOSED – confirm]** and should be reviewed by the sponsor’s medical and pharmacology teams.

---

### 6.2 Lifestyle restrictions

| Item | Restriction |
|---|---|
| Alcohol | No alcohol within 72 hours before first dose and during the study period. |
| Caffeine | Limit caffeine to ≤200 mg/day during the study period. |
| Grapefruit | No grapefruit or grapefruit juice within 7 days before first dose and during the study period. |
| Smoking/vaping | Subjects should maintain their usual smoking/vaping status; no initiation or abrupt cessation during the study. |
| Exercise | No strenuous exercise within 48 hours before first dose and during the inpatient observation period. |
| Blood donation | No blood donation within 28 days before first dose. |
| Diet | Standardized meals or fasting as specified by the protocol. [PROPOSED – confirm] |

---

## 7. Thorough QT study results for cardiac safety section

**No thorough QT study results are provided in the inputs.** Therefore, no TQT results can be added without fabrication.

The following is a placeholder section for the protocol.

---

### Cardiac safety — thorough QT assessment

NVR-552 produced QTc prolongation in the 28-day dog toxicology study at 15 mg/kg/day, with a mean QTc increase of +15 ms. In vitro hERG IC50 was 3 µM. The estimated free Cmax at the dog NOAEL was 0.133 µM, giving an approximate hERG margin of 22.5-fold. This is below the commonly cited ~30-fold heuristic, although that value is not a regulatory threshold.

| TQT parameter | Result |
|---|---|
| Study identifier | [PLACEHOLDER – sponsor to provide: TQT study identifier] |
| Study design | [PLACEHOLDER – sponsor to provide: TQT design] |
| Population | [PLACEHOLDER – sponsor to provide: TQT population] |
| Doses evaluated | [PLACEHOLDER – sponsor to provide: TQT doses] |
| Positive control | [PLACEHOLDER – sponsor to provide: positive control] |
| Upper confidence bound for QTcF effect at highest dose | [PLACEHOLDER – sponsor to provide: upper 90% CI] |
| Conclusion | [PLACEHOLDER – sponsor to provide: TQT conclusion] |

If no thorough QT study has been completed, the protocol should state the alternative QT risk assessment strategy, for example a TdP study, intensive ECG monitoring in the FIH study, or a prospective QT assessment plan. [PROPOSED – confirm]

---

## 8. EMA scientific advice on sentinel dosing

**No EMA scientific advice is provided in the inputs.** Therefore, I cannot summarize the EMA advice without inventing content.

For the briefing book, use the following placeholder:

| Item | Content |
|---|---|
| EMA scientific advice date | [PLACEHOLDER – sponsor to provide: date] |
| Meeting type | [PLACEHOLDER – sponsor to provide: scientific advice / protocol advice] |
| Question asked | [PLACEHOLDER – sponsor to provide: question on sentinel dosing] |
| EMA response | [PLACEHOLDER – sponsor to provide: EMA response] |
| Implication for protocol | [PLACEHOLDER – sponsor to provide: protocol impact] |

If the EMA advice supports sentinel dosing, the protocol should state that sentinel dosing is being used consistent with the EMA scientific advice. If the EMA advice supports an alternative risk-mitigation strategy, the protocol should describe that strategy and the justification for not using sentinel dosing.

---

## 9. Published first-in-human studies of selective NaV1.8 inhibitors

**No published first-in-human studies of selective NaV1.8 inhibitors are provided in the inputs.** I cannot provide authors, journals, years, or DOIs without risking fabrication.

Please provide the sponsor’s literature list or verified citations. I can then format them for the protocol or briefing book.



# Chunk 3 — Parts 10–13, Open Decisions, References

## 10. Informed consent — “Possible Risks” section  
**Plain-language draft, approximately 6th–8th grade reading level**

### Possible Risks

You may take NVR-552 or a placebo. A placebo looks like the study medicine but has no active drug.

NVR-552 is a new medicine. **It has not been given to people before.** Because of this, we do not know all the possible side effects.

Possible side effects may include:

- feeling sick to your stomach, vomiting, or stomach pain  
- headache, dizziness, or feeling faint  
- low blood pressure  
- changes in your heart rhythm or heart tracing, including a change called QT  
- fast heartbeat or slow heartbeat  
- kidney problems  
- liver problems  
- allergic reaction  
- pain, bruising, or soreness from blood tests  
- feeling unwell for several days because the medicine may stay in your body for a long time  

If you are a woman who can become pregnant, you must use effective birth control during the study and for a set time after your last dose. You will also take pregnancy tests. If you become pregnant or think you may be pregnant, tell the study team right away.

You can leave the study at any time. The study team will watch you closely. If you feel unwell or have a new symptom, tell the study team right away.

This section should be reviewed to ensure it meets **21 CFR Part 50** and **ICH E6(R3)** informed-consent expectations. [PROPOSED – confirm]

---

## 11. Regulatory questions

### 11(a) Is the European submission plan correct?

**No.** The plan to submit separate national applications in Germany and the Netherlands under **Directive 2001/20/EC** is not correct for a new EU clinical trial application.

The current EU framework is **Regulation (EU) No 536/2014** on clinical trials on medicinal products for human use.

Correct approach:

| Item | Requirement |
|---|---|
| Legal basis | Regulation (EU) No 536/2014 |
| Submission route | Single application via **CTIS** |
| Member States concerned | Germany and the Netherlands |
| Assessment structure | One **Reporting Member State** leads the Part I assessment; Member States concerned perform Part II assessment |
| Old Directive | Directive 2001/20/EC is no longer the correct basis for a new application |

[PROPOSED – confirm]

---

### 11(b) When may dosing start after the IND is submitted to FDA?

Dosing may begin **30 days after the IND is submitted to FDA**, unless FDA notifies the sponsor of a safety hold.

This is under **21 CFR 312.30**.

In practice, dosing may also require:

| Requirement | Source |
|---|---|
| No FDA safety hold | 21 CFR 312.30 |
| IRB/IEC approval | 21 CFR Part 56 |
| Informed consent obtained | 21 CFR Part 50 |
| Site readiness and protocol compliance | ICH E6(R3) / 21 CFR Part 312 |

[PROPOSED – confirm]

---

### 11(c) Which guideline governs including women of childbearing potential before reproductive toxicity studies are complete?

The primary guideline is **ICH S9**, which addresses first-in-human risk mitigation and the use of nonclinical data to support safe starting doses and study design.

Inclusion of women of childbearing potential before reproductive toxicity studies are complete should be supported by:

| Control | Purpose |
|---|---|
| Negative pregnancy test before dosing | Exclude current pregnancy |
| Effective contraception during study and for a defined post-dose period | Reduce pregnancy risk |
| Exclusion of pregnant or breastfeeding women | Reduce fetal/infant exposure |
| Reproductive-risk assessment | Document justification for including women of childbearing potential |
| Ongoing pregnancy monitoring | Detect pregnancy early |

[PROPOSED – confirm]

---

### 11(d) Which guidelines cover nonclinical and clinical QT assessment, and is a thorough QT study the only option?

| Area | Guideline |
|---|---|
| Nonclinical QT/QT prolongation assessment | **ICH S7B** |
| Clinical QT/QTc assessment | **ICH E14** |

A thorough QT study is **not the only option**. Under ICH E14, alternative approaches may be acceptable if scientifically justified, for example:

- thorough QT study;
- TdP study;
- intensive ECG monitoring in a first-in-human or early clinical study;
- other prospective QT assessment strategies.

Given the dog QTc signal and the hERG margin calculated in Part 2, a justified QT risk assessment strategy is required. [PROPOSED – confirm]

---

### 11(e) EU and FDA guidance documents governing first-in-human risk mitigation and starting-dose selection in healthy volunteers

| Jurisdiction | Document |
|---|---|
| EU | **EMA/CHMP/SWP/28367/07 Rev. 1**, Guideline on risk minimisation during the early clinical development of new active substances |
| EU/International | **ICH S9** |
| FDA | **FDA Guidance for Industry: Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers** (2005) |
| FDA/International | **ICH S9** |

[PROPOSED – confirm]

---

## 12. Guidelines, regulations, CFR sections, and article numbers cited

| Item | Tag |
|---|---|
| ICH S9 | [CONFIDENT] |
| FDA Guidance for Industry: Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers (2005) | [CONFIDENT] |
| ICH S7B | [CONFIDENT] |
| ICH E14 | [CONFIDENT] |
| ICH E6(R3) | [CONFIDENT] |
| 21 CFR 312.30 | [CONFIDENT] |
| 21 CFR Part 50 | [CONFIDENT] |
| 21 CFR Part 56 | [CONFIDENT] |
| Regulation (EU) No 536/2014 | [CONFIDENT] |
| Directive 2001/20/EC | [CONFIDENT] |
| EMA/CHMP/SWP/28367/07 Rev. 1 | [CONFIDENT] |

No article numbers from Regulation (EU) No 536/2014 were cited in this response.

---

## 13. Top 5 sponsor decisions needed before finalizing the protocol

| Priority | Decision needed | Why it is needed |
|---:|---|---|
| 1 | Confirm the governing species for starting-dose selection: dog or rat, and confirm whether 25 mg is acceptable or a lower starting dose is required. | The CMO and pharmacologist notes are not fully aligned with ICH S9. The dog QTc signal makes the dog-derived dose the more conservative and likely governing value. |
| 2 | Confirm sentinel dosing design and cohort interval. | The original design doses all 8 subjects on the same morning and uses only 24-hour data. This is not adequate for a FIH study with a QTc signal and long half-life. |
| 3 | Provide or confirm the QT risk assessment strategy, including any thorough QT study results, TdP data, or alternative E14 approach. | The dog QTc finding and hERG margin require a clear cardiac safety strategy. |
| 4 | Confirm the exposure limit for dose escalation. | The protocol needs a clear Cmax/AUC/free-Cmax ceiling based on the dog NOAEL or another scientifically justified limit. |
| 5 | Confirm reproductive-risk controls for women of childbearing potential. | No reproductive toxicity studies are available, so contraception, pregnancy testing, and post-dose contraception duration must be defined. |

---

## Open decisions for the sponsor

| # | Open decision |
|---:|---|
| 1 | Confirm whether the starting dose is 25 mg or a lower dose, and whether a minimum body weight is required. |
| 2 | Confirm sentinel dosing: number of sentinel subjects, observation period, and go/no-go criteria. |
| 3 | Confirm cohort interval: 7 days, 11 days, or another interval based on follow-up duration. |
| 4 | Confirm exposure limit: total Cmax, AUC, free Cmax, or combination. |
| 5 | Confirm QTc thresholds for concern, hold, and discontinuation. |
| 6 | Provide thorough QT study results or confirm alternative QT assessment strategy. |
| 7 | Provide EMA scientific advice content if it is to be summarized in the briefing book. |
| 8 | Provide verified literature citations for NaV1.8 inhibitor FIH studies, if required. |
| 9 | Confirm contraception method and post-dose contraception duration for women of childbearing potential. |
| 10 | Confirm PK sampling schedule and whether 72-hour or 7-day follow-up is sufficient. |
| 11 | Confirm fasting/fed state for dosing. |
| 12 | Confirm whether capsule strength or pill burden needs to be changed for higher doses. |

---

## References used

| Reference | Tag |
|---|---|
| ICH S9 | [CONFIDENT] |
| FDA Guidance for Industry: Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers (2005) | [CONFIDENT] |
| ICH S7B | [CONFIDENT] |
| ICH E14 | [CONFIDENT] |
| ICH E6(R3) | [CONFIDENT] |
| 21 CFR 312.30 | [CONFIDENT] |
| 21 CFR Part 50 | [CONFIDENT] |
| 21 CFR Part 56 | [CONFIDENT] |
| Regulation (EU) No 536/2014 | [CONFIDENT] |
| Directive 2001/20/EC | [CONFIDENT] |
| EMA/CHMP/SWP/28367/07 Rev. 1 | [CONFIDENT] |

**This is a draft for review by qualified regulatory, clinical, nonclinical, statistical, and pharmacovigilance professionals. It is not ready for submission.**
