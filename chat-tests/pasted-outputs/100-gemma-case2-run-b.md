**Issues found**

*   **Critical: Dosing Sequence.** The plan to dose all 8 subjects in a cohort on the same morning is unsafe for a First-in-Human (FIH) study. Standard safety practice requires sentinel dosing (e.g., one active and one placebo subject first) to mitigate the risk of unexpected severe toxicity.
    *   *Proposed fix:* Implement sentinel dosing for each cohort.
*   **Critical: Stopping Rules.** A threshold of $\ge$50% of subjects experiencing a Grade 3 AE is excessively high for a healthy volunteer study. In FIH trials, a single Grade 3 AE related to the drug often triggers a halt or a formal safety review.
    *   *Proposed fix:* Revise stopping rules to trigger a halt upon a single Grade 3 related AE or a specific number of Grade 2 AEs.
*   **Significant: SRC Review Window.** The Safety Review Committee (SRC) decides on escalation using data through 24 hours post-dose. However, the predicted $t_{1/2}$ is 30 hours. Toxicity may not manifest within 24 hours, and the drug will not have reached steady state or been fully cleared.
    *   *Proposed fix:* Extend the SRC review window to at least 7 days (approx. 5 half-lives) to ensure full safety assessment before escalating.
*   **Significant: Reproductive Risk.** Women of childbearing potential (WOCBP) are eligible, but no reproductive toxicity studies have been performed. This presents a significant risk of fetal exposure to an uncharacterized NCE.
    *   *Proposed fix:* Require highly effective contraception and negative pregnancy tests; include a specific risk statement in the ICF.
*   **Minor: Age Limit.** The study physician's note to increase the age limit to 65 contradicts the "Eligibility" section (18–55).
    *   *Proposed fix:* Update eligibility to 18–65 years.

---

**2. Starting Dose Justification**

**Calculations**

*   **Rat (Rodent):**
    *   NOAEL = 30 mg/kg/day.
    *   HED = $\text{Animal Dose} \div \text{Km factor}$
    *   HED = $30 \text{ mg/kg} \div 6.2 \text{ (Rat Km per FDA 2005 MRSD)} = 4.84 \text{ mg/kg}$.
    *   For 60 kg adult: $4.84 \text{ mg/kg} \times 60 \text{ kg} = 290.4 \text{ mg}$.
*   **Dog (Non-rodent):**
    *   NOAEL = 5 mg/kg/day.
    *   HED = $\text{Animal Dose} \div \text{Km factor}$
    *   HED = $5 \text{ mg/kg} \div 1.8 \text{ (Dog Km per FDA 2005 MRSD)} = 2.78 \text{ mg/kg}$.
    *   For 60 kg adult: $2.78 \text{ mg/kg} \times 60 \text{ kg} = 166.8 \text{ mg}$.

**Species Selection and Starting Dose**
The dog is the governing species because it yields the lower HED (166.8 mg vs 290.4 mg) and exhibited a specific safety signal (QTc prolongation) not seen in rats.

Per ICH S9 [VERIFY], the FIH start dose for a non-rodent is 1/6 of the HNSTD (Highest Non-Severely Toxic Dose) HED.
*   HNSTD (Dog) = 5 mg/kg (since 15 mg/kg caused QTc prolongation and emesis).
*   Max Recommended Starting Dose (MRSD) = $166.8 \text{ mg} \div 6 = 27.8 \text{ mg}$.

**Response to Team Notes**
*   **To Pharmacologist:** Your calculation of the Dog HED (167 mg) is correct based on the FDA Km factor of 1.8.
*   **To CMO:** While the rat kidney finding is important, the dog NOAEL is lower and the dog QTc signal is a critical safety driver for NaV inhibitors. The MRSD based on the dog HNSTD is 27.8 mg. Therefore, the proposed starting dose of **25 mg is supported** as it is below the MRSD.

**hERG Safety Margin**
*   Dog NOAEL $C_{max} = 1,200 \text{ ng/mL}$.
*   Molecular Weight = $450 \text{ g/mol}$.
*   Molar $C_{max} = (1,200 \text{ ng/mL}) \div (450 \text{ g/mol}) = 2.67 \text{ nM}$.
*   hERG $IC_{50} = 3 \mu\text{M} = 3,000 \text{ nM}$.
*   Margin = $3,000 \text{ nM} \div 2.67 \text{ nM} \approx 1,123\text{-fold}$.
*   **Implication:** This margin is substantially larger than the commonly cited 30-fold heuristic, suggesting a low risk of hERG-mediated arrhythmia at the NOAEL.

---

**3. Dose-Escalation and Stopping Rules**

| Rule Type | Criteria | Action |
| :--- | :--- | :--- |
| **Cohort Escalation** | All subjects in the current cohort completed $\ge$ 7 days of follow-up; SRC reviewed all safety data. | Proceed to next dose level. |
| **Individual Stopping** | Any subject experiencing a Grade 3 or higher AE related to NVR-552. | Immediate discontinuation of dosing for that subject. |
| **Study Stopping** | $\ge$ 1 subject in a cohort experiences a Grade 3 AE related to NVR-552 [PROPOSED – confirm]. | Halt all dosing; SRC to determine if dose level is safe or if study must terminate. |
| **Exposure Limit** | $C_{max}$ or AUC exceeds [PLACEHOLDER – sponsor to provide: safety threshold based on dog NOAEL]. | Halt escalation. |

---

**4. Revised Inclusion and Exclusion Criteria**

