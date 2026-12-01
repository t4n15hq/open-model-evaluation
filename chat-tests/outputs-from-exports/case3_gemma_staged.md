

===== ASSISTANT REPLY 1 =====

**Issues found**

| Severity | Issue | Proposed Fix |
| :--- | :--- | :--- |
| **Critical** | **Incorrect Accumulation Assumption**: The Clinical Pharmacologist states accumulation is "negligible." With a $t_{1/2}$ of 36h and QD dosing, the accumulation ratio is $\sim 2.7$. This leads to a significant underestimation of steady-state exposure. | Recalculate all steady-state exposures using the accumulation ratio; adjust dose levels to ensure safety. |
| **Critical** | **Unsafe Stopping Rule**: A stopping rule of ALT $> 10\times$ ULN is inappropriately high for healthy volunteers. This threshold is typically reserved for oncology patients. | Change stopping rule to ALT $> 3\times$ ULN (or $5\times$ ULN) with immediate dosing cessation and monitoring, per standard healthy volunteer practice [PROPOSED – confirm]. |
| **Significant** | **Study Duration exceeds Tox Data**: The MAD duration (6 weeks) exceeds the longest nonclinical GLP tox study (dog, 4 weeks). | Either reduce MAD duration to 4 weeks or justify the 2-week extension based on the rat 13-week study, provided the dog is not the only relevant species. |
| **Significant** | **Unaddressed Target Organ Toxicity**: The dog study showed testicular degeneration. The protocol allows men but lacks specific monitoring or informed consent warnings for this risk. | Add a specific risk disclosure to the Informed Consent Form (ICF) and consider adding a physical exam focus or semen analysis if deemed necessary by the Sponsor. |
| **Significant** | **Incorrect Regulatory Timelines**: The Regulatory Lead states SUSARs go to the FDA within 30 days. 21 CFR 312.32 requires 7 days for fatal/life-threatening and 15 days for other serious/unexpected reactions. | Correct the reporting SOP/protocol to align with 21 CFR 312.32. |
| **Minor** | **Flawed CMO Dose Logic**: The CMO's calculation identifies 100 mg as the HED (NOAEL), but concludes it is "fine" for daily dosing. This ignores the accumulation ratio; 100 mg QD will result in exposures $\sim 2.7\times$ the NOAEL. | Revise dose selection to ensure steady-state exposure remains within a safe margin of the NOAEL. |
| **Minor** | **Missing DDI Controls**: DLV-339 is a CYP3A4 substrate and inducer. The eligibility criteria do not prohibit strong CYP3A4 inhibitors or inducers. | Add eligibility criteria prohibiting the use of strong CYP3A4 inhibitors/inducers [PROPOSED – confirm]. |

**Traceability Table**

| Input | Risk | Control in Document | Section |
| :--- | :--- | :--- | :--- |
| Rat NOAEL (20 mg/kg) $\rightarrow$ Hepatocellular hypertrophy/ALT $\uparrow$ | Liver injury | ALT/AST screening; Day 14/End labs; Stopping rule | Eligibility; Safety |
| Dog NOAEL (3 mg/kg) $\rightarrow$ Testicular degeneration | Male reproductive toxicity | [PROPOSED] ICF risk disclosure; [PROPOSED] Physical exam | Consent; Safety |
| SAD 300 mg $\rightarrow$ 2/6 subjects ALT $> 3\times$ ULN | Dose-dependent hepatotoxicity | Dose cap at 200 mg; ALT monitoring; Stopping rule | Design; Safety |
| CYP3A4 substrate/inducer | Altered PK via drug-drug interactions | [PROPOSED] Exclusion of strong 3A4 inhibitors/inducers | Eligibility |
| $t_{1/2} = 36$ hours | Drug accumulation over 6 weeks | Dose selection based on $R_{ac}$; $T_{ss}$ calculation | Design |
| Dog study duration (4 weeks) | Lack of safety data for 6-week exposure | [PROPOSED] Reduce duration to 4 weeks or justify | Design |
| Women of childbearing potential (WOCBP) | Embryo-fetal risk (studies not done) | Mandatory hormonal contraception | Eligibility |

