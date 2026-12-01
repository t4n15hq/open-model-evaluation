# docgen-studio-protocol-with-rules

Written by Qwen 3.8 27B, reasoning low. 10 sections, 20414 words, 111 s, $0.122.

---

## 1. BACKGROUND & RATIONALE

1.1 Disease Pathophysiology

Chronic plaque psoriasis is a chronic, immune-mediated inflammatory skin disease characterised by well-demarcated, erythematous, scaly plaques resulting from abnormal keratinocyte proliferation, impaired differentiation, and sustained inflammation in the dermis and epidermis.

Genetic susceptibility. Psoriasis has a strong genetic component, with a heritability estimated at 50–60%. The strongest genetic association is with the HLA-Cw*06:02 allele within the MHC class I region on chromosome 6p21.3, which confers a 5- to 10-fold increased risk and is particularly associated with early-onset disease (Type 1 psoriasis). Additional susceptibility loci have been identified at over 80 non-MHC loci, including genes encoding components of the IL-23/IL-17 axis (IL23R, IL12B, IL17F, IL17RA, IL17RB), the JAK-STAT signalling pathway (TYK2, JAK1, STAT3), and the NF-κB pathway (CARD14, NOD2, TNFAIP3). The CARD14 gain-of-function variant, in particular, leads to constitutive NF-κB activation in keratinocytes and is associated with early-onset, severe disease.

Environmental triggers. In genetically susceptible individuals, disease onset and flares are triggered by environmental factors including streptococcal pharyngitis (particularly in guttate psoriasis), skin trauma (Koebner phenomenon), psychological stress, smoking, alcohol consumption, obesity, and certain medications (beta-blockers, lithium, antimalarials, NSAIDs).

Immune cascade. The pathogenesis of plaque psoriasis is driven by a self-perpetuating inflammatory loop centred on the IL-23/IL-17 axis:

1. Initiation: In genetically predisposed individuals, environmental triggers activate innate immune cells (macrophages, dendritic cells, and keratinocytes) in the skin. These cells produce pro-inflammatory cytokines, including IL-1β, IL-6, and IL-23, and express co-stimulatory molecules.

2. T-cell activation and differentiation: IL-23, produced by activated dendritic cells and macrophages, is the key cytokine that stabilises and expands pathogenic T-helper 17 (Th17) cells and γδ T cells. IL-23 signals through the IL-23 receptor (IL-23R, composed of IL-23R and IL-12Rβ1) to activate STAT3 and STAT4, driving sustained production of IL-17A, IL-17F, IL-22, and granulocyte-macrophage colony-stimulating factor (GM-CSF) by these effector cells.

3. Keratinocyte activation: IL-17A and IL-17F, acting on keratinocytes, induce the production of chemokines (CXCL1, CXCL2, CXCL8/IL-8, CXCL11), antimicrobial peptides (S100A7, S100A8, S100A9, β-defensins 2 and 3), and matrix metalloproteinases. This results in neutrophil and monocyte recruitment, keratinocyte hyperproliferation, and impaired terminal differentiation. IL-22, produced by Th17 cells and type 3 innate lymphoid cells (ILC3), further amplifies keratinocyte proliferation and antimicrobial peptide expression.

4. Vascular and structural changes: TNF-α, produced by macrophages and T cells, contributes to angiogenesis (via VEGF induction), further neutrophil recruitment, and sustained inflammation. The result is the characteristic histopathological features of psoriasis: acanthosis, parakeratosis, elongation of rete ridges, thinning of the suprapapillary plates, Munro microabscesses (neutrophils in the stratum corneum), and a dense dermal infiltrate of T cells, macrophages, and neutrophils.

5. Self-perpetuation: Activated keratinocytes themselves produce IL-19, IL-20, and IL-24 (IL-10 family cytokines), which further stimulate keratinocyte proliferation and chemokine production, creating a feed-forward loop that sustains the inflammatory state even in the absence of the initial trigger.

Additional pathways. The NF-κB pathway (activated by TNF-α, IL-1β, and CARD14 gain-of-function mutations) and the JAK-STAT pathway (particularly JAK1/JAK2 for IL-23 and IL-12 signalling, and TYK2 for IL-23 and type I interferon signalling) are central to the transcriptional programmes that drive psoriatic inflammation. The type I interferon pathway, activated by plasmacytoid dendritic cells, contributes to the early inflammatory phase and upregulates IL-23 production.

Disease progression. Plaque psoriasis typically follows a relapsing-remitting course. Without treatment, lesions persist or expand. The chronic inflammatory state is associated with systemic effects, including increased risk of metabolic syndrome, cardiovascular disease, and psoriatic arthritis (developing in 30–40% of patients over time).

1.2 Epidemiology and Disease Burden

Prevalence and incidence. Psoriasis affects approximately 2–3% of the global population, with an estimated 125 million people affected worldwide. Prevalence varies by region, with higher rates reported in Northern European populations (up to 8% in some Scandinavian cohorts) and lower rates in sub-Saharan African and East Asian populations (1–2%). In the United States, prevalence is estimated at approximately 2–3% (roughly 6–7 million adults). Incidence is highest in the second and third decades of life, with a bimodal distribution peaking at approximately 20–30 years and again at 50–60 years.

Severity distribution. Approximately 80% of patients have mild disease (body surface area [BSA] involvement <3%), 15–20% have moderate disease (BSA 3–10%), and 5–10% have severe disease (BSA >10% or significant impact on quality of life). Severe plaque psoriasis is defined by the National Psoriasis Foundation as disease that covers a large area of the body, involves sensitive areas (face, hands, feet, genitalia), or significantly impairs daily activities.

Economic burden. The direct medical costs of psoriasis in the United States are estimated at approximately $4–5 billion annually, with indirect costs (productivity losses, absenteeism, presenteeism) adding substantially to this figure. Patients with moderate-to-severe disease incur significantly higher costs than those with mild disease, driven by biologic therapy, specialist visits, and comorbidity management.

Quality of life. Psoriasis has a substantial impact on health-related quality of life (HRQoL). Using the Dermatology Life Quality Index (DLQI), a validated 10-item instrument, patients with moderate-to-severe plaque psoriasis report mean scores of 10–15, indicating a "very large" to "extremely large" impact on quality of life. Specific domains affected include physical symptoms (itching, pain, bleeding), emotional well-being (shame, depression, anxiety), and social functioning (stigma, relationship difficulties). The psychological burden is comparable to that of other chronic diseases such as diabetes, chronic heart failure, and rheumatoid arthritis.

Comorbidities. Patients with moderate-to-severe psoriasis have an increased prevalence of comorbid conditions, including psoriatic arthritis (30–40%), metabolic syndrome, obesity, cardiovascular disease (increased risk of myocardial infarction and stroke), depression, anxiety, and inflammatory bowel disease. These comorbidities contribute to increased all-cause mortality, with meta-analyses suggesting a 10–20% increase in mortality risk in psoriasis patients compared to the general population, particularly in those with severe disease.

1.3 Current Standard of Care

Treatment of chronic plaque psoriasis is stratified by disease severity and follows a stepwise approach, though in practice many patients with moderate-to-severe disease are now treated with systemic or biologic therapy earlier in the disease course.

Topical therapies (mild disease, BSA <3–10%):

| Class | Representative Agents | Mechanism | Key Limitations |
|---|---|---|---|
| Corticosteroids | Clobetasol, betamethasone, triamcinolone | Suppression of inflammatory gene transcription; reduction of cytokine production | Skin atrophy, telangiectasia, tachyphylaxis with prolonged use; limited to small BSA areas |
| Vitamin D analogues | Calcipotriene, calcitriol | Inhibition of keratinocyte proliferation; promotion of differentiation | Irritation; limited efficacy as monotherapy for moderate-severe disease |
| Calcineurin inhibitors | Tacrolimus, pimecrolimus | Inhibition of T-cell activation via NFAT dephosphorylation | Restricted to face/folds (FDA black box warning for malignancy risk, though causal link not established); burning/stinging |
| Retinoids | Tazarotene | Normalisation of keratinocyte differentiation | Irritation, teratogenicity |
| PDE4 inhibitor (topical) | Roflumilast 0.3% cream | Inhibition of PDE4; reduction of intracellular cAMP degradation and inflammatory signalling | Local irritation; limited to small areas |

Phototherapy (mild-to-moderate disease, or as adjunct):

| Modality | Mechanism | Key Limitations |
|---|---|---|
| Narrowband UVB (311–313 nm) | Induction of T-cell apoptosis; suppression of keratinocyte proliferation | Requires 2–3 sessions/week; cumulative photodamage; limited by access and time commitment |
| PUVA (psoralen + UVA) | DNA cross-linking; immunosuppression | Higher risk of squamous cell carcinoma and melanoma with cumulative exposure; requires oral/topical psoralen |

Conventional systemic therapies (moderate-to-severe disease):

| Agent | Mechanism | Key Limitations |
|---|---|---|
| Methotrexate | Inhibition of dihydrofolate reductase; anti-proliferative and immunosuppressive | Hepatotoxicity, myelosuppression, teratogenicity; requires monitoring; moderate efficacy (PASI 75 in ~30–40%) |
| Cyclosporine | Inhibition of calcineurin; suppression of T-cell activation | Nephrotoxicity, hypertension; limited to short-term use (typically ≤1–2 years cumulative); moderate efficacy (PASI 75 in ~50–60%) |
| Acitretin | Retinoid; normalisation of keratinocyte differentiation | Teratogenicity (1-year contraception), mucocutaneous side effects; modest efficacy (PASI 75 in ~20–30%) |

Biologic therapies (moderate-to-severe disease, or when conventional systemics are inadequate or contraindicated):

| Target | Agents | Mechanism | Approximate PASI 75 (Week 12–16) | Key Limitations |
|---|---|---|---|---|
| TNF-α | Adalimumab, etanercept, infliximab | Neutralisation of TNF-α | 50–60% | Injection-related reactions; reactivation of latent infections (TB, hepatitis); increased risk of serious infections; demyelinating events (rare) |
| IL-12/23 (p40) | Ustekinumab | Neutralisation of p40 subunit shared by IL-12 and IL-23 | 65–75% | Injection-related reactions; infections; less potent than newer agents |
| IL-17A | Secukinumab, ixekizumab | Neutralisation of IL-17A | 75–85% | Mucosal candidiasis (5–15%); exacerbation of inflammatory bowel disease; injection-site reactions |
| IL-17RA | Brodalumab | Blockade of IL-17 receptor A (shared by IL-17A and IL-17F) | 70–80% | FDA boxed warning for suicidal ideation and behaviour; mucosal candidiasis; IBD exacerbation |
| IL-23 p19 | Guselkumab, risankizumab, tildrakizumab | Neutralisation of p19 subunit specific to IL-23 | 80–90% | Injection-related reactions; upper respiratory infections; less frequent dosing (every 8–12 weeks) but still injectable |

Small-molecule systemic therapies (moderate-to-severe disease):

| Agent | Mechanism | Approximate PASI 75 (Week 12–16) | Key Limitations |
|---|---|---|---|
| Apremilast (PDE4 inhibitor) | Inhibition of PDE4; reduction of pro-inflammatory cytokine transcription | 20–30% | Diarrhoea, nausea, weight loss, depression; modest efficacy |
| Deucravacitinib (TYK2 inhibitor) | Selective allosteric inhibition of TYK2; reduction of IL-23 and type I IFN signalling | 55–65% | Upper respiratory infections; herpes zoster; oral but less potent than anti-IL-23 biologics |

1.4 Unmet Medical Need

Despite the availability of multiple biologic and small-molecule options, significant unmet medical needs persist in the management of chronic plaque psoriasis:

Treatment failure and intolerance. Approximately 20–30% of patients fail to achieve an adequate response (PASI 75) to at least one biologic agent over the course of their treatment. Loss of response over time (secondary non-response) is reported in 10–20% of patients on biologic therapy. Intolerance to biologics, including injection-site reactions, hypersensitivity, and development of anti-drug antibodies, affects a subset of patients and may necessitate switching.

Need for oral systemic options. All current biologic therapies for plaque psoriasis are administered by subcutaneous or intravenous injection. While small-molecule options (apremilast, deucravacitinib) are available orally, their efficacy is substantially lower than that of anti-IL-23 or anti-IL-17 biologics. There is a clear unmet need for an oral small molecule that achieves efficacy comparable to the most potent biologics (PASI 75 ≥80%) while offering the convenience of oral administration.

Specific patient subpopulations. The following groups remain underserved:
- Patients with contraindications to biologic therapy (active or latent serious infections, history of malignancy within 5 years, demyelinating disease) for whom conventional systemics are the only option but offer modest efficacy.
- Patients who prefer or require oral therapy due to needle phobia, inability to self-inject, or logistical barriers to cold-chain storage and injection.
- Patients with comorbid conditions that limit options (e.g., hepatic impairment limiting methotrexate or acitretin; renal impairment limiting cyclosporine).
- Patients seeking a once-daily oral regimen with a favourable safety profile that permits long-term use without the monitoring burden associated with conventional systemics.

Burden of inadequate response. Patients who do not achieve adequate disease control continue to experience significant impairment in quality of life, with DLQI scores remaining in the "very large" to "extremely large" impact range. Inadequate treatment is associated with progression to psoriatic arthritis, increased cardiovascular risk, and higher healthcare utilisation. The gap between the efficacy of the most potent biologics (PASI 90/100 in 60–80% of patients) and the efficacy of oral small molecules (PASI 75 in 20–65%) represents a substantial therapeutic gap.

1.5 Investigational Product Rationale

Mechanism of action. KLM-519 is an oral, selective small-molecule inhibitor of [KINASE: TO BE CONFIRMED BY SPONSOR], a kinase implicated in the inflammatory signalling pathways that drive psoriatic skin inflammation. By inhibiting this kinase, KLM-519 is expected to interrupt the intracellular signalling cascade that leads to production of pro-inflammatory cytokines and chemokines, thereby reducing the activation of keratinocytes and the recruitment of inflammatory cells to the skin. The target sits within the broader IL-23/IL-17 inflammatory axis described in Section 1.1, and inhibition of this node is expected to reduce the downstream effector functions (keratinocyte hyperproliferation, neutrophil recruitment, chemokine production) that characterise psoriatic lesions.

Nonclinical pharmacokinetics. KLM-519 is a small molecule with a molecular weight of 450 Da and high plasma protein binding (95%). It is a substrate of CYP3A4 and induces CYP3A4 in vitro. These properties inform the exclusion of concomitant CYP3A4 modulators and sensitive substrates in the study population (see Section 4, Eligibility Criteria).

Nonclinical toxicology. Two 4-week oral toxicity studies with a 2-week recovery period were conducted in GLP-compliant studies:

| Parameter | Rat | Dog |
|---|---|---|
| NOAEL (mg/kg/day) | 30 | 5 |
| Cmax at NOAEL (ng/mL) | 4,000 | 900 |
| AUC at NOAEL (ng·h/mL) | 32,000 | 7,200 |
| Key finding | Hepatocellular hypertrophy at 100 mg/kg/day (reversible after 2-week recovery) | QTc prolongation (mean 18 ms above control) at 15 mg/kg/day (reversibility not assessed) |

The dog is the critical species, as the NOAEL is reached at a lower systemic exposure (AUC 7,200 ng·h/mL) compared with the rat (AUC 32,000 ng·h/mL). The QTc prolongation observed in dogs at 3× the NOAEL is a signal of potential cardiac liability. Reversibility of this finding was not assessed.