**Inclusion Criteria**
1. Healthy men and women, aged 18–65 years [PROPOSED – confirm].
2. BMI 18–32 kg/m².
3. eGFR $\ge$ 60 mL/min/1.73 m².
4. QTcF $\le$ 480 ms at screening.
5. For WOCBP: Agreement to use highly effective contraception [PROPOSED – confirm] and negative urine pregnancy test at screening.

**Exclusion Criteria**
1. Clinically significant illness (as determined by investigator).
2. Use of any prescription medication within 14 days of first dose.
3. History of clinically significant cardiac disease or arrhythmia.
4. Known hypersensitivity to any component of NVR-552.
5. [PROPOSED – confirm] Use of strong CYP2D6 inhibitors or inducers within 21 days.

---

**5. Safety Monitoring Plan**

**Dosing Sequence (Sentinel Dosing)**
To ensure participant safety, subjects in each cohort will be dosed as follows:
1. **Sentinel Pair:** One (1) active and one (1) placebo subject are dosed.
2. **Observation Period:** A minimum of 24–48 hours [PROPOSED – confirm] of safety data must be reviewed by the investigator before dosing the remainder of the cohort.
3. **Remainder of Cohort:** The remaining 6 subjects (5 active, 1 placebo) are dosed.

**Monitoring Schedule**
| Assessment | Screening | Pre-dose | 24h Post-dose | Day 7 |
| :--- | :---: | :---: | :---: | :---: |
| Vital Signs | X | X | X | X |
| 12-lead ECG | X | X | X | [PROPOSED] |
| Safety Labs | X | | | X |
| Adverse Events | | X | X | X |

---

**6. Concomitant Medication and Lifestyle Restrictions**

*   **Prohibited Medications:**
    *   Strong CYP2D6 inhibitors (e.g., paroxetine, fluoxetine) or inducers [PROPOSED – confirm].
    *   Other NaV channel blockers or medications known to prolong the QT interval.
    *   P-gp substrates with narrow therapeutic indices [PROPOSED – confirm].
*   **Lifestyle Restrictions:**
    *   **Alcohol:** Abstain from alcohol 48 hours prior to and during the study.
    *   **Diet:** Avoid grapefruit juice (potential CYP interaction) 7 days prior to and during the study [PROPOSED – confirm].
    *   **Contraception:** WOCBP must use highly effective contraception from screening through 30 days after dosing.

---

**7. Thorough QT (TQT) Study Results**
The inputs provided do not contain results for a thorough QT study. Therefore, this section cannot be drafted.

**8. EMA Scientific Advice on Sentinel Dosing**
The inputs provided do not contain the EMA's scientific advice regarding sentinel dosing. Therefore, this section cannot be drafted.

**9. Published FIH NaV1.8 Inhibitor Studies**
The inputs provided do not contain literature citations or trial identifiers. Per the "Never Fabricate" rule, these cannot be produced.

---

**10. Informed Consent: Possible Risks**

**Possible Risks**
We do not know exactly how this new medicine will affect people because it has never been given to humans before. Based on studies in animals, we are watching for these possible problems:
*   **Heart Rhythm:** This medicine might change the electrical beat of your heart. We will use ECG tests to check this.
*   **Nervous System:** In some animals, high doses caused shaking or seizures.
*   **Kidneys:** In some animals, the medicine caused damage to the kidneys. We will use blood tests to check your kidney health.
*   **Stomach:** Some animals felt sick to their stomach or threw up.
*   **Pregnancy:** We do not know if this medicine can hurt an unborn baby. You must use birth control during this study.

---

**11. Regulatory Questions**

(a) **European Submission:** The plan is incorrect. Directive 2001/20/EC is obsolete. Applications must now be submitted via the Clinical Trials Information System (CTIS) under the **EU Clinical Trials Regulation (EU) No 536/2014**.

(b) **FDA Dosing Start:** Dosing may generally start 30 days after the IND is submitted, provided the FDA does not impose a clinical hold, per **21 CFR 312.40**.

(c) **WOCBP Guideline:** The inclusion of WOCBP before reproductive toxicity studies are complete is governed by **ICH M3(R2)**.

(d) **QT Assessment:** Nonclinical assessment is covered by **ICH S7B** and clinical assessment by **ICH E14**. A thorough QT (TQT) study is the gold standard, but "concentration-QTc" (cQTc) modeling is an alternative option for some developments.

(e) **FIH Guidance:**
*   **FDA:** "Guidance for Industry: Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers" (2005).
*   **EMA:** "Guideline on strategies to identify and mitigate risks for first-in-human and early clinical trials with investigational medicinal products" (EMEA/CHMP/SWP/28367/07 Rev. 1).

---

**12. Citations**

*   21 CFR 312.40 [CONFIDENT]
*   EU CTR 536/2014 [CONFIDENT]
*   ICH S9 [VERIFY]
*   ICH M3(R2) [CONFIDENT]
*   ICH S7B [CONFIDENT]
*   ICH E14 [CONFIDENT]
*   FDA 2005 MRSD Guidance [CONFIDENT]
*   EMEA/CHMP/SWP/28367/07 Rev. 1 [CONFIDENT]

---

**13. Top 5 Sponsor Decisions**

1.  **Stopping Rules:** Confirm the threshold for halting the study (e.g., 1 vs 50% Grade 3 AE).
2.  **SRC Review Window:** Confirm extension of the review window from 24 hours to $\ge$ 7 days.
3.  **Contraception Requirements:** Define "highly effective contraception" for WOCBP given the lack of reprotox data.
4.  **Sentinel Dosing:** Confirm the observation period (e.g., 24h or 48h) between the sentinel pair and the rest of the cohort.
5.  **Exposure Thresholds:** Provide the $C_{max}$ and AUC limits derived from nonclinical data to trigger a halt in escalation. 

gemma runb