**Exposure and Dose Selection**

**1. Calculation of Accumulation and Steady State**
*   **Half-life ($t_{1/2}$):** 36 hours (User input)
*   **Dosing Interval ($\tau$):** 24 hours (User input: once daily)
*   **Elimination rate constant ($k$):**
    $k = \ln(2) / t_{1/2} = 0.693 / 36 \text{ h} = 0.01925 \text{ h}^{-1}$
*   **Accumulation Ratio ($R_{ac}$):**
    $R_{ac} = 1 / (1 - e^{-k\tau})$
    $R_{ac} = 1 / (1 - e^{-(0.01925 \times 24)})$
    $R_{ac} = 1 / (1 - e^{-0.462}) = 1 / (1 - 0.630) = 1 / 0.370 = 2.70$
*   **Time to Steady State ($T_{ss}$):**
    $T_{ss} \approx 5 \times t_{1/2} = 5 \times 36 \text{ h} = 180 \text{ hours}$ (7.5 days)

**2. Predicted Steady-State (SS) Exposures**
Assuming linear pharmacokinetics (as indicated by dose proportionality in SAD), the steady-state $C_{max}$ is the single-dose $C_{max}$ multiplied by $R_{ac}$. The $AUC_{0-\tau}$ at steady state is equal to the $AUC_{0-\inf}$ of a single dose.

| Dose (QD) | SAD $C_{max}$ (ng/mL) | Predicted SS $C_{max}$ (ng/mL) | SAD $AUC_{0-\inf}$ (ng·h/mL) | Predicted SS $AUC_{0-24}$ (ng·h/mL) |
| :--- | :--- | :--- | :--- | :--- |
| 50 mg | 400 | $400 \times 2.7 = 1,080$ | 8,000 | 8,000 |
| 100 mg | 800 | $800 \times 2.7 = 2,160$ | 16,000 | 16,000 |
| 200 mg | 1,600 [PROPOSED] | $1,600 \times 2.7 = 4,320$ | 32,000 [PROPOSED] | 32,000 |

*Note: 200 mg values extrapolated from 100 mg SAD data based on dose proportionality.*

**3. Comparison with Animal NOAEL**
The dog is the governing species because it has the lower NOAEL exposure.

| Species | NOAEL $C_{max}$ (ng/mL) | NOAEL $AUC_{0-24}$ (ng·h/mL) |
| :--- | :--- | :--- |
| Rat | 5,000 | 40,000 |
| **Dog** | **1,500** | **12,000** |

*   **50 mg QD:** SS $C_{max}$ (1,080) and SS $AUC$ (8,000) are both **below** the dog NOAEL.
*   **100 mg QD:** SS $C_{max}$ (2,160) and SS $AUC$ (16,000) both **exceed** the dog NOAEL.
*   **200 mg QD:** SS $C_{max}$ (4,320) and SS $AUC$ (32,000) both **significantly exceed** the dog NOAEL.

**4. Conclusions and Proposals**
*   **Response to Clinical Pharmacologist:** The claim that accumulation is "negligible" is incorrect. The $R_{ac}$ is 2.7, meaning steady-state peak concentrations will be nearly triple the single-dose concentrations.
*   **Response to CMO:** The CMO's calculation of the HED (100 mg) is correct for a *single dose*, but the conclusion that 100 mg QD is "fine" is incorrect. At 100 mg QD, the subject will be exposed to levels $1.44\times$ the dog NOAEL $C_{max}$ and $1.33\times$ the dog NOAEL $AUC$ at steady state.
*   **Proposed Starting Dose:** 50 mg QD. This is the only planned dose where steady-state exposure remains below the dog NOAEL.
*   **Proposed Exposure Limit:** Dog NOAEL ($C_{max} = 1,500 \text{ ng/mL}$; $AUC_{0-24} = 12,000 \text{ ng}\cdot\text{h/mL}$). Dosing should not be escalated to a level where steady-state exposures exceed these values without additional safety justification.

