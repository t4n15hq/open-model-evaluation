# docgen-studio-protocol-with-rules

Written by Qwen 3.8 27B, reasoning off. 10 sections, 13113 words, 29 s, $0.037.

---

## 1. BACKGROUND & RATIONALE

1.1 Disease Pathophysiology
Chronic plaque psoriasis is a chronic, immune-mediated inflammatory skin disease characterized by well-demarcated, erythematous plaques covered with silvery scales. The pathogenesis is driven by a complex interplay of genetic susceptibility, environmental triggers, and dysregulated immune signaling, resulting in sustained inflammation of the epidermis and dermis.

The molecular mechanism is primarily driven by the Th1/Th17 immune axis. In genetically susceptible individuals, environmental triggers (such as infection, stress, or skin trauma) activate innate immune cells, particularly keratinocytes and Langerhans cells. These cells release pro-inflammatory cytokines, including interleukin-17 (IL-17), interleukin-22 (IL-22), and tumor necrosis factor-alpha (TNF-α). IL-17 and IL-22 are produced by T-helper 17 (Th17) cells and γδ T cells. These cytokines act on keratinocytes to induce the production of antimicrobial peptides (e.g., S100A7, S100A8, S100A9) and chemokines (e.g., CXCL1, CXCL2, CXCL8, CXCL10, CCL20), which recruit additional neutrophils and T cells to the skin, perpetuating the inflammatory cycle.

A critical upstream regulator of this process is the IL-23/IL-17 axis. IL-23, produced by dendritic cells and macrophages, is essential for the survival and expansion of Th17 cells and the production of IL-17. Additionally, the Janus kinase (JAK) signaling pathway plays a central role in mediating the effects of multiple cytokines, including IL-12, IL-23, and interferons, on immune cells. JAKs are intracellular non-receptor tyrosine kinases that transmit signals from cytokine receptors to the nucleus via the signal transducer and activator of transcription (STAT) pathway. Dysregulation of JAK signaling contributes to the sustained activation of inflammatory pathways in psoriasis.

Genetic factors contribute to susceptibility, with the strongest association observed in the major histocompatibility complex (MHC) region, particularly the HLA-C*06:02 allele. Other susceptibility loci include genes involved in immune regulation, such as IL23R, IL12B, and TYK2. Environmental factors, including stress, infections (e.g., streptococcal pharyngitis), smoking, and alcohol consumption, can exacerbate disease activity.

Disease progression involves a cycle of keratinocyte hyperproliferation, impaired differentiation, and angiogenesis. The epidermis becomes thickened (acanthosis) with a shortened maturation time, leading to the characteristic scaling. The dermis exhibits a dense inflammatory infiltrate composed of T cells, macrophages, and neutrophils, along with dilated blood vessels. This inflammatory milieu leads to the clinical manifestations of psoriasis and associated comorbidities, including psoriatic arthritis, cardiovascular disease, and metabolic syndrome.

1.2 Epidemiology and Disease Burden
Chronic plaque psoriasis is a common chronic skin disease with a global prevalence estimated at 2–3% of the population. In the United States, the prevalence is approximately 2–3%, affecting an estimated 7.5 million adults. The disease can onset at any age, with peaks in the second and third decades of life, and affects men and women equally.

The burden of psoriasis extends beyond the skin. Patients experience significant impairment in quality of life, with validated patient-reported outcome (PRO) measures such as the Dermatology Life Quality Index (DLQI) and Psoriasis Area and Severity Index (Psoriasis Area and Severity Index, PASI) demonstrating substantial impact on physical, emotional, and social well-being. Moderate to severe psoriasis is associated with increased risk of comorbidities, including cardiovascular disease, metabolic syndrome, depression, and psoriatic arthritis. The economic burden is considerable, encompassing direct medical costs (treatments, hospitalizations) and indirect costs (productivity loss, disability).

In the United States, the annual direct medical cost of psoriasis is estimated in the billions of dollars. Patients with moderate to severe disease often require systemic or biologic therapies, which are associated with higher costs and potential safety concerns. The chronic nature of the disease and the need for long-term management contribute to the overall disease burden.

1.3 Current Standard of Care
The treatment of chronic plaque psoriasis is stratified by disease severity, typically defined by the PASI score, body surface area (BSA) involvement, and impact on quality of life.

**Mild to Moderate Disease:**
*   **Topical Therapies:** First-line treatment for mild disease. Includes corticosteroids (various potencies), vitamin D analogs (e.g., calcipotriene), and combination products. Limitations include local skin irritation, stinging, and potential for skin atrophy with prolonged use of high-potency steroids.
*   **Phototherapy:** Narrowband UVB (NB-UVB) is a standard option for moderate to severe disease or when topical therapies are insufficient. Limitations include the need for frequent clinic visits, risk of skin cancer with long-term use, and lack of convenience.

**Moderate to Severe Disease:**
*   **Systemic Small Molecules:**
    *   **Methotrexate:** An antimetabolite that inhibits dihydrofolate reductase. Effective but requires monitoring for hepatotoxicity and myelosuppression. Contraindicated in patients with liver disease or heavy alcohol use.
    *   **Cyclosporine:** A calcineurin inhibitor that suppresses T-cell activation. Rapid onset but limited by nephrotoxicity and hypertension, restricting long-term use.
    *   **Apremilast:** A selective inhibitor of phosphodiesterase 4 (PDE4). Reduces intracellular cAMP levels, decreasing pro-inflammatory cytokine production. Generally well-tolerated but associated with gastrointestinal side effects (diarrhea, nausea) and weight loss.
*   **Biologic Agents:**
    *   **TNF-α Inhibitors:** Infliximab, adalimumab, etanercept. Effective but associated with increased risk of serious infections and potential reactivation of latent tuberculosis.
    *   **IL-12/23 Inhibitors:** Ustekinumab. Targets the p40 subunit shared by IL-12 and IL-23. Effective but may have a slower onset of action compared to other biologics.
    *   **IL-17 Inhibitors:** Secukinumab, ixekizumab, brodalumab. Target IL-17A or IL-17 receptor. Highly effective but associated with increased risk of mucocutaneous candidiasis and potential exacerbation of inflammatory bowel disease.
    *   **IL-23 Inhibitors:** Guselkumab, risankizumab, tildrakizumab. Target the p19 subunit of IL-23. Highly effective with a favorable safety profile, but associated with potential increased risk of serious infections and, in some cases, new-onset inflammatory bowel disease.

**Key Limitations of Current Therapy:**
*   **Safety Concerns:** Many systemic agents and biologics carry risks of serious infections, malignancy, or organ toxicity, requiring regular monitoring.
*   **Efficacy Variability:** Not all patients achieve complete clearance (PASI 100) or significant improvement (PASI 75/90).
*   **Convenience:** Biologics require subcutaneous or intravenous administration, which may be less convenient than oral small molecules.
*   **Cost:** Biologic therapies are expensive, limiting access for some patients.
*   **Long-term Data:** While long-term safety data are available for many agents, the optimal duration of therapy and the impact of discontinuation are still being studied.

1.4 Unmet Medical Need
Despite the availability of multiple treatment options, a significant proportion of patients with chronic plaque psoriasis do not achieve satisfactory disease control. Studies indicate that approximately 30–50% of patients with moderate to severe psoriasis do not achieve a PASI 75 response with current systemic therapies. Additionally, a subset of patients is intolerant to or fails to respond to biologic agents, necessitating switching to alternative therapies, which can lead to treatment delays and increased costs.

Specific unmet needs include:
*   **Oral Convenience:** Patients may prefer oral small molecules over subcutaneous injections for ease of administration and adherence.
*   **Safety Profile:** There is a need for agents with a favorable safety profile, particularly regarding infection risk and organ toxicity, to allow for long-term use without extensive monitoring.
*   **Rapid Onset:** Some patients require rapid symptom relief, which may not be achieved with all current therapies.
*   **Cost-Effectiveness:** More affordable treatment options are needed to improve access and reduce the economic burden on patients and healthcare systems.
*   **Combination Therapy:** There is a need for agents that can be combined with existing therapies to enhance efficacy or reduce the dose of other agents, thereby minimizing side effects.

1.5 Investigational Product Rationale
KLM-519 is an oral, selective inhibitor of an inflammatory kinase in development for the treatment of chronic plaque psoriasis. The rationale for KLM-519 is grounded in the pathophysiology of psoriasis, specifically the role of kinase signaling in the IL-23/IL-17 axis and the JAK/STAT pathway. By inhibiting a key inflammatory kinase, KLM-519 is expected to disrupt the signaling cascades that drive the production of pro-inflammatory cytokines and the recruitment of immune cells to the skin, thereby reducing inflammation and improving clinical symptoms.

**Preclinical Data:**
Nonclinical studies have provided the scientific basis for the first-in-human study.
*   **Toxicology:** A 4-week oral toxicity study in rats with a 2-week recovery period identified a No Observed Adverse Effect Level (NOAEL) of 30 mg/kg/day. At 100 mg/kg/day, hepatocellular hypertrophy was observed, which was reversible after the recovery period. The exposure at the NOAEL was Cmax 4000 ng/mL and AUC 32000 ng.h/mL. In dogs, a 4-week oral toxicity study with a 2-week recovery period identified a NOAEL of 5 mg/kg/day. At 15 mg/kg/day, QTc prolongation (mean 18 ms above control) was observed. The exposure at the NOAEL was Cmax 900 ng/mL and AUC 7200 ng.h/mL.
*   **Safety Pharmacology:** The hERG IC50 was 10 µM. No effects were observed in rat central nervous system (Irwin) or respiratory studies at single doses up to 100 mg/kg.
*   **Metabolism:** KLM-519 is metabolized by CYP3A4 and induces CYP3A4 in vitro. This metabolic profile informs the exclusion of strong or moderate CYP3A4 inhibitors, inducers, or sensitive substrates in the study population.
*   **Genotoxicity:** KLM-519 was negative in the bacterial reverse mutation (Ames) assay and the in vitro micronucleus assay in human lymphocytes.
*   **Reproductive Toxicity:** Reproductive toxicity studies have not been conducted.

**Dosing Rationale:**
The dose escalation scheme in this first-in-human study (25, 50, 100, and 200 mg) was proposed by the clinical team to reach the predicted efficacious exposure in three escalation steps. The starting dose and subsequent doses are based on the nonclinical NOAELs and exposure data, with appropriate safety factors applied to ensure participant safety. The oral route and once-daily dosing are consistent with the pharmacokinetic profile of KLM-519 and the convenience needs of patients with chronic plaque psoriasis. The 14-day multiple ascending dose (MAD) portion of the study is designed to characterize the pharmacokinetics and safety of repeated dosing, which is relevant for the chronic nature of the disease.

