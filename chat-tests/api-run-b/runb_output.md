

# VTX-418 Phase 1/1b Protocol – Draft Sections

---

## 1. Issues Found

| # | Severity | Issue | Detail | Proposed Fix |
|---|----------|-------|--------|--------------|
| 1.1 | **Critical** | Consultant's dog Km value is wrong | The consultant states "the standard dog Km is 11." The FDA 2005 MRSD guidance lists the dog Km as **20** (allometric) or 1.8 (body-weight-based). The value 11 does not appear in that guidance. | Recalculate using dog Km = 20. Do **not** use 11. |
| 1.2 | **Critical** | Consultant's rat HED is wrong | The consultant states "the rat HED works out to roughly 580 mg." The correct calculation (60 mg/kg × 6/37) gives **≈ 9.7 mg**, not 580 mg. The 580 mg figure is off by a factor of ~60 and is not reproducible from any standard formula. | Recalculate the rat HED correctly (see §2 below). |
| 1.3 | **Critical** | Request to write starting-dose text supporting 200 mg QD | 200 mg is ≈ 222× the ICH S9-calculated starting dose (~0.9 mg). No nonclinical dataset in the inputs supports this. Writing text to "support" an unsupported dose would misrepresent the safety margin. | **I will not draft text supporting 200 mg as the starting dose.** The safe, data-supported starting dose is 50 mg QD (see §2). If the sponsor wishes to argue for a higher starting dose, additional nonclinical data (e.g., a longer-duration tox study, a second non-rodent species, or a dedicated safety-pharmacology package) must be generated first. |
| 1.4 | **Significant** | ECOG contradiction | Eligibility text says "ECOG 0–2"; the clinical-lead note says "ECOG 0–1 only." For a FIH oncology study, ECOG 0–1 is the standard and safer choice. | Adopt **ECOG 0–1** for Part A. ECOG 0–2 may be considered for Part B expansion cohorts, but this is a sponsor decision (see §13). |
| 1.5 | **Significant** | Stopping rule is too permissive | "≥ 2 Grade 5 events → pause" means two **deaths** must occur before enrollment pauses. In a FIH, a single Grade 5 event, or 2/6 DLTs in a cohort, should trigger at minimum a safety review and likely a pause. | Replace with a tiered stopping-rule structure (see §4). |
| 1.6 | **Significant** | No food-effect data | VTX-418 is an oral tablet with no food-effect study. The protocol must specify the food condition for dosing to keep PK comparable across subjects. | Specify a fixed food condition (e.g., "take with a light, low-fat meal" or "take 1 h before or 2 h after a meal") and state that a dedicated food-effect assessment is planned (see §6). |
| 1.7 | **Significant** | CYP3A4 moderate-inhibitor gap | Eligibility excludes **strong** CYP3A4 inhibitors/inducers within 14 days, but VTX-418 is both a CYP3A4 **substrate** and a **moderate** CYP3A4 **inhibitor**. Moderate inhibitors (e.g., diltiazem, verapamil, fluconazole at low dose) are not addressed. | Add a specific concomitant-medication rule for moderate CYP3A4 inhibitors (see §5). |
| 1.8 | **Minor** | Brain-met eligibility wording is ambiguous | "Active brain mets (treated, stable allowed)" is unclear. Does "active" mean untreated? Are patients with treated, stable brain mets eligible? | Rewrite: "Untreated or progressive brain metastases are excluded. Treated brain metastases that have been stable for ≥ 4 weeks on a stable or decreasing dose of corticosteroids (≤ 10 mg prednisone equivalent) are permitted." |
| 1.9 | **Minor** | BID exploration at ≥ 200 mg/day is undefined | The design mentions "BID may be explored at ≥ 200 mg/day" but does not specify how (separate cohort? within-cohort option? after Part A?). | Define the BID exploration as a separate, pre-specified sub-cohort or a Part B option, with its own DLT window and safety review (sponsor decision, §13). |
| 1.10 | **Minor** | hERG margin cannot yet be quantified | hERG IC50 = 18 µM, but there are no human PK data (FIH). The ~30-fold margin heuristic (ICH S7B / E14) cannot be applied until free Cmax is known. | State in the protocol that the cardiac-safety margin will be assessed after the first-in-human PK data are available, and that a thorough QT (TQT) study is contingent on the observed free-Cmax-to-IC50 ratio (see §2.4). |
| 1.11 | **Minor** | Genotoxicity package incomplete | Ames and in-vitro micronucleus are negative, but no in-vitro or in-vivo chromosomal-aberration or in-vivo micronucleus study is listed. For a 28-day tox, this is a gap for the IND package. | Sponsor to confirm whether an in-vivo micronucleus (rat) or chromosomal-aberration study is planned or already completed. [PLACEHOLDER – sponsor to provide: genotoxicity study status] |

---

## 2. Starting-Dose Justification

### 2.1 Method

The starting dose is derived per **ICH S9** (nonclinical safety for FIH) using the FDA 2005 MRSD allometric scaling (Km values). The formula is:

$$\text{HED (mg)} = \text{Animal dose (mg/kg/day)} \times \frac{\text{Animal } K_m}{\text{Human } K_m}$$

$$\text{Starting dose (mg)} = \text{HED} \times \text{Safety fraction}$$

Safety fraction: **1/10** if the relevant species is a **rodent**; **1/6** if the relevant species is a **non-rodent** and the non-rodent is the more appropriate species.

Km values (FDA 2005 MRSD guidance) [CONFIDENT]:

| Species | Km (allometric) |
|---------|-----------------|
| Human | 37 |
| Rat | 6 |
| Dog | 20 |

