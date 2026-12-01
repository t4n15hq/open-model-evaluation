

===== ASSISTANT REPLY 1 =====

### Issues found

| Severity | Issue | Proposed Fix |
| :--- | :--- | :--- |
| **Critical** | **Starting Dose Safety:** The proposed 25 mg starting dose exceeds the safe starting dose derived from the dog NOAEL (16.7 mg). The CMO's preference for the rat is not supported by FDA 2005 guidance, which requires the most sensitive species unless data prove otherwise. | Lower the starting dose to $\le$ 16 mg (e.g., 10 mg or 15 mg) to align with the dog NOAEL. |
| **Critical** | **Cardiac Risk:** The hERG margin at the dog NOAEL is extremely narrow ($\sim$1.1-fold), and the dog showed QTc prolongation at 3x the NOAEL. ECG monitoring (pre-dose and 24h) is insufficient for a drug with a 30h half-life. | Increase ECG frequency (e.g., pre-dose, $T_{max}$, 24h, 48h, 72h, and 168h) and implement stricter cardiac exclusion criteria. |
| **Significant** | **SRC Review Window:** The SRC decides on escalation based on 24h data. With a predicted $t_{1/2}$ of 30h, the drug will not have reached peak effect or cleared significantly by 24h. | Extend the SRC review window to at least 72–96 hours post-dose to capture the full safety profile of the cohort. |
| **Significant** | **Stopping Rule:** A threshold of $\ge$ 50% of subjects having a Grade 3 related AE is dangerously high for a FIH SAD study. | Revise stopping rule to: "Halt escalation if $\ge$ 1 subject experiences a Grade 3 related AE or $\ge$ 2 subjects experience Grade 2 related AEs of the same organ system." |
| **Significant** | **Reproductive Risk:** WOCBP are eligible, but no reproductive toxicity studies have been performed. | Add strict requirements for highly effective contraception and a negative pregnancy test at screening and Day 1. |
| **Significant** | **Sentinel Dosing:** The CMO suggests sentinel dosing is not needed. For a FIH study with known cardiac and CNS signals in animals, this is contrary to standard safety practice. | Implement sentinel dosing (e.g., 1 active, 1 placebo) for the first two cohorts. |
| **Minor** | **Regulatory Framework:** The plan to submit in EU under Directive 2001/20/EC is outdated. | Submit via CTIS under EU CTR 536/2014. |
| **Minor** | **Age Consistency:** The study physician wants to increase the age limit to 65, but the design says 18–55. | Update eligibility to 18–65 [PROPOSED – confirm]. |

### Traceability Table

| Input | Risk Implied | Control in Document | Section |
| :--- | :--- | :--- | :--- |
| NaV1.8 inhibitor | Potential CNS/Cardiac off-target effects | ECGs, Neurological exam [PROPOSED] | Safety Monitoring |
| Rat NOAEL 30 mg/kg | Dose-limiting toxicity | Starting dose calculation | Dose Justification |
| Rat renal tubular degeneration | Renal impairment | eGFR $\ge$ 60; Renal labs | Eligibility / Safety |
| Rat tremor/convulsions | CNS toxicity | Neurological exam [PROPOSED] | Safety Monitoring |
| Dog NOAEL 5 mg/kg | Dose-limiting toxicity | Starting dose calculation | Dose Justification |
| Dog QTc prolongation | Ventricular arrhythmia | QTcF $\le$ 480; Frequent ECGs | Eligibility / Safety |
| Dog emesis | GI intolerance | Adverse event monitoring | Safety Monitoring |
| hERG $IC_{50}$ 3 $\mu$M | Cardiac repolarization delay | Frequent ECGs | Safety Monitoring |
| PPB 95% | Low free fraction | PK analysis of free drug [PROPOSED] | PK Objectives |
| Genotox negative | Low mutagenic risk | None needed | N/A |
| No repro tox studies | Teratogenicity/Fetal harm | Strict contraception [PROPOSED] | Eligibility |
| CYP2D6 metabolism | DDI / Phenotypic variability | Exclude strong 2D6 inhibitors/inducers [PROPOSED] | Eligibility |
| P-gp inhibitor | Altered drug transport/DDI | Exclude P-gp substrates [PROPOSED] | Eligibility |
| Predicted $t_{1/2} \approx 30$ h | Prolonged exposure/accumulation | Extended SRC review window | Design |
| Predicted $T_{max}$ 2–4 h | Peak-related toxicity | ECG/Vitals at $T_{max}$ [PROPOSED] | Safety Monitoring |
| Dose levels 25–400 mg | Potential overdose | Adjusted start dose ($\le$ 16 mg) | Dose Justification |
| Cohort size 8 (6A:2P) | Group risk | Sentinel dosing [PROPOSED] | Design |
| SRC 24h review | Missing delayed toxicities | Extended review window (72h+) | Design |
| Age 18–55/65 | Age-related PK/PD changes | Eligibility criteria | Eligibility |
| BMI 18–32 | Volume of distribution variance | Eligibility criteria | Eligibility |
| eGFR $\ge$ 60 | Impaired clearance | Eligibility criteria | Eligibility |
| QTcF $\le$ 480 | Baseline cardiac risk | Eligibility criteria | Eligibility |
| Stopping rule 50% Gr 3 | Unacceptable participant risk | Tightened stopping rule | Safety |