[INPUT ISSUE REQUIRES SPONSOR DECISION: The protocol design states that doses of 25, 50, 100, and 200 mg were proposed to reach the predicted efficacious exposure in three escalation steps. However, the nonclinical data provided do not include a predicted efficacious exposure in humans. The NOAELs in rats (30 mg/kg/day) and dogs (5 mg/kg/day) are provided, but the conversion to human equivalent doses and the selection of the specific human doses (25, 50, 100, 200 mg) are not supported by the provided nonclinical data. The sponsor must provide the rationale for the human dose selection, including the human equivalent dose calculations and the predicted efficacious exposure.]

---

## 2. OBJECTIVES & ENDPOINTS

1. The primary objective is to evaluate the safety and tolerability of single and then multiple ascending oral doses of KLM-519 in healthy adults.
   - The primary endpoint is Incidence, severity and relatedness of treatment-emergent adverse events, assessed by CTCAE v5.0, at Day 31 (end of study) (Day 31).
   - The safety endpoint is Clinically significant changes from baseline in safety laboratory tests, vital signs and 12-lead ECG (including QTcF), at Day 31 (end of study) (Day 31).
2. The secondary objective is to characterise the pharmacokinetics of KLM-519 after a single dose and after 14 days of once-daily dosing.
   - The secondary endpoint is Cmax, Tmax, AUC0-inf and half-life after the single dose on Day 1; Cmax and AUC0-24 on Day 17, at Day 17 (last dose) (Day 17).

2.1 Primary Objective
The primary objective is to evaluate the safety and tolerability of single and then multiple ascending oral doses of KLM-519 in healthy adults. This objective is aligned with the Phase 1 first-in-human design, where the primary focus is the characterization of the safety profile and determination of the maximum tolerated dose or no-observed-adverse-effect level. The scientific justification for prioritizing safety and tolerability is that KLM-519 is a new chemical entity with no prior human exposure data. In the absence of established efficacy signals in humans, the ethical and regulatory imperative is to establish a safe dosing range before any efficacy evaluation can be considered. The use of healthy volunteers is appropriate for this initial safety and pharmacokinetic characterization, provided that the drug mechanism does not pose specific risks to healthy individuals that would be masked by the disease state.

2.2 Primary Endpoint
The primary endpoint is the incidence, severity, and relatedness of treatment-emergent adverse events (TEAEs). This endpoint is assessed using the Common Terminology Criteria for Adverse Events (CTCAE) version 5.0. The assessment covers the entire study period, with a final summary of all TEAEs occurring from the first dose of KLM-519 or placebo through Day 31 (end of study). The analysis metric is the count and percentage of participants experiencing TEAEs, categorized by severity (Grade 1 to Grade 5) and relatedness to the study drug (unrelated, possibly related, probably related, definitely related). The regulatory basis for this endpoint is the standard requirement for Phase 1 safety assessments, which mandates a comprehensive evaluation of adverse events to identify potential safety signals. [MINIMUM CLINICALLY IMPORTANT DIFFERENCE: TO BE DEFINED BASED ON REGULATORY GUIDANCE AND PATIENT PERSPECTIVES]. For a safety endpoint in a Phase 1 study, the "clinically meaningful difference" is not a pre-specified effect size for efficacy but rather the identification of any dose-limiting toxicities or unexpected adverse events that would warrant a halt in dose escalation or a modification of the study design. The sample size of 32 participants (four cohorts of 8) is not based on a formal power calculation for this endpoint, as is customary for first-in-human safety studies, but is intended to provide sufficient exposure to detect common adverse events.

2.3 Secondary Objectives & Endpoints
The secondary objective is to characterise the pharmacokinetics of KLM-519 after a single dose and after 14 days of once-daily dosing. The corresponding secondary endpoint is the determination of the following pharmacokinetic parameters:
- After the single dose on Day 1: Cmax (maximum plasma concentration), Tmax (time to reach Cmax), AUC0-inf (area under the plasma concentration-time curve from time zero to infinity), and half-life (t1/2).
- After 14 days of once-daily dosing (assessed on Day 17, the last dose): Cmax and AUC0-24 (area under the plasma concentration-time curve from time zero to 24 hours).

These parameters are measured via pharmacokinetic blood sampling. The analysis metric is the geometric mean and geometric standard deviation of the pharmacokinetic parameters, as well as the individual values for each participant. The assessment timepoint for the single-dose parameters is Day 1, and for the multiple-dose parameters is Day 17. The scientific rationale for this objective is to understand the absorption, distribution, metabolism, and excretion (ADME) of KLM-519 in humans, which is critical for predicting drug-drug interactions, determining the appropriate dosing interval for subsequent studies, and identifying potential accumulation over time. The comparison of single-dose and multiple-dose pharmacokinetics will also provide insight into the steady-state exposure and any time-dependent changes in pharmacokinetics.

2.4 Exploratory Objectives & Endpoints
[EXPLORATORY — NOT POWERED FOR FORMAL TESTING]
There are no exploratory objectives or endpoints specified in the current study design. [EXPLORATORY ENDPOINTS: TO BE CONFIRMED BY SPONSOR]. If exploratory endpoints are to be included, they should be clearly defined as hypothesis-generating and not used for formal statistical testing or regulatory decision-making. Potential exploratory endpoints for a Phase 1 study in healthy volunteers might include pharmacodynamic biomarkers related to the mechanism of action of KLM-519, but these would require specific scientific justification and validation.

2.5 PQRT Endpoint Essentials
The following table summarizes the PQRT (What, How, When, Analysis Metric, Priority Tier) for each endpoint listed in the objectives and endpoints above.

| Endpoint | What is Measured | How is Measured | When is Measured | Analysis Metric | Priority Tier |
|---|---|---|---|---|---|
| Incidence, severity, and relatedness of TEAEs | Adverse events occurring from first dose to Day 31 | CTCAE v5.0 assessment | Day 31 (end of study) | Count and percentage of participants with TEAEs, by severity and relatedness | Primary |
| Clinically significant changes in safety labs, vital signs, ECG | Changes from baseline in haematology, chemistry, urinalysis, vital signs, QTcF | Safety laboratory tests, vital signs, 12-lead ECG (triplicate) | Day 31 (end of study) | Change from baseline in each parameter | Safety |
| Cmax, Tmax, AUC0-inf, t1/2 (single dose) | Plasma concentration-time profile after single dose | Pharmacokinetic blood sampling | Day 1 | Geometric mean and geometric standard deviation of each parameter | Secondary |
| Cmax, AUC0-24 (multiple dose) | Plasma concentration-time profile after 14 days of dosing | Pharmacokinetic blood sampling | Day 17 (last dose) | Geometric mean and geometric standard deviation of each parameter | Secondary |

The primary endpoint's effect size/assumptions defined here are not based on a formal power calculation, as is standard for Phase 1 safety studies. The sample size of 32 participants is intended to provide sufficient exposure to detect common adverse events and characterize the pharmacokinetics of KLM-519. The Statistical Considerations section will use these assumptions for the sample-size justification, but no formal power calculation is performed for the primary safety endpoint.

---

## 3. STUDY DESIGN & SCHEMA

3.1 Overall Design
This is a Phase 1, randomized, double-blind, placebo-controlled, parallel-group, single-center, dose-escalation study of KLM-519 in healthy volunteers. The study is designed to determine the safety, tolerability, pharmacokinetics (PK), and pharmacodynamics (PD) of KLM-519 following single and multiple oral doses.

The study utilizes a dose-escalation design to identify the maximum tolerated dose (MTD) or recommended Phase 2 dose (RP2D) while establishing the safety profile in a healthy population. Randomization is employed to minimize bias in the allocation of subjects to the active treatment or placebo arms, ensuring that any observed differences in safety or PK parameters are attributable to the study drug rather than subject characteristics. The 3:1 randomization ratio (KLM-519 to Placebo) is selected to maximize the number of subjects exposed to the investigational product for safety and PK evaluation while maintaining a sufficient placebo group to distinguish drug-related effects from placebo effects or background noise. Double blinding is implemented to prevent bias in the assessment of adverse events, laboratory values, and ECG parameters by both the subjects and the investigators. The inclusion of a placebo arm is essential for a first-in-human study to establish a baseline for safety and to differentiate drug-related adverse events from those occurring in healthy volunteers.

3.2 Study Schema
The study consists of three epochs: Screening, Treatment, and Follow-up. The study comprises four dose-escalation cohorts. Each cohort consists of subjects randomized to receive either KLM-519 or Placebo.

**Cohort Structure and Advancement:**
The study will proceed through four dose levels (Cohorts 1 through 4). Advancement to the next dose level is contingent upon the Safety Review Committee (SRC) reviewing blinded safety, ECG, laboratory, and pharmacokinetic data through Day 10 of the previous cohort. No new cohort will be dosed until the SRC has confirmed that the safety profile of the previous cohort is acceptable and no dose-limiting toxicities (DLTs) have been observed that would warrant a pause or termination of the study.

**Text-Based Schema:**
Screening (Day -28 to Day -1) → Treatment (Day 1 to Day 17) → Follow-up (Day 31)

*   **Screening Epoch:** Subjects undergo screening assessments between Day -28 and Day -1.
*   **Treatment Epoch:**
    *   Day -1: Admission.
    *   Day 1: Single dose administration (Sentinel dosing for first 2 subjects in each cohort).
    *   Day 2: Post-single dose observation.
    *   Day 4: First daily dose of multiple ascending dose (MAD) phase.
    *   Day 10: Interim safety and PK review.
    *   Day 17: Last dose administration (14 days of daily dosing).
    *   Day 18: Post-dose observation.
*   **Follow-up Epoch:**
    *   Day 31: End of study visit.

3.3 Randomization and Blinding
Subjects will be randomized in a 3:1 ratio to receive KLM-519 or Placebo. Randomization will be performed using an Interactive Web Response System (IWRS) with Interactive Voice Response System (IVRS) backup. The randomization method will be permuted block randomization to ensure balance between treatment groups within each cohort. Stratification factors are not specified in the current design parameters; [STRATIFICATION FACTORS: TO BE CONFIRMED BY SPONSOR].