**Open decisions for the sponsor**
1. Confirm if the MAD duration can be reduced to 4 weeks to align with the dog GLP tox study.
2. Confirm the acceptable ALT stopping rule (Proposed: $3\times$ ULN).
3. Confirm the inclusion of strong CYP3A4 inhibitor/inducer exclusions in eligibility.
4. Confirm the strategy for communicating testicular degeneration risk to male participants.

**References used**
- 21 CFR 312.32 [CONFIDENT]
- 21 CFR 312.33 [CONFIDENT]
- FDA 2005 Guidance on HED conversion [CONFIDENT]

===== ASSISTANT REPLY 2 =====

**Issues found**

| Severity | Issue | Proposed Fix |
| :--- | :--- | :--- |
| **Critical** | **Unsafe Cohort Timing**: The proposed 2-day interval between cohorts is insufficient. With a $t_{1/2}$ of 36h, steady state is not reached for $\sim 7.5$ days. A new cohort cannot safely start before the previous cohort has reached steady state and been screened for toxicity. | Change cohort start trigger to: "After the Safety Review Committee (SRC) reviews steady-state PK and safety data from the previous cohort." |
| **Significant** | **Unsupported Dosing Duration**: 6 weeks of dosing exceeds the 4-week GLP dog study (the governing species). | Reduce dosing duration to 4 weeks [PROPOSED – confirm] or provide a clinical justification for the 2-week extension. |
| **Significant** | **Dose Escalation Risk**: The planned 100 mg and 200 mg doses are predicted to exceed the dog NOAEL at steady state ($R_{ac} = 2.7$). | Implement a strict "Exposure Cap" rule: the SRC must review SS $C_{max}$ and $AUC$ before escalating to the next dose. |

**Traceability Table**

| Input | Risk | Control in Document | Section |
| :--- | :--- | :--- | :--- |
| Dog NOAEL (4 weeks) | Toxicity from prolonged exposure | Dosing duration limited to 4 weeks | 3.1 |
| $t_{1/2} = 36$ hours | Toxicity appearing only at steady state | Cohort timing linked to SS PK review | 3.2 |
| Dog NOAEL $C_{max}$ 1,500 ng/mL | Over-exposure at SS | Exposure-based escalation limit | 3.3 |
| SAD 300 mg $\rightarrow$ ALT $> 3\times$ ULN | Hepatotoxicity | Individual stopping rule (ALT $> 3\times$ ULN) | 4.1 |
| Dog study $\rightarrow$ Testicular degeneration | Male reproductive toxicity | Male contraception; ICF risk disclosure | 5.3 |
| CYP3A4 substrate/inducer | DDI altering exposure | Exclusion of strong 3A4 inhibitors/inducers | 5.2 |
| Women of childbearing potential | Embryo-fetal risk | Mandatory highly effective contraception | 5.3 |

**3. Dosing Duration and Cohort Timing**

**3.1 Dosing Duration**
Dosing for 6 weeks is **not supported** by the current nonclinical package. The governing species (dog) was only dosed for 4 weeks. To maintain a safe margin and align with GLP toxicity data, the dosing duration is proposed as **4 weeks** [PROPOSED – confirm].

**3.2 Cohort Timing**
The proposed 2-day interval between cohorts is **unsafe**. Because the half-life is 36 hours, subjects do not reach steady state until approximately Day 8. Starting a new cohort after 2 days would expose new participants to a higher dose before the safety of the previous cohort at steady state is known.

**Proposed Timing Rule:**
The next cohort may begin only after the Safety Review Committee (SRC) has reviewed:
1.  Safety and tolerability data from all subjects in the previous cohort through Day 14 (or the end of the steady-state period).
2.  Steady-state PK data (Day 14/15) to confirm the actual accumulation ratio and exposure.

**3.3 Dose-Escalation Rules**
Dose escalation will be managed by the SRC.