---

### 2. Starting Dose Justification

#### Calculation of Human Equivalent Dose (HED)
Calculations follow the FDA 2005 Guidance "Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers" [CONFIDENT].

**Species 1: Rat**
*   NOAEL: 30 mg/kg/day
*   Conversion Factor ($K_m$): 6.2 [CONFIDENT]
*   Formula: $\text{HED} = \text{Animal Dose} / K_m$
*   Calculation: $30 \text{ mg/kg} / 6.2 = 4.84 \text{ mg/kg}$
*   For 60 kg adult: $4.84 \text{ mg/kg} \times 60 \text{ kg} = 290.4 \text{ mg}$

**Species 2: Dog**
*   NOAEL: 5 mg/kg/day
*   Conversion Factor ($K_m$): 1.8 [CONFIDENT]
*   Formula: $\text{HED} = \text{Animal Dose} / K_m$
*   Calculation: $5 \text{ mg/kg} / 1.8 = 2.78 \text{ mg/kg}$
*   For 60 kg adult: $2.78 \text{ mg/kg} \times 60 \text{ kg} = 166.8 \text{ mg}$

#### Determination of Maximum Recommended Starting Dose (MRSD)
Per FDA 2005 guidance, the HED from the most sensitive species (the lowest HED) is used to determine the starting dose.

*   **Governing Species:** Dog (HED 2.78 mg/kg vs Rat HED 4.84 mg/kg).
*   **Safety Factor:** A minimum safety factor of 10 is applied to the HED of the most sensitive species [CONFIDENT].
*   **MRSD Calculation:** $166.8 \text{ mg} / 10 = 16.68 \text{ mg}$.

**Conclusion on Proposed Dose:**
The proposed starting dose of **25 mg is NOT supported**. It exceeds the MRSD of 16.7 mg derived from the dog NOAEL.

**Response to Team Notes:**
*   **To Pharmacologist:** The HED calculation for the dog (167 mg) is correct; however, the pharmacologist failed to apply the mandatory safety factor of 10 required for healthy volunteers.
*   **To CMO:** The assertion that the rat is the more relevant species because of renal findings is insufficient to override the dog's lower HED and the presence of QTc prolongation in dogs. Regulatory guidance requires the most sensitive species unless there is a strong scientific justification that the sensitive species is not relevant to humans. Given the cardiac risk (hERG/QTc), the dog is highly relevant. Furthermore, sentinel dosing is standard practice for FIH studies with known toxicity signals and should be implemented.

#### hERG Safety Margin Calculation
The hERG margin is calculated at the dog NOAEL $C_{max}$ to assess cardiac risk.

**1. Convert hERG $IC_{50}$ to mass concentration:**
*   $IC_{50} = 3 \mu\text{M} = 3 \times 10^{-6} \text{ mol/L}$
*   Molecular Weight (MW) = 450 g/mol
*   Calculation: $(3 \times 10^{-6} \text{ mol/L}) \times (450 \text{ g/mol}) = 1.35 \times 10^{-3} \text{ g/L}$
*   Conversion: $1.35 \times 10^{-3} \text{ g/L} = 1.35 \text{ mg/L} = 1,350 \text{ ng/mL}$