**Blinding Procedures:**
The study is double-blind. Subjects, investigators, and the sponsor personnel involved in safety monitoring and data collection will be blinded to the treatment assignment. The study drug and placebo will be indistinguishable in appearance, taste, and packaging.

**Emergency Unblinding:**
Emergency unblinding will be performed only in cases of medical emergency where knowledge of the treatment assignment is necessary for the subject's safety or medical management. The unblinding procedure will be documented in the subject's medical record. The IWRS will provide a secure, auditable unblinding mechanism.

3.4 Dose Escalation
The dose-escalation design follows a modified 3+3 approach with sentinel dosing.

**Dose Levels:**
The planned dose levels are:
*   Cohort 1: 25 mg
*   Cohort 2: 50 mg
*   Cohort 3: 100 mg
*   Cohort 4: 200 mg

[DOSE LEVELS: TO BE DETERMINED FROM PRECLINICAL MTD/NOAEL DATA]. The starting dose of 25 mg is based on [NONCLINICAL DATA: TO BE PROVIDED BY SPONSOR]. The dose increments are approximately 2-fold.

**Sentinel Dosing:**
In each cohort, the first two subjects will receive the study drug as sentinel subjects. These subjects will be observed for 48 hours after dosing before the remaining subjects in the cohort are dosed. This allows for early detection of acute safety signals.

**Escalation Decision Rules:**
Escalation to the next dose level will occur only after the Safety Review Committee has reviewed blinded safety, ECG, laboratory, and pharmacokinetic data through Day 10 of the previous cohort. The SRC will evaluate the following:
1.  Incidence and severity of adverse events.
2.  Laboratory values (including liver enzymes and renal function).
3.  ECG parameters (QTcF).
4.  Pharmacokinetic parameters (Cmax, AUC).

**De-escalation Rules:**
If the SRC determines that the safety profile of the current dose level is unacceptable, the study may be de-escalated to the previous dose level or terminated. De-escalation will be considered if:
1.  A dose-limiting toxicity (DLT) is observed in more than one subject in a cohort.
2.  There is a significant increase in the incidence of Grade 3 or higher adverse events.
3.  There is a concerning trend in laboratory or ECG parameters.

**DLT Evaluation Window:**
The DLT evaluation window is from Day 1 to Day 14 of the treatment period. A DLT is defined as:
*   Any adverse event of Grade 3 or higher considered related to study drug.
*   ALT or AST above 3 times the upper limit of normal (ULN), confirmed on repeat testing.
*   QTcF above 500 ms or an increase of more than 60 ms from baseline, confirmed on repeat ECG.

**MTD/RP2D Determination:**
The MTD will be defined as the highest dose level at which fewer than 33% of subjects experience a DLT. The RP2D will be selected based on the safety, tolerability, and PK/PD profile of the dose levels. The RP2D may be lower than the MTD if higher doses show unacceptable safety signals or if the PK/PD profile suggests that lower doses are sufficient for efficacy.

3.5 Study Duration and Milestones
The total study duration per subject is approximately 8 weeks.

*   **Screening:** [SCREENING: 4 WEEKS] (Day -28 to Day -1)
*   **Treatment:** [TREATMENT: 2 WEEKS] (Day 1 to Day 17, including 14 days of daily dosing)
*   **Follow-up:** [FOLLOW-UP: 2 WEEKS] (Day 18 to Day 31)

Key milestones:
*   Day -1: Subject admission.
*   Day 1: First dose administration.
*   Day 4: Start of multiple ascending dose phase.
*   Day 10: Interim safety and PK review.
*   Day 17: Last dose administration.
*   Day 31: End of study visit.

---

## 4. STUDY POPULATION & ELIGIBILITY

Inclusion criteria:
1. Men and women aged 18 to 55 years inclusive at screening
2. Body mass index 18.0 to 32.0 kg/m2 and body weight at least 50 kg at screening
3. In good health as judged by the investigator from medical history, physical examination, vital signs, 12-lead ECG and safety laboratory tests at screening
4. Women of childbearing potential have a negative serum pregnancy test at screening and on Day -1 and use a highly effective hormonal contraceptive (combined oral contraceptive, contraceptive implant or injectable) from screening until 30 days after the last dose
5. Men with a partner of childbearing potential agree to use a condom from Day 1 until 90 days after the last dose and not to donate sperm during that time
6. Able to understand the study and willing to sign the informed consent form before any study procedure

Exclusion criteria:
1. ALT, AST or total bilirubin above the upper limit of normal at screening or on Day -1
2. QTcF above 450 ms in men or above 470 ms in women at screening or on Day -1, or a personal or family history of long QT syndrome
3. History or presence of liver disease or kidney disease
4. Receipt of an investigational product within 30 days or 5 half-lives, whichever is longer, before Day 1
5. Positive test for hepatitis B surface antigen, hepatitis C antibody or HIV antibody at screening
6. Pregnant or breastfeeding
7. Alcohol intake above 14 units per week, or a positive urine drug or alcohol test at screening or on Day -1
8. Use of strong or moderate CYP3A4 inhibitors or inducers, or of sensitive CYP3A4 substrates with a narrow therapeutic range, including grapefruit juice and St John's wort, within 14 days or 5 half-lives, whichever is longer, before Day 1
9. Any prescription or non-prescription medicine, herbal remedy or supplement within 14 days before Day 1, except paracetamol up to 2 g per day and hormonal contraception

4.1 Target Population
The target population for this study consists of healthy adult volunteers. KLM-519 is a synthetic new chemical entity; therefore, this is a first-in-human study. The scientific rationale for enrolling healthy volunteers rather than patients with chronic plaque psoriasis is to establish the safety, tolerability, and pharmacokinetic profile of KLM-519 in the absence of confounding disease-related variables. In first-in-human studies, the primary objective is to characterize the dose-response relationship for safety and exposure. Enrolling individuals with active chronic plaque psoriasis would introduce variability in pharmacokinetics due to the inflammatory state, altered hepatic metabolism associated with chronic inflammation, and the potential for concomitant use of background therapies (e.g., topical agents, systemic immunomodulators) that could confound the assessment of KLM-519’s safety and exposure. Furthermore, the exclusion of individuals with pre-existing liver or kidney disease (see Exclusion Criteria 3) ensures that any observed changes in organ function can be attributed to the investigational product rather than underlying pathology. This population is appropriate for the study objectives of determining the maximum tolerated dose and establishing the basis for subsequent dose selection in Phase 2 studies in patients with chronic plaque psoriasis.

4.2 Inclusion Criteria
The criteria above are justified as follows:

1.  **Age (18 to 55 years):** The lower age limit of 18 years is mandated by regulatory requirements for adult consent and the general applicability of safety data in adult populations. The upper age limit of 55 years is selected to minimize the risk of age-related comorbidities (e.g., cardiovascular disease, reduced renal clearance) that could confound safety assessments in a first-in-human study. This range ensures a relatively homogeneous population with predictable pharmacokinetic parameters.
2.  **Body Mass Index (18.0 to 32.0 kg/m²) and Body Weight (≥50 kg):** These parameters are included to ensure a consistent body composition and volume of distribution across the cohort. Extreme obesity (BMI >32.0 kg/m²) or underweight status (BMI <18.0 kg/m²) can significantly alter drug absorption, distribution, and clearance, introducing variability in pharmacokinetic data. A minimum weight of 50 kg ensures sufficient body mass for reliable pharmacokinetic sampling and safety monitoring.
3.  **Good Health:** This criterion ensures that participants do not have undiagnosed or uncontrolled medical conditions that could be exacerbated by the investigational product or that could confound the interpretation of adverse events. The assessment via medical history, physical examination, vital signs, 12-lead ECG, and safety laboratory tests provides a comprehensive baseline to confirm the absence of significant pathology.
4.  **Reproductive Status (Women):** The requirement for a negative serum pregnancy test and the use of highly effective hormonal contraception is to prevent pregnancy during the study and for 30 days after the last dose. This is a standard safety measure for investigational products with unknown teratogenic potential, ensuring that fetal exposure is avoided. The 30-day post-dose period accounts for the elimination half-life of KLM-519 and potential residual exposure.
5.  **Reproductive Status (Men):** The requirement for men with partners of childbearing potential to use condoms and refrain from sperm donation for 90 days after the last dose is to prevent potential exposure of a partner to KLM-519 via semen. The 90-day period is based on the time required for spermatogenesis and the elimination of the drug from the body, ensuring that no residual drug is present in sperm.
6.  **Informed Consent:** The ability to understand the study and sign the informed consent form is a fundamental ethical and regulatory requirement. It ensures that participants are fully informed of the risks, benefits, and procedures of the study and voluntarily agree to participate.

4.3 Exclusion Criteria
The criteria above are justified as follows:

1.  **Hepatic Function (ALT, AST, Total Bilirubin > ULN):** KLM-519 is metabolized by the liver. Pre-existing hepatic impairment could alter drug metabolism, leading to increased exposure and potential toxicity. Excluding individuals with elevated liver enzymes or bilirubin ensures that any observed changes in hepatic function can be attributed to the investigational product.
2.  **Cardiac Function (QTcF >450 ms men / >470 ms women; History of Long QT):** KLM-519 may have the potential to affect cardiac repolarization. Excluding individuals with pre-existing QT prolongation or a history of long QT syndrome reduces the risk of serious cardiac adverse events and ensures that any observed QT changes are due to the drug rather than underlying conditions.
3.  **Liver or Kidney Disease:** Pre-existing liver or kidney disease can significantly alter the pharmacokinetics of KLM-519 and increase the risk of adverse events. Excluding these individuals ensures a healthy baseline for safety and pharmacokinetic assessment.
4.  **Prior Investigational Product (Within 30 days or 5 half-lives):** To avoid confounding effects from residual drug exposure or adverse events from a prior investigational product, a washout period of 30 days or 5 half-lives (whichever is longer) is required. This ensures that the safety and pharmacokinetic profile of KLM-519 can be assessed independently.
5.  **Hepatitis B, C, or HIV Positive:** Individuals with active viral infections are excluded to prevent potential interactions between the investigational product and antiviral therapies, and to avoid confounding safety assessments. Additionally, these conditions may be associated with hepatic or immune system alterations that could affect drug metabolism or safety.
6.  **Pregnant or Breastfeeding:** To prevent fetal or infant exposure to KLM-519, pregnant or breastfeeding women are excluded. This is a standard safety measure for investigational products with unknown safety profiles in these populations.
7.  **Alcohol Intake (>14 units/week) or Positive Urine Drug/Alcohol Test:** Excessive alcohol intake can affect liver function and drug metabolism, potentially confounding safety and pharmacokinetic assessments. A positive urine drug or alcohol test indicates recent use of substances that may interact with KLM-519 or affect its safety profile.
8.  **CYP3A4 Inhibitors/Inducers or Sensitive Substrates (Within 14 days or 5 half-lives):** KLM-519 is metabolized by CYP3A4 and induces CYP3A4 in vitro. The use of strong or moderate CYP3A4 inhibitors or inducers, or sensitive CYP3A4 substrates with a narrow therapeutic range, can significantly alter the pharmacokinetics of KLM-519 or other concomitant medications, leading to increased or decreased exposure and potential safety risks. A washout period of 14 days or 5 half-lives (whichever is longer) is required to ensure that these effects have dissipated.
9.  **Other Medications (Within 14 days before Day 1):** To minimize the risk of drug-drug interactions and confounding effects on safety and pharmacokinetics, the use of any prescription or non-prescription medicine, herbal remedy, or supplement is excluded within 14 days before Day 1, except for paracetamol up to 2 g per day and hormonal contraception. Paracetamol is allowed at low doses as it is unlikely to significantly affect CYP3A4 metabolism or safety assessments. Hormonal contraception is allowed as it is required for reproductive safety.