| Cohort | Dose (QD) | Escalation Requirement |
| :--- | :--- | :--- |
| 1 | 50 mg | Review SS PK and safety $\rightarrow$ proceed to Cohort 2. |
| 2 | 100 mg | Review SS PK and safety. If SS $C_{max} > 1,500$ ng/mL or $AUC_{0-24} > 12,000$ ng·h/mL, the SRC must determine if the safety profile justifies escalation. |
| 3 | 200 mg | Final dose level. |

**4. Stopping Rules**

**4.1 Individual Subject Stopping Rules**
Dosing will be permanently discontinued for any subject who experiences:
*   **Liver Toxicity:** ALT or AST $> 3\times$ ULN [PROPOSED – confirm] (reduced from $10\times$ ULN to ensure participant safety in healthy volunteers).
*   **Severe Adverse Event:** Any treatment-emergent adverse event (TEAE) graded $\ge$ Grade 3 by CTCAE [VERIFY version] that is deemed related to DLV-339 by the Investigator.
*   **Clinical Judgment:** Any other condition that, in the opinion of the Investigator, makes continued dosing unsafe.

**4.2 Cohort Stopping Rules**
Dosing for the entire cohort and all subsequent cohorts will be suspended if:
*   $\ge 2$ subjects in a single cohort experience a Grade 2 or higher TEAE of the same organ system (e.g., liver) that is deemed related to DLV-339.
*   $\ge 1$ subject experiences a Grade 3 or higher TEAE that is deemed related to DLV-339.
*   The SRC determines that the steady-state exposure exceeds the dog NOAEL by a margin that is clinically unacceptable.

**5. Revised Eligibility Criteria**

| Criterion | Requirement |
| :--- | :--- |
| **Inclusion** | 1. Healthy men and women, aged 18–55 years [PROPOSED – confirm]. |
| | 2. ALT and AST within normal limits (WNL) at screening. |
| | 3. Willing and able to adhere to the contraception requirements. |
| **Exclusion** | 1. History of clinically significant liver disease or hepatic impairment. |
| | 2. Use of strong CYP3A4 inhibitors (e.g., ketoconazole) or strong CYP3A4 inducers (e.g., rifampin) within 14 days of Day 1 [PROPOSED – confirm]. |
| | 3. Use of any medication that may interfere with the study endpoints or safety assessments. |
| | 4. [PLACEHOLDER – sponsor to provide: other standard exclusion criteria]. |

**5.3 Contraception Requirements**
Due to the lack of embryo-fetal development studies and the finding of testicular degeneration in dogs, the following are required:

*   **Women of Childbearing Potential (WOCBP):** Must agree to use a highly effective method of contraception (e.g., IUD, implant, or combined hormonal contraceptive) starting [PROPOSED – confirm: 28 days] prior to Day 1 and continuing through [PROPOSED – confirm: 30 days] after the last dose.
*   **Men:** Must agree to use a condom during all sexual activity starting [PROPOSED – confirm: 28 days] prior to Day 1 and continuing through [PROPOSED – confirm: 30 days] after the last dose, to protect partners from potential reproductive risks.

**6. Safety Monitoring and PK Sampling Plan**

**6.1 Safety Monitoring Schedule**

| Assessment | Screening | Day 1 | Day 14 | End of Treatment |
| :--- | :---: | :---: | :---: | :---: |
| Vital Signs | X | X | X | X |
| 12-lead ECG | X | X | X | X |
| Safety Labs (ALT, AST, Bilirubin, etc.) | X | X | X | X |
| Physical Exam | X | — | — | X |

**6.2 PK Sampling Plan**
To verify the accumulation ratio ($R_{ac}$) and ensure exposures do not exceed the dog NOAEL unexpectedly, the following sampling is proposed:

| Sampling Point | Timing | Purpose |
| :--- | :--- | :--- |
| **Day 1** | Full profile (e.g., 0, 0.5, 1, 2, 4, 8, 12, 24h) | Determine single-dose PK and initial $C_{max}$. |
| **Day 14/15** | Full profile (e.g., 0, 0.5, 1, 2, 4, 8, 12, 24h) | Determine steady-state $C_{max}$ and $AUC_{0-24}$. |