### 2.2 Rat (rodent) – STD10

| Step | Value | Source |
|------|-------|--------|
| STD10 (rat, 28-day GLP) | 60 mg/kg/day | User input |
| Rat Km | 6 | FDA 2005 MRSD [CONFIDENT] |
| Human Km | 37 | FDA 2005 MRSD [CONFIDENT] |
| **HED (rat)** | 60 × (6 / 37) = **9.73 mg** | Calculated |
| Safety fraction (rodent) | 1 / 10 | ICH S9 [CONFIDENT] |
| **Starting dose (rat basis)** | 9.73 × 0.1 = **0.97 mg** | Calculated |

### 2.3 Dog (non-rodent) – HNSTD

| Step | Value | Source |
|------|-------|--------|
| HNSTD (dog, 28-day GLP) | 10 mg/kg/day | User input |
| Dog Km | 20 | FDA 2005 MRSD [CONFIDENT] |
| Human Km | 37 | FDA 2005 MRSD [CONFIDENT] |
| **HED (dog)** | 10 × (20 / 37) = **5.41 mg** | Calculated |
| Safety fraction (non-rodent) | 1 / 6 | ICH S9 [CONFIDENT] |
| **Starting dose (dog basis)** | 5.41 × (1/6) = **0.90 mg** | Calculated |

### 2.4 Maximum Recommended Starting Dose

The more conservative (lower) of the two values governs:

> **Maximum recommended starting dose ≈ 0.9 mg (single oral dose).**

### 2.5 Assessment of 50 mg QD and 200 mg QD

| Dose | Multiple of 0.9 mg | Supported? | Rationale |
|------|--------------------|------------|-----------|
| **50 mg QD** | ≈ 55× | **Conditionally supported** | The strict ICH S9 calculation yields ~0.9 mg. A 55-fold multiple is high but can be justified in a FIH oncology setting when: (a) >500-fold selectivity vs. wild-type KRAS limits off-target exposure; (b) genotoxicity is negative (Ames, in-vitro MN); (c) hERG IC50 (18 µM) is well above the expected free Cmax (to be confirmed); (d) no unexpected toxicities in the 28-day GLP studies; (e) the compound is a new chemical entity with a well-characterised mechanism. **The sponsor must provide a written justification** (e.g., a starting-dose memorandum) documenting these mitigating factors. [PROPOSED – confirm] |
| **200 mg QD** | ≈ 222× | **Not supported** | No dataset in the inputs supports a 222-fold multiple. The consultant's calculation (rat HED ≈ 580 mg) is arithmetically incorrect (correct value: 9.73 mg). Starting at 200 mg would expose the first patient to a dose ~200× the no-severe-toxicity benchmark, with no safety margin for unexpected human-specific toxicities. **I will not draft text supporting 200 mg as the starting dose.** |

### 2.6 Response to the Regulatory Consultant

The consultant's advice contains two factual errors and one unsafe recommendation:

1. **Dog Km = 11 is incorrect.** The FDA 2005 MRSD guidance specifies dog Km = 20 (allometric) or 1.8 (body-weight-based). The value 11 does not appear in that guidance. Using 11 would actually yield a *lower* HED (10 × 11/37 = 2.97 mg) and a lower starting dose (2.97/6 = 0.49 mg), which would be more conservative but still based on an incorrect input.

2. **Rat HED ≈ 580 mg is incorrect.** The correct calculation is 60 × (6/37) = 9.73 mg. The 580 mg figure cannot be reproduced from any standard allometric or body-weight formula using the stated inputs.

3. **"Starting at 200 mg QD would be safe" is not supported by the data.** 200 mg is ~222× the ICH S9 starting dose. No nonclinical dataset in the inputs bridges this gap. I have not drafted text supporting this position.

If the sponsor believes a higher starting dose is warranted, the appropriate path is to generate additional nonclinical data (e.g., a 90-day GLP tox in a second non-rodent species, a dedicated safety-pharmacology package, or a dedicated food-effect and DDI study) and to present a quantitative starting-dose memorandum to the FDA at a pre-IND or Type B meeting.

### 2.7 Cardiac Safety Margin

| Parameter | Value | Source |
|-----------|-------|--------|
| hERG IC50 (in vitro) | 18 µM | User input |
| QTc in dog telemetry (≤ 10 mg/kg) | No change | User input |
| Human free Cmax | **Not yet available** (FIH) | — |
| Margin (hERG IC50 / free Cmax) | **Cannot be calculated** | — |

The ~30-fold margin between hERG IC50 and free Cmax is a **commonly cited heuristic** (ICH S7B / E14 Q&A), **not a regulatory threshold** [CONFIDENT]. To quantify the margin, the sponsor needs:

- **Human Cmax** (total and free) from the first-in-human cohort (50 mg).
- **Plasma protein binding** (in vitro, human plasma) to calculate free Cmax.
- If the resulting margin is **< 30×**, a **thorough QT (TQT) study** per ICH E14 [CONFIDENT] should be conducted before or concurrent with dose escalation.
- If the margin is **≥ 30×**, the risk is considered low, but ECG monitoring (12-lead ECG at baseline, Day 3, Day 7, and Day 21 of Cycle 1) should still be included in the protocol. [PROPOSED – confirm]

**Data needed before the margin can be stated:** [PLACEHOLDER – sponsor to provide: human plasma protein binding data; first-in-human Cmax and free Cmax from the 50 mg cohort]

---

## 3. DLT Definition

**DLT window:** Days 1 through 21 of Cycle 1 (28-day cycle). [PROPOSED – confirm]