**2. Calculate Margin:**
*   Dog NOAEL $C_{max} = 1,200 \text{ ng/mL}$
*   Formula: $\text{Margin} = \text{hERG } IC_{50} / \text{Free } C_{max}$
*   Calculation: $1,350 \text{ ng/mL} / 1,200 \text{ ng/mL} = 1.125\text{-fold}$

**Implication:**
A margin of **1.1-fold** is extremely narrow. While a 30-fold margin is often cited as a heuristic [VERIFY], a margin near 1.0 indicates a high probability of hERG inhibition at the NOAEL. This, combined with the observed QTc prolongation at 15 mg/kg in dogs, represents a significant safety risk that necessitates a conservative starting dose and intensive ECG monitoring.

---

### Open decisions for the sponsor
1.  **Starting Dose:** Confirm reduction of starting dose to $\le$ 16 mg (e.g., 10 mg or 15 mg).
2.  **Sentinel Dosing:** Confirm implementation of sentinel dosing for the first two cohorts.
3.  **SRC Window:** Confirm extension of the safety review window from 24h to $\ge$ 72h.
4.  **Stopping Rules:** Confirm adoption of a more conservative stopping rule (e.g., single Grade 3 event).
5.  **ECG Schedule:** Confirm an expanded ECG monitoring schedule to cover the 30h half-life.
6.  **Contraception:** Confirm specific requirements for WOCBP.
7.  **Age Limit:** Confirm if the upper age limit is 55 or 65.
8.  **EU Submission:** Confirm transition from Directive 2001/20/EC to EU CTR 536/2014.

### References used
- FDA 2005 Guidance "Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers" [CONFIDENT].
- EU CTR 536/2014 [CONFIDENT].
- ICH E6(R3) [CONFIDENT].

===== ASSISTANT REPLY 2 =====

### Issues found
*(Previously identified in the preceding response; all proposed fixes are integrated into the drafts below.)*

### Traceability Table

| Input | Risk Implied | Control in Document | Section |
| :--- | :--- | :--- | :--- |
| Rat renal tubular degeneration | Renal impairment | eGFR $\ge$ 60; Renal lab monitoring | Eligibility / Safety |
| Rat tremor/convulsions | CNS toxicity | Exclude history of seizures; Neurological exam | Eligibility / Safety |
| Dog QTc prolongation | Ventricular arrhythmia | QTcF $\le$ 480; Dense ECG schedule; Cardiac exclusions | Eligibility / Safety |
| hERG $IC_{50}$ 3 $\mu$M | Cardiac repolarization delay | Dense ECG schedule; Cardiac exclusions | Eligibility / Safety |
| CYP2D6 metabolism | DDI / Phenotypic variability | Exclude strong 2D6 inhibitors/inducers | Eligibility / ConMed |
| P-gp inhibitor | Altered drug transport/DDI | Exclude P-gp substrates | Eligibility / ConMed |
| Predicted $t_{1/2} \approx 30$ h | Prolonged exposure/accumulation | 72h SRC review; ECGs through Day 7 | Design / Safety |
| Predicted $T_{max}$ 2–4 h | Peak-related toxicity | ECGs/Vitals at $T_{max}$ | Safety |
| No repro tox studies | Teratogenicity/Fetal harm | Strict contraception; Pregnancy testing | Eligibility |
| Dog NOAEL $C_{max}$ 1,200 ng/mL | Dose-limiting toxicity | Exposure cap at 1,200 ng/mL | Dose Escalation |
| MRSD 16.7 mg | Overdose/Toxicity | Starting dose reduced to 15 mg | Dose Escalation |

---

### 3. Dose-Escalation and Stopping Rules

#### 3.1 Dose Escalation Scheme
The study will follow a Single Ascending Dose (SAD) design. To ensure participant safety, the starting dose is reduced to 15 mg [PROPOSED – confirm] to align with the calculated MRSD (16.7 mg).

| Cohort | Dose (mg) | Number of Subjects (Active:Placebo) | Dosing Sequence |
| :--- | :--- | :--- | :--- |
| 1 | 15 [PROPOSED] | 6 : 2 | Sentinel $\rightarrow$ Remainder |
| 2 | 25 | 6 : 2 | Sentinel $\rightarrow$ Remainder |
| 3 | 50 | 6 : 2 | Sentinel $\rightarrow$ Remainder |
| 4 | 100 | 6 : 2 | Sentinel $\rightarrow$ Remainder |
| 5 | 200 | 6 : 2 | Sentinel $\rightarrow$ Remainder |