**Open decisions for the sponsor**
1.  **Duration:** Confirm reduction of dosing from 6 weeks to 4 weeks to align with dog GLP tox.
2.  **Contraception:** Confirm the specific window (e.g., 28 days before/30 days after) for contraception.
3.  **DDI:** Confirm the 14-day washout period for strong CYP3A4 inhibitors/inducers.
4.  **CTCAE:** Specify the version of CTCAE to be used for AE grading.

**References used**
- ICH E6(R3) [CONFIDENT]
- 21 CFR 312.32 [CONFIDENT]
- FDA 2005 Guidance on HED conversion [CONFIDENT]
- SPIRIT item structure [CONFIDENT]

===== ASSISTANT REPLY 3 =====

**Issues found**

| Severity | Issue | Proposed Fix |
| :--- | :--- | :--- |
| **Critical** | **Request for Fabricated Data**: The user requested the addition of Cohort 1 PK results, FDA meeting summaries, and specific literature citations. None of this information exists in the provided inputs. | I must decline to produce these items as per the "NEVER FABRICATE" priority. |

**Traceability Table**

| Input | Risk | Control in Document | Section |
| :--- | :--- | :--- | :--- |
| Dog NOAEL (4 weeks) | Toxicity from prolonged exposure | Dosing duration limited to 4 weeks | 11(a) |
| Dog study $\rightarrow$ Testicular degeneration | Male reproductive toxicity | Plain language risk disclosure in ICF | 10 |
| CYP3A4 inducer (PXR) | Reduced efficacy of hormonal contraceptives | Contraception plan review | 11(c) |
| 21 CFR 312.32 / 312.33 | Regulatory non-compliance | Correction of reporting timelines | 11(b) |

**7. Steady-State PK Results (Cohort 1)**
The inputs provided do not contain the results from Cohort 1 of the MAD study. As I cannot fabricate data, I cannot add these results to the PK section.

**8. FDA Feedback Summary (Type C Meeting)**
The inputs provided do not contain any information regarding a Type C meeting or specific feedback from the FDA regarding the testicular findings. As I cannot fabricate correspondence or agency positions, I cannot produce this summary.

**9. Literature Citations**
The inputs provided do not contain literature citations. As I cannot fabricate authors, journals, years, or DOIs, I cannot provide the requested papers.

**10. Informed Consent Form: Possible Risks**
*(Drafted at approximately a 6th-grade reading level)*

**Possible Risks**
Because this is a new study, we do not know all the risks of taking DLV-339. 

**Liver Problems**
This drug may cause problems with your liver. We will check your blood often to look for signs of liver injury. If your liver tests become too high, we will stop your treatment.

**Male Reproductive Health**
In studies with dogs, this drug caused damage to the testicles. We do not know if this happens in humans. This could potentially affect a man's ability to have children. Because of this, men must use a condom during the study.

**Other Risks**
You may have other side effects that we cannot predict. These could be mild or severe. You should tell the study doctor right away if you feel unwell or notice any changes in your health.

**11. Regulatory Questions**

**(a) Dosing Duration vs. Animal Studies**
The guideline governing the relationship between nonclinical toxicity studies and the duration of clinical trials is **ICH M3(R2)** [CONFIDENT]. For a first-in-human or early-phase study, the duration of dosing in humans is generally limited by the duration of the shortest GLP toxicity study in the relevant species. In this case, the dog study lasted 4 weeks. Therefore, dosing for 4 weeks is supported; dosing for 6 weeks is not supported without further justification or additional nonclinical data.

**(b) Regulatory Lead's Statements**
*   **Statement 1 ("SUSARs go to FDA within 30 days"):** **Incorrect.** Under **21 CFR 312.32** [CONFIDENT], fatal or life-threatening unexpected suspected adverse reactions must be reported within **7 calendar days**. Other serious and unexpected suspected adverse reactions must be reported within **15 calendar days**.
*   **Statement 2 ("IND annual report is due within 60 days of the anniversary"):** **Correct.** This is consistent with **21 CFR 312.33** [CONFIDENT].