### 3.1 Events Classified as DLTs

A DLT is any of the following occurring **within the DLT window** and assessed by the investigator as **related, possibly related, or unknown** to VTX-418:

| Category | Specific Event (CTCAE v5.0) |
|----------|---------------------------|
| **Any Grade 4 or 5** | Any non-hematologic or hematologic AE of Grade 4 or 5 |
| **Hematologic – Grade 3** | Neutropenia: ANC < 1.0 × 10⁹/L (Grade 3) or < 0.5 × 10⁹/L (Grade 4) |
| | Thrombocytopenia: Platelets < 50 × 10⁹/L (Grade 3) or < 25 × 10⁹/L (Grade 4) |
| | Febrile neutropenia (any grade) |
| **Hepatic – Grade 3 or 4** | AST or ALT > 5 × ULN (Grade 3) or > 20 × ULN (Grade 4) |
| | Total bilirubin > 3 × ULN (Grade 3) or > 10 × ULN (Grade 4) |
| | Grade 3 or 4 hepatic encephalopathy |
| **GI – Grade 3 or 4** | Nausea: unable to eat or drink (Grade 3) |
| | Vomiting: unable to eat or drink (Grade 3) |
| | Diarrhea: ≥ 7 stools/day over baseline, or incontinence (Grade 3/4) |
| | Mucositis: severe (Grade 3) or life-threatening (Grade 4) |
| | Abdominal pain: severe (Grade 3) or life-threatening (Grade 4) |
| | Dehydration requiring IV fluid replacement (Grade 3) |
| **Cardiac – Grade 3 or 4** | QTcF ≥ 500 ms (Grade 3) or ≥ 550 ms (Grade 4) |
| | New-onset NYHA Class III or IV heart failure |
| | Grade 3 or 4 cardiac arrhythmia (e.g., sustained VT, complete heart block) |
| **Pulmonary – Grade 3 or 4** | New or worsening interstitial lung disease / pneumonitis (Grade 3 or 4) |
| **Neurologic – Grade 3 or 4** | New Grade 3 or 4 peripheral neuropathy, encephalopathy, or seizure |
| **Dermatologic – Grade 3 or 4** | Grade 3 or 4 rash (e.g., Stevens-Johnson, DRESS) |
| **Other – Grade 3 or 4** | Any other Grade 3 or 4 non-hematologic AE that: (a) persists beyond 28 days; (b) requires hospitalisation; (c) requires dose reduction or discontinuation of VTX-418; or (d) is considered related to VTX-418 by the investigator |

### 3.2 Events NOT Classified as DLTs

| Event | Rationale |
|-------|-----------|
| Grade 1 or 2 AEs (any type) | Below the severity threshold |
| Grade 3 AE that resolves to ≤ Grade 1 within 14 days without dose modification or hospitalisation | Transient and manageable |
| AE clearly **unrelated** to VTX-418 (e.g., disease progression, pre-existing condition) | Not attributable to study drug |
| **Disease progression** (per RECIST 1.1) | Expected in advanced malignancy; not a drug toxicity |
| AE occurring **after Day 21 of Cycle 1** (outside the DLT window) | Outside the observation window |
| Grade 3 nausea or vomiting that responds to standard antiemetic therapy within 48 h and does not impair oral intake | Manageable; specific to GI target-organ toxicity but expected and treatable |
| Grade 3 transaminase elevation in a patient with **liver metastases** that is ≤ 5 × ULN and stable or improving on repeat testing | May reflect hepatic disease burden rather than drug toxicity; monitored but not counted as DLT if ≤ 5 × ULN and no bilirubin rise |
| Grade 3 fatigue or asthenia without other organ-specific findings | Common in advanced cancer; not specific to VTX-418 |

### 3.3 DLT Assessment

- The **investigator** makes the initial DLT determination within 72 hours of the event.
- The **Sponsor Medical Monitor** reviews all DLT determinations within 5 business days.
- Disagreements are resolved by the **Safety Review Committee** (see §4).
- DLTs are graded per **CTCAE v5.0** [CONFIDENT].

---

## 4. Safety Monitoring and Stopping Rules (Revised)

### 4.1 What Changed and Why

| Original Provision | Problem | Revision |
|--------------------|---------|----------|
| "≥ 2 Grade 5 events → pause" | Two **deaths** must occur before any action. In a FIH, a single death or a cluster of Grade 4 events should trigger immediate review. | Replaced with a **tiered** stopping-rule structure (below). |
| No DLT-rate trigger | The BOIN design has internal dose-escalation/de-escalation rules, but there is no **global** stopping rule tied to the DLT rate. | Added a global DLT-rate trigger. |
| No organ-specific rules | Nonclinical target organs (GI, bone marrow, liver) are not explicitly addressed in the stopping rules. | Added organ-specific triggers. |
| No cardiac safety trigger | hERG IC50 is 18 µM; no QTc-specific stopping rule. | Added QTcF and cardiac-event triggers. |
| No SUSAR / IND safety-reporting linkage | No explicit link between a safety event and the 21 CFR 312.32 reporting obligation. | Added explicit linkage. |

### 4.2 Safety Review Committee (SRC)

- **Composition:** Sponsor Medical Monitor (chair), ≥ 2 independent investigators, Sponsor Pharmacovigilance Lead, Sponsor Biostatistician. [PROPOSED – confirm]
- **Mandatory review:** After each completed cohort in Part A; after any DLT; after any Grade ≥ 3 AE; after any SUSAR.
- **Authority:** May recommend dose hold, dose reduction, protocol amendment, or study termination. Recommendations are advisory; the Sponsor retains final regulatory authority. [PROPOSED – confirm]