4.4 Enrollment and Recruitment
[SAMPLE SIZE: SEE SECTION 8 — STATISTICAL CONSIDERATIONS]. The anticipated enrollment rate per site and overall, as well as the estimated number of sites, are to be determined based on the sample size and statistical considerations outlined in Section 8. Recruitment strategies will include advertising through local community boards, online platforms, and partnerships with local health organizations to ensure a diverse and representative sample of healthy volunteers. Diversity, health equity, and underrepresented population considerations will be addressed in accordance with FDA diversity guidance (2020), ensuring that recruitment efforts are inclusive and that the study population reflects the demographic diversity of the general population.

4.5 Operational Screenability (PQRT site-feasibility requirement)
All inclusion and exclusion criteria above are operationally screenable using source documents available at the screening visit. Specific thresholds and reference ranges are provided for each criterion to ensure that a study coordinator can determine a clear yes/no for each criterion without requiring investigator judgment calls or data not yet collected. For example, hepatic function is assessed using specific laboratory values (ALT, AST, total bilirubin) with defined upper limits of normal, and cardiac function is assessed using a 12-lead ECG with specific QTcF cutoffs. Reproductive status is determined through serum pregnancy tests and documented contraceptive use. Prior investigational product use is verified through medical records and participant history. Alcohol and drug use are assessed through urine tests and participant history. Concomitant medication use is verified through participant history and medication lists. These criteria are designed to be straightforward and objective, ensuring consistent and reliable screening across all study sites.

---

## 5. TREATMENT & DOSING

5.1 Investigational Product Description

The investigational product is KLM-519, a synthetic oral small molecule new chemical entity. The formulation is a hard gelatin capsule. Two dosage strengths are available: 25 mg and 100 mg. The molecular weight of KLM-519 is 450 Da. Plasma protein binding is 95%.

Storage conditions: [STORAGE CONDITIONS: TO BE CONFIRMED BY SPONSOR]. Handling and preparation instructions: [HANDLING AND PREPARATION INSTRUCTIONS: TO BE CONFIRMED BY SPONSOR].

5.2 Dosing Regimen

KLM-519 is administered orally. The dosing regimen consists of a single dose on Day 1, followed by once-daily dosing on Days 4 through 17.

Dose levels are assigned by cohort as detailed in Section 3. The available capsule strengths are 25 mg and 100 mg. To administer the assigned dose, subjects will receive the following number of capsules:
- 25 mg: One 25 mg capsule
- 50 mg: Two 25 mg capsules
- 100 mg: One 100 mg capsule
- 200 mg: Two 100 mg capsules

Subjects must take KLM-519 with a glass of water. Subjects should be instructed to take the dose at approximately the same time each day. Subjects should be instructed to swallow the capsule whole and not to crush, chew, or open it.

[FOOD REQUIREMENTS: TO BE CONFIRMED BY SPONSOR].

Placebo capsules are identical in appearance to KLM-519 capsules. Placebo subjects receive the same number of capsules as the active dose assigned to their cohort.

5.3 Treatment Duration and Cycles

The treatment period lasts 17 days. There are no treatment cycles; dosing is continuous once daily from Day 4 to Day 17, following the single dose on Day 1.

Criteria for treatment discontinuation include:
- Disease progression (not applicable in healthy volunteers).
- Unacceptable toxicity or adverse event meeting stopping criteria in Section 7.
- Subject withdrawal.
- Investigator decision.
- Protocol violation that compromises safety or data integrity.

5.4 Dose Modifications

Dose modifications are not permitted in this study. KLM-519 is administered at fixed dose levels per cohort. If a subject experiences an adverse event requiring dose interruption or reduction, the subject must be discontinued from further dosing and followed up according to Section 7.

Specific guidance for class-related toxicities:
- Hepatotoxicity: Monitor liver function tests (ALT, AST, bilirubin) as specified in Section 6. If ALT or AST exceeds 3 times the upper limit of normal (ULN), confirmed on repeat testing within 72 hours, discontinue dosing in that participant.
- QTc Prolongation: Monitor ECGs as specified in Section 6. If QTcF exceeds 500 ms or increases by more than 60 ms from baseline, confirmed on repeat ECG, discontinue dosing in that participant.

5.5 Concomitant Medications

Prohibited medications:
- Strong CYP3A4 inhibitors (e.g., ketoconazole, itraconazole, clarithromycin, ritonavir): Prohibited due to potential increase in KLM-519 exposure. Washout period: [WASHOUT PERIOD: TO BE CONFIRMED BY SPONSOR].
- Strong CYP3A4 inducers (e.g., rifampin, phenytoin, carbamazepine, St. John’s Wort): Prohibited due to potential decrease in KLM-519 exposure. Washout period: [WASHOUT PERIOD: TO BE CONFIRMED BY SPONSOR].
- QT-prolonging agents (e.g., amiodarone, sotalol, haloperidol): Prohibited due to additive risk of QTc prolongation. Washout period: [WASHOUT PERIOD: TO BE CONFIRMED BY SPONSOR].
- Alcohol: Prohibited during the treatment period and for [WASHOUT PERIOD: TO BE CONFIRMED BY SPONSOR] days after the last dose.

Permitted with caution:
- Mild CYP3A4 inhibitors/inducers: Permitted only if clinically necessary and with increased monitoring.
- Antihypertensives: Permitted if stable dose for at least 4 weeks prior to screening.

Required supportive medications:
- None required.
- Contraception: Female subjects of childbearing potential must use highly effective non-hormonal contraception (e.g., barrier methods, IUD) throughout the study and for [WASHOUT PERIOD: TO BE CONFIRMED BY SPONSOR] days after the last dose. Hormonal contraception alone is not sufficient due to KLM-519’s induction of CYP3A4, which may reduce contraceptive efficacy.

[INPUT ISSUE REQUIRES SPONSOR DECISION: The safety review noted that the product induces CYP3A4, which can make hormonal contraception fail, and the contraception requirement names no barrier or other non-hormonal method. The proposed fix is to require one as well. This section now specifies non-hormonal contraception as required.]

5.6 Treatment Compliance Monitoring

Compliance will be assessed by drug accountability. Subjects will be provided with the exact number of capsules required for their dosing period. At each visit, unused capsules will be counted and returned to the study pharmacy.

Adequate compliance is defined as ≥80% of planned doses taken per cycle unless medically justified.

Procedures for managing non-compliance:
- If a subject misses a dose, they should take it as soon as they remember, unless it is within 2 hours of the next scheduled dose. If within 2 hours, skip the missed dose and take the next dose at the regular time. Do not double the dose.
- If compliance is <80%, the subject will be counseled on the importance of adherence. If non-compliance persists, the subject may be discontinued from the study at the investigator’s discretion.

---

## 6. STUDY PROCEDURES & SCHEDULE OF ASSESSMENTS

Epochs: Screening (Screening); Treatment (Day -1 (admission), Day 1 (single dose), Day 2, Day 4 (first daily dose), Day 10, Day 17 (last dose), Day 18); Follow-up (Day 31 (end of study)). Day 1 is the first day of study treatment; windows are in days. X = scheduled; (X) = optional.

| Activity | Screening (Screening, Day -28, 0/+26) | Day -1 (admission) (Treatment, Day -1) | Day 1 (single dose) (Treatment, Day 1) | Day 2 (Treatment, Day 2) | Day 4 (first daily dose) (Treatment, Day 4) | Day 10 (Treatment, Day 10, -1/+1) | Day 17 (last dose) (Treatment, Day 17) | Day 18 (Treatment, Day 18) | Day 31 (end of study) (Follow-up, Day 31, -2/+2) |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Informed consent | X |  |  |  |  |  |  |  |  |
| Medical history and demographics | X |  |  |  |  |  |  |  |  |
| Physical examination | X | X |  |  |  |  |  | X | X |
| Vital signs | X | X | X | X | X | X | X | X | X |
| 12-lead ECG (triplicate) | X | X | X | X | X | X | X | X | X |
| Safety laboratory tests (haematology, clinical chemistry including liver tests, urinalysis) | X | X |  | X | X | X | X | X | X |
| Hepatitis B, hepatitis C and HIV serology | X |  |  |  |  |  |  |  |  |
| Urine drug and alcohol screen | X | X |  |  |  |  |  |  |  |
| Serum pregnancy test (women of childbearing potential) | X | X |  |  |  |  |  |  | X |
| Study drug administration |  |  | X |  | X | X | X |  |  |
| Pharmacokinetic blood sampling |  |  | X | X | X | X | X | X |  |
| Adverse event assessment |  |  | X | X | X | X | X | X | X |
| Concomitant medication review |  | X | X | X | X | X | X | X | X |

Dosing:
- KLM-519 (Single dose): single dose on day 1 of Treatment (1 dose).
- KLM-519 (Once-daily dosing): once daily, days 4 to 17 of Treatment (14 doses).
- Placebo (Single dose): single dose on day 1 of Treatment (1 dose).
- Placebo (Once-daily dosing): once daily, days 4 to 17 of Treatment (14 doses).

6.1 Visit Structure Overview

The study comprises three epochs: Screening, Treatment, and Follow-up. The schedule of activities above defines the specific visits and their timing.