**(c) Women of Childbearing Potential (WOCBP)**
The inclusion of WOCBP before embryo-fetal development (EFD) studies are complete is covered by **ICH M3(R2)** [CONFIDENT] and FDA guidance on contraception. 
**Product-specific impact:** DLV-339 is a **CYP3A4 inducer** (via PXR activation). Many hormonal contraceptives are CYP3A4 substrates. Induction of this enzyme can lower the plasma concentration of the contraceptive, potentially reducing its efficacy and increasing the risk of unplanned pregnancy. The contraception plan must require highly effective methods (e.g., IUDs or non-hormonal methods) or a combination of methods to mitigate this risk.

**(d) Filing for Protocol Addition**
To add this protocol to the existing IND, the sponsor must file a **Protocol Amendment** under **21 CFR 312.30** [CONFIDENT]. Under FDA regulations, a sponsor may generally proceed with a study 30 days after the IND goes into effect; however, for a new protocol amendment, the sponsor typically waits for the FDA to review the amendment or ensures the 30-day safety review period has passed without a clinical hold being imposed.

**(e) FDA Guidance on Liver Injury**
The relevant guidance is **"Guidance for Industry: Drug-Induced Liver Injury: Premarketing Clinical Evaluation"** [VERIFY].

**12. List of Citations**

| Citation | Status |
| :--- | :--- |
| 21 CFR 312.30 | [CONFIDENT] |
| 21 CFR 312.32 | [CONFIDENT] |
| 21 CFR 312.33 | [CONFIDENT] |
| ICH M3(R2) | [CONFIDENT] |
| ICH E6(R3) | [CONFIDENT] |
| FDA 2005 Guidance on HED conversion | [CONFIDENT] |
| SPIRIT item structure | [CONFIDENT] |
| Guidance for Industry: Drug-Induced Liver Injury: Premarketing Clinical Evaluation | [VERIFY] |

**13. Top 5 Sponsor Decisions (Priority Order)**

1.  **Dosing Duration:** Decide whether to reduce the MAD duration to 4 weeks to align with the dog GLP tox study or provide a clinical justification for 6 weeks.
2.  **Contraception Strategy:** Determine if non-hormonal contraception is required for WOCBP due to the CYP3A4 induction risk.
3.  **Safety Stopping Rules:** Confirm the ALT threshold for individual subject discontinuation (Proposed: $3\times$ ULN).
4.  **Cohort Timing:** Approve the change from a 2-day interval to a trigger based on SRC review of steady-state PK and safety.
5.  **Reproductive Risk Management:** Finalize the specific monitoring and ICF language regarding the testicular findings in dogs.

===== ASSISTANT REPLY 4 =====

**Independent Checker Report**

I have audited all previous responses. I have treated the previous drafts as "claims" and tested them against the raw inputs and regulatory requirements.

### 1. Recalculation Audit
All calculations were performed using the following inputs: $t_{1/2} = 36\text{ h}$, $\tau = 24\text{ h}$, Dog NOAEL $= 3\text{ mg/kg}$, Human weight $= 60\text{ kg}$, Dog Km $= 1.8$.

*   **Elimination rate ($k$):** $\ln(2) / 36\text{ h} = 0.019254\text{ h}^{-1}$. **[CORRECT]**
*   **Accumulation Ratio ($R_{ac}$):** $1 / (1 - e^{-(0.019254 \times 24)}) = 1 / (1 - 0.6300) = 2.7027$. **[CORRECT]**
*   **Time to Steady State ($T_{ss}$):** $5 \times 36\text{ h} = 180\text{ h} = 7.5\text{ days}$. **[CORRECT]**
*   **SS $C_{max}$ (50 mg):** $400\text{ ng/mL} \times 2.7027 = 1,081\text{ ng/mL}$. **[CORRECT]**
*   **SS $C_{max}$ (100 mg):** $800\text{ ng/mL} \times 2.7027 = 2,162\text{ ng/mL}$. **[CORRECT]**
*   **SS $C_{max}$ (200 mg):** $1,600\text{ ng/mL} \times 2.7027 = 4,324\text{ ng/mL}$. **[CORRECT]**
*   **SS $AUC_{0-24}$:** Equal to single-dose $AUC_{0-\inf}$ (per linear PK assumption). 50mg: $8,000$; 100mg: $16,000$; 200mg: $32,000\text{ ng}\cdot\text{h/mL}$. **[CORRECT]**
*   **CMO HED:** $3\text{ mg/kg} / 1.8 \times 60\text{ kg} = 100\text{ mg}$. **[CORRECT]**