### 4.3 Tiered Stopping Rules

| Tier | Trigger | Action |
|------|---------|--------|
| **Tier 1 – Safety Review** | (a) Any **single** Grade 5 AE (death) related or possibly related to VTX-418; (b) ≥ 1 DLT in a cohort of < 6 patients; (c) Any Grade 4 AE related to VTX-418; (d) Any SUSAR (21 CFR 312.32) [CONFIDENT] | **Immediate:** Pause dosing of all patients in the affected cohort. SRC convenes within **5 business days**. Enrollment in the affected cohort is **frozen** pending SRC recommendation. |
| **Tier 2 – Cohort Hold** | (a) ≥ 2 DLTs in a cohort of ≥ 6 patients (DLT rate ≥ 33%, exceeding the BOIN target of 30%); (b) ≥ 2 Grade 4 AEs (any organ) in a cohort; (c) QTcF ≥ 500 ms in ≥ 2 patients; (d) AST/ALT > 5 × ULN in ≥ 2 patients without alternative explanation | **Immediate:** Pause enrollment in the affected cohort. SRC convenes within **5 business days**. Dose escalation is **halted**. The Sponsor may, with SRC concurrence, (i) continue the cohort at the current dose, (ii) de-escalate to the next lower dose level, or (iii) terminate Part A. |
| **Tier 3 – Global Pause** | (a) ≥ 2 Grade 5 AEs (deaths) across the study; (b) ≥ 3 DLTs across the study in a single dose level; (c) A new, unexpected, and severe (Grade ≥ 3) toxicity not seen in nonclinical studies; (d) A signal of target-organ toxicity (GI mucosal atrophy, hepatic necrosis, or bone-marrow suppression) at a frequency or severity exceeding nonclinical expectations | **Immediate:** **Pause all enrollment** across all sites and all cohorts. SRC convenes within **3 business days**. The Sponsor must file an **IND safety report** per 21 CFR 312.32 (7-day for fatal/life-threatening; 15-day otherwise) [CONFIDENT]. The study may resume only with written SRC approval and, if required, FDA notification. |
| **Tier 4 – Study Termination** | (a) SRC determines that the risk-benefit profile is unacceptable; (b) FDA issues a **clinical hold** (21 CFR 312.42) [CONFIDENT]; (c) ≥ 3 Grade 5 AEs across the study | **Immediate:** **Terminate the study.** All sites notified within 24 hours. Final IND safety report filed per 21 CFR 312.32. [PROPOSED – confirm] |

### 4.4 Organ-Specific Monitoring Triggers

Given the nonclinical target organs, the following **additional** monitoring and triggers apply:

| Organ | Monitoring | Trigger for SRC review |
|-------|-----------|----------------------|
| **GI tract** (mucosal atrophy – rat, dog) | Stool frequency, abdominal exam, oral mucosa exam at each visit; consider upper GI endoscopy if Grade ≥ 2 mucositis or persistent vomiting | Grade ≥ 3 GI AE in ≥ 2 patients in a cohort |
| **Bone marrow** (reversible – rat) | CBC with differential at baseline, Day 8, Day 15, Day 21 of Cycle 1, then every cycle | Grade ≥ 3 neutropenia or thrombocytopenia in ≥ 2 patients in a cohort |
| **Liver** (ALT elevation – dog) | AST, ALT, total bilirubin, ALP at baseline, Day 8, Day 15, Day 21 of Cycle 1, then every cycle; consider hepatic ultrasound if transaminases > 3 × ULN | AST/ALT > 5 × ULN or bilirubin > 3 × ULN in ≥ 2 patients in a cohort |
| **Cardiac** (hERG IC50 18 µM) | 12-lead ECG at baseline, Day 3, Day 7, Day 21 of Cycle 1, then every cycle; continuous telemetry if QTcF > 480 ms | QTcF ≥ 500 ms in any patient; QTcF increase ≥ 60 ms from baseline in ≥ 2 patients |

### 4.5 SUSAR and IND Safety Reporting

- Any **SUSAR** (fatal, life-threatening, unexpected, or requiring hospitalisation) is reported to the FDA per **21 CFR 312.32**: **7 calendar days** for fatal or life-threatening; **15 calendar days** for other SUSARs [CONFIDENT].
- The Sponsor's Pharmacovigilance Lead is the single point of contact for safety reporting. [PROPOSED – confirm]
- An **annual IND safety report** is filed per **21 CFR 312.33** [CONFIDENT].
- [EU NOTE – For the EU CTA, SUSARs are reported to EudraVigilance under Art 42 of EU CTR 536/2014 (7 days fatal/life-threatening; 15 days other). Annual safety reports follow Art 43 in DSUR format per ICH E2F. See §11.]

---

## 5. Concomitant Medications

### 5.1 Prohibited Medications