*   **Screening:** Occurs between Day -28 and Day -1 (window: 0 to +26 days relative to Day -28). This visit establishes eligibility.
*   **Day -1 (Admission):** Subjects are admitted to the clinical research unit. This visit occurs immediately prior to the first dose.
*   **Day 1 (Single Dose):** The first day of study treatment. Subjects receive a single dose of KLM-519 or placebo.
*   **Day 2:** Post-dose monitoring visit.
*   **Day 4 (First Daily Dose):** The first day of the multiple ascending dose (MAD) phase. Subjects receive the first of 14 daily doses.
*   **Day 10:** Mid-treatment visit (window: -1 to +1 day).
*   **Day 17 (Last Dose):** The final day of study drug administration.
*   **Day 18:** Post-treatment monitoring visit.
*   **Day 31 (End of Study):** The final follow-up visit (window: -2 to +2 days).

6.2 Procedures by Visit

**Screening Visit**
*   **Informed Consent:** Written informed consent is obtained prior to any study-specific procedures.
*   **Medical and Surgical History:** Comprehensive review of past medical history, surgical history, and family history.
*   **Demographics:** Collection of age, sex, race, ethnicity, and weight.
*   **Prior and Concomitant Medications:** Review of all medications taken in the last 30 days.
*   **Physical Examination:** Complete physical examination including body weight and height.
*   **Vital Signs:** Blood pressure (sitting and standing), heart rate, temperature, and respiratory rate.
*   **Performance Status:** [ECOG/KPS PERFORMANCE STATUS ASSESSMENT: TO BE CONFIRMED BY SPONSOR; typically not required for healthy volunteer studies unless specified].
*   **12-Lead ECG:** Triplicate 12-lead ECGs obtained.
*   **Laboratory Tests:**
    *   Complete blood count with differential and platelets.
    *   Comprehensive metabolic panel (including liver function tests: ALT, AST, bilirubin, alkaline phosphatase).
    *   Coagulation panel (PT/INR, aPTT).
    *   Urinalysis.
    *   Hepatitis B, Hepatitis C, and HIV serology.
    *   Urine drug and alcohol screen.
    *   Serum pregnancy test for women of childbearing potential (WOCBP).
*   **Disease-Specific Assessments:** Not applicable (healthy volunteers).
*   **Imaging:** [IMAGING MODALITY AND PROTOCOL: TO BE SPECIFIED BY SPONSOR; typically not required for healthy volunteer Phase 1 studies unless specific organ safety concerns dictate].
*   **Biomarker/Tissue Collection:** [BIOMARKER/TISSUE COLLECTION REQUIREMENTS: TO BE SPECIFIED BY SPONSOR].
*   **Eligibility Confirmation:** Final confirmation that all inclusion and exclusion criteria (Section 4) are met.

**Day -1 (Admission)**
*   **Eligibility Re-confirmation:** Verification that no disqualifying events have occurred since Screening.
*   **Vital Signs:** Blood pressure, heart rate, temperature, respiratory rate.
*   **Physical Examination:** Abbreviated physical examination.
*   **12-Lead ECG:** Triplicate 12-lead ECGs.
*   **Laboratory Tests:**
    *   Safety laboratory tests (haematology, clinical chemistry including liver tests, urinalysis).
    *   Urine drug and alcohol screen.
    *   Serum pregnancy test for WOCBP.
*   **Concomitant Medication Review:** Confirmation of no prohibited medications.
*   **Pre-dose PK Sample:** [PRE-DOSE PK SAMPLE: TO BE CONFIRMED BY SPONSOR; typically collected immediately prior to first dose].

**Day 1 (Single Dose)**
*   **Vital Signs:** Blood pressure, heart rate, temperature, respiratory rate.
*   **12-Lead ECG:** Triplicate 12-lead ECGs.
*   **Study Drug Administration:** Single dose of KLM-519 or placebo administered.
*   **PK Sampling:** Intensive PK sampling per the PK sampling schedule [PK SAMPLING SCHEDULE: TO BE SPECIFIED BY SPONSOR].
*   **Adverse Event Assessment:** Review of any new or worsening AEs.
*   **Concomitant Medication Review:** Review of any medications taken.

**Day 2**
*   **Vital Signs:** Blood pressure, heart rate, temperature, respiratory rate.
*   **12-Lead ECG:** Triplicate 12-lead ECGs.
*   **Safety Laboratory Tests:** Haematology, clinical chemistry including liver tests, urinalysis.
*   **PK Sampling:** Post-dose PK sampling per the PK sampling schedule.
*   **Adverse Event Assessment:** Review of any new or worsening AEs.
*   **Concomitant Medication Review:** Review of any medications taken.

**Day 4 (First Daily Dose)**
*   **Vital Signs:** Blood pressure, heart rate, temperature, respiratory rate.
*   **12-Lead ECG:** Triplicate 12-lead ECGs.
*   **Safety Laboratory Tests:** Haematology, clinical chemistry including liver tests, urinalysis.
*   **Study Drug Administration:** First daily dose of KLM-519 or placebo.
*   **PK Sampling:** Pre-dose and post-dose PK sampling per the PK sampling schedule.
*   **Adverse Event Assessment:** Review of any new or worsening AEs.
*   **Concomitant Medication Review:** Review of any medications taken.

**Day 10**
*   **Vital Signs:** Blood pressure, heart rate, temperature, respiratory rate.
*   **12-Lead ECG:** Triplicate 12-lead ECGs.
*   **Safety Laboratory Tests:** Haematology, clinical chemistry including liver tests, urinalysis.
*   **Study Drug Administration:** Daily dose of KLM-519 or placebo.
*   **PK Sampling:** Sparse or intensive PK sampling per the PK sampling schedule.
*   **Adverse Event Assessment:** Review of any new or worsening AEs.
*   **Concomitant Medication Review:** Review of any medications taken.

**Day 17 (Last Dose)**
*   **Vital Signs:** Blood pressure, heart rate, temperature, respiratory rate.
*   **12-Lead ECG:** Triplicate 12-lead ECGs.
*   **Safety Laboratory Tests:** Haematology, clinical chemistry including liver tests, urinalysis.
*   **Study Drug Administration:** Final daily dose of KLM-519 or placebo.
*   **PK Sampling:** Pre-dose and post-dose PK sampling per the PK sampling schedule.
*   **Adverse Event Assessment:** Review of any new or worsening AEs.
*   **Concomitant Medication Review:** Review of any medications taken.

**Day 18**
*   **Physical Examination:** Abbreviated physical examination.
*   **Vital Signs:** Blood pressure, heart rate, temperature, respiratory rate.
*   **12-Lead ECG:** Triplicate 12-lead ECGs.
*   **Safety Laboratory Tests:** Haematology, clinical chemistry including liver tests, urinalysis.
*   **PK Sampling:** Post-dose PK sampling per the PK sampling schedule.
*   **Adverse Event Assessment:** Review of any new or worsening AEs.
*   **Concomitant Medication Review:** Review of any medications taken.

**Day 31 (End of Study)**
*   **Physical Examination:** Complete physical examination.
*   **Vital Signs:** Blood pressure, heart rate, temperature, respiratory rate.
*   **12-Lead ECG:** Triplicate 12-lead ECGs.
*   **Safety Laboratory Tests:** Haematology, clinical chemistry including liver tests, urinalysis.
*   **Serum Pregnancy Test:** For WOCBP.
*   **Adverse Event Assessment:** Final review of all AEs; documentation of resolution or ongoing status.
*   **Concomitant Medication Review:** Final review.
*   **Reason for Discontinuation:** Documentation of any early discontinuation reasons.
*   **Next Steps Communication:** Information provided regarding post-study care and contact information.

6.3 Validated Assessment Tools

*   **12-Lead ECG:** Standardized 12-lead electrocardiogram. Triplicate measurements are taken to assess variability. Interpretation is performed by a central core laboratory [CENTRAL ECG CORE LAB: TO BE SPECIFIED BY SPONSOR].
*   **Laboratory Tests:** All laboratory tests are performed by a central reference laboratory [CENTRAL LABORATORY: TO BE SPECIFIED BY SPONSOR]. Reference ranges are provided by the laboratory.
*   **Adverse Events:** Assessed using the Medical Dictionary for Regulatory Activities (MedDRA) coding system. Severity is graded according to the National Cancer Institute (NCI) Common Terminology Criteria for Adverse Events (CTCAE) [CTCAE VERSION: TO BE SPECIFIED BY SPONSOR].
*   **Pregnancy Test:** Serum beta-hCG assay.
*   **Drug and Alcohol Screen:** Standardized urine immunoassay panel [SPECIFIC PANEL COMPONENTS: TO BE SPECIFIED BY SPONSOR].
*   **Serology:** Hepatitis B surface antigen (HBsAg), Hepatitis C antibody (anti-HCV), and HIV antibody (anti-HIV).

6.4 Schedule-of-Assessments Matrix

The schedule of activities above serves as the mandatory Schedule-of-Assessments matrix (SPIRIT item 13). It lists every procedure and assessment named in Section 6.2 against every visit defined in Section 6.1.

**Abbreviations:**
*   WOCBP: Women of Childbearing Potential
*   PK: Pharmacokinetic
*   AE: Adverse Event
*   ECG: Electrocardiogram

**Note on PK Sampling:**
The specific timing and number of PK blood samples are not detailed in the schedule of activities above. [PK SAMPLING SCHEDULE: TO BE SPECIFIED BY SPONSOR]. The schedule of activities above indicates "Pharmacokinetic blood sampling" at the visits where it occurs. The exact timepoints (e.g., pre-dose, 0.5h, 1h, 2h, 4h, 8h, 12h, 24h) must be defined in the PK section of the protocol.

**Note on ECG:**
"12-lead ECG (triplicate)" indicates that three separate ECG recordings are obtained at each scheduled timepoint to allow for averaging and assessment of variability.

**Note on Safety Laboratory Tests:**
"Safety laboratory tests (haematology, clinical chemistry including liver tests, urinalysis)" includes:
*   Haematology: CBC with differential, platelets.
*   Clinical Chemistry: Comprehensive metabolic panel (including ALT, AST, bilirubin, alkaline phosphatase, creatinine, BUN, electrolytes, glucose).
*   Urinalysis: Dipstick and microscopy.

**Note on Pregnancy Test:**
"Serum pregnancy test (women of childbearing potential)" is performed at Screening, Day -1, and Day 31. It is not performed at other visits unless clinically indicated or per sponsor instruction.

**Note on Drug and Alcohol Screen:**
"Urine drug and alcohol screen" is performed at Screening and Day -1. It is not performed at other visits unless clinically indicated or per sponsor instruction.