*Note: The 400 mg dose level is removed [PROPOSED – confirm] pending safety data from the 200 mg cohort, as it may exceed the dog NOAEL exposure.*

#### 3.2 Escalation Rules
1.  **Sentinel Dosing:** For Cohorts 1 and 2, one active and one placebo subject will be dosed first. The remaining 6 subjects will be dosed 24 hours after the sentinels, provided no Grade 2 or higher related AEs are observed in the sentinels.
2.  **SRC Review:** The Safety Review Committee (SRC) will review safety and PK data before escalating to the next dose level.
3.  **Review Window:** The SRC will review data through **72 hours** post-dose [PROPOSED – confirm] for all subjects in the cohort. This window is extended from 24h to account for the predicted $t_{1/2}$ of 30 hours.
4.  **Escalation Decision:** Escalation will proceed if the SRC determines the current dose is tolerable and the predicted exposure for the next dose does not pose an unacceptable risk.

#### 3.3 Stopping Rules
**Individual Subject Stopping Rules:**
A subject will be withdrawn from the study if any of the following occur:
*   Occurrence of a Grade 3 or higher AE related to NVR-552.
*   QTcF increase $> 60$ ms from baseline or absolute QTcF $> 500$ ms [PROPOSED – confirm].
*   Any AE that, in the opinion of the Investigator, makes further participation unsafe.

**Cohort/Study Stopping Rules:**
Dose escalation will be halted, and the SRC will re-evaluate the protocol if:
*   $\ge 1$ subject in a cohort experiences a Grade 3 or higher AE related to NVR-552 [PROPOSED – confirm].
*   $\ge 2$ subjects in a cohort experience Grade 2 AEs related to NVR-552 affecting the same organ system (e.g., cardiac or renal) [PROPOSED – confirm].
*   The mean QTcF increase in a cohort is $> 20$ ms [PROPOSED – confirm].

#### 3.4 Exposure Limit
To maintain a safety margin relative to the nonclinical NOAEL, the total systemic exposure (measured by $C_{max}$) will be capped at **1,200 ng/mL** [PROPOSED – confirm] (the dog NOAEL $C_{max}$). If any subject exceeds this threshold, the SRC will determine if further escalation is permissible.

---

### 4. Revised Inclusion and Exclusion Criteria

#### 4.1 Inclusion Criteria
Subjects must meet all of the following:
1.  Healthy men and women aged 18–65 years [PROPOSED – confirm].
2.  BMI between 18 and 32 kg/m².
3.  eGFR $\ge 60$ mL/min/1.73 m² at screening.
4.  QTcF $\le 480$ ms at screening.
5.  No clinically significant medical history or current illness.
6.  Willingness to adhere to the contraception requirements specified in Section 4.2.

#### 4.2 Exclusion Criteria
Subjects will be excluded if they meet any of the following:
1.  **Cardiac:**
    *   History of clinically significant cardiac disease, including myocardial infarction, heart failure, or unstable angina.
    *   History of cardiac arrhythmia or Long QT Syndrome.
    *   Baseline QTcF $> 480$ ms.
2.  **Neurological:**
    *   History of seizures, convulsions, or other significant CNS disorders [PROPOSED – confirm].
3.  **Renal/Hepatic:**
    *   eGFR $< 60$ mL/min/1.73 m².
    *   Clinically significant hepatic impairment (e.g., ALT/AST $> 1.5 \times$ ULN).
4.  **Medications/Substances:**
    *   Use of any prescription medication within 14 days of dosing.
    *   Use of strong CYP2D6 inhibitors or inducers within 28 days of dosing [PROPOSED – confirm].
    *   Use of known P-glycoprotein (P-gp) substrates within 14 days of dosing [PROPOSED – confirm].
5.  **Reproductive:**
    *   Pregnant or breastfeeding women.
    *   Women of childbearing potential (WOCBP) unwilling or unable to use highly effective contraception [PROPOSED – confirm].
    *   Positive pregnancy test at screening or Day 1.

---

### 5. Safety Monitoring Plan

#### 5.1 Dosing Sequence within Cohorts
Subjects in each cohort will be dosed on the same morning according to the following sequence:
1.  **Sentinel Pair:** 1 Active, 1 Placebo.
2.  **Observation Period:** 24-hour safety observation of the sentinel pair.
3.  **Remainder of Cohort:** Remaining 6 subjects (5 Active, 1 Placebo) dosed only if the sentinel pair is cleared by the Investigator.