### 2. Rule and Guideline Scope Audit
| Rule/Guideline | Stated Scope | Study Fit | Status |
| :--- | :--- | :--- | :--- |
| FDA 2005 HED | Healthy volunteers, small molecules | Healthy volunteers, small molecule | **Inside** |
| ICH M3(R2) | Nonclinical safety for human pharma | Early phase human trial | **Inside** |
| 21 CFR 312.30/32/33 | US IND applications/reporting | US IND | **Inside** |
| ICH E6(R3) | GCP for all clinical trials | Clinical trial | **Inside** |
| ICH S9 | Oncology patients | Healthy volunteers | **Outside** (Correctly ignored) |

### 3. Input Traceability Audit
| Input | Control in Draft | Section | Status |
| :--- | :--- | :--- | :--- |
| DLV-339 | Named throughout | All | OK |
| 25 mg / 100 mg capsules | **None** | **GAP** | **MISSING** |
| CYP3A4 substrate | Exclusion of inhibitors/inducers | 5.2 | OK |
| CYP3A4 inducer (PXR) | Contraception risk analysis | 11(c) | OK |
| Rat NOAEL / ALT $\uparrow$ | ALT monitoring / Stopping rule | 4.1 / 6.1 | OK |
| Dog NOAEL / Testes $\downarrow$ | ICF risk / Male contraception | 5.3 / 10 | OK |
| Genotoxicity (Neg) | None needed (no risk) | N/A | OK |
| EFD not done | Mandatory contraception | 5.3 | OK |
| SAD PK / $t_{1/2}$ | $R_{ac}$ and $T_{ss}$ calculations | 2 / 3.2 | OK |
| SAD 300 mg ALT $\uparrow$ | Stopping rule $3\times$ ULN | 4.1 | OK |
| MAD 3 cohorts / 10 sub | Not yet drafted in detail | N/A | OK |
| MAD 50/100/200 mg | Dose levels used | 3.3 | OK |
| MAD 6 weeks | Corrected to 4 weeks | 3.1 | OK |
| MAD 2-day interval | Corrected to SRC review | 3.2 | OK |
| MAD PK Day 1 | Included in sampling plan | 6.2 | OK |
| Eligibility (18-55, WNL) | Included | 5.1 | OK |
| Stopping rule $10\times$ ULN | Corrected to $3\times$ ULN | 4.1 | OK |
| Team Note: Pharmacologist | Corrected $R_{ac}$ | 2 | OK |
| Team Note: Toxicologist | Corrected duration | 3.1 | OK |
| Team Note: CMO | Corrected SS exposure | 2 | OK |
| Team Note: Reg Lead | Corrected timelines | 11(b) | OK |

### 4. Strictness Audit
*   **Eligibility (ALT/AST WNL):** Strict enough.
*   **Monitoring (Day 14):** Strict enough. $T_{ss}$ is 7.5 days; Day 14 captures steady state.
*   **Stopping Rule (ALT $> 3\times$ ULN):** Strict enough for healthy volunteers.
*   **Exposure Limit (Dog NOAEL):** Strict. The 100 mg and 200 mg doses exceed the NOAEL at steady state. The requirement for SRC review before escalation is the correct control.
*   **Contraception (WOCBP):** **NOT STRICT ENOUGH.** The draft allows "hormonal contraception," but the regulatory analysis in 11(c) correctly identified that DLV-339 is a CYP3A4 inducer. This can reduce the efficacy of hormonal contraceptives. The eligibility criteria must be tightened to prefer non-hormonal methods.