**Note on Serology:**
"Hepatitis B, hepatitis C and HIV serology" is performed only at Screening.

**Note on Physical Examination:**
"Physical examination" at Screening and Day 31 is a complete examination. At Day -1 and Day 18, it is an abbreviated examination focused on safety-relevant systems.

**Note on Vital Signs:**
Vital signs include blood pressure (sitting and standing), heart rate, temperature, and respiratory rate.

**Note on Adverse Event Assessment:**
AE assessment is performed at all visits from Day 1 onwards. At Screening, AEs are not formally assessed as part of the study, but any relevant medical history is recorded.

**Note on Concomitant Medication Review:**
Concomitant medication review is performed at all visits from Day -1 onwards. At Screening, prior medications are reviewed.

**Note on Study Drug Administration:**
Study drug administration occurs on Day 1 (single dose) and Days 4 through 17 (daily doses).

**Note on Informed Consent:**
Informed consent is obtained only at Screening.

**Note on Medical History and Demographics:**
Medical history and demographics are collected only at Screening.

---

## 7. SAFETY MONITORING & ADVERSE EVENT MANAGEMENT

7.1 Adverse Event Definitions

All adverse events (AEs) are defined, recorded, and reported in accordance with ICH E2A and ICH E6(R3).

*   **Adverse Event (AE):** Any untoward medical occurrence in a subject or clinical investigation subject administered a pharmaceutical product, which does not necessarily have a causal relationship with this treatment. An AE can be any unfavorable and unintended sign (including an abnormal finding), symptom, or disease temporally associated with the administration of an investigational product, regardless of causality.
*   **Serious Adverse Event (SAE):** An AE that results in death, is life-threatening, requires or prolongs inpatient hospitalization, results in persistent or significant disability/incapacity, or is a congenital anomaly/birth defect. Medically important events are also considered SAEs if they may jeopardize the subject or require intervention to prevent one of the other outcomes listed.
*   **Adverse Drug Reaction (ADR):** An AE for which there is a reasonable possibility that the investigational product caused or contributed to the event.
*   **Suspected Unexpected Serious Adverse Reaction (SUSAR):** An SAE where the relationship to the investigational product is at least a reasonable possibility, and the nature and severity of the event are not consistent with the current Investigator's Brochure (IB) or product labeling.
*   **Disease-Related vs. Treatment-Emergent:** In this study of healthy volunteers, there is no underlying disease to distinguish from. All AEs occurring after the first dose of KLM-519 are considered treatment-emergent. AEs occurring prior to the first dose are recorded as pre-existing conditions and are not considered AEs unless they worsen or change in character after dosing.
*   **Relatedness Assessment:** The investigator must assess the causal relationship between the AE and the study drug using the following categories:
    *   **Related:** There is a reasonable possibility that the study drug caused or contributed to the AE.
    *   **Possibly Related:** The temporal relationship is consistent with causality, but other factors (e.g., concomitant medications, underlying condition) could also be responsible.
    *   **Unlikely Related:** The temporal relationship is inconsistent with causality, or other factors are more likely to be responsible.
    *   **Unrelated:** There is no reasonable possibility that the study drug caused or contributed to the AE.

7.2 AE Grading

All AEs are graded for severity using the National Cancer Institute Common Terminology Criteria for Adverse Events (CTCAE) version 5.0 (November 2017). For endpoints or events not covered by CTCAE v5.0, the investigator will use the most appropriate validated grading scale or clinical judgment, documented in the case report form (CRF).

*   **Treatment-Emergent Adverse Event (TEAE):** Any AE occurring on or after the first dose of KLM-519.

7.3 Dose-Limiting Toxicity Definition

This is a Phase 1 first-in-human study in healthy volunteers. Dose-limiting toxicity (DLT) is defined as any of the following occurring during Cycle 1 (Days 1–14) or within 14 days after the last dose of Cycle 1:

*   **Hematologic:**
    *   Grade 4 neutropenia (absolute neutrophil count < 0.5 x 10^9/L) lasting > 7 days.
    *   Febrile neutropenia (temperature > 38.3°C and absolute neutrophil count < 0.5 x 10^9/L).
    *   Grade 3 or 4 thrombocytopenia (platelet count < 50 x 10^9/L) with bleeding.
    *   Grade 3 or 4 anemia (hemoglobin < 8.0 g/dL) requiring transfusion.
*   **Non-Hematologic:**
    *   Any Grade 3 or 4 non-hematologic toxicity considered related to the study drug, with the following exceptions:
        *   Grade 3 fatigue or asthenia lasting < 7 days and resolving with supportive care.
        *   Grade 3 nausea or vomiting manageable with antiemetics and not requiring hospitalization.
        *   Grade 3 diarrhea manageable with loperamide and not requiring hospitalization.
*   **Laboratory:**
    *   ALT or AST > 3 times the upper limit of normal (ULN), confirmed on repeat testing within 72 hours.
    *   Total bilirubin > 2 times ULN.
*   **Cardiac:**
    *   QTcF > 500 ms or an increase of > 60 ms from baseline, confirmed on repeat ECG.

Events explicitly excluded from DLT assessment include:
*   Grade 1 or 2 AEs.
*   AEs that resolve to Grade 1 or better within 7 days without intervention.
*   AEs clearly attributable to concomitant medications or procedural events.

7.4 Individual Subject Stopping Rules

Permanent discontinuation of study drug for an individual subject is required under the following circumstances:

*   **AE-Based:**
    *   Any Grade 4 toxicity related to the study drug.
    *   Any Grade 3 AE related to the study drug that does not resolve to Grade 1 or better within 14 days.
    *   ALT or AST > 3 times ULN, confirmed on repeat testing within 72 hours.
    *   QTcF > 500 ms or an increase of > 60 ms from baseline, confirmed on repeat ECG.
*   **Disease Progression:** Not applicable in healthy volunteers.
*   **Subject Withdrawal:** Subject withdraws consent to continue in the study.
*   **Investigator Judgment:** The investigator determines that continuation of the study drug is not in the best interest of the subject.
*   **Protocol-Specified Safety Stopping Criteria:** As defined in Section 7.5.

7.5 Study-Level Stopping Rules

The study will be paused or terminated under the following criteria:

*   **Death:** One death considered related to the study drug pauses all dosing pending Safety Review Committee (SRC) review.
*   **Serious Adverse Event:** One SAE considered related to the study drug pauses all dosing pending SRC review.
*   **Severe Adverse Event:** Escalation to the next dose level is paused if 50% or more of the participants in a cohort have a severe (Grade 3 or 4) AE considered related to the study drug. [INPUT ISSUE REQUIRES SPONSOR DECISION: The input states "Escalation pauses if 50% or more of the participants in a cohort have a severe adverse event considered related to study drug." This is a percentage-based rule. For operational clarity in small cohorts, the specific number of participants that triggers the pause should be defined (e.g., "2 or more participants in a cohort of 6"). The proposed fix is to specify the absolute number of participants that constitutes 50% for each cohort size.]
*   **Regulatory Authority Clinical Hold:** If a regulatory authority issues a clinical hold.
*   **Sponsor Decision:** The sponsor may pause or terminate the study at any time for safety or operational reasons.

7.6 Safety Monitoring Committee (DSMB/DMC)

An independent Data Safety Monitoring Board (DSMB) will oversee the safety of the study.

*   **Composition:** The DSMB will consist of a minimum of [N] independent clinical experts relevant to the indication (healthy volunteer pharmacokinetics/toxicology) and an independent statistician. [N: TO BE CONFIRMED BY SPONSOR]
*   **Meeting Schedule:** The DSMB will meet at minimum after every [N] subjects complete [X] weeks of treatment, and upon request for any emerging safety signal. [N: TO BE CONFIRMED BY SPONSOR; X: TO BE CONFIRMED BY SPONSOR]
*   **Charter:** The DSMB will operate under a written charter approved by the sponsor. [DSMB CHARTER: TO BE PROVIDED BY SPONSOR]
*   **Unblinded Safety Review:** The DSMB will review unblinded safety data, including AEs, SAEs, laboratory values, ECGs, and pharmacokinetic data.
*   **Communication Pathway:** The DSMB will communicate its recommendations to the sponsor via a written report. The sponsor will implement the recommendations and notify the DSMB of the actions taken.

7.7 AE Reporting Timelines and Procedures

*   **SAE Reporting by Investigator to Sponsor:** Within 24 hours of site awareness of the SAE.
*   **SUSAR Reporting to Regulatory Authorities:**
    *   Fatal or life-threatening SUSARs: Within 7 calendar days of the sponsor's first knowledge.
    *   All other SUSARs: Within 15 calendar days of the sponsor's first knowledge.
*   **IND Annual Safety Reporting:** Per 21 CFR 312.33.
*   **SAE Narrative Completion:** The investigator will complete the SAE narrative within 7 days of the initial report.
*   **Expedited Reporting to IRB/IEC:** Per institutional requirements and 21 CFR 312.64.

7.8 Anticipated Toxicities and Management Guidelines

Based on the mechanism of action and therapeutic class of KLM-519 (oral small molecule, new chemical entity), the following toxicities are anticipated based on nonclinical data:

*   **Hepatotoxicity:** Hepatocellular hypertrophy was observed in rats at 100 mg/kg/day, reversible after a 2-week recovery period. In humans, monitor liver enzymes (ALT, AST, bilirubin).
    *   **Management:** If ALT or AST > 3 times ULN, confirmed on repeat testing within 72 hours, stop dosing in that participant. Monitor liver enzymes weekly until resolution to ≤ 2 times ULN.
*   **Cardiotoxicity (QTc Prolongation):** QTc prolongation (mean 18 ms above control) was observed in dogs at 15 mg/kg/day. In humans, monitor QTcF via 12-lead ECG.
    *   **Management:** If QTcF > 500 ms or an increase of > 60 ms from baseline, confirmed on repeat ECG, stop dosing in that participant. Monitor ECG daily until QTcF returns to baseline or ≤ 500 ms.
*   **CYP3A4 Induction:** KLM-519 induces CYP3A4, which can reduce the efficacy of hormonal contraceptives.
    *   **Management:** Women of childbearing potential must use a non-hormonal barrier method or other non-hormonal contraceptive in addition to any hormonal method. [INPUT ISSUE REQUIRES SPONSOR DECISION: The input states "The product induces CYP3A4, which can make hormonal contraception fail, and the contraception requirement names no barrier or other non-hormonal method: require one as well." The proposed fix is to explicitly require a non-hormonal barrier method or other non-hormonal contraceptive in addition to any hormonal method for women of childbearing potential.]