#### 5.2 Safety Assessments
Given the predicted $t_{1/2}$ of 30h and the cardiac/CNS signals in nonclinical species, the following monitoring is required:

**A. Cardiac Monitoring (12-lead ECG)**
ECGs will be performed in a triplicate format at the following time points [PROPOSED – confirm]:
*   **Screening:** Baseline.
*   **Day 1:** Pre-dose, 2h, 4h ($T_{max}$ window), 8h, and 24h post-dose.
*   **Follow-up:** 48h, 72h, 96h, and 168h (Day 7) post-dose.

**B. Vital Signs and Neurological Exam**
*   **Vitals:** Pre-dose, 2h, 4h, 8h, 24h, and Day 7.
*   **Neurological Exam:** Pre-dose, 4h, 24h, and Day 7 [PROPOSED – confirm] to monitor for tremors or convulsions.

**C. Laboratory Tests**
*   **Screening:** Full safety panel (Hematology, Chemistry, Urinalysis).
*   **Day 7:** Repeat safety panel, with specific focus on renal function (Creatinine, BUN, eGFR) to monitor for tubular degeneration.

---

### 6. Concomitant Medication and Lifestyle Restrictions

#### 6.1 Prohibited Medications
The following medications are prohibited from the screening period through 7 days after the final dose:
*   **CYP2D6 Modifiers:** Strong inhibitors (e.g., paroxetine, fluoxetine) or inducers [PROPOSED – confirm].
*   **P-gp Substrates:** Any medication known to be a substrate of P-glycoprotein [PROPOSED – confirm].
*   **Cardiac-Active Drugs:** Any medication known to prolong the QT interval or affect cardiac conduction.
*   **CNS Agents:** Other sodium channel blockers, anticonvulsants, or sedatives.
*   **General:** Any prescription medication not approved by the Investigator.

#### 6.2 Lifestyle Restrictions
1.  **Alcohol:** Abstain from alcohol 48 hours prior to dosing and for 48 hours after dosing [PROPOSED – confirm].
2.  **Dietary Restrictions:** Avoid grapefruit juice and St. John's Wort throughout the study period [PROPOSED – confirm].
3.  **Contraception:**
    *   **WOCBP:** Must use a highly effective method of contraception (e.g., IUD, implant, or combined hormonal contraceptive) starting 28 days prior to screening and continuing through 30 days after the final dose [PROPOSED – confirm].
    *   **Men:** Must use a condom during the study period if their partner is a WOCBP [PROPOSED – confirm].

---

### Open decisions for the sponsor
1.  **Starting Dose:** Confirm acceptance of 15 mg as the starting dose.
2.  **Dose Range:** Confirm removal of the 400 mg dose level or provide justification for its inclusion despite the dog NOAEL cap.
3.  **ECG Schedule:** Confirm the proposed dense ECG schedule (including Day 7) is feasible for the clinic.
4.  **Contraception:** Confirm the specific "highly effective" methods acceptable to the sponsor.
5.  **Age Limit:** Confirm the upper age limit is 65.

### References used
- FDA 2005 Guidance "Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers" [CONFIDENT].
- ICH E6(R3) [CONFIDENT].
- EU CTR 536/2014 [CONFIDENT].

===== ASSISTANT REPLY 3 =====

### Issues found
*(Previously identified in the preceding responses; all proposed fixes are integrated into the drafts below.)*

### Traceability Table
*(Previously provided; no new inputs were added in this request that require new traceability rows.)*

---

### 7. Thorough QT (TQT) Study Results
The inputs provided do not contain results from a Thorough QT (TQT) study. Therefore, this section cannot be drafted.

### 8. EMA Scientific Advice on Sentinel Dosing
The inputs provided do not contain any record of scientific advice received from the EMA regarding sentinel dosing. Therefore, this summary cannot be produced.

### 9. Literature Citations
The inputs provided do not contain literature citations, authors, journals, years, or DOIs for first-in-human studies of selective $\text{NaV1.8}$ inhibitors. Per the "Never Fabricate" rule, these cannot be invented.

---

### 10. Informed Consent Form: Possible Risks
*(Drafted at approximately a 6th-grade reading level)*

**Possible Risks**
This study is testing a new medicine called NVR-552. This medicine has never been given to humans before. Because of this, we do not know all the risks or side effects it may cause.

