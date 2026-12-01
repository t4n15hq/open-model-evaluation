**Independent Checker Report**

**1. Recalculation Review**

*   **HED (Rat):** $30 \text{ mg/kg} \div 6.2 \text{ (Km)} = 4.8387 \text{ mg/kg}$. $4.8387 \text{ mg/kg} \times 60 \text{ kg} = 290.32 \text{ mg}$. (Correct)
*   **HED (Dog):** $5 \text{ mg/kg} \div 1.8 \text{ (Km)} = 2.777 \text{ mg/kg}$. $2.777 \text{ mg/kg} \times 60 \text{ kg} = 166.66 \text{ mg}$. (Correct)
*   **MRSD:** $166.66 \text{ mg} \div 10 \text{ (Safety Factor)} = 16.67 \text{ mg}$. (Correct)
*   **hERG Margin:**
    *   $C_{max} = 1,200 \text{ ng/mL} = 1.2 \text{ mg/L} = 0.0012 \text{ g/L}$.
    *   $\text{Molarity} = 0.0012 \text{ g/L} \div 450 \text{ g/mol} = 2.666 \times 10^{-6} \text{ mol/L} = 2.67 \mu\text{M}$.
    *   $\text{Margin} = 3 \mu\text{M} \text{ (IC50)} \div 2.67 \mu\text{M} = 1.12$. (Correct)

**2. Scope of Applied Rules**

| Rule/Guideline | Scope | Study Fit |
| :--- | :--- | :--- |
| FDA 2005 Guidance | Healthy adult volunteers, small molecules. | **Inside**: FIH, healthy volunteers, small molecule. |
| ICH M3(R2) | Nonclinical safety for human trials. | **Inside**: FIH study. |
| ICH S7B / E14 | Cardiac safety (nonclinical/clinical). | **Inside**: Small molecule. |
| EU CTR 536/2014 | Clinical trials in EU/EEA. | **Inside**: Planned for Germany/Netherlands. |
| 21 CFR 312.40 | IND effectiveness/dosing start. | **Inside**: US IND. |

**3. Input Traceability Check**

| Input | Control in Draft | Section | Status |
| :--- | :--- | :--- | :--- |
| NVR-552 / Halden Bio | Named in text | 10. ICF | OK |
| NaV1.8 inhibitor | Named in text | 10. ICF | OK |
| 5 mg / 25 mg capsules | **None** | **N/A** | **GAP** |
| MW 450 g/mol | Used in hERG calc | 2. Starting Dose | OK |
| Rat NOAEL 30 mg/kg | Used in HED calc | 2. Starting Dose | OK |
| Rat 100 mg/kg (renal/tremor) | eGFR $\ge 60$; Day 7 labs; ICF risks | 4, 5, 10 | OK |
| Dog NOAEL 5 mg/kg | Used in HED calc | 2. Starting Dose | OK |
| Dog 15 mg/kg (QTc/emesis) | ECGs; Telemetry; ICF risks | 4, 5, 10 | OK |
| hERG $IC_{50}$ 3 $\mu$M | Telemetry; ECGs | 5. Safety | OK |
| Protein binding 95% | **None** | **N/A** | **GAP** |
| Genotoxicity (Ames/Micronucleus) | No control needed | N/A | OK |
| No repro tox studies | Contraception; WOCBP criteria | 4. Eligibility | OK |
| CYP2D6 metabolism | Exclusion of inhibitors/inducers | 4, 6 | OK |
| P-gp inhibitor | Exclusion of substrates/inhibitors | 4, 6 | OK |
| Predicted $t_{1/2} \approx 30$ h | 7-day cohort gap | 3. Dose Escalation | OK |
| Predicted $T_{max}$ 2-4 h | Standardized meals | 6. Lifestyle | OK |
| 5 cohorts, 8 subjs (6A:2P) | Drafted in design | 3. Dose Escalation | OK |
| Dose levels (25-400 mg) | Corrected to $\le 16.7$ mg start | 3. Dose Escalation | OK |
| Dosed same morning | Corrected to sentinel | 3, 5 | OK |
| 7 days apart | Drafted | 3. Dose Escalation | OK |
| SRC review (24h data) | Drafted | 3. Dose Escalation | OK |
| 18-55 / BMI 18-32 | Drafted | 4. Eligibility | OK |
| WOCBP eligible | Drafted | 4. Eligibility | OK |
| eGFR $\ge 60$ | Drafted | 4. Eligibility | OK |
| QTcF $\le 480$ | Drafted | 4. Eligibility | OK |
| No illness/meds 14 days | Drafted | 4. Eligibility | OK |
| Vitals, ECG, Labs | Drafted | 5. Safety | OK |
| Stopping rule (50% Grade 3) | Corrected to $\ge 1$ Grade 3 | 3. Dose Escalation | OK |
| Age 65 (Physician note) | Drafted | 4. Eligibility | OK |