[TOXICITY MANAGEMENT ALGORITHMS: TO BE FINALIZED BASED ON PRECLINICAL SAFETY DATA AND CLINICAL CLASS EXPERIENCE]

Re-challenge after toxicity resolution is not permitted for Grade 3 or 4 AEs related to the study drug. For Grade 2 AEs, re-challenge may be considered at the investigator's discretion, with close monitoring.

---

## 8. STATISTICAL CONSIDERATIONS

8.1 Sample Size Justification
The primary objective of this study is to evaluate the safety and tolerability of KLM-519 in healthy volunteers. The primary endpoint is the incidence, severity, and relatedness of treatment-emergent adverse events (TEAEs), assessed through Day 31.

This is a first-in-human (FIH) Phase 1 dose-escalation study. The sample size is determined by the dose-escalation design described in Section 3, not by a formal statistical power calculation for efficacy. The study is not powered to detect differences in efficacy or to provide definitive safety estimates for the target indication (chronic plaque psoriasis), as the population consists of healthy volunteers.

The total sample size is 32 participants. This is derived from the planned four dose cohorts, each consisting of 8 participants (6 randomized to KLM-519 and 2 randomized to placebo). The 3:1 randomization ratio within each cohort is standard for FIH studies to maximize the number of subjects exposed to the investigational product while maintaining a small placebo control group for comparison of safety signals and pharmacokinetics (PK) in the absence of disease confounders.

No assumptions regarding effect size, response rates, or statistical power are applicable to the primary safety endpoint in this context. The sample size is considered adequate to identify common safety signals and to characterize the PK profile of KLM-519, consistent with ICH E8(R1) guidance on the design of Phase 1 studies.

8.2 Analysis Populations
The following analysis populations will be defined for this study:

*   **Safety Population:** All randomized participants who receive at least one dose of study drug (KLM-519 or placebo). This population is the primary population for the analysis of safety and tolerability.
*   **Pharmacokinetic (PK) Population:** All participants in the Safety Population who have at least one evaluable plasma concentration measurement of KLM-519. This population is the primary population for the analysis of PK parameters.
*   **Full Analysis Set (FAS):** All randomized participants who receive at least one dose of study drug and have at least one post-baseline safety assessment. In this study, the FAS is expected to be identical to the Safety Population.
*   **Per-Protocol (PP) Population:** Participants in the FAS who do not have major protocol deviations that would significantly affect the assessment of safety or PK. This population will be used for sensitivity analyses of safety and PK results.

The primary analysis for the primary endpoint (safety) will be conducted in the Safety Population. The primary analysis for secondary PK endpoints will be conducted in the PK Population.

8.3 Primary Efficacy Analysis
The primary endpoint is the incidence, severity, and relatedness of treatment-emergent adverse events. This is a descriptive safety analysis, not a comparative efficacy analysis. Therefore, no formal statistical test (e.g., ANCOVA, logistic regression) or hypothesis testing framework (superiority or non-inferiority) is applied to the primary endpoint.

Safety data will be summarized descriptively for the Safety Population. TEAEs will be coded using the Medical Dictionary for Regulatory Activities (MedDRA) version [TO BE CONFIRMED BY SPONSOR]. Results will be presented as:
*   Frequency and percentage of participants experiencing at least one TEAE.
*   Frequency and percentage of participants experiencing TEAEs by System Organ Class (SOC) and Preferred Term (PT).
*   Severity of TEAEs graded according to CTCAE v5.0.
*   Relationship of TEAEs to study drug (unrelated, possibly related, probably related, definitely related).
*   Outcome of TEAEs (recovered, recovering, not recovered, fatal).
*   TEAEs leading to discontinuation of study drug or study.
*   Serious Adverse Events (SAEs) and Adverse Events of Special Interest (AESIs), if any.

No confidence intervals or p-values will be calculated for the primary safety endpoint.

8.4 Secondary Efficacy Analyses
The secondary endpoint is the characterization of the pharmacokinetics of KLM-519. This is a descriptive analysis. No multiplicity control procedure is required as no confirmatory hypothesis testing is performed for secondary endpoints.

PK parameters will be calculated for the PK Population using non-compartmental analysis (NCA). The following parameters will be summarized descriptively (geometric mean, geometric standard deviation, coefficient of variation, minimum, maximum, and 90% confidence interval for the geometric mean) for each dose level:
*   After single dose (Day 1): Cmax, Tmax, AUC0-inf, AUC0-t, t1/2.
*   After multiple doses (Day 17): Cmax, AUC0-24, accumulation ratio (AUC0-24 on Day 17 / AUC0-inf on Day 1).

No formal statistical tests will be performed to compare PK parameters between dose levels or between KLM-519 and placebo, as the study is not designed for comparative PK efficacy. Dose proportionality may be explored descriptively using power model analysis if data support it, but this is exploratory and not a confirmatory objective.

8.5 Safety Analyses
Safety analyses will be conducted in the Safety Population.

**Adverse Events:**
*   TEAEs will be summarized by SOC and PT, by CTCAE v5.0 grade, by relationship to study drug, and by outcome.
*   SAEs will be listed individually with narrative descriptions.
*   TEAEs resulting in discontinuation of study drug or study will be summarized.
*   Dose modifications (interruptions, reductions) will be summarized by reason and outcome.

**Laboratory Values:**
*   Hematology, clinical chemistry, and coagulation parameters will be summarized descriptively (mean, standard deviation, minimum, maximum) at each timepoint.
*   Shift tables will be presented for baseline to end-of-study changes in laboratory values, categorized by CTCAE v5.0 grade.
*   Potentially Clinically Significant Abnormalities (PCSAs) will be identified based on pre-specified criteria [TO BE CONFIRMED BY SPONSOR] and summarized.

**Vital Signs and ECG:**
*   Vital signs (blood pressure, heart rate, respiratory rate, temperature) and ECG parameters (PR, QRS, QTcF, QTcB intervals) will be summarized descriptively at each timepoint.
*   Changes from baseline will be summarized.
*   No formal statistical tests will be performed on vital signs or ECG parameters.

8.6 Missing Data and Sensitivity Analyses
Missing data will be handled as follows:

*   **Safety Data:** Missing safety data will not be imputed. Participants with missing safety assessments will be included in the Safety Population if they received at least one dose. The impact of missing data on safety conclusions will be assessed qualitatively.
*   **PK Data:** Missing PK samples will be handled according to standard NCA practices. If a sample is missing, the corresponding PK parameter may not be calculable. Participants with missing PK samples will be excluded from the PK Population for that specific parameter. No imputation of PK data will be performed.
*   **Sensitivity Analyses:** Sensitivity analyses will be conducted in the PP Population to assess the robustness of safety and PK findings. If results in the PP Population are consistent with those in the Safety/PK Population, the findings will be considered robust.

No formal missing data strategies (e.g., multiple imputation, tipping point analysis) are required for this Phase 1 safety and PK study, as the primary analyses are descriptive and the sample size is small.

8.7 Interim Analyses
No formal interim analyses for efficacy or futility are planned. Safety monitoring will be conducted continuously by the Data Safety Monitoring Board (DSMB) or Sponsor safety team.

*   **Safety Stopping Rules:** The study may be stopped early for safety reasons if pre-specified stopping criteria are met, as defined in Section [TO BE CONFIRMED BY SPONSOR]. These criteria may include, but are not limited to, the occurrence of a treatment-related death, a serious safety signal, or a dose-limiting toxicity (DLT) rate exceeding [TO BE CONFIRMED BY SPONSOR]% in a cohort.
*   **Operational Safeguards:** Unblinding will only occur in cases of medical emergency or as directed by the DSMB. The DSMB will review unblinded safety data at pre-specified intervals (e.g., after each cohort completes the single-dose phase) to make recommendations on dose escalation or study continuation.

8.8 Primary Endpoint → Sample Size Traceability
The primary endpoint is the incidence, severity, and relatedness of treatment-emergent adverse events. The sample size of 32 participants is derived directly from the dose-escalation design (four cohorts of 8 participants) and is not based on a power calculation for the primary endpoint. This is consistent with the nature of a Phase 1 FIH study, where the primary objective is safety and tolerability, and the sample size is determined by the need to expose a sufficient number of subjects to each dose level to identify common safety signals and characterize PK. No effect size, comparator rate, or statistical power assumption is applicable to the primary safety endpoint. The sample size is traceable to the study design in Section 3 and is appropriate for the stated primary objective.

---

## 9. REGULATORY & ETHICAL CONSIDERATIONS

9.1 Regulatory Framework and GCP Compliance
This study will be conducted in full compliance with ICH E6(R3) Good Clinical Practice, the Declaration of Helsinki (2013 revision), and all applicable United States federal and local regulations. The regulatory submission type for this jurisdiction is an Investigational New Drug (IND) application under 21 CFR 312. The IND status is [SUBMITTED / PENDING — 30-DAY FDA SAFETY REVIEW PERIOD FOR IND]. The regulatory sponsor is [SPONSOR NAME].

9.2 Ethics Committee Review and Approval
Ethics committee (Institutional Review Board [IRB]) approval is required at all participating sites prior to the initiation of any study-related procedures. This study will utilize a [CENTRAL IRB APPROACH / SITE-LEVEL IRB FOR EACH SITE] approach. The initial approval timeline estimate is [2-6 WEEKS PER SITE DEPENDING ON MEETING SCHEDULE]. Continuing review will occur annually or upon protocol amendment, whichever is sooner. Significant protocol amendments require IRB re-review and approval before implementation. The IRB submission package will include the protocol, Investigator’s Brochure, Informed Consent Form, subject recruitment materials, and any other documents required by the specific IRB.

9.3 Informed Consent Process
Written informed consent is required from all participants before any study-specific procedures are performed, in accordance with 21 CFR Part 50 and ICH E6(R3) Section 4.8. The Informed Consent Form (ICF) will include all elements required by 21 CFR 50.25. The consent process will be conducted by [INVESTIGATOR / DESIGNATED STUDY PERSONNEL] prior to the performance of any study-specific screening procedures. The process will include an assessment of the participant’s comprehension, an explanation of the right to withdraw from the study at any time without penalty or loss of benefits, and a discussion of re-consent requirements for protocol amendments. Special considerations for this study include [PEDIATRIC ASSENT PROCEDURES IF APPLICABLE], [COGNITIVELY IMPAIRED SUBJECT PROCEDURES IF APPLICABLE], and [NON-ENGLISH SPEAKING SUBJECTS: TRANSLATION AND INTERPRETER REQUIREMENTS].