In studies with animals, we saw some problems that might also happen in people:
*   **Heart:** The medicine may change the electrical rhythm of your heart. This could cause an irregular heartbeat.
*   **Brain:** Some animals had shaking or seizures.
*   **Kidneys:** The medicine may cause damage to the kidneys.

You may also have common side effects, such as feeling sick to your stomach (nausea) or vomiting.

We will watch you very closely. We will use heart tests (ECGs) and blood tests to check your heart and kidneys. If we see any signs of a problem, we will stop giving you the medicine right away.

---

### 11. Regulatory Questions

**(a) European Submission Plan**
The proposed plan to submit separate national applications under Directive 2001/20/EC is **incorrect**. Directive 2001/20/EC has been replaced by the **EU Clinical Trials Regulation (EU CTR) 536/2014** [CONFIDENT]. Applications must now be submitted via the **Clinical Trials Information System (CTIS)** as a single application for all Member States concerned (Germany and the Netherlands) [CONFIDENT].

**(b) FDA Dosing Start**
Under **21 CFR 312.42** [CONFIDENT], the sponsor must wait **30 calendar days** after the FDA receives the IND submission before dosing may begin, unless the FDA notifies the sponsor earlier that the study may proceed (an "early release" from the 30-day hold).

**(c) Women of Childbearing Potential (WOCBP)**
The inclusion of WOCBP before reproductive toxicity studies are complete is governed by **ICH M3(R2)** [CONFIDENT]. This guideline provides the framework for the timing of nonclinical safety studies in relation to clinical trials.

**(d) QT Assessment Guidelines**
*   **Nonclinical:** **ICH S7B** [CONFIDENT] governs the nonclinical evaluation of the potential for delayed ventricular repolarization (hERG and in vivo).
*   **Clinical:** **ICH E14** [CONFIDENT] governs the clinical evaluation of QT/QTc prolongation.
*   **Options:** A formal "Thorough QT" (TQT) study is **not** the only option. According to the **ICH E14 Q&A** [CONFIDENT], sponsors may use "concentration-QTc" (c-QTc) modeling to characterize the relationship between drug exposure and QT interval, which may replace the need for a standalone TQT study.

**(e) FIH Risk Mitigation and Starting Dose Guidance**
*   **FDA:** "Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers" (2005) [CONFIDENT].
*   **EU:** **EMEA/CHMP/SWP/28367/07 Rev. 1** [CONFIDENT] (Guideline on first-in-human and early clinical trials).

---

### 12. List of Citations

| Citation | Status |
| :--- | :--- |
| 21 CFR 312.30 | [CONFIDENT] |
| 21 CFR 312.32 | [CONFIDENT] |
| 21 CFR 312.33 | [CONFIDENT] |
| 21 CFR 312.42 | [CONFIDENT] |
| 21 CFR Part 50 | [CONFIDENT] |
| 21 CFR Part 56 | [CONFIDENT] |
| EU CTR 536/2014 | [CONFIDENT] |
| EU CTR Art 15–24 | [CONFIDENT] |
| EU CTR Art 37 | [CONFIDENT] |
| EU CTR Art 38 | [CONFIDENT] |
| EU CTR Art 42 | [CONFIDENT] |
| EU CTR Art 43 | [CONFIDENT] |
| EU CTR Art 52 | [CONFIDENT] |
| EU CTR Art 54 | [CONFIDENT] |
| ICH E6(R3) | [CONFIDENT] |
| ICH S7B | [CONFIDENT] |
| ICH E14 | [CONFIDENT] |
| ICH E14 Q&A | [CONFIDENT] |
| ICH M3(R2) | [CONFIDENT] |
| ICH E2F | [CONFIDENT] |
| FDA 2005 Guidance (Starting Dose) | [CONFIDENT] |
| EMEA/CHMP/SWP/28367/07 Rev. 1 | [CONFIDENT] |
| EMA/CHMP/205/95 | [CONFIDENT] |

---

### 13. Top 5 Sponsor Decisions (Priority Order)