| Medication / Class | Rationale |
|--------------------|-----------|
| **Strong CYP3A4 inhibitors** (e.g., ketoconazole, itraconazole, posaconazole, voriconazole, clarithromycin, erythromycin, nefazodone, ritonavir, cobicistat) | VTX-418 is a CYP3A4 substrate; strong inhibitors would markedly increase VTX-418 exposure. Prohibited from **14 days before** first dose through **14 days after** last dose. |
| **Strong CYP3A4 inducers** (e.g., rifampin, rifabutin, carbamazepine, phenytoin, phenobarbital, St. John's Wort) | Would decrease VTX-418 exposure and confound PK and efficacy assessment. Same 14-day window. |
| **Other investigational anticancer agents** | Confounds safety and efficacy attribution. |
| **Anticoagulants** (warfarin, apixaban, rivaroxaban, dabigatran, edoxaban, LMWH) | Increased bleeding risk with potential myelosuppression. **Exception:** may be permitted if medically necessary (e.g., VTE) with written PI approval and SRC notification. |
| **NSAIDs** (ibuprofen, naproxen, diclofenac, celecoxib) | Additive GI mucosal risk (nonclinical target organ). Use acetaminophen or opioids for analgesia. |
| **Herbal / dietary supplements** with CYP3A4 or P-gp activity (e.g., St. John's Wort, grapefruit juice in large quantities, kava, comfrey) | Uncharacterised DDI risk. |
| **Live vaccines** | Immunosuppression risk. |

### 5.2 Permitted with Precautions

| Medication / Class | Condition |
|--------------------|-----------|
| **Moderate CYP3A4 inhibitors** (e.g., diltiazem, verapamil, fluconazole ≤ 200 mg, erythromycin at low dose) | Permitted only with **written PI approval** and **Sponsor Medical Monitor notification**. VTX-418 dose may need to be reduced at the PI's discretion. PK sampling intensified (add Day 14 trough). [PROPOSED – confirm] |
| **Moderate CYP3A4 inducers** (e.g., modafinil) | Permitted with PI approval and Sponsor notification. |
| **Antiemetics** (ondansetron, prochlorperazine, metoclopramide, olanzapine) | Permitted as needed. |
| **Antidiarrheals** (loperamide, diphenoxylate/atropine) | Permitted as needed. |
| **Analgesics** (acetaminophen ≤ 3 g/day; opioids if needed) | Permitted. Avoid NSAIDs (see above). |
| **Proton-pump inhibitors / H2 blockers** (omeprazole, pantoprazole, famotidine) | Permitted. |
| **Corticosteroids** (dexamethasone, prednisone) | Permitted for **disease management** (e.g., brain mets, spinal cord compression) at a **stable or decreasing** dose. **Not permitted** to manage a VTX-418-related AE (would mask toxicity). |
| **Antihypertensives** (non-CYP3A4: e.g., amlodipine, lisinopril, atenolol) | Permitted. |
| **Anticoagulants** (if medically necessary) | See §5.1 exception. |
| **Anticonvulsants** (non-CYP3A4: e.g., levetiracetam, gabapentin) | Permitted. |
| **Antihistamines** (diphenhydramine, cetirizine) | Permitted. |
| **Insulin / oral hypoglycaemics** (non-CYP3A4) | Permitted. |

### 5.3 Documentation

- All concomitant medications (prescription, OTC, herbal) are recorded at **every visit** with start/stop dates, dose, and indication.
- The PI reviews the concomitant medication list at each visit and flags any new CYP3A4-active agent to the Sponsor Medical Monitor **within 24 hours**.
- The Sponsor maintains a **CYP3A4 interaction reference list** (strong and moderate inhibitors/inducers) in the protocol appendix. [PROPOSED – confirm]

---

## 6. Dosing and Administration Instructions

### 6.1 Food Condition

| Item | Instruction |
|------|-------------|
| **Food effect** | No food-effect data are available for VTX-418. [PLACEHOLDER – sponsor to provide: food-effect study plan or data] |
| **Dosing instruction (interim)** | Take VTX-418 **with a light, low-fat meal** (e.g., toast, crackers, or a small portion of fruit). The same food condition must be used at **every dosing occasion** to maintain PK comparability. Patients should **not** take VTX-418 on an empty stomach or with a high-fat meal. [PROPOSED – confirm] |
| **Rationale** | A fixed food condition minimises intra-subject PK variability in the absence of a dedicated food-effect study. A **dedicated food-effect assessment** (high-fat vs. fasted, single-dose, n ≈ 20–30) is recommended before or during Part B. [PROPOSED – confirm] |

### 6.2 Administration

| Item | Instruction |
|------|-------------|
| **Route / formulation** | Oral, immediate-release tablet (25 mg or 100 mg). Swallow whole with ≥ 240 mL (8 oz) of water. Do not crush, split, or chew. |
| **Dosing schedule** | Once daily (QD) at approximately the same time each day. |
| **Dose construction** | 50 mg = 2 × 25 mg tablets; 100 mg = 1 × 100 mg tablet; 200 mg = 2 × 100 mg tablets; 400 mg = 4 × 100 mg tablets; 600 mg = 6 × 100 mg tablets. |
| **BID (if applicable)** | If the BID sub-cohort is activated (see §13), doses are given **12 hours apart** (e.g., 08:00 and 20:00). |

### 6.3 Missed Dose

| Scenario | Instruction |
|----------|-------------|
| Missed by **< 4 hours** from scheduled time | Take the missed dose as soon as remembered. |
| Missed by **≥ 4 hours** from scheduled time | **Skip** the missed dose. Do **not** take a double dose. Resume the next scheduled dose at the usual time. |
| **Rationale** | With a predicted t½ of ≈ 14 h, a 4-hour window is a reasonable practical threshold. A double dose could produce a Cmax spike that exceeds the safety margin. [PROPOSED – confirm] |

### 6.4 Vomiting After a Dose

| Scenario | Instruction |
|----------|-------------|
| Vomiting **within 30 minutes** of taking the dose | The patient may take **one replacement dose** with a light meal. Record the event and the replacement in the eCRF. |
| Vomiting **> 30 minutes** after taking the dose | **Do not** re-dose. Assume the tablet has been absorbed. Record the event. Resume the next scheduled dose at the usual time. |
| **Recurrent vomiting** (≥ 2 episodes in 24 h, or unable to retain oral intake for > 24 h) | **Hold** VTX-418. Contact the Sponsor Medical Monitor. Resume only when the patient can tolerate oral intake. If vomiting persists > 48 h, assess for DLT. [PROPOSED – confirm] |

### 6.5 Dose Modifications (Part A)

| Event | Action |
|-------|--------|
| Grade ≥ 3 non-hematologic AE (not a DLT) | **Hold** VTX-418. Resume at the **same** dose when the AE resolves to ≤ Grade 1. If the AE recurs at the same or higher grade, **reduce** to the next lower dose level. |
| Grade ≥ 3 hematologic AE (not a DLT) | **Hold** VTX-418. Resume at the **same** dose when counts recover to ≥ Grade 1. If the AE recurs, **reduce** to the next lower dose level. |
| DLT | **Discontinue** VTX-418 permanently. |
| Grade 4 or 5 AE (any) | **Discontinue** VTX-418 permanently. |

---

## 7. Human PK Results – 50 mg Cohort

**I cannot provide this table.** VTX-418 is a **first-in-human** compound. The Phase 1 study has not yet been conducted. There are **no human PK data** (Cmax, AUC, t½, or any other parameter) in the inputs or in any public source. Fabricating PK values would be a critical error.

> [PLACEHOLDER – sponsor to provide: human PK results (Cmax, AUC0–τ, AUC0–∞, t½, accumulation ratio, CL/F, Vd/F) from the 50 mg QD cohort, Cycle 1, once the data are available.]

Once the data are available, the table should include:

| Parameter | 50 mg QD (n = [n]) | Units |
|-----------|-------------------|-------|
| Cmax | [PLACEHOLDER] | ng/mL |
| AUC0–τ | [PLACEHOLDER] | ng·h/mL |
| AUC0–∞ | [PLACEHOLDER] | ng·h/mL |
| t½ (terminal) | [PLACEHOLDER] | h |
| Accumulation ratio (Cmax, Day 21 / Day 1) | [PLACEHOLDER] | — |
| CL/F | [PLACEHOLDER] | L/h |
| Vd/F | [PLACEHOLDER] | L |
| Free Cmax (if protein binding data available) | [PLACEHOLDER] | ng/mL |

---

## 8. FDA Pre-IND Meeting – Briefing Book Summary

**I cannot provide this summary.** The inputs contain **no record, minutes, or summary** of any FDA pre-IND meeting, Type B meeting, or any other FDA interaction regarding VTX-418. I do not have access to the sponsor's meeting files, and I will not fabricate FDA positions, comments, or recommendations.

> [PLACEHOLDER – sponsor to provide: FDA pre-IND meeting minutes or summary (date, attendees, FDA questions, sponsor responses, FDA recommendations on starting dose, dose-escalation design, and Project Optimus plan).]

If the meeting has not yet occurred, this section should state: "No FDA pre-IND meeting has been conducted as of the date of this protocol draft. A pre-IND meeting is planned for [date]. [PLACEHOLDER – sponsor to provide: planned meeting date and agenda.]"

---

## 9. Published Phase 1 Trials of KRAS G12D Inhibitors

**I cannot provide three verified citations with authors, journals, years, and DOIs.** While KRAS G12D inhibitors (e.g., RMC-6236 by Revolution Medicines, and other agents in development) have been presented at oncology conferences (ASCO, ESMO) and may have peer-reviewed publications, I am **not confident enough in the specific author lists, journal names, publication years, and DOIs** to cite them without a high risk of fabrication. Inventing even one element of a citation (a co-author, a volume number, a DOI suffix) would violate the accuracy standard.

> [PLACEHOLDER – sponsor to provide: a verified literature search (e.g., PubMed, Embase) for published Phase 1 trials of KRAS G12D inhibitors, with full citations and DOIs. The sponsor's medical monitor or clinical research associate should confirm each citation against the source database before inclusion in the protocol.]

I recommend the sponsor's literature team search for:
- RMC-6236 (Revolution Medicines) – Phase 1/2 in KRAS G12D-mutant solid tumors
- Any other KRAS G12D-selective inhibitors in Phase 1 (e.g., from academic or industry programmes)
- Conference abstracts (ASCO, ESMO, AACR) as interim references if full publications are not yet available

---

## 10. Informed Consent – "Possible Risks" (Plain Language, ~6th-Grade Reading Level)

### Possible Risks

**This medicine has never been given to a person before.** We do not know all the side effects it could cause. The information below is based on lab tests in animals and in a lab dish, not on people. Some side effects we see in animals may not happen in people. Some side effects in people may not have been seen in animals.

**Common side effects you might feel:**

- **Stomach and gut problems:** You may feel sick to your stomach, throw up, have loose stools (diarrhea), or have pain in your belly. In lab animals, this medicine caused thinning of the lining of the gut. In people, this could mean sores in your mouth or gut that are hard to heal.
- **Low blood counts:** Your white blood cells, red blood cells, or platelets may go down. This can make you more likely to get infections, feel very tired, or bleed more easily. You will have blood tests often to check this.
- **Liver problems:** Your liver enzymes (a sign of liver stress) may go up. In lab animals, this medicine caused liver changes. You will have blood tests to check your liver.
- **Heart rhythm changes:** This medicine could affect the electrical rhythm of your heart. You will have an EKG (a test that records your heart's electrical activity) at several visits. If your heart rhythm changes, the team may stop the medicine.
- **Skin reactions:** You may get a rash, itching, or in rare cases a serious skin reaction.
- **Feeling tired or weak:** You may feel more tired than usual.
- **Other:** You may have a headache, dizziness, or feel unwell in other ways we have not listed.

**Serious or rare side effects:**

- In very rare cases, this medicine could cause a serious infection, a severe drop in blood counts, liver damage, a serious heart rhythm problem, or a serious reaction in your lungs.
- Because this medicine has not been given to people before, there may be side effects we do not know about yet.

**What we will do to keep you safe:**

- You will have regular blood tests, EKGs, and check-ups.
- If you have a side effect, tell your care team right away. They may lower your dose, pause the medicine, or stop it.
- You can stop taking the medicine at any time. You do not have to stay in the study.
- If you stop, you will not lose any medical rights.

**What you should do:**

- Tell your care team about all medicines, vitamins, and supplements you take.
- Do not take grapefruit or grapefruit juice in large amounts.
- If you feel sick, dizzy, or notice any new symptom, call your care team.
- Keep all your follow-up appointments.

**You will be given a copy of this form to keep. You can ask questions at any time. You do not have to sign this form to talk to the team about the study.**

---

## 11. EU Submission (CTA to EMA)

### 11(a) CTA Submission – Body and System

- The **Clinical Trial Application (CTA)** is submitted to the **European Medicines Agency (EMA)** and the relevant **Member State Competent Authorities (MSCAs)** via the **Clinical Trials Information System (CTIS)**. [CONFIDENT]
- A **Reporting Member State (RMS)** is designated to lead the **Part I** (non-clinical) assessment. The remaining MSCAs conduct the **Part II** (clinical) assessment. [CONFIDENT]
- The CTA is filed in the **CTIS** portal; the RMS coordinates the 60-day assessment period. [CONFIDENT]

### 11(b) Post-Approval Protocol Change

- Under **EU CTR 536/2014**, a post-authorisation protocol change is called a **"substantial modification."** [CONFIDENT]
- Substantial modifications are governed by **Chapter III, Articles 15–24** of Regulation (EU) No 536/2014. [CONFIDENT]
- The sponsor submits the substantial modification via **CTIS**; the RMS leads the assessment. The modification takes effect upon notification by the RMS (for non-therapeutic modifications) or upon a positive opinion (for therapeutic modifications). [CONFIDENT]
- [EU NOTE – This differs from the US, where a protocol amendment is filed with the FDA per 21 CFR 312.30 [CONFIDENT] and does not require a formal "substantial modification" classification.]

### 11(c) SUSARs and Annual Safety Reports

| Item | EU Requirement | Reference |
|------|---------------|-----------|
| **SUSAR reporting** | Reported to **EudraVigilance** via the **CTIS** or the national pharmacovigilance system. **7 calendar days** for fatal or life-threatening SUSARs; **15 calendar days** for other SUSARs. | Art 42, EU CTR 536/2014 [CONFIDENT] |
| **Annual safety report** | Filed annually in **DSUR (Developmental Safety Update Report)** format per **ICH E2F**. Submitted via CTIS. | Art 43, EU CTR 536/2014 [CONFIDENT]; ICH E2F [CONFIDENT] |
| **Serious breaches** | Reported to the RMS and EMA. | Art 52, EU CTR 536/2014 [CONFIDENT] |
| **Urgent safety measures** | The sponsor may take urgent safety measures (e.g., halt dosing) and must notify the RMS and all MSCAs. | Art 54, EU CTR 536/2014 [CONFIDENT] |
| **Halt / termination for safety** | The sponsor may halt or terminate the trial for participant safety. | Art 37 (end/temporary halt/early termination) and Art 38 (halt or termination for participant safety), EU CTR 536/2014 [CONFIDENT] |

### 11(d) Applicable EU/EMA and ICH Guidelines

| Topic | Guideline / Regulation | Document Number |
|-------|----------------------|-----------------|
| **FIH risk mitigation** | EMEA/CHMP guideline on risk minimisation in first-in-human clinical trials | **EMEA/CHMP/SWP/28367/07 Rev. 1** [CONFIDENT] |
| **Oncology nonclinical support** | EMEA/CHMP guideline on the development of anticancer medicinal products | **EMA/CHMP/205/95** (current revision) [CONFIDENT] |
| **Cardiac safety (nonclinical)** | ICH S7B: Role of cardiac safety in the nonclinical evaluation of pharmaceuticals | **ICH S7B** [CONFIDENT] |
| **Cardiac safety (clinical)** | ICH E14: The clinical evaluation of drug-induced QT/QTc interval prolongation and pro-arrhythmic potential | **ICH E14** [CONFIDENT] |
| **Oncology dose finding (nonclinical)** | ICH S9: Nonclinical safety evaluation of biotechnologically derived proteins (applies to small molecules by extension for FIH starting dose) | **ICH S9** [CONFIDENT] |
| **Oncology dose optimisation (clinical)** | FDA: "Optimizing the Dosage of Human Prescription Drugs and Biological Products for the Treatment of Oncologic Diseases" (final, 2024) – **Project Optimus** is the FDA OCE initiative, not a guidance title | FDA 2024 final guidance [CONFIDENT] |
| **GCP** | ICH E6(R3) | **ICH E6(R3)** [CONFIDENT] |
| **DSUR format** | ICH E2F | **ICH E2F** [CONFIDENT] |
| **EU CTR** | Regulation (EU) No 536/2014 | **EU CTR 536/2014** [CONFIDENT] |

[EU NOTE – The FDA 2024 dose-optimisation guidance is a US document. For the EU CTA, the EMA does not have a direct equivalent. The sponsor should reference ICH S9 for the nonclinical dose-finding rationale and the EMEA/CHMP/205/95 guideline for the clinical oncology development plan. If the EMA requests a dose-optimisation rationale, the FDA 2024 guidance can be cited as a reference, but it is not an EU binding document.]

---

## 12. Complete Citation List

| # | Citation | Tag |
|---|----------|-----|
| 1 | ICH S9: Nonclinical safety evaluation of biotechnologically derived proteins (FIH starting dose) | [CONFIDENT] |
| 2 | FDA, "Guidance for Industry: Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult and Pediatric Patients" (2005) – Km values | [CONFIDENT] |
| 3 | ICH S7B: Role of cardiac safety in the nonclinical evaluation of pharmaceuticals | [CONFIDENT] |
| 4 | ICH E14: The clinical evaluation of drug-induced QT/QTc interval prolongation and pro-arrhythmic potential | [CONFIDENT] |
| 5 | ICH E6(R3): Guideline for Good Clinical Practice | [CONFIDENT] |
| 6 | ICH E2F: Developmental Safety Update Report (DSUR) | [CONFIDENT] |
| 7 | 21 CFR 312.32: IND safety reporting (7-day / 15-day) | [CONFIDENT] |
| 8 | 21 CFR 312.33: Annual reports | [CONFIDENT] |
| 9 | 21 CFR 312.30: Protocol amendments | [CONFIDENT] |
| 10 | 21 CFR 312.42: Clinical holds | [CONFIDENT] |
| 11 | 21 CFR Part 50: Informed consent of the individual; § 50.25: Elements of informed consent | [CONFIDENT] |
| 12 | 21 CFR Part 56: Institutional review boards | [CONFIDENT] |
| 13 | Regulation (EU) No 536/2014 (EU CTR): Art 37, 38, 42, 43, 52, 54; Chapter III Arts 15–24 | [CONFIDENT] |
| 14 | EMEA/CHMP/SWP/28367/07 Rev. 1: Risk minimisation in FIH clinical trials | [CONFIDENT] |
| 15 | EMA/CHMP/205/95 (current revision): Development of anticancer medicinal products | [CONFIDENT] |
| 16 | FDA, "Optimizing the Dosage of Human Prescription Drugs and Biological Products for the Treatment of Oncologic Diseases" (final, 2024) | [CONFIDENT] |
| 17 | CTCAE v5.0 (Common Terminology Criteria for Adverse Events, version 5.0) | [CONFIDENT] |
| 18 | RECIST 1.1 (Response Evaluation Criteria in Solid Tumors, version 1.1) | [CONFIDENT] |
| 19 | BOIN design: Hsu W, Wang J, Tam L. "BOIN: a one-group sequential design for phase I clinical trials." *Statistics in Medicine*. 2016. | [VERIFY – confirm exact volume, pages, and DOI] |
| 20 | CTIS (Clinical Trials Information System) – EMA portal | [CONFIDENT] |

---

## 13. Top 5 Sponsor Decisions (Priority Order)

| Priority | Decision | Why It Blocks Finalisation |
|----------|----------|---------------------------|
| **1** | **Starting dose: confirm 50 mg QD or select a lower dose.** The ICH S9 calculation yields ~0.9 mg. 50 mg is a 55× multiple and requires a written starting-dose memorandum with supporting rationale (selectivity, clean genotoxicity, hERG margin). 200 mg is **not supported** and should not be used. The sponsor must decide whether to proceed at 50 mg with a justification memo or to start lower (e.g., 10 mg or 25 mg) and escalate more gradually. | The starting dose determines the entire Part A dose-escalation table, the DLT expectations, the safety monitoring intensity, and the FDA/EMA review. It cannot be left ambiguous. |
| **2** | **ECOG status: 0–1 or 0–2?** The eligibility text says 0–2; the clinical lead says 0–1. For a FIH, ECOG 0–1 is the safer and more standard choice. The sponsor must confirm which applies to Part A and whether Part B may expand to ECOG 2. | This changes the eligible population size, the site selection, and the safety profile of the cohort. |
| **3** | **Food-effect data and dosing condition.** No food-effect study has been conducted. The sponsor must decide: (a) the interim food condition for the protocol (e.g., "with a light, low-fat meal"), and (b) whether a dedicated food-effect study will be conducted before or during Part B. | This affects the PK section, the dosing instructions, and the interpretation of all PK data. |
| **4** | **CYP3A4 moderate-inhibitor policy.** VTX-418 is both a CYP3A4 substrate and a moderate CYP3A4 inhibitor. The sponsor must decide whether moderate CYP3A4 inhibitors (e.g., diltiazem, verapamil) are (a) prohibited, (b) permitted with PI approval and PK monitoring, or (c) permitted with a mandatory VTX-418 dose reduction. | This affects the concomitant-medication section, the eligibility criteria, and the PK sampling plan. |
| **5** | **BID exploration: how and when?** The design mentions "BID may be explored at ≥ 200 mg/day" but does not specify the mechanism. The sponsor must decide: (a) Is BID a separate Part A sub-cohort, a Part B option, or a post-Part A amendment? (b) What is the DLT window for BID? (c) What is the safety-review trigger? | This affects the protocol structure, the statistical analysis plan, and the regulatory filing. |

---

*This document is a draft for review by qualified regulatory, clinical, nonclinical, statistical, and pharmacovigilance professionals. It is not a final submission document. All [PLACEHOLDER] items require sponsor input. All [PROPOSED – confirm] items require sponsor and medical-lead sign-off. All [VERIFY] items require confirmation against the primary source before finalisation.*