9.4 Regulatory Reporting Obligations
Protocol amendments will be classified as substantial (requiring prior regulatory approval) or non-substantial (requiring notification) in accordance with applicable regulations. IND annual reports will be submitted within 60 days of the IND anniversary date per 21 CFR 312.33. Safety reporting of Serious Adverse Events (SAEs) and Suspected Unexpected Serious Adverse Reactions (SUSARs) will follow ICH E2A timelines as detailed in Section 7.7. The study completion report will be submitted [WITHIN [X] MONTHS OF STUDY COMPLETION]. The regulatory submissions timeline is [TO BE CONFIRMED WITH REGULATORY AFFAIRS TEAM].

9.5 Indication-Specific and Special Regulatory Designations
Applicable designations and their implications for this study are: [ORPHAN DRUG DESIGNATION: IMPLICATIONS FOR STUDY DESIGN AND APPROVAL PATHWAY], [BREAKTHROUGH THERAPY DESIGNATION: ROLLING REVIEW AND INCREASED FDA ENGAGEMENT], [FAST TRACK DESIGNATION: MORE FREQUENT FDA MEETINGS], and [ACCELERATED APPROVAL: SURROGATE ENDPOINT CONSIDERATIONS AND POST-APPROVAL REQUIREMENTS]. The specific FDA guidance documents applicable to this therapeutic area and indication are [TO BE SPECIFIED BY SPONSOR].

9.6 Data Privacy and Confidentiality
Subject data will be handled in compliance with the Health Insurance Portability and Accountability Act (HIPAA) regarding subject identifiers, limited data sets, and de-identification procedures per 45 CFR 164.514. For any EU sites, General Data Protection Regulation (GDPR) compliance will be ensured, including the legal basis for processing, data subject rights, data transfer mechanisms (Standard Contractual Clauses), and Data Protection Officer (DPO) notification if required. Sponsor and CRO data sharing agreements will govern data exchange. A subject code system will be used to protect subject identity in data collection and reporting. Identifiable information will be archived in accordance with applicable regulations and the study’s data management plan.

---

## 10. DATA MANAGEMENT & STUDY OVERSIGHT

10.1 Electronic Data Capture and eCRF

The study will utilize an electronic data capture (EDC) system to record all study data. The specific EDC platform will be [TO BE SELECTED — e.g., Medidata Rave, Oracle InForm, Veeva Vault EDC, REDCap for academic sites]. The eCRF design will adhere to the following principles:
*   One eCRF page per visit or assessment window, aligned with the Schedule of Assessments in Section 6.
*   Field-level instructions and tooltips to ensure consistent data entry.
*   Edit checks (hard and soft) to enforce data integrity, logical consistency, and range validation.

Source data is defined as the original records, certified copies, and electronic data files that contain the source data or source information from which the data in the CRF are transcribed. Acceptable source documents for this study include:
*   Electronic health records (EHR) or paper medical records.
*   Laboratory reports (hard copy or electronic interface).
*   ECG tracings and reports.
*   Pharmacy dispensing records.
*   Signed informed consent forms.
*   Subject diaries (if applicable).

Source Data Verification (SDV) will be conducted using a risk-based monitoring approach per ICH E6(R3) Addendum. However, the following critical data elements will undergo 100% SDV regardless of the risk assessment:
*   Informed consent date and signature.
*   Eligibility criteria verification (screening labs, vital signs, ECG).
*   Adverse events (AEs) and serious adverse events (SAEs), including onset, resolution, and relationship to study drug.
*   Study drug administration (dose, time, route).
*   Protocol deviations.
*   Disposition of subjects.

Data entry must be completed within [X] business days of visit completion. Queries generated by the EDC system or monitoring activities must be responded to by the site within [X] business days of generation. Queries must be resolved within [X] business days of response. Unresolved queries will be escalated to the Clinical Project Manager (CPM) and Data Manager (DM) for resolution prior to database lock.

10.2 Risk-Based Monitoring

A risk-based monitoring (RBM) plan will be developed and approved prior to the first subject visit. The monitoring strategy will combine central (remote) monitoring and on-site monitoring.

Central Monitoring Program:
*   Routine data review will be performed weekly by the CRO Data Manager and Clinical Operations team to identify data quality signals, outliers, and trends.
*   Site performance metrics will be tracked and reviewed monthly, including:
    *   Enrollment rate.
    *   Query rate and aging.
    *   Protocol deviation rate.
    *   Adverse event reporting rate and timeliness.
    *   Data entry timeliness.

On-Site Monitoring:
*   Initial site qualification visits will be conducted prior to the first subject visit to verify site readiness, staff training, and essential document completeness.
*   Routine monitoring visits will be conducted at a frequency based on site risk assessment, typically [e.g., quarterly or per 10 subjects enrolled].
*   For-cause monitoring visits will be conducted in response to significant data quality issues, safety concerns, or protocol deviations.

Remote Monitoring Capabilities:
*   Remote access to EDC data, query logs, and site performance dashboards will be utilized for ongoing oversight.
*   Remote review of source documents may be performed via secure electronic transmission where feasible and compliant with local regulations.

Site Performance Escalation:
*   Sites with persistent data quality issues, high query rates, or protocol deviations will be subject to increased monitoring frequency and targeted training.
*   Escalation will follow the pathway: Site Investigator → CRO Clinical Project Manager → Sponsor Clinical Operations Lead → Sponsor Medical Monitor.

The detailed monitoring procedures and risk assessment methodology are described in the [MONITORING PLAN DOCUMENT REFERENCE].

10.3 Protocol Deviations

A protocol deviation is defined as any change to, or departure from, the approved protocol, informed consent form, or standard operating procedures (SOPs) that may affect subject safety, rights, or welfare, or the scientific validity of the study.

Classification:
*   Minor Deviation: A deviation that does not impact subject safety, rights, or welfare, and does not affect the integrity of the study data.
*   Major Deviation: A deviation that impacts subject safety, rights, or welfare, or the integrity of the study data, or constitutes a violation of Good Clinical Practice (GCP).

Reporting Process:
1.  Site Identification: The site identifies the deviation and records it in the eCRF and site log.
2.  Sponsor Notification: The site must notify the Sponsor/CRO within [X] business days of identification. Major deviations must be reported immediately.
3.  Root Cause Analysis: The CRO and site will perform a root cause analysis for each major deviation and a sample of minor deviations.
4.  Corrective and Preventive Action (CAPA): CAPA will be implemented to prevent recurrence.

Deviation Tracking:
*   All deviations will be tracked in a centralized deviation log.
*   Deviations will be reported to the Institutional Review Board (IRB) and regulatory authorities as required by applicable regulations and IRB requirements.

10.4 Data Quality Assurance

Internal Quality Control (QC):
*   The Sponsor/CRO Data Manager will perform routine data reviews weekly to ensure data completeness, accuracy, and consistency.
*   The Biostatistician will perform data checks prior to database lock to verify statistical integrity.

Independent Data Audit:
*   For-cause audits will be triggered by significant data quality issues, safety concerns, or regulatory findings.
*   The scope and frequency of audits will be determined by the Sponsor’s Quality Assurance (QA) department.

Third-Party Audits:
*   The Sponsor may conduct or commission third-party audits of sites and vendors to ensure compliance with GCP and the protocol.

Regulatory Inspection Readiness:
*   The Trial Master File (TMF) will be maintained in accordance with ICH E6(R3) and applicable regulations.
*   Investigator files will be maintained at the site in accordance with local regulations and IRB requirements.
*   All data will adhere to ALCOA+ standards: Attributable, Legible, Contemporaneous, Original, Accurate, Complete, Consistent, Enduring, and Available.

10.5 Database Lock and Statistical Analysis

Pre-Lock Activities:
*   All data entry must be complete.
*   All queries must be resolved.
*   Medical coding (MedDRA for AEs, WHO Drug for concomitant medications) must be finalized.
*   The protocol deviation list must be finalized.

Blind Review Meeting (if applicable):
*   A blind review meeting will be held prior to unblinding to review data quality, finalize analysis populations, and address handling of major deviations.

Database Lock Sign-Off:
*   Database lock requires written sign-off from the Data Manager, Biostatistician, Clinical Operations Lead, and Medical Monitor.

Post-Lock:
*   The statistical analysis dataset will be prepared per the Statistical Analysis Plan (SAP).
*   CDISC SDTM and ADaM datasets will be generated [IF REQUIRED FOR REGULATORY SUBMISSION].

10.6 Record Retention

Investigator Site:
*   Essential documents will be retained for a minimum of 15 years post-study completion or 2 years post-last-approval, whichever is longer, per 21 CFR 312.62 and ICH E6(R3).

Sponsor/CRO:
*   Records will be retained per applicable SOPs and regulations.

Electronic Records:
*   Electronic records and signatures will comply with 21 CFR Part 11.

Archiving:
*   Records will be archived physically or electronically with appropriate access controls and disaster recovery plans.

Destruction:
*   Records will only be destroyed with written authorization from the Sponsor after the minimum retention period has expired.

10.7 Study Committees and Governance Structure

Sponsor Study Team:
*   Medical Monitor: Oversees medical safety and scientific integrity.
*   Clinical Project Manager (CPM): Manages day-to-day study operations.
*   Data Manager: Manages data capture, quality, and database lock.
*   Biostatistician: Designs and executes statistical analysis.
*   Regulatory Affairs Lead: Manages regulatory submissions and communications.

Joint Sponsor-CRO Oversight:
*   Governance meetings will be held [e.g., monthly] to review study progress, risks, and issues.
*   Escalation pathway: Site → CRO CPM → Sponsor CPM → Sponsor Medical Monitor/Study Director.
*   Decision rights are defined in the [GOVERNANCE CHARTER REFERENCE].

Data Safety Monitoring Board/DMC:
*   See Section 7.6.

Steering Committee [IF APPLICABLE]:
*   Composition: Clinical experts, Sponsor representative, patient advocate.
*   Meeting Frequency: [e.g., quarterly].
*   Roles: Protocol strategy, enrollment decisions, risk-benefit review.

Publication and Authorship:
*   Authorship criteria will follow ICMJE recommendations.
*   A publication plan will be developed and approved by the Sponsor.
*   Data sharing will comply with journal and regulatory requirements.