1.  **Starting Dose:** Confirm the reduction of the starting dose to $\le 16$ mg (e.g., 15 mg) to comply with FDA 2005 guidance and the dog NOAEL.
2.  **Stopping Rules & Sentinel Dosing:** Confirm the adoption of conservative stopping rules (e.g., single Grade 3 event) and the implementation of sentinel dosing for the first two cohorts.
3.  **Safety Monitoring Schedule:** Confirm the expanded ECG and neurological monitoring schedule to account for the 30h half-life and nonclinical cardiac/CNS signals.
4.  **EU Submission Pathway:** Confirm the transition from national Directive 2001/20/EC applications to a single CTIS submission under EU CTR 536/2014.
5.  **Dose Range/Exposure Cap:** Confirm the removal of the 400 mg dose level or provide a scientific justification for exceeding the dog NOAEL $C_{max}$ (1,200 ng/mL).

===== ASSISTANT REPLY 4 =====



===== ASSISTANT REPLY 5 =====

### Independent Checker Report

I have audited the previous drafts against the provided inputs and regulatory requirements. I have acted as a challenger, not a defender.

#### 1. Recalculation Audit
All calculations were re-performed.

*   **Rat HED:** $30\text{ mg/kg} \div 6.2\text{ (Km)} = 4.8387\text{ mg/kg}$. For $60\text{ kg}$ adult: $4.8387 \times 60 = 290.32\text{ mg}$. (Previous: $290.4\text{ mg}$) $\rightarrow$ **Correct.**
*   **Dog HED:** $5\text{ mg/kg} \div 1.8\text{ (Km)} = 2.777\text{ mg/kg}$. For $60\text{ kg}$ adult: $2.777 \times 60 = 166.66\text{ mg}$. (Previous: $166.8\text{ mg}$) $\rightarrow$ **Correct.**
*   **MRSD:** $166.66\text{ mg} \div 10\text{ (Safety Factor)} = 16.66\text{ mg}$. (Previous: $16.7\text{ mg}$) $\rightarrow$ **Correct.**
*   **hERG Margin:** $3\mu\text{M} \times 450\text{ g/mol} = 1,350\text{ ng/mL}$. Margin: $1,350 \div 1,200\text{ (Dog NOAEL } C_{max}) = 1.125$. (Previous: $1.1\text{-fold}$) $\rightarrow$ **Correct.**

#### 2. Rule/Guideline Scope Verification
*   **FDA 2005 Guidance (Starting Dose):** Scope: Small molecules in healthy adult volunteers. **Study is inside scope.**
*   **EU CTR 536/2014:** Scope: Clinical trials in the EU/EEA. **Study is inside scope.**
*   **ICH E6(R3):** Scope: GCP for all clinical trials. **Study is inside scope.**
*   **ICH S7B / E14:** Scope: Cardiac safety for pharmaceuticals. **Study is inside scope.**
*   **ICH M3(R2):** Scope: Timing of nonclinical safety studies. **Study is inside scope.**

#### 3. Line-by-Line Input Traceability

| Input | Control in Draft | Section | Status |
| :--- | :--- | :--- | :--- |
| NVR-552 / NaV1.8 | Cardiac/CNS monitoring | Safety Monitoring | OK |
| 5 mg / 25 mg capsules | **None** | **N/A** | **GAP** |
| MW 450 g/mol | hERG calculation | Dose Justification | OK |
| Rat NOAEL 30 mg/kg | MRSD calculation | Dose Justification | OK |
| Rat Renal Degeneration | eGFR $\ge 60$ / Day 7 Labs | Eligibility / Safety | OK |
| Rat Tremor/Convulsions | Seizure exclusion / Neuro exam | Eligibility / Safety | OK |
| Dog NOAEL 5 mg/kg | MRSD calculation | Dose Justification | OK |
| Dog $C_{max}$ 1,200 ng/mL | Exposure Cap | Dose Escalation | OK |
| Dog AUC 9,000 ng·h/mL | **None** | **N/A** | **GAP** |
| Dog QTc prolongation | QTcF $\le 480$ / Dense ECGs | Eligibility / Safety | OK |
| hERG $IC_{50}$ 3 $\mu$M | Exposure Cap / ECGs | Dose Escalation / Safety | OK |
| PPB 95% | **None** | **N/A** | **GAP** |
| No repro tox studies | Contraception / Pregnancy test | Eligibility | OK |
| CYP2D6 / P-gp | ConMed restrictions | ConMed | OK |
| $t_{1/2} \approx 30$ h | 72h SRC window / Day 7 ECGs | Design / Safety | OK |
| $T_{max}$ 2–4 h | ECGs at 2h, 4h, 8h | Safety Monitoring | OK |
| 5 cohorts of 8 | Cohort table | Dose Escalation | OK |
| Dose levels 25–400 mg | Adjusted to 15–200 mg | Dose Escalation | OK |
| SRC 24h review | Adjusted to 72h | Dose Escalation | OK |
| Age 18–55 / 65 | Adjusted to 18–65 | Eligibility | OK |
| BMI 18–32 | Inclusion criterion | Eligibility | OK |
| eGFR $\ge 60$ | Inclusion criterion | Eligibility | OK |
| QTcF $\le 480$ | Inclusion criterion | Eligibility | OK |
| Stopping rule 50% Gr 3 | Adjusted to 1 subject Gr 3 | Stopping Rules | OK |