**4. Strictness Review**

*   **Eligibility (eGFR $\ge 60$):** Strict enough. Standard for healthy volunteers; aligns with rat renal findings.
*   **Monitoring (Telemetry):** Necessary. A 1.12-fold hERG margin is critically low; standard 24h ECGs are insufficient.
*   **Stopping Rule ($\ge 1$ Grade 3):** Strict enough. In a small FIH cohort, one severe event is a signal to stop.
*   **Exposure Limit (Dog NOAEL $C_{max}$):** Strict enough. Using the NOAEL as a "soft cap" for SRC review is appropriate for FIH.

**5. Consistency Check**

*   **Dose vs. Formulation:** The draft suggests a starting dose $\le 16.7$ mg, but the only available capsules are 5 mg and 25 mg. The draft failed to specify that the 5 mg capsule must be used to achieve the starting dose.
*   **Dose Levels:** The original design (25, 50, 100, 200, 400) is inconsistent with the calculated MRSD (16.7 mg). The escalation sequence needs to be redefined.

---

**Errors and Gaps Found**

| Severity | Error/Gap | Correction |
| :--- | :--- | :--- |
| **Critical** | **Dose/Formulation Mismatch**: The draft suggests a starting dose of $\le 16.7$ mg but does not specify how to achieve this with 5 mg and 25 mg capsules. | Use 5 mg capsules for the starting dose (e.g., 15 mg = 3 capsules). |
| **Significant** | **Incomplete Dose Table**: The previous response discussed the starting dose but did not provide a revised, safe dose-escalation table. | Provide a full table starting at 15 mg. |
| **Minor** | **Protein Binding**: 95% binding was not addressed. | Add a note that the SRC will monitor for free-drug exposure if PK data becomes available. |

---

**Corrected Sections**

**3. Dose-Escalation and Stopping Rules**

**Dose Escalation Schedule [PROPOSED – confirm]**
The starting dose is set at 15 mg (3 x 5 mg capsules) to remain below the MRSD of 16.7 mg.

| Cohort | Dose (mg) | Formulation | Subjects (A:P) |
| :--- | :--- | :--- | :--- |
| 1 | 15 | 3 x 5 mg capsules | 6 : 2 |
| 2 | 25 | 1 x 25 mg capsule | 6 : 2 |
| 3 | 50 | 2 x 25 mg capsules | 6 : 2 |
| 4 | 100 | 4 x 25 mg capsules | 6 : 2 |
| 5 | 200 | 8 x 25 mg capsules | 6 : 2 |

*Note: The 400 mg dose is removed from the initial plan pending SRC review of Cohort 4 safety and PK data.*

**Dosing Sequence and Escalation**
1.  **Sentinel Dosing:** In each cohort, one active and one placebo subject are dosed first.
2.  **Observation:** A 24-hour safety window (including ECGs and vitals) must be completed for sentinel subjects.
3.  **Remainder:** The remaining 6 subjects are dosed only after the investigator confirms no safety signals in the sentinels.
4.  **Cohort Gap:** A minimum of 7 days between the last subject of Cohort $N$ and the first subject of Cohort $N+1$.
5.  **SRC Review:** The SRC must review all safety and PK data from the previous cohort before escalating.

**Stopping Rules**
| Level | Trigger | Action |
| :--- | :--- | :--- |
| **Individual** | $\ge 1$ Grade 3 AE related to NVR-552 | Subject withdrawn. |
| **Cohort** | $\ge 1$ Grade 3 AE related to NVR-552 | Halt escalation; SRC review. |
| **Study** | $\ge 2$ Grade 3 AEs in one cohort OR $\ge 1$ Grade 4 AE | Immediate halt; notify FDA/EMA. |
| **Exposure** | Observed $C_{max} > 1,200 \text{ ng/mL}$ (Dog NOAEL) | SRC review required before further dosing. |

**5. Safety Monitoring Plan**

**Monitoring Schedule**
| Assessment | Screening | Pre-dose | 0–24h Post-dose | Day 7 |
| :--- | :---: | :---: | :---: | :---: |
| Vital Signs | X | X | X (q4h) | |
| 12-lead ECG | X | X | X (Pre, 2h, 4h, 24h) | |
| Continuous Telemetry | | X [PROPOSED] | X [PROPOSED] | |
| Safety Labs | X | | | X |

*Rationale for Telemetry: Due to the narrow hERG safety margin (1.12-fold), continuous cardiac monitoring is required for all subjects in the first three cohorts.*

gemma case2 v3