Safety pharmacology. The in vitro hERG IC50 is 10 µM. With 95% plasma protein binding, the estimated free IC50 is approximately 0.5 µM. The free Cmax at the dog NOAEL (total Cmax 900 ng/mL; free fraction 5%; MW 450 Da) is approximately 0.1 µM, representing approximately 20% of the free hERG IC50. This is within the commonly applied 30% threshold but does not provide a large margin, consistent with the QTc signal observed in dogs at supratherapeutic exposures. No effects were observed in functional observational drift (Irwin battery) or respiratory studies in rats at single doses up to 100 mg/kg.

Genotoxicity. KLM-519 was negative in the bacterial reverse mutation assay (Ames test) and the in vitro micronucleus assay in human lymphocytes. Reproductive toxicity studies have not been conducted.

Dose selection. The starting dose for the first-in-human study was derived from the NOAEL in the critical species (dog) using allometric scaling based on body surface area:

- Dog NOAEL: 5 mg/kg/day
- Allometric scaling factor (Km): dog = 20.8; human (60 kg) = 37
- Human equivalent dose (HED) = 5 mg/kg/day × (20.8 / 37) = 2.81 mg/kg/day
- HED for a 60 kg adult = 2.81 × 60 = 168.6 mg/day
- HED with 10-fold safety factor = 168.6 / 10 = 16.9 mg/day

[INPUT ISSUE REQUIRES SPONSOR DECISION: The proposed starting dose of 25 mg exceeds the HED/10 of approximately 17 mg derived from the dog NOAEL (the critical species). The QTc prolongation observed in dogs at 3× NOAEL (15 mg/kg/day) had its reversibility not assessed, and the free Cmax at the dog NOAEL represents approximately 20% of the free hERG IC50, leaving a limited margin. The sponsor should confirm that the 25 mg starting dose is appropriate given the cardiac signal in the critical species and the absence of reversibility data, or provide additional justification (e.g., predicted human PK showing that 25 mg yields an exposure well below the no-effect exposure in dogs).]

The dose-escalation scheme (25, 50, 100, and 200 mg) was proposed to reach the predicted efficacious exposure in three escalation steps. The top dose of 200 mg is intended to provide exposure sufficient to evaluate pharmacodynamic effects and to inform the dose selection for subsequent efficacy studies in patients with chronic plaque psoriasis. The specific dose-escalation design, including cohort sizes, escalation criteria, and stopping rules, is described in Section 3.

Dosing rationale. KLM-519 is administered orally, once daily, for 14 days in this study. The once-daily dosing interval is supported by the nonclinical PK profile [HALF-LIFE AND PK PARAMETERS: TO BE CONFIRMED FROM PHASE I DATA]. The 14-day dosing period is sufficient to assess steady-state pharmacokinetics, accumulation, and the time course of any pharmacodynamic or safety signals, while limiting the duration of exposure in healthy volunteers. The route of administration (oral) is consistent with the intended chronic use in psoriasis patients and supports the development of a convenient oral therapeutic option to address the unmet need identified in Section 1.4.

---

## 2. OBJECTIVES & ENDPOINTS

1. The primary objective is to evaluate the safety and tolerability of single and then multiple ascending oral doses of KLM-519 in healthy adults.
   - The primary endpoint is Incidence, severity and relatedness of treatment-emergent adverse events, assessed by CTCAE v5.0, at Day 31 (end of study) (Day 31).
   - The safety endpoint is Clinically significant changes from baseline in safety laboratory tests, vital signs and 12-lead ECG (including QTcF), at Day 31 (end of study) (Day 31).
2. The secondary objective is to characterise the pharmacokinetics of KLM-519 after a single dose and after 14 days of once-daily dosing.
   - The secondary endpoint is Cmax, Tmax, AUC0-inf and half-life after the single dose on Day 1; Cmax and AUC0-24 on Day 17, at Day 17 (last dose) (Day 17).

2.1 Primary Objective

The primary objective above is appropriate for a first-in-human Phase 1 study because the principal scientific and regulatory question at this stage is whether the compound is safe and tolerable in humans and whether a dose range can be identified for subsequent studies. In the absence of prior human exposure to KLM-519, no efficacy claim can be made; the ethical and regulatory obligation is to establish a safety profile and a recommended dose for future development. This is consistent with the FDA guidance *Estimating the Maximum Safe Starting Dose in Early-Safety Studies in Healthy Volunteers* (2005) and with ICH E6(R3), which require that the primary focus of a first-in-human study be the characterisation of safety and tolerability. The dose-escalation scheme and any dose-limiting toxicity criteria are defined in Section 3.

2.2 Primary Endpoint

The primary endpoint above is the standard safety endpoint for a Phase 1 first-in-human study in healthy volunteers. It is assessed using the Common Terminology Criteria for Adverse Events (CTCAE) version 5.0, which is the NCI-published grading scale widely accepted by the FDA and EMA for adverse event severity classification in clinical trials.

The analysis metric is the incidence (number and percentage of participants), severity distribution (CTCAE Grades 1 through 5), and investigator-assessed relatedness to KLM-519 (unrelated, possibly related, probably related, definitely related) for all treatment-emergent adverse events. The full safety summary is compiled at Day 31 (end of study); the collection of adverse events throughout the study period is described in Section 6.

The concept of a minimum clinically important difference, as applied to efficacy endpoints, does not apply to a safety endpoint in a Phase 1 study. The relevant decision criteria are the definition of dose-limiting toxicity and the determination of a recommended Phase 2 dose based on the observed safety profile. [DLT DEFINITION: TO BE CONFIRMED BY SPONSOR AND DOCUMENTED IN SECTION 3]. [RECOMMENDED PHASE 2 DOSE CRITERIA: TO BE CONFIRMED BY SPONSOR]. These criteria are cross-referenced to the dose-escalation and stopping rules in Section 3.

2.3 Secondary Objectives & Endpoints

The secondary objective above addresses the pharmacokinetic characterisation of KLM-519, which is a standard and expected component of a Phase 1 study in healthy volunteers. The regulatory basis is that PK data from a single ascending dose and a multiple ascending dose are required to inform dose selection for subsequent studies, to assess the potential for drug accumulation, and to support the drug's development programme. The FDA guidance cited in Section 2.1 and ICH E6(R3) both support the inclusion of PK characterisation as a secondary objective in Phase 1 studies.

The PK endpoint is measured by serial plasma sampling for KLM-519 concentration, analysed by a validated bioanalytical assay. [BIOANALYTICAL ASSAY METHOD AND VALIDATION SUMMARY: TO BE PROVIDED BY SPONSOR]. The sampling times and visit schedule are described in Section 6. The analysis metrics are the standard non-compartmental PK parameters: Cmax, Tmax, AUC0–inf, and terminal half-life after the single dose on Day 1; Cmax and AUC0–24 after the 14-day multiple-dose period on Day 17.

2.4 Exploratory Objectives & Endpoints

No exploratory objectives or endpoints are specified in the study design. [EXPLORATORY ENDPOINTS: TO BE CONFIRMED BY SPONSOR — e.g., pharmacodynamic biomarkers relevant to the psoriasis target, or population PK modelling, may be considered; if adopted, each must be labelled EXPLORATORY — NOT POWERED FOR FORMAL TESTING and accompanied by a scientific rationale].

2.5 PQRT Endpoint Essentials

The table below summarises the five PQRT elements for every endpoint listed above. The primary endpoint's analysis metric and assumptions are the figures that the Statistical Considerations section uses for the sample-size justification; see the cross-reference at the foot of the table.

| Endpoint (as listed above) | WHAT is measured | HOW it is measured | WHEN it is measured | Analysis metric | Priority tier |
|---|---|---|---|---|---|
| Incidence, severity and relatedness of treatment-emergent adverse events | All TEAEs by system organ class, CTCAE grade, and relatedness | CTCAE v5.0 grading; investigator assessment of relatedness | Ongoing through Day 31 (end of study); full summary at Day 31 | Number and % of participants per AE; severity distribution (Grades 1–5); relatedness category | Primary |
| Clinically significant changes from baseline in safety laboratory tests, vital signs and 12-lead ECG (including QTcF) | Haematology, clinical chemistry (including liver tests), urinalysis; heart rate, blood pressure, temperature, respiratory rate; QTcF from triplicate 12-lead ECG | Standard clinical laboratory assays; calibrated vital sign monitors; triplicate 12-lead ECG with Fridericia-corrected QT (QTcF) | Ongoing per Section 6; summary at Day 31 (end of study) | Change from baseline; number of participants with clinically significant change (pre-specified thresholds) | Secondary (safety) |
| Cmax, Tmax, AUC0–inf and half-life after the single dose on Day 1; Cmax and AUC0–24 on Day 17 | Plasma concentration of KLM-519 over time | Serial plasma sampling; validated bioanalytical assay [ASSAY: TO BE CONFIRMED BY SPONSOR] | Day 1 (single-dose PK profile); Day 17 (multiple-dose PK profile); sampling schedule per Section 6 | Non-compartmental PK parameters: Cmax, Tmax, AUC0–inf, t1/2 (Day 1); Cmax, AUC0–24 (Day 17) | Secondary |

Cross-reference: The primary endpoint is a descriptive safety endpoint. The sample size of 32 participants is not derived from a formal power calculation; it reflects the conventional cohort size for a first-in-human study. The Statistical Considerations section should state this explicitly and cross-reference Section 3 for the dose-escalation and stopping criteria that govern the safety decision.

---

## 3. STUDY DESIGN & SCHEMA

3.1 Overall Design

This is a Phase 1, first-in-human, randomized, double-blind, placebo-controlled, dose-escalation study of KLM-519 in healthy volunteers conducted in the United States.

Justification for design elements:

- **Dose escalation**: KLM-519 is a new chemical entity with no prior human exposure. A dose-escalation design is required to establish the relationship between dose and safety, tolerability, and pharmacokinetics, and to identify the recommended phase 2 dose (RP2D) for the chronic plaque psoriasis development programme. This is the standard approach for first-in-human studies of small-molecule entities per ICH E6(R3) and FDA guidance on Phase 1 studies.

- **Healthy volunteer population**: As a first-in-human study, the priority is characterizing safety and pharmacokinetics. Healthy volunteers minimize confounding from disease-related variability in pharmacokinetics and safety signals, allowing clearer attribution of adverse events to the study drug. [NONCLINICAL BASIS FOR POPULATION SELECTION: TO BE CONFIRMED BY SPONSOR — The rationale for selecting healthy volunteers rather than patients should reference the nonclinical toxicology findings, including the target organ and the margin between the NOAEL in the most sensitive species and the anticipated human exposure.]

- **Randomization**: Randomization is used to allocate participants within each cohort to the KLM-519 or placebo arm. This prevents selection bias in the placebo group and supports the integrity of the double-blind design by ensuring that arm assignment is not predictable by investigators or participants.

- **Placebo-controlled**: A placebo arm is included to (a) maintain the integrity of the double-blind design, (b) provide a reference for placebo-related adverse events and laboratory fluctuations, and (c) support the interpretation of treatment-related safety signals. The 3:1 allocation ratio (active:placebo) limits unnecessary placebo exposure while preserving sufficient placebo participants to maintain blinding.

- **Double-blind**: Both participants and investigators are blinded to treatment assignment. This minimizes performance bias (differences in care or monitoring between arms) and detection bias (differential reporting or assessment of adverse events), which is critical in a Phase 1 study where the primary objective is safety characterization.

- **Single and multiple dose within each cohort**: Each cohort receives a single dose on Day 1 followed by 14 days of once-daily dosing beginning on Day 4. This combined single-ascending-dose (SAD) and multiple-ascending-dose (MAD) design within each cohort allows assessment of single-dose pharmacokinetics and safety before initiating repeated dosing, and then characterizes steady-state pharmacokinetics, accumulation, and repeated-dose safety. This approach is efficient and reduces the total number of participants required compared to separate SAD and MAD studies.

[SITE CONFIGURATION: TO BE CONFIRMED BY SPONSOR — State whether the study is single-site or multicenter, and identify the number and locations of clinical sites.]

3.2 Study Schema

The study comprises four dose-escalation cohorts. Each cohort enrolls eight participants: six randomized to KLM-519 and two randomized to placebo (3:1 ratio). The total planned enrollment is 32 participants (24 KLM-519, 8 placebo).

| Cohort | KLM-519 Dose (mg) | KLM-519 N | Placebo N | Total per Cohort |
|---|---|---|---|---|
| 1 | 25 | 6 | 2 | 8 |
| 2 | 50 | 6 | 2 | 8 |
| 3 | 100 | 6 | 2 | 8 |
| 4 | 200 | 6 | 2 | 8 |

**Text-based study schema:**

Screening (up to 28 days before Day 1)
→ Day −1: Inpatient admission
→ Day 1: Single oral dose (KLM-519 or placebo)
→ Day 2: Safety and pharmacokinetic assessments
→ Day 4: First daily dose of KLM-519 or placebo (multiple-dose phase begins)
→ Day 4 through Day 17: Once-daily oral dosing (14 consecutive days)
→ Day 10: Mid-treatment safety, pharmacokinetic, and ECG assessments (±1 day)
→ Day 17: Last dose
→ Day 18: Post-dose safety and pharmacokinetic assessments
→ Day 31: End-of-study visit (±2 days); participant discharge

**Sentinel dosing procedure:** Within each KLM-519 cohort, two participants are designated as sentinel dosing participants. These two participants receive the first dose on Day 1 and are observed for 48 hours (through Day 3) for safety signals before the remaining four KLM-519 participants and two placebo participants in the same cohort receive their Day 1 dose. If a safety signal of concern is identified during the sentinel observation period, dosing of the remaining participants in the cohort is held pending Safety Review Committee (SARC) review.

3.3 Randomization and Blinding

**Randomization method:** Participants are randomized within each cohort using a centralized interactive web response system (IWRS). Randomization is stratified by cohort to ensure the 3:1 allocation ratio (KLM-519:placebo) is maintained within each dose level. The randomization sequence is generated by the IWRS vendor using a computer-generated algorithm with permuted blocks of size 4 (three KLM-519, one placebo per block) to maintain balance within each cohort.

**Blinding procedures:**

| Role | Blinded? | Details |
|---|---|---|
| Participant | Yes | Receives indistinguishable capsules; no dose identification on packaging |
| Investigator and site personnel | Yes | No access to treatment assignment; dosing administered via IWRS |
| Sponsor clinical team | Yes | Safety data reviewed in blinded format by the SARC |
| SARC | Yes | Reviews blinded safety, ECG, laboratory, and pharmacokinetic data for escalation decisions |
| Unblinded personnel | No | IWRS vendor, independent data monitoring committee [INDEPENDENT DATA MONITORING COMMITTEE: TO BE CONFIRMED BY SPONSOR — State whether an independent DMc is used and its charter] |

**IWRS/IVRS:** The IWRS provides treatment allocation and, if applicable, dose confirmation. [IVRS: TO BE CONFIRMED BY SPONSOR — State whether an interactive voice response system is used in addition to or instead of the IWRS.] The system is validated per 21 CFR Part 11 and ICH E6(R3) Section 5.5.