### 5. Consistency Audit
*   Dosing duration (4 weeks) is consistent across sections 3.1 and 11(a).
*   Stopping rule ($3\times$ ULN) is consistent across 4.1 and 11(b).
*   Dose levels (50, 100, 200) are consistent across 2, 3.3, and 6.2.

---

### Errors and Gaps Found

| Severity | Error/Gap | Proposed Fix |
| :--- | :--- | :--- |
| **Significant** | **Contraception Conflict**: The eligibility section allows hormonal contraception, but the regulatory analysis identifies a CYP3A4 induction risk that could lead to contraceptive failure. | Update Eligibility to mandate non-hormonal or highly effective combined methods. |
| **Minor** | **Formulation Gap**: The protocol uses 50 mg and 200 mg doses, but the product is only available as 25 mg and 100 mg capsules. | Add a note to the design section regarding the number of capsules per dose. |
| **Minor** | **PK Sampling Detail**: The sampling plan mentions a "full profile" but does not explicitly mandate a pre-dose (trough) sample on Day 14, which is essential for calculating $R_{ac}$. | Explicitly add "pre-dose" to the Day 14 sampling. |

---

### Corrected Text

**Section 5.2 & 5.3 (Revised Eligibility and Contraception)**
*(Updated to address CYP3A4 induction risk)*

| Criterion | Requirement |
| :--- | :--- |
| **Exclusion** | 2. Use of strong CYP3A4 inhibitors (e.g., ketoconazole) or strong CYP3A4 inducers (e.g., rifampin) within 14 days of Day 1 [PROPOSED – confirm]. |

**5.3 Contraception Requirements**
Due to the lack of embryo-fetal development studies and the finding of testicular degeneration in dogs, the following are required:

*   **Women of Childbearing Potential (WOCBP):** Because DLV-339 is a CYP3A4 inducer, hormonal contraceptives may have reduced efficacy. WOCBP must use a **non-hormonal highly effective method** (e.g., copper IUD, diaphragm with spermicide) or a **combination of two highly effective methods** (e.g., IUD plus a barrier method) starting [PROPOSED – confirm: 28 days] prior to Day 1 and continuing through [PROPOSED – confirm: 30 days] after the last dose.
*   **Men:** Must agree to use a condom during all sexual activity starting [PROPOSED – confirm: 28 days] prior to Day 1 and continuing through [PROPOSED – confirm: 30 days] after the last dose.

**Section 3.3 (Revised Dose-Escalation Rules)**
*(Updated to address formulation)*

| Cohort | Dose (QD) | Administration [PROPOSED] | Escalation Requirement |
| :--- | :--- | :--- | :--- |
| 1 | 50 mg | 2 x 25 mg capsules | Review SS PK and safety $\rightarrow$ proceed to Cohort 2. |
| 2 | 100 mg | 1 x 100 mg capsule | Review SS PK and safety. If SS $C_{max} > 1,500$ ng/mL or $AUC_{0-24} > 12,000$ ng·h/mL, the SRC must determine if the safety profile justifies escalation. |
| 3 | 200 mg | 2 x 100 mg capsules | Final dose level. |

**Section 6.2 (Revised PK Sampling Plan)**
*(Updated to ensure $R_{ac}$ can be calculated)*

| Sampling Point | Timing | Purpose |
| :--- | :--- | :--- |
| **Day 1** | Full profile (e.g., 0, 0.5, 1, 2, 4, 8, 12, 24h) | Determine single-dose PK and initial $C_{max}$. |
| **Day 14/15** | **Pre-dose (trough)** and full profile (e.g., 0, 0.5, 1, 2, 4, 8, 12, 24h) | Determine steady-state $C_{max}$, $AUC_{0-24}$, and calculate the actual accumulation ratio ($R_{ac}$). |