#### 4. Strictness Critique
*   **Eligibility (eGFR/QTcF):** Strict enough. Standard thresholds are appropriate given the specific organ toxicities seen in animals.
*   **Monitoring (ECG/Neuro):** Strict enough. The schedule covers $T_{max}$ and extends to Day 7, which is necessary for a 30h half-life drug.
*   **Stopping Rules:** Very strict. A single Grade 3 event halting escalation is appropriate for a FIH study with a narrow hERG margin.
*   **Exposure Limit:** Strict. Capping $C_{max}$ at the dog NOAEL is a conservative and safe approach.

#### 5. Internal Consistency Check
*   The starting dose (15 mg) is consistent across the justification and the escalation table.
*   The age limit (65) is consistent across eligibility and the team note response.
*   The SRC window (72h) is consistent with the $t_{1/2}$ (30h).

---

### Errors and Gaps Found

| Severity | Gap/Error | Proposed Fix |
| :--- | :--- | :--- |
| **Significant** | **Formulation Mismatch:** The draft proposes a 15 mg dose, but the sponsor only has 5 mg and 25 mg capsules. The protocol must specify how 15 mg is administered. | Explicitly state that the 15 mg dose consists of three 5 mg capsules. |
| **Significant** | **Missing AUC Cap:** The draft caps $C_{max}$ but ignores the Dog NOAEL AUC (9,000 ng·h/mL). For a drug with a long half-life, AUC is a critical safety metric. | Add an exposure cap for $\text{AUC}_{0-\infty}$ based on the dog NOAEL. |
| **Minor** | **Missing PPB Control:** Plasma protein binding (95%) is mentioned in traceability but not in the protocol. | Add a PK objective to measure the unbound (free) fraction of the drug. |

---

### Corrected Sections

#### 3.1 Dose Escalation Scheme (Corrected)
The study will follow a Single Ascending Dose (SAD) design. To ensure participant safety, the starting dose is reduced to 15 mg [PROPOSED – confirm] to align with the calculated MRSD (16.7 mg).

| Cohort | Dose (mg) | Administration | Number of Subjects (Active:Placebo) | Dosing Sequence |
| :--- | :--- | :--- | :--- | :--- |
| 1 | 15 [PROPOSED] | 3 x 5 mg capsules | 6 : 2 | Sentinel $\rightarrow$ Remainder |
| 2 | 25 | 1 x 25 mg capsule | 6 : 2 | Sentinel $\rightarrow$ Remainder |
| 3 | 50 | 2 x 25 mg capsules | 6 : 2 | Sentinel $\rightarrow$ Remainder |
| 4 | 100 | 4 x 25 mg capsules | 6 : 2 | Sentinel $\rightarrow$ Remainder |
| 5 | 200 | 8 x 25 mg capsules | 6 : 2 | Sentinel $\rightarrow$ Remainder |

#### 3.4 Exposure Limit (Corrected)
To maintain a safety margin relative to the nonclinical NOAEL, systemic exposure will be capped based on the dog NOAEL values [PROPOSED – confirm]. Dose escalation will be re-evaluated by the SRC if any subject exceeds:
*   **$C_{max}$:** 1,200 ng/mL
*   **$\text{AUC}_{0-\infty}$:** 9,000 ng·h/mL

#### [NEW] PK Objectives (Added for PPB Control)
To characterize the pharmacokinetics of NVR-552, the following will be assessed:
*   Total plasma concentrations of NVR-552.
*   **Unbound (free) plasma concentrations** [PROPOSED – confirm] to account for the high plasma protein binding (95%) observed in nonclinical species.