**Emergency unblinding:** If a participant experiences a medical emergency where knowledge of treatment assignment is required for the management of care, the treating physician may request emergency unblinding through the IWRS. The request is logged with a time stamp and reason. The unblinded information is restricted to the treating physician and the sponsor medical monitor. Emergency unblinding does not result in participant withdrawal from the study unless clinically indicated. The frequency and reasons for all emergency unblinding events are reported in the clinical study report.

3.4 Dose Escalation

**Design rationale:** The study uses a modified cohort dose-escalation design with sentinel dosing. This design is appropriate for a first-in-human study of an oral small molecule in healthy volunteers because it (a) limits the number of participants exposed to each dose level before safety is established, (b) provides a structured observation period (sentinel dosing) before full cohort dosing, and (c) allows the SARC to make escalation decisions based on blinded data from a defined evaluation window.

**Dose levels and escalation plan:**

| Cohort | Dose (mg) | Rationale for Dose Selection |
|---|---|---|
| 1 | 25 | Starting dose [NONCLINICAL BASIS: TO BE CONFIRMED BY SPONSOR — The starting dose should be derived from the NOAEL or NOEL in the most sensitive relevant species, with application of appropriate interspecies scaling (allometric or body-surface-area) and a safety factor of at least 10 for first-in-human dosing in healthy volunteers, per FDA and ICH M3(R2) guidance] |
| 2 | 50 | 2-fold increase from Cohort 1 |
| 3 | 100 | 2-fold increase from Cohort 2 |
| 4 | 200 | 2-fold increase from Cohort 3 |

The 2-fold escalation increments are standard for Phase 1 dose-escalation studies and provide a conservative progression that allows detection of dose-related safety signals at each level before advancing.

[EXPOSURE LIMITS: TO BE CONFIRMED BY SPONSOR — The maximum tolerated exposure limits (Cmax ≤ 450 ng/mL; AUC ≤ 3,600 ng·h/mL) should be verified against the nonclinical NOAEL exposure in the most sensitive species, scaled to human equivalent exposure, with an appropriate safety margin.]

**Cohort size and sentinel dosing:** Each KLM-519 cohort comprises six participants. Two participants are designated as sentinel dosing participants and receive the first dose on Day 1. After 48 hours of observation (through Day 3), if no safety signal of concern is identified, the remaining four KLM-519 participants and two placebo participants receive their Day 1 dose.

**DLT definition:** A dose-limiting toxicity (DLT) is defined as any of the following occurring during the DLT evaluation window:

- Any adverse event of CTCAE Grade 3 or higher considered related to study drug by the investigator
- ALT or AST greater than 3 times the upper limit of normal (ULN), confirmed on repeat testing within 72 hours
- QTcF greater than 500 ms or an increase of more than 60 ms from baseline, confirmed on repeat ECG

**DLT evaluation window:** The DLT evaluation window for the purpose of dose-escalation decisions is Day 1 through Day 10 (inclusive). Safety, ECG, laboratory, and pharmacokinetic data collected through Day 10 are submitted to the SARC for blinded review before a decision to escalate is made. Safety monitoring continues through Day 31 for all participants; any DLT occurring after Day 10 is reported to the SARC and may influence future dosing decisions but does not formally trigger the escalation rule.

**Escalation decision rule:** Escalation to the next dose level is permitted only after the SARC has reviewed blinded safety, ECG, laboratory, and pharmacokinetic data through Day 10 of the current cohort and has issued a written recommendation to proceed. The SARC considers the following:

- Number and nature of DLTs in the cohort
- Incidence and severity of treatment-related adverse events
- Pharmacokinetic exposure (Cmax, AUC) relative to pre-specified exposure limits
- ECG findings (QTcF, heart rate, other intervals)
- Clinical laboratory findings (hepatic, renal, hematologic)
- Any protocol deviations affecting safety assessment

**De-escalation and cohort repetition:** [DE-ESCALATION AND COHORT REPETITION RULES: TO BE CONFIRMED BY SPONSOR — Define the criteria under which the SARC may recommend (a) de-escalation to a lower dose level, (b) repetition of the current cohort at the same dose, or (c) addition of an intermediate dose level. Typical criteria include ≥2 DLTs in a cohort, exposure exceeding the pre-specified limit, or a safety signal of concern that is not clearly dose-related.]

**Cohort spacing:** A minimum of 21 days must elapse between the first dose (Day 1) of the current cohort and the first dose (Day 1) of the next cohort. This spacing ensures that the Day 10 data from the current cohort are available and that the SARC has adequate time to complete its review before the next cohort is dosed.

**Stopping rules:** The following stopping rules apply:

| Trigger | Threshold | Scope | Action |
|---|---|---|---|
| Death related to study drug | 1 participant | Study-wide | All dosing paused; SARC and sponsor review required before any further dosing |
| Serious adverse event related to study drug | 1 participant | Study-wide | All dosing paused pending SARC review |
| Severe adverse event (Grade 3 or 4) related to study drug | ≥50% of cohort | Cohort | Escalation paused; SARC review required before proceeding |
| ALT or AST >3× ULN (confirmed on repeat within 72 h) | 1 participant | Participant | Dosing stopped for that participant; participant enters follow-up |
| QTcF >500 ms or increase >60 ms from baseline (confirmed on repeat ECG) | 1 participant | Participant | Dosing stopped for that participant; participant enters follow-up |

These stopping rules are consistent with the standard safety monitoring framework for Phase 1 studies in healthy volunteers. The liver enzyme threshold of 3× ULN is the standard stopping criterion for healthy volunteer studies and is consistent with the threshold used in the DLT definition. The QTcF thresholds (absolute >500 ms; change >60 ms from baseline) are consistent with ICH E14 guidance on clinical evaluation of QT/QTc interval prolongation.

3.5 Study Duration and Milestones

| Phase | Duration | Key Milestones |
|---|---|---|
| Screening | Up to 28 days before Day 1 | Informed consent; eligibility assessments; baseline safety and laboratory evaluations |
| Inpatient Treatment | Day −1 through Day 17 (19 days) | Day −1: admission; Day 1: single dose; Day 4: first daily dose; Day 10: mid-treatment assessments (±1 day); Day 17: last dose |
| Outpatient Follow-up | Day 18 through Day 31 (14 days) | Day 18: post-dose assessments; Day 31: end-of-study visit (±2 days); final safety and pharmacokinetic assessments |
| Total per participant | Approximately 8 weeks (from first screening contact to end-of-study visit) | — |

The 28-day screening window allows sufficient time to complete all eligibility assessments, baseline safety evaluations, and any required washout periods while minimizing the interval between screening and first dose. The 14-day multiple-dose period (Day 4 through Day 17) is consistent with the half-life of KLM-519 [HALF-LIFE AND STEADY-STATE RATIONALE: TO BE CONFIRMED BY SPONSOR — The 14-day dosing duration should be confirmed as sufficient to reach steady state (typically 4–5 half-lives) based on the nonclinical and, if available, single-dose pharmacokinetic data, and should not exceed the duration of the repeat-dose nonclinical toxicity studies without additional justification]. The 14-day post-dose follow-up period (Day 18 through Day 31) allows observation for delayed adverse events and completion of the pharmacokinetic tail.

[Cohort-level timeline: With a 21-day cohort spacing and a 32-day in-study duration per cohort (Day −1 to Day 31), the total study duration from first participant enrollment to last participant end-of-study visit is approximately [TOTAL STUDY DURATION: TO BE CALCULATED BY SPONSOR — 4 cohorts × 21-day spacing + 32 days for final cohort ≈ 116 days ≈ 17 weeks, plus screening and regulatory lead time].]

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

This study enrolls healthy adult volunteers. KLM-519 is a new chemical entity with no prior human exposure data; the primary objectives of this Phase 1 study are to characterize the safety, tolerability, and pharmacokinetics of single and multiple ascending oral doses. Enrolment of healthy volunteers is appropriate because: (a) the first-in-human study must establish a safety margin before exposure of patients with active disease, whose baseline physiology and concomitant therapies would confound the interpretation of treatment-related adverse events; (b) the pharmacokinetic parameters (half-life, clearance, volume of distribution) derived in healthy volunteers provide the quantitative basis for dose selection in subsequent patient populations; and (c) the absence of active plaque psoriasis eliminates variability in hepatic and renal function that can accompany chronic inflammatory disease and its treatments.

The upper age limit of 55 years is applied to reduce the probability of age-related comorbidities (cardiovascular disease, hepatic steatosis, renal impairment) that could confound safety assessment in a first-in-human setting. The lower age limit of 18 years reflects the requirement for independent informed consent and the absence of nonclinical data supporting use in adolescents.

The BMI range of 18.0 to 32.0 kg/m² and minimum body weight of 50 kg are applied to ensure that the dose-escalation scheme (Section 3), which is expressed in absolute dose increments, produces a predictable range of exposure across the cohort. Volunteers at the extremes of body composition would generate disproportionate inter-subject variability in Cmax and AUC, reducing the precision of the pharmacokinetic estimates on which dose selection for the next study depends.

4.2 Justification for Inclusion Criteria

The criteria above are justified as follows:

- **Age (18–55 years):** As stated in Section 4.1. The upper limit also aligns with the age range in which the nonclinical toxicology studies (rat and cynomolgus monkey) were conducted, supporting extrapolation of the no-observed-adverse-effect level to the enrolled population.

- **BMI and body weight:** As stated in Section 4.1.

- **General health status:** The requirement that the investigator judge the volunteer to be in good health from medical history, physical examination, vital signs, 12-lead ECG, and safety laboratory tests at screening is a composite criterion that ensures no undiagnosed condition would confound safety monitoring. It is operationally defined in Section 4.5.

- **Pregnancy testing and contraception (women):** KLM-519 has not been evaluated in pregnancy. The nonclinical reproductive toxicity data [NONCLINICAL REPRODUCTION DATA: TO BE CONFIRMED BY SPONSOR] inform the risk assessment. A negative serum pregnancy test at screening and on Day −1, combined with a highly effective hormonal contraceptive method from screening until 30 days after the last dose, provides a two-layer safeguard. The 30-day post-dose window exceeds the anticipated terminal half-life of KLM-519 [HALF-LIFE: TO BE CONFIRMED FROM NONCLINICAL PK DATA] and accounts for the time to ovulation and implantation following the last dose.

- **Condom use and sperm donation abstinence (men):** The 90-day post-dose window for condom use and the prohibition on sperm donation reflect the approximate duration of spermatogenesis (approximately 74 days) plus a margin, ensuring that no sperm exposed to KLM-519 or its metabolites is used for conception. [SPERMATOGENESIS RATIONALE: TO BE CONFIRMED AGAINST NONCLINICAL REPRODUCTIVE TOXICITY DATA]

- **Informed consent:** Standard requirement per ICH E6(R3) and 21 CFR 50.

4.3 Justification for Exclusion Criteria

The criteria above are justified as follows:

- **Hepatic function (ALT, AST, total bilirubin ≤ ULN):** KLM-519 is metabolised hepatically. Baseline hepatic impairment would alter drug exposure and increase the risk of drug-induced liver injury, which would be difficult to distinguish from pre-existing hepatic pathology. The upper limit of normal (ULN) is the laboratory reference range for the specific assay used at each site. [LABORATORY REFERENCE RANGES: TO BE CONFIRMED BY SPONSOR]

- **QTcF thresholds and long QT history:** KLM-519 [QT EFFECT: TO BE CONFIRMED FROM IN VITRO hERG DATA AND NONCLINICAL TELEMETRY DATA]. The thresholds of 450 ms (men) and 470 ms (women) are consistent with the ICH E14 guidance for identifying subjects at increased risk of torsades de pointes. A personal or family history of long QT syndrome is excluded because the baseline QTc may be at the upper end of normal and a drug-related prolongation could push it into a dangerous range.

- **Liver or kidney disease:** A history or presence of liver disease (including chronic viral hepatitis, alcoholic liver disease, or non-alcoholic steatohepatitis) or kidney disease (estimated glomerular filtration rate below 80 mL/min/1.73 m² or proteinuria) is excluded because KLM-519 is hepatically metabolised and [RENAL ELIMINATION PROPORTION: TO BE CONFIRMED FROM NONCLINICAL PK DATA] is renally excreted. Impaired clearance would increase systemic exposure beyond the range predicted from the nonclinical safety margin.

- **Prior investigational product (30 days or 5 half-lives):** This washout ensures that residual pharmacological or pharmacokinetic effects of a prior investigational agent do not confound the safety or PK assessment of KLM-519. The "whichever is longer" formulation protects against agents with long half-lives for which 30 days would be insufficient.

- **Hepatitis B, C, or HIV positivity:** Exclusion of acutely or chronically infected individuals prevents (a) confounding of hepatic safety signals by viral hepatitis, (b) potential transmission risk in a residential or semi-residential setting, and (c) interaction between antiretroviral or antiviral therapies and KLM-519 metabolism.

- **Pregnancy or breastfeeding:** As stated in Section 4.2.

- **Alcohol and drug use:** Alcohol intake above 14 units per week is excluded because chronic alcohol use induces CYP2E1 and can impair hepatic function, both of which would alter KLM-519 disposition. A positive urine drug or alcohol test at screening or Day −1 is excluded to ensure that acute intoxication or withdrawal does not confound the safety assessment. [UNIT DEFINITION: 1 unit = 14 g ethanol (US standard); TO BE CONFIRMED BY SPONSOR]

- **CYP3A4 inhibitors, inducers, and sensitive substrates:** KLM-519 is metabolised by CYP3A4 and induces CYP3A4 in vitro (KLM-519 Investigator's Brochure, edition 1). Co-administration of CYP3A4 inhibitors would increase KLM-519 exposure unpredictably; co-administration of inducers would decrease it. Sensitive CYP3A4 substrates with a narrow therapeutic range (e.g., certain antiepileptics, immunosuppressants, antiarrhythmics) are excluded because KLM-519's in vitro CYP3A4 induction could reduce their plasma concentrations to subtherapeutic levels, posing a safety risk to the volunteer. The 14-day or 5-half-life washout (whichever is longer) ensures that the inhibitory or inductive effect has dissipated.

- **Other medications, herbal remedies, and supplements (14-day washout):** Exclusion of all other medications minimises the risk of unanticipated drug–drug interactions and ensures that any adverse event can be attributed to KLM-519 with reasonable confidence. Paracetamol up to 2 g per day is permitted because it is a common analgesic with a well-characterised safety profile at this dose and no meaningful CYP3A4 interaction. Hormonal contraception is permitted because it is required by Inclusion Criterion 4.

4.4 Enrollment and Recruitment

Target enrollment: [SAMPLE SIZE: SEE SECTION 8 — STATISTICAL CONSIDERATIONS].

The study is anticipated to be conducted at [NUMBER OF SITES: TO BE CONFIRMED BY SPONSOR] sites in the United States. The anticipated enrollment rate per site is [ENROLLMENT RATE PER SITE: TO BE CONFIRMED BY SPONSOR], yielding an estimated total enrollment period of [ENROLLMENT DURATION: TO BE CONFIRMED BY SPONSOR].

Recruitment strategies will include:

- Pre-screening advertisements in local media, university and employer health services, and online volunteer databases.
- A centralised pre-screening call to confirm eligibility before the screening visit, reducing the number of volunteers who travel to a site only to fail screening.
- Outreach to community organisations to encourage participation from underrepresented racial and ethnic groups, in accordance with the FDA Guidance for Industry: Diversity in Clinical Trials (2020). The sponsor will document the demographic composition of the screened and enrolled populations and will assess whether the enrolled cohort is representative of the US population for the target indication (chronic plaque psoriasis) as a whole. [DEMOGRAPHIC TARGETS: TO BE CONFIRMED BY SPONSOR]
- No volunteers will be excluded on the basis of race, ethnicity, or sex beyond the scientific and safety criteria stated above.

4.5 Operational Screenability

Each criterion in the list above is operationally screenable at the screening visit using the following source documents and procedures:

| Criterion (number from list above) | Source Document or Procedure | Specific Cutoff or Instrument |
|---|---|---|
| Inclusion 1 (age) | Government-issued photo identification | Date of birth; age calculated as of the screening visit date |
| Inclusion 2 (BMI, weight) | Height measured on a calibrated stadiometer; weight measured on a calibrated scale at screening | BMI = weight (kg) / height (m)²; range 18.0–32.0; weight ≥ 50 kg |
| Inclusion 3 (general health) | Medical history questionnaire, physical examination, vital signs (BP, HR, temperature, respiratory rate, SpO₂), 12-lead ECG, safety laboratory panel (CBC with differential, comprehensive metabolic panel, urinalysis) at screening | No abnormal finding that the investigator judges to be clinically significant. "Clinically significant" is defined as any finding outside the laboratory reference range, any ECG abnormality other than a QTcF within the limits stated in Exclusion 2, any vital sign outside the range [VITAL SIGN REFERENCE RANGES: TO BE CONFIRMED BY SPONSOR], or any medical history item that the investigator determines requires further investigation before a go/no-go decision can be made |
| Inclusion 4 (pregnancy, contraception) | Serum quantitative β-hCG at screening and Day −1; documentation of contraceptive method and start date | β-hCG < 5 mIU/mL (or below the assay detection limit); contraceptive method must be one of: combined oral contraceptive, etonogestrel implant, or depot medroxyprogesterone acetate injection; method must have been in continuous use for ≥ 14 days before screening |
| Inclusion 5 (male partner contraception) | Written attestation signed by the volunteer at screening | Voluntary written statement; no laboratory test required |
| Inclusion 6 (consent) | Signed informed consent form | Form signed and dated before any study-specific procedure is performed |
| Exclusion 1 (hepatic enzymes) | Comprehensive metabolic panel at screening and Day −1 | ALT, AST, and total bilirubin each ≤ the upper limit of the laboratory reference range for the specific assay |
| Exclusion 2 (QTcF, long QT history) | 12-lead ECG at screening and Day −1 (QTcF calculated by Fridericia's correction); medical history questionnaire | QTcF ≤ 450 ms (men) or ≤ 470 ms (women); no personal or first-degree family history of long QT syndrome or unexplained syncope |
| Exclusion 3 (liver/kidney disease) | Medical history questionnaire; comprehensive metabolic panel; urinalysis; estimated GFR calculated by CKD-EPI equation | No history of chronic liver disease (viral, alcoholic, metabolic, or autoimmune) or chronic kidney disease (eGFR < 80 mL/min/1.73 m² or proteinuria > 1+ on dipstick) |
| Exclusion 4 (prior investigational product) | Medical history questionnaire; volunteer's own records if available | Last dose of any investigational product ≥ 30 days and ≥ 5 half-lives before Day 1 (whichever is longer); half-life of the prior product must be documented or conservatively estimated |
| Exclusion 5 (viral serology) | Hepatitis B surface antigen (HBsAg), hepatitis C antibody (anti-HCV), HIV-1/2 antibody (4th-generation Ag/Ab combo) at screening | All three tests negative |
| Exclusion 6 (pregnancy/breastfeeding) | Serum β-hCG at screening and Day −1; medical history questionnaire | β-hCG < 5 mIU/mL; no current breastfeeding |
| Exclusion 7 (alcohol/drugs) | Alcohol intake questionnaire (units per week); urine drug screen (immunoassay for amphetamines, opiates, cocaine, THC, benzodiazepines, barbiturates) and urine ethylglucuronide (EtG) at screening and Day −1 | Alcohol ≤ 14 units/week; all urine drug panels negative; EtG < 500 ng/mL (or below the assay reporting limit) |
| Exclusion 8 (CYP3A4 interactors) | Medication and supplement history questionnaire (including over-the-counter products, herbal remedies, and dietary supplements); pharmacy records if available | No strong or moderate CYP3A4 inhibitor or inducer, and no sensitive CYP3A4 substrate with a narrow therapeutic range, taken within 14 days or 5 half-lives (whichever is longer) before Day 1. A reference list of strong/moderate CYP3A4 inhibitors and inducers and sensitive substrates will be provided to site staff [CYP3A4 INTERACTION REFERENCE LIST: TO BE CONFIRMED BY SPONSOR] |
| Exclusion 9 (other medications) | Medication and supplement history questionnaire; pharmacy records if available | No prescription or non-prescription medication, herbal remedy, or supplement within 14 days before Day 1, except paracetamol ≤ 2 g/day and the hormonal contraceptive specified in Inclusion 4 |

Notes on operational screenability:

- "Upper limit of normal" (ULN) in Exclusion 1 refers to the laboratory-specific reference range printed on the report for the assay used at that site. Site staff must record the ULN value on the case report form.
- The 12-lead ECG for QTcF assessment must be obtained in the supine position after at least 5 minutes of rest, using a standardised 12-lead device. The QTcF is calculated as QT / RR^(2/3). A single reading is sufficient; if the QTcF is within 10 ms of the exclusion threshold, a second ECG should be obtained 15 minutes later and the mean of the two readings used.
- The urine drug screen and EtG test are performed on a sample collected at the screening visit and repeated on Day −1. The specific assay and reporting limits are [URINE DRUG SCREEN ASSAY AND LIMITS: TO BE CONFIRMED BY SPONSOR].
- For Exclusion 4, if the volunteer cannot document the half-life of a prior investigational product, the site must contact the prior study's sponsor or investigator to obtain it. If the half-life cannot be confirmed, the volunteer is excluded.
- For Exclusion 8, the site coordinator uses the CYP3A4 interaction reference list to make a preliminary determination. If the coordinator is uncertain whether a product is a strong or moderate inhibitor/inducer or a sensitive substrate, the investigator makes the final determination and documents the rationale in the source record.

---

## 5. TREATMENT & DOSING

5.1 Investigational Product Description

KLM-519 is a synthetic oral small molecule, new chemical entity. It is supplied as hard gelatin capsules in two strengths: 25 mg and 100 mg. The molecular weight is 450 Da. Plasma protein binding is 95%.

Placebo: Matching placebo capsules are supplied in the same number as the active dose assigned to each participant.

Storage conditions: [STORAGE CONDITIONS: TO BE CONFIRMED BY SPONSOR — specify temperature range, light protection, and humidity requirements]

Handling and preparation: KLM-519 capsules are administered as supplied; no reconstitution is required. [HANDLING INSTRUCTIONS: TO BE CONFIRMED BY SPONSOR — specify whether capsules must be swallowed whole or may be opened, and any special handling requirements]

5.2 Dosing Regimen

Dose levels and the escalation scheme are defined in Section 3.

Starting dose justification: The starting dose is derived from the no-observed-adverse-effect level (NOAEL) in the most sensitive species from the 4-week oral toxicity study in dogs with a 2-week recovery period. The dog NOAEL is 5 mg/kg/day. Using the body surface area conversion factor for dogs (1.8), the human equivalent dose (HED) is:

HED (mg/kg) = Animal NOAEL (mg/kg) ÷ Conversion factor = 5 ÷ 1.8 = 2.778 mg/kg

Applying a safety factor of 10 for first-in-human dosing in healthy volunteers:

Maximum recommended starting dose = 2.778 ÷ 10 = 0.2778 mg/kg

For a 60 kg reference adult: 0.2778 × 60 = 16.67 mg

[INPUT ISSUE REQUIRES SPONSOR DECISION: The protocol design specifies a starting dose of 25 mg (Cohort 1) with subsequent dose levels of 50 mg, 100 mg, and 200 mg. The starting dose of 25 mg exceeds the maximum recommended starting dose of 16.67 mg calculated from the dog NOAEL (5 mg/kg/day) with a 10-fold safety factor per FDA guidance for first-in-human studies in healthy volunteers. The starting dose must be at or below 16.67 mg, and the dose levels, capsule strengths, and escalation scheme in Section 3 must be revised accordingly.]

Dosing schedule:

| Day | Dose | Frequency |
|---|---|---|
| 1 | Cohort-assigned dose (Section 3) | Single |
| 4–17 | Cohort-assigned dose (Section 3) | Once daily |

Total number of doses per participant: 15 (1 single dose + 14 once-daily doses).

Administration instructions:
- Capsules are to be swallowed whole with a glass of water (approximately 240 mL).
- [FOOD REQUIREMENTS: TO BE CONFIRMED BY SPONSOR — specify whether dosing is with or without food and the required fasting window if applicable]
- Doses are to be administered at approximately the same time each day (±1 hour).
- [MISSED DOSE PROCEDURE: TO BE CONFIRMED BY SPONSOR — specify the time window within which a missed dose may be taken and the action if the window has passed]

Sentinel dosing: The first two participants in each cohort receive the assigned dose and are observed for a minimum of 48 hours before the remaining participants in that cohort are dosed. [SENTINEL OBSERVATION PARAMETERS: TO BE CONFIRMED BY SPONSOR — specify the monitoring parameters and vital sign frequency during the 48-hour observation period]

5.3 Treatment Duration and Cycles

The treatment period spans 17 days:
- Day 1: Single dose
- Days 4–17: Once-daily dosing (14 consecutive daily doses)

There are no treatment cycles in this study; each participant receives a single treatment course.

Criteria for treatment discontinuation:
- Meeting any stopping rule defined in the Safety Monitoring section [SECTION NUMBER: TO BE CONFIRMED]
- Unacceptable toxicity: any adverse event meeting the DLT definition in Section 3
- Participant withdrawal: participant requests to withdraw from the study
- Investigator decision: the investigator determines that continued dosing is not in the best interest of the participant

5.4 Dose Modifications

This is a first-in-human Phase 1 study in healthy volunteers. The primary objective is safety and tolerability assessment at each dose level. Dose reduction is not a standard management strategy in this study design.

Dose interruption (temporary):
[DOSE INTERRUPTION CRITERIA: TO BE CONFIRMED BY SPONSOR — specify whether temporary dose interruption is permitted for any toxicity grade, the maximum duration of interruption, and the criteria for resuming dosing]

Permanent discontinuation:
- Any adverse event meeting the DLT definition (Section 3)
- ALT or AST >3× ULN confirmed on repeat testing within 72 hours
- QTcF >500 ms or an increase >60 ms from baseline, confirmed on repeat ECG
- Any Grade 3 or higher adverse event considered related to study drug
- Any serious adverse event considered related to study drug
- Participant withdrawal
- Investigator decision

Dose re-escalation: Not applicable. Once dosing is stopped for a participant, it is not resumed.

Class-related toxicities anticipated for this compound:
- Hepatotoxicity: KLM-519 caused hepatocellular hypertrophy in rats at 100 mg/kg/day (reversible after a 2-week recovery period). Liver function tests (ALT, AST, total bilirubin, alkaline phosphatase) are monitored per the visit schedule (Section 6).
- QTc prolongation: KLM-519 caused QTc prolongation (mean 18 ms above control) in dogs at 15 mg/kg/day. The hERG IC50 is 10 µM. Continuous ECG monitoring and serial ECGs are performed per the visit schedule (Section 6).

5.5 Concomitant Medications

Prohibited medications:

| Category | Examples | Mechanistic justification | Washout period |
|---|---|---|---|
| Strong CYP3A4 inhibitors | Ketoconazole, itraconazole, clarithromycin, ritonavir, cobicistat | KLM-519 is a CYP3A4 substrate; co-administration increases KLM-519 exposure and confounds PK and safety assessments | [WASHOUT PERIOD: TO BE CONFIRMED BY SPONSOR] |
| Strong CYP3A4 inducers | Rifampin, carbamazepine, phenytoin, St. John's wort | KLM-519 is a CYP3A4 substrate; co-administration decreases KLM-519 exposure and confounds PK and safety assessments | [WASHOUT PERIOD: TO BE CONFIRMED BY SPONSOR] |
| [OTHER PROHIBITED CATEGORIES: TO BE CONFIRMED BY SPONSOR] | | | |

Permitted with caution:
- [MEDICATIONS REQUIRING MONITORING OR DOSE ADJUSTMENT: TO BE CONFIRMED BY SPONSOR — specify agents, required monitoring, and any dose adjustment criteria]

Required supportive medications:
- [PRE-MEDICATIONS: TO BE CONFIRMED BY SPONSOR — specify if any pre-medications are required before dosing, the agent, dose, and timing]
- [PROPHYLAXIS: TO BE CONFIRMED BY SPONSOR — specify if any prophylactic medications are required]

Note on hormonal contraceptives: KLM-519 is a CYP3A4 inducer. Co-administration with hormonal contraceptives may reduce their efficacy. Participants of childbearing potential must use a non-hormonal barrier method in addition to any hormonal contraceptive, or use a non-hormonal method alone, as specified in Section 4. [CONTRACEPTION REQUIREMENT: TO BE CONFIRMED BY SPONSOR — see Section 4 for the full contraception requirement]

5.6 Treatment Compliance Monitoring

Methods:
- Drug accountability: All capsules are dispensed by study personnel and accounted for at each visit. Unused capsules are collected and counted.
- Pill count: Number of capsules dispensed minus the number returned equals the number taken.
- [ELECTRONIC MONITORING: TO BE CONFIRMED BY SPONSOR — specify if electronic pill monitoring (e.g., MEMS caps) is used]
- PK sampling: Pharmacokinetic samples are collected per the visit schedule (Section 6) and serve as a surrogate measure of compliance.

Definition of adequate compliance:
A participant is considered compliant if ≥80% of planned doses have been taken, as determined by pill count and/or PK data, unless non-compliance is medically justified (e.g., dose interruption for a protocol-defined reason).

Management of non-compliance:
- If a participant reports a missed dose, the event is recorded in the source document with the time of the missed dose and the reason.
- [MISSED DOSE MANAGEMENT: TO BE CONFIRMED BY SPONSOR — specify whether the missed dose is taken late or omitted, and the time window for late dosing]
- If PK data indicate non-compliance (e.g., undetectable concentrations at expected time points), the participant is interviewed to determine the cause, and the event is recorded as a protocol deviation.
- Persistent non-compliance (defined as [THRESHOLD: TO BE CONFIRMED BY SPONSOR — e.g., >20% missed doses or undetectable PK at two consecutive time points]) may be grounds for discontinuation at the investigator's discretion.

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

The schedule of activities above is the single reference for all assessment timing in this study. Visit windows are expressed as days from the nominal visit day. "WOCBP" denotes women of childbearing potential.

## 6.1 Visit Structure Overview

The study comprises three epochs: Screening, Treatment, and Follow-up. The Screening visit occurs on Day −28 with an acceptable window of 0 to +26 days (i.e., no earlier than Day −28 and no later than Day −2). The Treatment epoch spans Day −1 (admission) through Day 18, during which the volunteer is inpatient. The Follow-up epoch consists of the Day 31 (end of study) visit, which may be performed within a window of −2 to +2 days.

Day 1 is the first day of study treatment. A single dose of study drug (or placebo) is administered on Day 1. Once-daily dosing commences on Day 4 and continues through Day 17 (14 consecutive daily doses). There is no scheduled visit on Day 3; the volunteer remains inpatient throughout the Treatment epoch.

The Day 10 visit has an acceptable window of −1 to +1 day. The Day 31 (end of study) visit has an acceptable window of −2 to +2 days. All other visits are performed on the nominal day.

## 6.2 Procedures by Visit

### Screening Visit (Day −28)

- **Informed consent.** The written informed consent form is reviewed and signed before any study-specific procedure is performed. The consent process must be completed before any study-related assessment or procedure, including medical history.
- **Medical history and demographics.** Full medical and surgical history is obtained, including prior and concomitant medications, allergies, and relevant family history. Demographic data (age, sex, race, ethnicity) are recorded.
- **Physical examination.** Complete physical examination including body weight and height. General condition is assessed; the volunteer must be in good general health.
- **Vital signs.** Blood pressure (systolic and diastolic), heart rate, respiratory rate, and body temperature are recorded.
- **12-lead ECG (triplicate).** Three 12-lead ECGs are recorded in the supine position, at least 5 minutes apart. The volunteer must be resting and in a steady state. ECGs are acquired on a validated, calibrated device.
- **Safety laboratory tests.** Blood is drawn for:
  - Haematology: complete blood count with differential and platelet count.
  - Clinical chemistry: comprehensive metabolic panel (sodium, potassium, chloride, bicarbonate, blood urea nitrogen, creatinine, glucose, total protein, albumin); liver function tests (alanine aminotransferase [ALT], aspartate aminotransferase [AST], total bilirubin, alkaline phosphatase, gamma-glutamyl transferase [GGT]).
  - Urinalysis: standard dipstick and microscopy (specific gravity, pH, protein, glucose, blood, urobilinogen, ketones, bilirubin, nitrite, leucocytes).
- **Hepatitis B, hepatitis C, and HIV serology.** Screening for hepatitis B surface antigen, hepatitis C antibody, and HIV-1/2 antibody.
- **Urine drug and alcohol screen.** Qualitative screen for common drugs of abuse (e.g., amphetamines, barbiturates, benzodiazepines, cannabis, cocaine, opiates, methadone, propoxyphene) and ethanol.
- **Serum pregnancy test (WOCBP).** Qualitative or quantitative serum beta-hCG test. A positive result precludes participation.

### Day −1 (Admission)

- **Physical examination.** Abbreviated physical examination confirming the volunteer remains in good general health. Body weight is recorded.
- **Vital signs.** Blood pressure, heart rate, respiratory rate, and body temperature.
- **12-lead ECG (triplicate).** As described for Screening.
- **Safety laboratory tests.** Same panels as Screening (haematology, clinical chemistry including liver tests, urinalysis).
- **Urine drug and alcohol screen.** As described for Screening.
- **Serum pregnancy test (WOCBP).** As described for Screening.
- **Concomitant medication review.** All medications taken since the Screening visit are documented. Prohibited medications are per Section 4 (Study Population).

### Day 1 (Single Dose)

- **Vital signs.** Recorded immediately before study drug administration and at [POST-DOSE VITAL SIGN TIMEPOINTS: TO BE CONFIRMED BY SPONSOR].
- **12-lead ECG (triplicate).** Recorded pre-dose and at [ECG POST-DOSE TIMEPOINTS: TO BE CONFIRMED BY SPONSOR].
- **Study drug administration.** A single dose of KLM-519 or placebo is administered orally with a standard volume of water. The time of administration is recorded.
- **Pharmacokinetic blood sampling.** Pre-dose (trough) and post-dose samples are collected at [PK SAMPLING TIMEPOINTS: TO BE CONFIRMED BY SPONSOR]. Samples are processed per the central laboratory SOP.
- **Adverse event assessment.** The volunteer is asked about any new or changed symptoms since the previous visit. All AEs are recorded per Section 7.
- **Concomitant medication review.** Any medications taken since Day −1 are documented.

### Day 2

- **Vital signs.** Recorded at scheduled timepoints.
- **12-lead ECG (triplicate).** As described above.
- **Safety laboratory tests.** Haematology, clinical chemistry including liver tests, urinalysis.
- **Pharmacokinetic blood sampling.** Samples collected at [PK SAMPLING TIMEPOINTS: TO BE CONFIRMED BY SPONSOR].
- **Adverse event assessment.** As described above.
- **Concomitant medication review.** As described above.

### Day 4 (First Daily Dose)

- **Vital signs.** Recorded pre-dose and at [POST-DOSE VITAL SIGN TIMEPOINTS: TO BE CONFIRMED BY SPONSOR].
- **12-lead ECG (triplicate).** Recorded pre-dose and at [ECG POST-DOSE TIMEPOINTS: TO BE CONFIRMED BY SPONSOR].
- **Safety laboratory tests.** Haematology, clinical chemistry including liver tests, urinalysis.
- **Study drug administration.** First of 14 consecutive once-daily doses. Administered orally. Time of administration recorded.
- **Pharmacokinetic blood sampling.** Pre-dose (trough) and post-dose samples at [PK SAMPLING TIMEPOINTS: TO BE CONFIRMED BY SPONSOR].
- **Adverse event assessment.** As described above.
- **Concomitant medication review.** As described above.

### Day 10

- **Vital signs.** Recorded pre-dose and at [POST-DOSE VITAL SIGN TIMEPOINTS: TO BE CONFIRMED BY SPONSOR].
- **12-lead ECG (triplicate).** As described above.
- **Safety laboratory tests.** Haematology, clinical chemistry including liver tests, urinalysis.
- **Study drug administration.** Once-daily dose. Administered orally.
- **Pharmacokinetic blood sampling.** Pre-dose (trough) and post-dose samples at [PK SAMPLING TIMEPOINTS: TO BE CONFIRMED BY SPONSOR].
- **Adverse event assessment.** As described above.
- **Concomitant medication review.** As described above.

### Day 17 (Last Dose)

- **Vital signs.** Recorded pre-dose and at [POST-DOSE VITAL SIGN TIMEPOINTS: TO BE CONFIRMED BY SPONSOR].
- **12-lead ECG (triplicate).** As described above.
- **Safety laboratory tests.** Haematology, clinical chemistry including liver tests, urinalysis.
- **Study drug administration.** Final (14th) once-daily dose. Administered orally.
- **Pharmacokinetic blood sampling.** Pre-dose (trough) and post-dose samples at [PK SAMPLING TIMEPOINTS: TO BE CONFIRMED BY SPONSOR].
- **Adverse event assessment.** As described above.
- **Concomitant medication review.** As described above.

### Day 18

- **Physical examination.** Abbreviated physical examination. Body weight recorded.
- **Vital signs.** As described above.
- **12-lead ECG (triplicate).** As described above.
- **Safety laboratory tests.** Haematology, clinical chemistry including liver tests, urinalysis.
- **Pharmacokinetic blood sampling.** Pre-dose (trough) sample at [PK SAMPLING TIMEPOINT: TO BE CONFIRMED BY SPONSOR].
- **Adverse event assessment.** As described above.
- **Concominant medication review.** As described above.

### Day 31 (End of Study)

- **Physical examination.** Complete physical examination including body weight and height.
- **Vital signs.** As described above.
- **12-lead ECG (triplicate).** As described above.
- **Safety laboratory tests.** Haematology, clinical chemistry including liver tests, urinalysis.
- **Serum pregnancy test (WOCBP).** As described for Screening.
- **Adverse event assessment.** All AEs are reviewed. Any unresolved AE must be followed until resolution or stabilization, or until the volunteer is lost to follow-up. The reason for any early discontinuation of study drug (if applicable) is documented.
- **Concomitant medication review.** As described above.

### General Notes on Procedures

- **Study drug administration.** All doses are administered orally under supervision. The volunteer must fast for [FASTING REQUIREMENTS: TO BE CONFIRMED BY SPONSOR] before and after dosing. Dose compliance is verified by tablet count and observation.
- **Pharmacokinetic sampling.** All PK samples are collected into [SAMPLING VESSEL TYPE AND ANTICOAGULANT: TO BE CONFIRMED BY SPONSOR]. Samples are processed and stored per the central laboratory SOP. The full PK sampling schedule (number of timepoints per dose, timepoints relative to dose) is [PK SAMPLING SCHEDULE: TO BE CONFIRMED BY SPONSOR].
- **Safety laboratory tests.** Samples are processed and analysed by a central laboratory. Results are reported to the investigator within [TURNAROUND TIME: TO BE CONFIRMED BY SPONSOR].
- **ECG.** All ECGs are acquired on the same validated device at each site. The device must be calibrated per manufacturer instructions. Triplicate ECGs are recorded in the supine position with the volunteer at rest for a minimum of 5 minutes before acquisition.
- **Adverse event assessment.** At each visit, the volunteer is actively asked about any new or changed symptoms. AEs are recorded, graded per the CTCAE v5.0 (or [GRADE SCALE VERSION: TO BE CONFIRMED BY SPONSOR]), and followed per Section 7.
- **Disease-specific assessments, imaging, and biomarker/tissue collection.** Not applicable. This study enrolls healthy volunteers; no disease-specific assessments, therapeutic imaging, or tissue collection procedures are performed.

## 6.3 Validated Assessment Tools

| Instrument | Purpose | Method / Interpretation | Validation Status |
|---|---|---|---|
| 12-lead ECG | Cardiac safety (QTcF, heart rate, rhythm) | Three recordings per timepoint; QTcF calculated by Fridericia correction; flagged if QTcF ≥ 450 ms or QTcF change from baseline ≥ 60 ms | Standard clinical ECG; device validated per ICH E14 |
| Vital signs (BP, HR, RR, temperature) | General safety monitoring | Standard automated or manual measurement; flagged per stopping rules in Section 7 | Standard clinical measurement |
| Complete blood count with differential and platelets | Haematological safety | Central laboratory; flagged per stopping rules in Section 7 | Standard clinical laboratory test |
| Clinical chemistry panel (including liver tests) | Hepatic and metabolic safety | Central laboratory; ALT, AST, bilirubin, ALP, GGT; flagged per stopping rules in Section 7 | Standard clinical laboratory test |
| Urinalysis | Renal and metabolic safety | Dipstick and microscopy; central or site laboratory | Standard clinical laboratory test |
| Hepatitis B, C, and HIV serology | Exclusion / safety | Central laboratory; qualitative screening | Standard clinical serology |
| Urine drug and alcohol screen | Exclusion / compliance | Central laboratory; qualitative panel | Standard clinical toxicology screen |
| Serum beta-hCG | Pregnancy exclusion | Central laboratory; qualitative or quantitative | Standard clinical assay |
| CTCAE v5.0 (or [GRADE SCALE VERSION: TO BE CONFIRMED BY SPONSOR]) | AE grading | Standard 5-level toxicity scale | NCI-validated |
| Informed consent form | Regulatory / ethical | Signed by volunteer before any study procedure | IRB/IEC-approved version [VERSION NUMBER: TO BE CONFIRMED BY SPONSOR] |

No disease-specific validated scoring instruments, patient-reported outcome instruments, or imaging protocols are used in this study, as the population consists of healthy volunteers and the study objectives are safety, tolerability, and pharmacokinetics (Section 2).

---

## 7. SAFETY MONITORING & ADVERSE EVENT MANAGEMENT

7.1 Adverse Event Definitions

An adverse event (AE) is any untoward medical occurrence in a study participant, regardless of causal relationship to study drug. An AE may include any unfavorable or unintended sign, symptom, or disease temporally associated with administration of study drug.

A serious adverse event (SAE) is an AE that, at any severity, results in or leads to one or more of the following:

- Death
- Life-threatening experience (an event in which the participant's life was in immediate danger; the event does not include an event that theoretically might have caused death had it been more severe)
- Inpatient hospitalization or prolongation of existing hospitalization (events that require admission for observation alone, or for social/administrative reasons, are not SAEs unless the admission is for treatment of a medical condition)
- Persistent or significant disability, incapacity, or congenital anomaly/birth defect
- A medically important event (an event that may not result in death, be life-threatening, or require hospitalization but may be considered an SAE based on appropriate medical judgment; examples include events that may result in hospitalization, events that are medically significant and may require intervention to prevent one of the outcomes listed above, or events that require intervention to prevent permanent impairment)

An adverse drug reaction (ADR) is an AE for which study drug is a reasonable cause (related, possibly related, or definitely related). A suspected unexpected serious adverse reaction (SUSAR) is an ADR that is serious and not listed in the current reference safety information (RSI) for KLM-519.

Because this study enrolls healthy volunteers with no underlying disease, all AEs are classified as treatment-emergent adverse events (TEAEs). There is no disease-related AE category in this study.

Relatedness assessment. The investigator assesses causality for each AE using the following categories:

| Category | Criteria |
|---|---|
| Related | Temporal relationship is plausible; event is consistent with known or expected pharmacology of KLM-519; event improves or resolves with dose reduction or discontinuation; event recurs upon rechallenge |
| Possibly related | Temporal relationship is plausible; event is not consistent with known pharmacology; event does not improve with dose reduction or discontinuation; alternative causes cannot be excluded |
| Unlikely related | Temporal relationship is not plausible; event is not consistent with known pharmacology; a plausible alternative cause exists |
| Unrelated | No temporal relationship; event is clearly attributable to a non-drug cause (e.g., intercurrent illness, injury, pre-existing condition) |

The investigator's relatedness assessment is final for protocol purposes. The sponsor may perform a secondary causality assessment for regulatory reporting but does not override the investigator's determination for study conduct decisions.

7.2 AE Grading

All AEs are graded using the National Cancer Institute Common Terminology Criteria for Adverse Events (CTCAE) Version 5.0 (NCI, November 2017). CTCAE v5.0 provides standardized grading (Grade 1 through Grade 5) for the majority of expected AEs in this study, including hepatic, hematologic, cardiac, gastrointestinal, and dermatologic events.

For AEs not covered by CTCAE v5.0, the investigator assigns a grade based on clinical severity using the following general framework:

| Grade | Definition |
|---|---|
| 1 (Mild) | Minimal symptoms; no interference with daily activity |
| 2 (Moderate) | Discomfort; some interference with daily activity |
| 3 (Severe) | Marked interference with daily activity; medically significant but not immediately life-threatening |
| 4 (Life-threatening) | Immediate risk of vital organ dysfunction |
| 5 (Death) | Death attributable to the event |

A TEAE is any AE first occurring on or after the day of first study drug administration. AEs present at baseline (recorded during the screening period) are not TEAEs unless they worsen in severity during the treatment period, in which case the worsening is recorded as a new TEAE at the higher grade.

7.3 Dose-Limiting Toxicity Definition

A dose-limiting toxicity (DLT) is defined as any of the following occurring during the DLT evaluation window (Days 1 through 14, the dosing period) and assessed as related or possibly related to study drug:

- Any non-hematologic AE of Grade 3 or higher
- ALT or AST greater than 3 times the upper limit of normal (ULN), confirmed on repeat testing within 72 hours
- QTcF greater than 500 ms, or an increase of more than 60 ms from baseline, confirmed on a repeat 12-lead ECG

The following events are explicitly excluded from DLT assessment:

- Grade 3 fatigue or asthenia resolving to Grade ≤2 within 7 days without intervention
- Grade 3 nausea manageable with antiemetics, resolving to Grade ≤2 within 72 hours
- Grade 3 headache resolving to Grade ≤2 within 72 hours without intervention
- Transient Grade 2 or lower AEs of any type

Exposure-based safety thresholds. In addition to the clinical DLT criteria, the following exposure limits apply. If pharmacokinetic data indicate that a participant's Cmax exceeds 450 ng/mL or AUC exceeds 3600 ng·h/mL, dosing in that participant is stopped and the event is reported to the Safety Review Committee (SRC) as a potential DLT regardless of clinical findings.

[INPUT ISSUE REQUIRES SPONSOR DECISION: The starting dose of 25 mg exceeds the calculated maximum starting dose of 16.67 mg derived from the dog NOAEL of 5 mg/kg/day (4-week oral toxicity study with 2-week recovery) using allometric scaling (human equivalent dose 2.778 mg/kg; at 60 kg reference body weight, 166.7 mg; with a 10-fold safety factor per FDA guidance on first-in-human dose selection, maximum starting dose 16.67 mg). A starting dose above the calculated maximum is not supported by the nonclinical safety data. The sponsor should either (a) lower the starting dose to 16 mg or below, or (b) provide additional nonclinical or in silico data justifying the 25 mg starting dose.]

7.4 Individual Subject Stopping Rules

Study drug administration is permanently discontinued for a participant under any of the following circumstances:

- Any AE of Grade 4 assessed as related or possibly related to study drug
- Any AE of Grade ≥3 that does not resolve to Grade ≤1 within 2 weeks of last dose
- ALT or AST greater than 3× ULN, confirmed on repeat testing within 72 hours
- QTcF greater than 500 ms or an increase of more than 60 ms from baseline, confirmed on repeat 12-lead ECG
- Cmax exceeding 450 ng/mL or AUC exceeding 3600 ng·h/mL (see Section 7.3)
- Participant withdrawal of informed consent
- Investigator determination that continued participation is not in the best interest of the participant
- Pregnancy identified in a participant of childbearing potential
- Protocol-defined safety stopping criteria (Section 7.5)

Following permanent discontinuation, the participant is monitored per the visit schedule in Section 6 until all AEs resolve to Grade ≤1 or return to baseline, or until the investigator determines that further follow-up is not medically necessary.

7.5 Study-Level Stopping Rules

The following criteria trigger pausing or termination of study dosing:

| Trigger | Threshold | Scope | Action |
|---|---|---|---|
| Death considered related to study drug | 1 participant | Entire study | Pause all dosing; SRC review required before resumption |
| Serious adverse event considered related to study drug | 1 participant | Entire study | Pause all dosing pending SRC review |
| Severe (Grade ≥3) adverse event considered related to study drug | [N] or more participants in a cohort | Cohort | Pause dose escalation to the next level pending SRC review |
| Regulatory authority clinical hold | As issued | Entire study | Suspend all dosing per regulatory instruction |
| Sponsor decision | At sponsor's discretion | Entire study | Suspend or terminate study |

For the severe AE threshold, the sponsor must confirm the cohort size and state the rule as an absolute number of participants.

[INPUT ISSUE REQUIRES SPONSOR DECISION: The stopping rule as supplied states "50% or more of the participants in a cohort have a severe adverse event considered related to study drug." A percentage threshold is operationally ambiguous in a small Phase 1 cohort and does not specify a deterministic trigger. The sponsor should confirm the cohort size and state the rule as an absolute number of participants (e.g., "if 3 or more participants in a cohort of 6 experience a severe AE related to study drug, escalation is paused").]

Upon any study-level pause, no new participants are dosed and no existing participants receive further doses until the SRC (or regulatory authority, if a clinical hold is in effect) issues a written recommendation to resume. The SRC recommendation is documented in the study safety file.

7.6 Safety Monitoring Committee

An independent Safety Review Committee (SRC) is constituted to review unblinded safety data and provide recommendations to the sponsor.

Composition. The SRC comprises a minimum of 3 independent clinical experts with relevant expertise (including at least one hepatologist or gastroenterologist and one cardiologist or electrophysiologist, given the anticipated hepatic and cardiac safety signals from nonclinical data) and 1 independent biostatistician. No SRC member has a financial or professional relationship with the sponsor or the investigator.

Meeting schedule. The SRC reviews unblinded safety, ECG, laboratory, and pharmacokinetic data at minimum:

- After every cohort completes 14 days of treatment (i.e., before the escalation decision for the next cohort)
- Upon request by the sponsor, investigator, or any SRC member in response to an emerging safety signal
- At the conclusion of the study

The escalation review window is 14 days; the SRC must render its recommendation within this window to permit timely dose-escalation decisions.

Unblinded review procedures. The SRC receives unblinded safety data (AE narratives, laboratory results, ECG data, pharmacokinetic data) prepared by the sponsor's medical monitor. The SRC does not have access to efficacy or exploratory endpoint data. The SRC charter, including conflict-of-interest declarations, quorum requirements, and communication protocols, is documented in the [SRC CHARTER: TO BE PROVIDED BY SPONSOR].

Communication pathway. The SRC issues written recommendations to the sponsor's medical monitor within 5 business days of each review. The sponsor communicates the SRC recommendation to the investigator(s) and implements the decision (resume, pause, or terminate) per the study-level stopping rules in Section 7.5. The SRC does not communicate directly with investigators or participants.

7.7 AE Reporting Timelines and Procedures

Investigator to sponsor. The investigator reports all SAEs to the sponsor's safety monitoring department within 24 hours of site awareness of the event. The report includes: participant identifier, AE description, onset date, severity, relatedness assessment, and concurrent actions taken. A narrative report is completed within 7 calendar days of the initial report.

SUSAR reporting to regulatory authorities. The sponsor reports SUSARs to the FDA and other applicable regulatory authorities per ICH E2A:

- Fatal or life-threatening SUSARs: within 7 calendar days of the sponsor's first awareness
- All other SUSARs: within 15 calendar days of the sponsor's first awareness

The 7- and 15-day clocks begin on the date the sponsor first receives notification of the SUSAR from the investigator.

IND annual safety report. The sponsor submits an annual IND safety report to the FDA per 21 CFR 312.33, summarizing all SAEs, SUSARs, and other safety information accumulated over the reporting period.

SAE narrative completion. A full SAE narrative (including medical history, concomitant medications, diagnostic workup, treatment, and outcome) is completed by the investigator within 7 calendar days of the initial SAE report and submitted to the sponsor.

IRB/IEC notification. The investigator notifies the institutional review board (IRB) of all SAEs per the IRB's institutional requirements and the terms of the approved protocol. Expedited IRB notification is required for any SAE that is unexpected and related to study drug, or for any event that may affect the risk-benefit assessment of the protocol. The specific IRB notification timeline is [IRB NOTIFICATION TIMELINE: TO BE CONFIRMED WITH EACH SITE'S IRB].

7.8 Anticipated Toxicities and Management Guidelines

Based on the nonclinical safety profile of KLM-519, the following toxicities are anticipated and require active monitoring and management:

Hepatic toxicity. In the 4-week oral toxicity study in rats, hepatocellular hypertrophy was observed at 100 mg/kg/day and was reversible after a 2-week recovery period. The NOAEL for hepatic effects in the dog was 5 mg/kg/day. The following management algorithm applies:

| Finding | Action |
|---|---|
| ALT or AST 2–3× ULN (unconfirmed) | Repeat hepatic panel within 72 hours; increase monitoring frequency to twice weekly; review concomitant medications |
| ALT or AST >3× ULN, confirmed on repeat within 72 hours | Stop study drug; repeat hepatic panel weekly until values return to ≤2× ULN; consider referral to hepatologist |
| ALT or AST >3× ULN with total bilirubin >2× ULN (Hy's law criterion) | Stop study drug permanently; report as SAE/SUSAR; urgent hepatology referral |
| ALT or AST >5× ULN at any time | Stop study drug permanently; report as SAE/SUSAR |

Re-challenge after hepatic toxicity: Study drug may be resumed only if ALT and AST have returned to ≤2× ULN and the SRC has issued a written recommendation permitting re-challenge.

Cardiac / QTc prolongation. In the 4-week oral toxicity study in dogs, QTc prolongation (mean 18 ms above control) was observed at 15 mg/kg/day. In vitro hERG channel IC50 is 10 µM, which is at the threshold of concern for clinical QTc effects. The following management algorithm applies:

| Finding | Action |
|---|---|
| QTcF increase 40–60 ms from baseline | Repeat 12-lead ECG within 24 hours; review electrolytes (K+, Mg2+, Ca2+); correct electrolyte abnormalities |
| QTcF >500 ms or increase >60 ms from baseline, confirmed on repeat ECG | Stop study drug; continuous cardiac monitoring until QTcF <480 ms; cardiology consultation |
| QTcF >500 ms on two consecutive ECGs >24 hours apart | Stop study drug permanently; report as SAE/SUSAR; cardiology evaluation |
| Any cardiac arrhythmia (e.g., torsades de pointes, ventricular tachycardia) | Stop study drug permanently; emergency management per standard of care; report as SAE/SUSAR |

Re-challenge after QTc-related toxicity: Study drug may be resumed only if QTcF has returned to <450 ms and the increase from baseline is <30 ms on two ECGs obtained at least 24 hours apart, and the SRC has issued a written recommendation.

Drug interactions (CYP3A4). KLM-519 is a substrate of and inducer of CYP3A4. Induction of CYP3A4 may reduce plasma concentrations of co-administered CYP3A4 substrates, including hormonal contraceptives, with potential for contraceptive failure. The following precautions apply:

- Participants of childbearing potential must use a highly effective non-hormonal contraceptive method (e.g., barrier method, copper intrauterine device) in addition to any hormonal method, for the duration of the study and for [DURATION AFTER LAST DOSE: TO BE CONFIRMED BY SPONSOR BASED ON PK DATA] after the last dose.
- Concomitant use of strong CYP3A4 inhibitors (e.g., ketoconazole, itraconazole, clarithromycin) or inducers (e.g., rifampin, St. John's wort) is prohibited.
- [CONTRACEPTION REQUIREMENTS: TO BE FINALIZED IN SECTION 4; MUST INCLUDE A NON-HORMONAL METHOD DUE TO CYP3A4 INDUCTION RISK]

[INPUT ISSUE REQUIRES SPONSOR DECISION: The safety review identified that KLM-519 induces CYP3A4, which can reduce the efficacy of hormonal contraceptives, and the contraception requirement as supplied does not specify a non-hormonal or barrier method. The sponsor must add a requirement for a highly effective non-hormonal contraceptive method (e.g., barrier method or copper IUD) in addition to any hormonal method, and specify the duration of contraception required after the last dose.]

Other anticipated toxicities. Based on the nonclinical safety pharmacology studies, no central nervous system or respiratory effects were observed in rats at single doses up to 100 mg/kg. Genotoxicity studies (Ames test, in vitro micronucleus) were negative. Reproductive toxicity studies have not been conducted; therefore, the risk of teratogenicity or developmental toxicity is unknown, and pregnancy is an absolute exclusion criterion (Section 4).

[TOXICITY MANAGEMENT ALGORITHMS: TO BE FINALIZED BASED ON PRECLINICAL SAFETY DATA AND CLINICAL CLASS EXPERIENCE. The sponsor should confirm the management algorithms above and add any additional class-specific toxicities relevant to the therapeutic class of KLM-519.]

---

## 8. STATISTICAL CONSIDERATIONS

8.1 Sample Size Justification

This is a first-in-human (FIH) dose-escalation study in healthy volunteers. The primary objective is to evaluate the safety and tolerability of KLM-519; no efficacy endpoint is assessed. The sample size is therefore not derived from a formal power calculation for a superiority or non-inferiority hypothesis.

The total sample size of 32 subjects is determined by the dose-escalation design: four cohorts of eight subjects each, randomised 6:1 (KLM-519 to placebo) within each cohort. This yields 24 subjects receiving KLM-519 and 8 subjects receiving placebo. The cohort size of 8 (6 active, 2 placebo) per dose level is consistent with the standard approach for FIH studies in healthy volunteers, where the primary purpose is characterisation of safety, tolerability, and pharmacokinetics rather than estimation of a treatment effect.

No formal assumptions regarding effect size, statistical power, or Type I error rate are applicable because no inferential hypothesis test is planned for the primary endpoint. The sample size is sufficient to:

- Detect treatment-emergent adverse events (TEAEs) with a reasonable probability of observing events of interest at each dose level, given the 6:1 active-to-placebo ratio.
- Provide adequate pharmacokinetic data (6 subjects per dose level) to characterise the dose–response relationship and support selection of the recommended Phase 2 dose.
- Allow for a small number of protocol deviations or early discontinuations while retaining interpretable safety and PK data at each dose level.

The anticipated dropout or non-evaluability rate for a 31-day FIH study in healthy volunteers is low; [ANTICIPATED DROPOUT RATE: TO BE CONFIRMED BY SPONSOR — TYPICALLY 5–10% FOR SHORT-DURATION HEALTHY VOLUNTEER STUDIES]. No over-enrollment factor is applied; the cohort structure itself provides a margin, as the dose-escalation scheme (Section 3) permits continuation to the next cohort only after safety review of the preceding cohort.

8.2 Analysis Populations

The following analysis populations are defined:

- **Safety Population (SAP):** All subjects who receive at least one dose of study drug (KLM-519 or placebo). This is the primary population for all safety analyses (Section 8.5).

- **Full Analysis Set (FAS):** All randomised subjects, analysed as randomised. This population is used for descriptive summaries of TEAE incidence where a comparison between active and placebo is informative. Because the study is not powered for inferential comparisons, FAS analyses are descriptive.

- **Per-Protocol Set (PPS):** Subjects who complete the study without major protocol deviations that would affect the interpretation of safety or PK data. This population is used for sensitivity analyses of safety findings and for PK analyses where protocol adherence affects sample collection.

- **Pharmacokinetic/PD Population (PK/PD):** Subjects with at least one evaluable plasma concentration sample for the relevant PK parameter, defined by pre-specified criteria (e.g., adequate sample volume, no assay failure, no missed dose). This is the primary population for PK analyses (Section 8.4).

8.3 Primary Analysis

The primary endpoint is the incidence, severity, and relatedness of treatment-emergent adverse events, assessed through Day 31 (end of study), as defined in Section 2.

This is a safety endpoint; no inferential statistical test (e.g., ANCOVA, logistic regression, log-rank) is planned. The analysis is descriptive:

- TEAEs are summarised by frequency (count) and percentage within the Safety Population.
- Events are categorised by CTCAE v5.0 severity grade (Grade 1–5), by system organ class (SOC), and by preferred term (PT) using MedDRA [CURRENT VERSION: TO BE CONFIRMED BY SPONSOR].
- Relationship to study drug is assessed by the investigator using standard categories (unrelated, possibly related, probably related, definitely related).
- The 6:1 active-to-placebo ratio within each cohort permits a descriptive comparison of TEAE rates between KLM-519 and placebo at each dose level. No formal statistical test for between-group differences is performed; any observed difference is interpreted in the context of the small sample size and the exploratory nature of the study.
- Dose-relatedness is assessed descriptively by examining the pattern of TEAE incidence and severity across the ascending dose levels.

No confidence intervals are calculated for the primary endpoint. Point estimates (counts and percentages) are reported.

8.4 Secondary Analyses

The secondary objective is to characterise the pharmacokinetics of KLM-519 after a single dose (Day 1) and after 14 days of once-daily dosing (Day 17), as defined in Section 2.

PK parameters are summarised descriptively within the PK/PD Population:

- After single dose (Day 1): Cmax, Tmax, AUC0–inf, and terminal half-life (t1/2).
- After multiple dose (Day 17): Cmax and AUC0–24.

For each parameter, the following are reported per dose level: number of evaluable subjects, geometric mean (for log-normally distributed parameters such as Cmax and AUC), arithmetic mean (for Tmax), standard deviation, coefficient of variation, and range. Dose-proportionality of Cmax and AUC0–inf is assessed descriptively by plotting parameter values against dose and, if appropriate, by fitting a power model (parameter = a × dose^b) to the log-transformed data; the slope (b) and its 90% confidence interval are reported. No formal hypothesis test for dose-proportionality is performed.

No multiplicity control procedure is required. The secondary analyses are descriptive and exploratory in nature; no confirmatory hypothesis tests are planned. All PK analyses are reported without adjustment for multiple comparisons.

8.5 Safety Analyses

Safety analyses are the principal analyses of this study and are conducted in the Safety Population.

**Adverse Events:**

- TEAEs are summarised by frequency and percentage, listed by MedDRA SOC and PT, within the Safety Population.
- Events are further cross-tabulated by CTCAE v5.0 severity grade and by relationship to study drug.
- The following subsets are identified and summarised separately:
  - Serious adverse events (SAEs).
  - Adverse events leading to discontinuation of study drug.
  - Adverse events leading to dose modification (dose reduction, interruption, or delay).
  - Adverse events of special interest [AESOI LIST: TO BE SPECIFIED BY SPONSOR — e.g., hepatotoxicity, QTc prolongation, or other class-specific signals based on nonclinical data].
- The 6:1 active-to-placebo ratio is used to provide context for the incidence of TEAEs in the active group; no formal statistical test is performed.

**Laboratory Values:**

- Haematology, clinical chemistry, and urinalysis parameters are summarised descriptively (mean, standard deviation, range, and number of subjects at each CTCAE grade) at each scheduled visit.
- Shift tables (baseline to worst post-baseline) are presented for key parameters (e.g., ALT, AST, creatinine, potassium).
- Potentially clinically significant abnormalities (PCSAs) are identified using pre-specified criteria [PCSA THRESHOLDS: TO BE DEFINED BY SPONSOR — e.g., ALT > 3× ULN, creatinine > 1.5× baseline, etc.] and summarised by frequency and relationship.

**Vital Signs and ECG:**

- Body temperature, blood pressure, heart rate, and respiratory rate are summarised descriptively (mean change from baseline, standard deviation, range) at each scheduled visit.
- ECG parameters (PR, QRS, QTcF intervals) are summarised descriptively. The change from baseline in QTcF is reported as the mean, standard deviation, and maximum value per subject; a subject-level change > 60 ms is flagged as a potential signal. No formal statistical test for QTc prolongation is performed given the small sample size.

8.6 Missing Data and Sensitivity Analyses

Because the primary endpoint is descriptive (incidence, severity, and relatedness of TEAEs) and no inferential hypothesis test is planned, a formal missing-data strategy (e.g., multiple imputation, tipping-point analysis, pattern-mixture model) is not required.

The following approaches are applied:

- **Safety data:** Subjects who discontinue early are included in the Safety Population for all TEAEs observed up to the last dose or last assessment. No imputation is performed for safety data.
- **PK data:** Subjects with missing PK samples are excluded from the PK/PD Population for the affected parameter. The impact of missing PK data is assessed by reporting the number of evaluable subjects per dose level. If a dose level has fewer than 4 evaluable PK subjects, the PK data for that level are interpreted with caution.
- **Sensitivity analysis:** A sensitivity analysis excluding subjects with major protocol deviations (i.e., the Per-Protocol Set) is performed for the TEAE summary to confirm that the safety findings are not driven by protocol non-compliance.

No crossover or rescue therapy is anticipated in this study design; the dose-escalation scheme (Section 3) does not include a crossover period.

8.7 Interim Analyses

No formal statistical interim analysis with an alpha-spending function (e.g., O'Brien-Fleming or Pocock) is planned, as no inferential hypothesis test is conducted.

The dose-escalation design incorporates built-in safety review points: before each new cohort is dosed, the sponsor's safety review committee (or designated medical monitor) reviews all safety data (TEAEs, laboratory values, ECG, vital signs) from the preceding cohort. The decision to proceed to the next dose level is based on a pre-specified safety stopping rule [SAFETY STOPPING RULES: TO BE DEFINED BY SPONSOR — e.g., dose-limiting toxicity criteria, maximum allowable number of Grade ≥ 3 TEAEs attributable to study drug, hepatic or cardiac thresholds]. These are operational safety decisions, not statistical interim analyses, and do not require alpha adjustment.

Operational safeguards: the randomisation is performed by the study site in a 6:1 ratio; the identity of the treatment assigned to each subject is concealed from the investigator until the unblinding procedure. The safety review is conducted on coded data; unblinding occurs only if a subject experiences a serious or potentially serious event requiring treatment identification.

8.8 Primary Endpoint to Sample Size Traceability

The primary endpoint as stated in Section 2 is: "Incidence, severity and relatedness of treatment-emergent adverse events," assessed through Day 31 (end of study), using CTCAE v5.0.

The sample size of 32 (24 KLM-519, 8 placebo) is justified in Section 8.1 as being determined by the dose-escalation cohort structure and is not derived from a power calculation for any efficacy or safety hypothesis. No effect size, comparator response rate, statistical power, or Type I error rate is assumed, because the primary analysis (Section 8.3) is descriptive and no inferential test is planned.

There is no inconsistency between the primary endpoint definition in Section 2 and the statistical approach described in this section. The primary endpoint is a safety endpoint; the sample size is appropriate for the dose-escalation design; and the analysis is descriptive, consistent with the Phase 1 FIH objective. No reconciliation is required.

---

## 9. REGULATORY & ETHICAL CONSIDERATIONS

9.1 Regulatory Framework and GCP Compliance

This study will be conducted in full compliance with:

- ICH E6(R3) Good Clinical Practice
- The Declaration of Helsinki (2013 revision)
- 21 CFR Parts 50, 56, and 312
- 21 CFR Part 11 (electronic records and electronic signatures, where applicable)
- All applicable state and local regulations at participating sites

Regulatory submission type and jurisdiction: IND (21 CFR 312), United States.

IND status: [IND STATUS: TO BE CONFIRMED BY SPONSOR — e.g., "IND 123456, submitted [DATE], 30-day safety review period completed on [DATE]" or "IND PENDING SUBMISSION"].

Regulatory sponsor: [SPONSOR LEGAL ENTITY NAME AND ADDRESS: TO BE CONFIRMED BY SPONSOR].

The sponsor is the IND holder and bears primary regulatory responsibility for the study. The CRO acts on behalf of the sponsor under a written agreement that delineates delegated responsibilities.

9.2 Ethics Committee Review and Approval

IRB approval is required at all participating sites prior to the initiation of any study-specific procedure.

IRB approach: [CENTRAL IRB APPROACH OR SITE-LEVEL IRB: TO BE CONFIRMED BY SPONSOR]. If a central IRB is used, the IRB must be an institutional review board as defined in 21 CFR 56.102, and the sponsor must confirm that the central IRB's review satisfies the requirements of 21 CFR 56.110 for all participating sites.

Initial approval timeline estimate: [2–6 WEEKS PER SITE DEPENDING ON IRB MEETING SCHEDULE: TO BE CONFIRMED WITH REGULATORY AFFAIRS TEAM].

Continuing review: The IRB will review the study annually or upon protocol amendment, whichever is sooner, in accordance with 21 CFR 56.108.

Protocol amendments: Substantial amendments (as defined in 21 CFR 312.30) require IRB re-review and written approval before implementation at any site. Non-substantial amendments are reported to the IRB per its standing procedures.

IRB submission package: The following documents will be submitted to the IRB:

- Protocol (current version)
- Investigator's Brochure (current edition)
- Informed Consent Form (current version)
- Recruitment materials (if any)
- Sponsor's safety summary and cumulative adverse experience data
- CVs and conflict-of-interest declarations for the principal investigator and sub-investigators
- IRB application form
- Financial disclosure and conflict-of-interest forms
- [ADDITIONAL IRB-SPECIFIC DOCUMENTS: TO BE CONFIRMED WITH REGULATORY AFFAIRS TEAM]

9.3 Informed Consent Process

Written informed consent will be obtained from all participants before any study-specific procedure is performed, in accordance with 21 CFR Part 50 and ICH E6(R3) Section 4.8.

The Informed Consent Form (ICF) will include all elements required by 21 CFR 50.25, including:

- Statement that the study involves research
- Description of the purpose, duration, and procedures of the study, including the requirement to attend follow-up visits
- Description of foreseeable risks and discomforts, including the specific risks associated with a first-in-human investigation in healthy volunteers
- Description of benefits to the participant (if any) and to others
- Description of alternative procedures or courses of treatment
- Statement that participation is voluntary and the participant may withdraw at any time without penalty or loss of benefits to which they are otherwise entitled
- Statement that the participant may refuse to participate without penalty
- Description of the level of confidentiality provided for records identifying the participant and procedures for protecting privacy
- Contact information for questions about the research, the participant's rights, and research-related injuries
- Statement of the expected duration of the study
- Compensation and medical treatment in the event of research-related injury
- Statement that the participant may be withdrawn by the investigator or sponsor
- Statement that the study may be terminated or suspended by the sponsor, IRB, or FDA
- Description of the general nature of the investigational product and its intended use in the development programme

Consent process:

- The principal investigator or a designee trained in the study and the consent process will obtain consent.
- Consent will be obtained after the participant has completed screening procedures that are relevant to eligibility (e.g., medical history, physical examination) but before any study-specific procedure (e.g., randomisation, dosing, study-specific laboratory tests beyond those required for screening) is performed.
- The consent discussion will be conducted in a private setting, allowing adequate time for the participant to ask questions and consider participation.
- Comprehension: The consent process will include an opportunity for the participant to ask questions. The consent process will be documented in the ICF or source record. [COMPREHENSION ASSESSMENT METHOD: TO BE CONFIRMED BY SPONSOR — e.g., teach-back, written comprehension checklist, or none].
- Right to withdraw: The participant may withdraw from the study at any time, for any reason, without penalty or loss of benefits to which they are otherwise entitled. Withdrawal will be documented in the source record.
- Re-consent: If a protocol amendment introduces new risks or materially changes the participant's obligations, the ICF will be updated and re-consent will be obtained before the participant continues in the study. The threshold for re-consent will be determined by the IRB.

Special considerations:

- Pediatric participants: Not applicable. This study enrolls healthy adult volunteers (see Section 4 for age criteria).
- Cognitively impaired participants: Not applicable. This study enrolls healthy adult volunteers.
- Non-English speaking participants: The ICF and any participant-facing materials will be translated into [LANGUAGES: TO BE CONFIRMED BY SPONSOR BASED ON SITE DEMOGRAPHICS]. Translations will be certified by a qualified translator and reviewed by the IRB. An interpreter will be available during the consent process if the participant's preferred language is not English.

9.4 Regulatory Reporting Obligations

Protocol amendments:

- Substantial amendments (as defined in 21 CFR 312.30, including changes that increase risk to participants, alter study design in a way that affects safety, or change the scope of the study) require prior FDA approval via an IND amendment before implementation.
- Non-substantial amendments are reported to the FDA as part of the next IND annual report or submitted separately per 21 CFR 312.30(d).

IND annual reports: Submitted to the FDA within 60 days of the IND anniversary date per 21 CFR 312.33. The report will include:

- Summary of study progress (number of participants enrolled, completed, discontinued)
- Summary of adverse events
- Summary of protocol amendments
- List of investigators and IRBs
- Any other information required by 21 CFR 312.33

Safety reporting: SAEs and SUSARs will be reported per ICH E2A timelines as described in Section 7.7. Expedited reports to the FDA will be submitted per 21 CFR 312.32.

Study completion report: [TIMELINE FOR STUDY COMPLETION REPORT: TO BE CONFIRMED WITH REGULATORY AFFAIRS TEAM].

Regulatory submissions timeline: [TO BE CONFIRMED WITH REGULATORY AFFAIRS TEAM].

9.5 Indication-Specific and Special Regulatory Designations

This is a Phase 1 first-in-human study in healthy volunteers. The following designations are assessed for applicability at this stage of the development programme:

- Orphan Drug Designation: Not applicable. Chronic plaque psoriasis affects an estimated 2–3% of the US population, which exceeds the 200,000-person threshold for orphan designation under the Orphan Drug Act (21 CFR Part 316, Subpart B).
- Breakthrough Therapy Designation: Not applicable at this stage. Breakthrough Therapy designation (21 CFR 314.304) requires evidence of a substantial improvement over available therapy on a clinically significant endpoint, which cannot be established in a Phase 1 FIH study.
- Fast Track Designation: Not applicable at this stage. Fast Track designation (21 CFR 314.304) requires a serious or life-threatening condition and preliminary clinical evidence of a substantial improvement over available therapy, which cannot be established in a Phase 1 FIH study.
- Accelerated Approval: Not applicable. Accelerated approval (21 CFR 314.601) is a post-marketing pathway and is not relevant to a Phase 1 FIH study.

Relevant FDA guidance documents for this therapeutic area and study phase:

- FDA Guidance for Industry: "E8(R1) General Considerations for Clinical Studies" (applicable to all phases)
- FDA Guidance for Industry: "ICH E9(R1) Estimation of Treatment Effect in Intent-to-Treat Population" (applicable to efficacy studies; not directly applicable to this Phase 1 FIH study)
- [FDA GUIDANCE FOR INDUSTRY ON PHASE 1 STUDIES IN HEALTHY VOLUNTEERS: TO BE CONFIRMED — e.g., "Guidance for Industry: Assessing the Risk of QT/QTc Prolongation and Proarrhythmic Potential for Nonantimicrobial Drugs" (2019) if QT assessment is applicable; "Guidance for Industry: E14 Clinical Evaluation of QT/QTc Prolongation and Proarrhythmic Potential for Non-antimicrobial Drugs" (2005, reaffirmed 2019)]
- [EMA GUIDANCE ON PHASE 1 STUDIES: TO BE CONFIRMED IF EU SITES ARE ADDED IN FUTURE AMENDMENTS]

9.6 Data Privacy and Confidentiality

HIPAA (45 CFR Part 164):

- The sponsor and CRO will ensure that any use or disclosure of protected health information (PHI) from participating sites complies with the HIPAA Privacy Rule.
- A Limited Data Set, as defined in 45 CFR 164.514(e), may be used for study data collection and analysis, with a Data Use Agreement in place between the site and the sponsor/CRO.
- De-identification of data for any secondary use or publication will follow the Expert Determination or Safe Harbor methods in 45 CFR 164.514(b) and (c).

GDPR: Not applicable. This study is conducted exclusively in the United States. If EU sites are added in a future amendment, GDPR compliance will be addressed in a separate addendum, including legal basis for processing, data subject rights, and appropriate data transfer mechanisms (e.g., Standard Contractual Clauses).

Sponsor and CRO data sharing: A written data sharing agreement will be executed between the sponsor and CRO specifying the scope of data access, responsibilities for data security, and obligations upon termination of the agreement.

Subject code system: Each participant will be assigned a unique subject identification code at the time of enrolment. The key linking the subject code to the participant's identity will be maintained by the site in a secure location and will not be included in study databases, reports, or publications. The subject code will be used in all data collection, monitoring, and reporting activities.

Archiving of identifiable information: Identifiable information (source documents, ICFs, subject code keys) will be retained at the site for a minimum of [RETENTION PERIOD: TO BE CONFIRMED BY SPONSOR — e.g., 25 years from last approval of the drug in a major marketing area, or as required by 21 CFR 312.57(c)]. The sponsor will retain study records per 21 CFR 312.57 and ICH E6(R3) Section 8.

---

## 10. DATA MANAGEMENT & STUDY OVERSIGHT

10.1 Electronic Data Capture and eCRF

EDC System

The study will use [TO BE SELECTED — e.g., Medidata Rave, Oracle InForm, Veeva Vault EDC, REDCap for academic sites] as the electronic data capture (EDC) system. The system must support 21 CFR Part 11 requirements for electronic records and electronic signatures.

eCRF Design Principles

- One eCRF page per visit or assessment activity, aligned to the Schedule of Assessments in Section 6.
- Field-level instructions for each data element, including units, allowable ranges, and entry format.
- Edit checks (hard and soft) to detect out-of-range values, internal inconsistencies, and missing required fields. Hard edit checks will be applied to safety-critical fields (e.g., alanine aminotransferase, aspartate aminotransferase, total bilirubin, QTcF interval, KLM-519 plasma concentration, adverse event terms and CTCAE grades). Soft edit checks will flag values that may be correct but require confirmation.
- eCRF pages will correspond to the following data domains as defined in the protocol: AE, LB, EG, VS, PC, CM, DM, EX, IE, MH, and others as required by the visit schedule in Section 6.

Source Data

Acceptable source documents by data type:

| Data Type | Acceptable Source |
|---|---|
| Safety laboratory tests (haematology, clinical chemistry, urinalysis) | Laboratory information management system (LIMS) report or certified laboratory report with instrument traceability |
| 12-lead ECG | Digital ECG file (HL7 or DICOM) with printed report |
| Vital signs | Device-generated record (e.g., automated BP monitor printout) or source chart entry with device calibration record |
| Pharmacokinetic blood sampling | PK sampling log with tube identifiers, collection times, and centrifugation times; laboratory report for KLM-519 plasma concentration |
| Adverse events | Subject medical record, investigator notes, or subject diary (if used) |
| Concomitant medication | Subject-provided medication list, pharmacy records, or investigator source notes |
| Study drug administration | Drug accountability log, dosing record, and dispensing record |

Source Data Verification (SDV)

SDV approach: [100% SDV / RISK-BASED MONITORING PER ICH E6(R3) ADDENDUM].

Regardless of the overall approach, the following fields require 100% source verification at all sites:

- Adverse event terms, CTCAE grades, seriousness, and relationship to study drug
- Safety laboratory values (alanine aminotransferase, aspartate aminotransferase, total bilirubin, and all haematology and urinalysis parameters)
- QTcF interval values
- KLM-519 plasma concentration values and PK sampling timestamps
- Study drug dose administered, route, and time
- Protocol deviations affecting safety or data integrity

Data Entry Timeline

Data entry will be completed within [X BUSINESS DAYS] of visit completion. [TO BE CONFIRMED BY SPONSOR].

Query Management

- Queries will be generated by the EDC system (edit checks) and by the data management team during routine data review.
- Sites are expected to respond to queries within [X BUSINESS DAYS] of query receipt. [TO BE CONFIRMED BY SPONSOR].
- Queries unresolved after [X BUSINESS DAYS] will be escalated per the site performance escalation procedure in Section 10.2.
- All queries must be resolved before database lock (Section 10.5).

10.2 Risk-Based Monitoring

Central Monitoring Program

The sponsor/CRO will conduct routine central data review at the following intervals:

| Review Type | Frequency | Scope |
|---|---|---|
| Data quality signals | Weekly during active enrollment; biweekly during follow-up | Query rate, missing data patterns, implausible values, data entry timeliness |
| Outlier detection | Weekly | Statistical outlier flags on key safety parameters (ALT, AST, bilirubin, QTcF, BP, PK parameters) |
| Site performance metrics | Monthly | Enrollment rate, query rate, protocol deviation rate, adverse event reporting rate, data entry timeliness |
| Safety data review | As per Section 7 | AE/SAE reporting completeness and timeliness |

On-Site Monitoring

- Initial site qualification visit: conducted before first subject enrollment at each site to verify infrastructure, staff training, and source document systems.
- Routine monitoring visits: [FREQUENCY BASED ON SITE RISK ASSESSMENT]. [TO BE CONFIRMED BY SPONSOR — e.g., one visit per site during active enrollment, or risk-stratified frequency].
- For-cause visits: triggered by central monitoring signals (e.g., elevated protocol deviation rate, unresolved queries, data integrity concerns, SAE reporting delays).

Remote Monitoring

Remote monitoring activities may supplement on-site visits and include:

- Review of eCRF data, query logs, and query resolution times
- Review of drug accountability records
- Review of protocol deviation logs
- Review of SAE/serious unexpected adverse reaction reporting timelines
- Review of laboratory and ECG source reports (where electronic access is available)

Site Performance Escalation

| Trigger | Action |
|---|---|
| Query response time exceeds [X] days for >2 consecutive weeks | Written notice to site; follow-up call within [X] days |
| Protocol deviation rate exceeds [X]% of total visits | For-cause monitoring visit within [X] days; CAPA required |
| Data entry timeliness falls below [X]% of visits within required window | Written notice; retraining if needed |
| SAE reporting delay >24 hours from awareness | Immediate escalation to Medical Monitor; for-cause visit |
| Repeated data integrity concerns | Consideration of site suspension; notification to IRB/ethics committee per applicable requirements |

Monitoring Plan

The detailed monitoring plan, including risk assessment methodology, monitoring scope per visit type, and monitoring report templates, will be documented in a separate Monitoring Plan: [MONITORING PLAN DOCUMENT REFERENCE — TO BE ASSIGNED BY SPONSOR/CRO].

10.3 Protocol Deviations

Definition and Classification

A protocol deviation is any departure from the approved protocol, SOPs, or applicable regulatory requirements.

| Classification | Definition | Examples |
|---|---|---|
| Minor | No impact on subject safety, subject rights, or data integrity | Late visit within the allowable window; minor documentation error with no impact on data |
| Major | Impact on subject safety, subject rights, or data integrity, or a GCP violation | Dose administration outside the specified window with potential safety impact; failure to obtain informed consent before a procedure; failure to report an SAE within required timelines |

Deviation Reporting Process

1. Site identification: The investigator or site staff identifies the deviation at the time of occurrence or discovery.
2. Sponsor notification: The site notifies the sponsor/CRO within [X BUSINESS DAYS] of identification. [TO BE CONFIRMED BY SPONSOR]. Major deviations affecting subject safety require immediate notification (within 24 hours).
3. Root cause analysis: The sponsor/CRO, in collaboration with the site, documents the root cause within [X BUSINESS DAYS] of notification.
4. Corrective and preventive action (CAPA): The site and sponsor/CRO define and implement CAPA. Effectiveness is verified at the next monitoring visit or by central review.

Deviation Tracking and Reporting

- All protocol deviations will be recorded in the sponsor/CRO deviation tracking system: [SYSTEM NAME — TO BE CONFIRMED].
- Major deviations will be reported to the IRB/institutional review board per applicable requirements and within the timelines specified by the IRB.
- Deviations reportable to regulatory authorities (e.g., FDA) will be submitted per applicable regulatory requirements and in coordination with the Regulatory Affairs Lead.
- A final protocol deviation summary will be included in the clinical study report.

10.4 Data Quality Assurance

Internal Quality Control Procedures

- The data management team will conduct routine data review weekly during active enrollment and biweekly during follow-up, covering all active sites.
- The scope of internal QC includes: verification of edit check overrides, review of query resolution quality, confirmation of data entry timeliness, and reconciliation of drug accountability records.
- The Clinical Project Manager will review site performance metrics monthly and report to the sponsor study team.

Independent Data Audit

- Trigger criteria for for-cause data audit: repeated data integrity concerns at a site, unresolved queries beyond escalation thresholds, or central monitoring signals indicating potential systematic data quality issues.
- For-cause audits will be conducted by the sponsor/CRO quality assurance unit or an independent third party, as determined by the sponsor.

Third-Party Audit by Sponsor QA

- Site audits: conducted per the sponsor's quality management system, at least once during active enrollment for each site, or more frequently if risk-based criteria warrant.
- Vendor audits: central laboratory, ECG service provider, and any other critical vendors will be audited or have their audit status verified before study initiation and at intervals per the sponsor's vendor management SOP.

Regulatory Inspection Readiness

- Trial Master File (TMF): maintained per the sponsor's TMF SOP and aligned to the ICH E6(R3) essential document checklist. The TMF will be kept in a current, inspection-ready state throughout the study.
- Investigator file: each site will maintain an investigator file containing essential documents per 21 CFR 312.62 and the applicable IRB requirements.
- ALCOA+ data standards: all source data and eCRF entries will meet the following criteria:

| Criterion | Requirement |
|---|---|
| Attributable | Data can be traced to the person who collected or generated it |
| Legible | Data can be read and understood |
| Contemporaneous | Data recorded at the time of the activity |
| Original | The record is the first capture of the information (or a validated copy) |
| Accurate | Data are free from errors and reflect the true observation |
| Complete | All required data are present; no unexplained gaps |
| Consistent | Data are internally consistent and consistent across records |
| Enduring | Data are retained in a durable, retrievable form |
| Available | Data are accessible for review, audit, or inspection throughout the retention period |

10.5 Database Lock and Statistical Analysis

Pre-Lock Activities

The following must be completed before database lock:

- All data entry complete for all subjects and all visits.
- All queries resolved and closed.
- Medical coding finalized: adverse events coded to MedDRA [VERSION — TO BE CONFIRMED]; concomitant and prior medications coded to WHO Drug [VERSION — TO BE CONFIRMED].
- Protocol deviation list finalized and classified.
- Drug accountability reconciled.
- Any outstanding safety follow-up completed or documented as not applicable.

Blind Review Meeting

This study is open-label (Section 3). A blind review meeting is not applicable.

Analysis Population Finalization

The statistical analysis populations will be finalized prior to database lock per the Statistical Analysis Plan (Section 8). The Biostatistician will confirm the inclusion and exclusion of subjects from each analysis population, including handling of subjects with major protocol deviations.

Database Lock Sign-Off

Database lock will be executed following written sign-off from:

- Data Manager
- Biostatistician
- Clinical Project Manager (Clinical Operations)
- Medical Monitor

Sign-off will be documented in the database lock certificate.

Post-Lock Activities

- The locked database will be used to generate the statistical analysis dataset per the Statistical Analysis Plan (Section 8).
- CDISC SDTM and ADaM datasets will be prepared per applicable CDISC standards [VERSION — TO BE CONFIRMED] for regulatory submission. [TO BE CONFIRMED BY SPONSOR WHETHER CDISC SUBMISSION IS REQUIRED FOR THIS STUDY'S IND SAFETY REPORT AND/OR SUBSEQUENT REGULATORY SUBMISSIONS].
- The clinical study report will be prepared per ICH E6(R3) Section 8.

10.6 Record Retention

[INPUT ISSUE REQUIRES SPONSOR DECISION: The required content specifies "minimum 15 years post-study completion or 2 years post-last-approval, whichever is longer (per 21 CFR 312.62 and ICH E6(R3))." 21 CFR 312.62(c) specifies a minimum retention of 2 years after the investigation is successfully concluded or discontinued/terminated, or 2 years after the last FDA-approved marketing application based on the investigation is submitted (for serious diseases). The 15-year period is not a regulatory minimum under 21 CFR 312.62. If the sponsor intends a 15-year internal retention policy, this should be stated as sponsor policy, not attributed to 21 CFR 312.62. Proposed fix: state the regulatory minimum per 21 CFR 312.62(c) and note any longer sponsor-specific retention policy separately.]

Investigator Site

Essential documents at the investigator site will be retained for a minimum of 2 years after the investigation is successfully concluded or discontinued/terminated, or 2 years after the last FDA-approved marketing application based on the investigation is submitted, whichever is later, per 21 CFR 312.62(c). [SPONSOR RETENTION POLICY — TO BE CONFIRMED: if the sponsor requires a longer retention period (e.g., 15 years), state this as sponsor policy here].

Sponsor/CRO

Sponsor and CRO records will be retained per applicable SOPs and regulations, including 21 CFR 312.62 and ICH E6(R3). [SPONSOR RETENTION POLICY — TO BE CONFIRMED].

Electronic Records

Electronic records and electronic signatures used in this study will comply with 21 CFR Part 11, including requirements for record validation, access control, audit trails, and backup.

Archiving

- Physical records: stored at the site or a designated archive with controlled access and environmental protection.
- Electronic records: stored on validated systems with access controls, version management, and disaster recovery procedures.
- Retention period: per the applicable retention requirements stated above.

Destruction

Records will be destroyed only after the minimum retention period has elapsed and with written authorization from the sponsor. A destruction certificate will be retained.

10.7 Study Committees and Governance Structure

Sponsor Study Team

| Role | Responsibilities |
|---|---|
| Medical Monitor | Medical oversight of the study; review of safety data; adjudication of treatment-related AEs; oversight of dose-escalation decisions per Section 3; final medical sign-off on database lock |
| Clinical Project Manager | Day-to-day study operations; site management; monitoring coordination; query and deviation management; reporting to sponsor study team |
| Data Manager | EDC setup and maintenance; query management; database lock; CDISC dataset preparation |
| Biostatistician | Statistical Analysis Plan; sample size confirmation; analysis population definition; statistical analysis; clinical study report statistical sections |
| Regulatory Affairs Lead | Regulatory submissions (IND, safety reports); IRB/ethics committee liaison; regulatory inspection support; record retention compliance |

Joint Sponsor-CRO Oversight

- Governance meetings: [FREQUENCY — e.g., monthly during active enrollment, biweekly during dose escalation] between the sponsor and CRO project teams. [TO BE CONFIRMED BY SPONSOR].
- Escalation pathway: site-level issues → CRO Clinical Project Manager → Sponsor Clinical Project Manager → Sponsor Medical Monitor / Clinical Operations Director → Sponsor Executive Sponsor (for critical issues).
- Decision rights: the sponsor retains final authority on protocol amendments, safety-related decisions, and database lock. The CRO executes day-to-day operations within the scope defined by the sponsor.

Data Safety Monitoring Board / DMC

See Section 7.6.

Steering Committee

[IF APPLICABLE — TO BE CONFIRMED BY SPONSOR WHETHER A STEERING COMMITTEE IS REQUIRED FOR THIS STUDY]. If applicable:

- Composition: [TO BE DEFINED — e.g., clinical experts in dermatology or hepatology, sponsor representative, patient advocate].
- Meeting frequency: [TO BE DEFINED].
- Roles: protocol strategy review, enrollment decisions, risk-benefit review.

Publication and Authorship

- Authorship will follow the ICMJE recommendations for authorship criteria.
- A publication plan will be developed by the sponsor prior to study initiation: [PUBLICATION PLAN — TO BE DEVELOPED BY SPONSOR].
- Data sharing will follow the sponsor's data sharing policy and applicable journal and regulatory requirements. [SPONSOR DATA SHARING POLICY — TO BE CONFIRMED].
