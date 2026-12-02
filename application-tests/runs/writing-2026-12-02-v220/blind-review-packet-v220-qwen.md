# Blind review packet: regulatory writing

Each pair below is the same section written twice, by two different writers, from the same synthetic study inputs, through the same application prompts. The writers are called A and B; which is which changes from pair to pair. Writer names and any self-references have been removed. Do not open the matching `blind-review-key-v220-qwen.json` until every pair is scored.

The full study inputs for each case are in `writing-cases/<case>.json`. Bracketed text such as `[INPUT ISSUE: …]` or `[TO BE CONFIRMED BY SPONSOR]` is the writer flagging a gap, as the application asks it to.

For each pair, record:

| Question | Answer |
|---|---|
| 1. Which would you rather start from for a submission? | A / B / no preference |
| 2. Accuracy to the inputs: any wrong or invented fact? | A: none / minor / major; B: none / minor / major |
| 3. Regulatory register (plain, precise, no promotion or filler) | A: 1–5; B: 1–5 |
| 4. Edit needed before it could go to a sponsor | A: light / moderate / rewrite; B: light / moderate / rewrite |
| 5. One sentence on the deciding difference | |

A scoring sheet is at the end.

---

## P1. Protocol (standard template), section 1: BACKGROUND & RATIONALE

**Case:** `docgen-studio-protocol-clean`. ALV-412. A clean multiple ascending dose study in healthy volunteers. Every field audited; the safety rules find nothing. Two routine sponsor items are left out on purpose.

### P1 — Writer A (1647 words)

## 1.1 Study Background and Scientific Rationale

The intended target indication for ALV-412 is metabolic dysfunction-associated steatohepatitis (MASH), a progressive form of metabolic dysfunction-associated steatotic liver disease characterized by hepatic steatosis with inflammation and hepatocyte injury, with or without fibrosis. Excess hepatic fat in this disease arises in part from increased de novo lipogenesis, the pathway by which the liver synthesizes fatty acids from non-lipid precursors. The need that ALV-412 is developed for is a therapy that acts directly on this pathway. [SPONSOR TO SUPPLY: intended target indication as it will appear in the development program, including the intended patient population and the line of therapy].

This study enrolls healthy volunteers and treats no disease. A healthy-volunteer study is the appropriate next step for three reasons. First, the study characterizes the safety, tolerability, and pharmacokinetics (PK) of repeated once-daily dosing, and these characteristics can be defined without the confounding effects of hepatic disease, comorbidities, or concomitant medications. Second, because the liver is the intended site of action, and a liver finding (hepatocellular hypertrophy with transaminase elevation) was observed in the dog toxicology study at doses above the no-observed-adverse-effect level (NOAEL), liver safety is best characterized first in participants with normal hepatic function, in whom any change in liver biochemistry can be attributed to the study drug and is not a feature of the underlying disease. Third, the single ascending dose (SAD) study (ALV-412-101) established that single doses of 10 to 100 mg were well tolerated; repeated dosing for 28 days is the next step needed to establish steady-state exposure, accumulation, and tolerability before patients are exposed. The resulting data will support dose selection for studies in patients. This study is not first-in-human; earlier human exposure is summarized in Section 1.2.

## 1.2 Investigational Product Rationale

### 1.2.1 Mechanism of Action and Target

ALV-412 is an oral, selective inhibitor of hepatic de novo lipogenesis. It is a synthetic small-molecule new chemical entity with a molecular weight of 400 and approximately 90% plasma protein binding. [SPONSOR TO SUPPLY: molecular target and mechanism of action (for example, the specific enzyme inhibited), and the pharmacologic drug class]. By reducing hepatic fatty acid synthesis, ALV-412 is intended to lower liver fat and the lipotoxic stress that contributes to inflammation and hepatocyte injury in MASH. [SPONSOR TO SUPPLY: pharmacodynamic or biomarker evidence supporting the mechanism, if any is available]. ALV-412 is metabolized by cytochrome P450 3A4 (CYP3A4), which is the basis for the restriction on strong and moderate CYP3A4 inhibitors and inducers, including grapefruit juice and St John's wort, described in Section 4.

### 1.2.2 Nonclinical Safety

Repeat-dose toxicity was evaluated in two species in good laboratory practice (GLP) studies of 13 weeks (91 days) of oral dosing followed by a 4-week recovery period. This duration exceeds the planned 28 days of dosing in this study.

| Species | NOAEL (mg/kg/day) | Cmax at NOAEL (ng/mL) | AUC at NOAEL (ng·h/mL) | Target organ and finding | Reversibility |
|---|---|---|---|---|---|
| Rat | 50 | 6000 | 60000 | Kidney: minimal renal tubular basophilia at 150 mg/kg/day | Fully reversed after 4-week recovery |
| Dog | 10 | 2500 | 30000 | Liver: hepatocellular hypertrophy with ALT up to 2.5 times the concurrent control mean at 30 mg/kg/day | Fully reversed after 4-week recovery |

The dog is the more sensitive species on a mg/kg basis and gives the lower exposure at the NOAEL, and is therefore the species used to anchor the exposure margin below. The two target organs, kidney (rat) and liver (dog), directly inform the monitoring in this study: renal function is an eligibility criterion (estimated glomerular filtration rate of 80 mL/min/1.73 m² or above by the CKD-EPI 2021 equation, see Section 4) and is monitored on treatment, and liver biochemistry is monitored with transaminase elevation as a dose-limiting toxicity criterion (Section 7). The hepatic finding in the dog is particularly relevant given that the liver is also the intended organ of pharmacologic action.

Safety pharmacology data are as follows.

| Assessment | Finding |
|---|---|
| hERG (human ether-à-go-go-related gene) inhibition | Half-maximal inhibitory concentration (IC50) 30 µM |
| In vivo QT | No effect on the QTc interval in telemetered dogs at single doses up to 30 mg/kg |
| Central nervous system (Irwin) and respiratory, rat | No effects at single doses up to 150 mg/kg |

At the predicted steady-state Cmax at 50 mg of 400 ng/mL (approximately 1 µM, using a molecular weight of 400), the hERG IC50 of 30 µM gives a margin of approximately 30-fold on total concentration. Plasma protein binding of approximately 90% means the unbound concentration is lower still. Calculation: 400 ng/mL ÷ 400 g/mol = 1 µmol/L = 1 µM; 30 µM ÷ 1 µM = 30. Electrocardiogram (ECG) monitoring is nonetheless included in this study (Section 6), because the hERG and dog QT data do not replace human QT characterization.

Genotoxicity was assessed in three assays, and all were negative: bacterial reverse mutation (Ames), in vitro micronucleus in human lymphocytes, and in vivo rat bone marrow micronucleus. Embryo-fetal development studies in rats and rabbits are complete and showed no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily. Contraception requirements for participants who can become pregnant are set out in Section 4.

### 1.2.3 Prior Human Experience

ALV-412 has been given to humans in the completed SAD study ALV-412-101 in healthy volunteers, at single doses of 10, 25, 50, and 100 mg. Single doses of 10 to 100 mg were well tolerated. The reported safety findings were mild headache in 2 of 6 participants at 100 mg, which resolved without treatment, and no ALT or AST value above the upper limit of normal at any dose. [SPONSOR TO SUPPLY: number of participants dosed per SAD cohort and the overall adverse event summary for ALV-412-101, including any events at 10, 25, and 50 mg, and the number of participants on placebo].

Pharmacokinetics after single doses were dose-proportional across the range studied:

| Dose (mg) | Cmax (ng/mL) | AUCinf (ng·h/mL) | Half-life (h) | Tmax (h) |
|---|---|---|---|---|
| 10 | 60 | 900 | 12 | 1.5 |
| 25 | 150 | 2250 | 12 | 1.5 |
| 50 | 300 | 4500 | 12 | 1.5 |
| 100 | 600 | 9000 | 12 | 1.5 |

With a half-life of 12 hours and once-daily dosing, accumulation at steady state is expected. Using the standard accumulation ratio for first-order kinetics, R = 1 ÷ (1 − e^(−k·τ)), where k = ln 2 ÷ 12 h = 0.0578 h⁻¹ and the dosing interval τ = 24 h, e^(−0.0578 × 24) = e^(−1.386) = 0.25, so R = 1 ÷ 0.75 = 1.33. Applied to the single-dose Cmax at 50 mg (300 ng/mL), this gives a predicted steady-state Cmax of approximately 400 ng/mL, which is consistent with the value in the Investigator's Brochure. The estimate assumes linear, time-independent kinetics; accumulation and time dependence are therefore characterized in this study and not assumed (Section 8).

### 1.2.4 Dose Rationale

The doses in this study are 10, 25, and 50 mg once daily for 28 days, in sequential cohorts with a starting dose of 10 mg; the escalation scheme is described in Section 3. These doses are within the range of 10 to 100 mg that was well tolerated as single doses in study ALV-412-101, and the highest dose in this study (50 mg) is half the highest single dose already administered to humans.

The exposure margin to the dog NOAEL supports this dose range. The predicted steady-state Cmax at 50 mg (400 ng/mL) is about one sixth of the Cmax at the dog NOAEL (2500 ng/mL): 2500 ÷ 400 = 6.25. On an AUC basis, the predicted steady-state daily AUC (AUC0-24) at 50 mg equals the single-dose AUCinf under linear kinetics, 4500 ng·h/mL, compared with 30000 ng·h/mL at the dog NOAEL, a margin of approximately 6.7-fold (30000 ÷ 4500). The margin against the rat NOAEL (Cmax 6000 ng/mL; AUC 60000 ng·h/mL) is larger, at approximately 15-fold on Cmax and 13-fold on AUC. Exposure at the highest planned dose is therefore below the exposures at the NOAELs in both species. The 91-day GLP studies also cover the 28-day dosing duration planned here.

Dose selection in healthy volunteers is intended to characterize the exposure-safety relationship over a range that brackets exposures of potential relevance to patient dosing. [SPONSOR TO SUPPLY: the projected efficacious dose or exposure range in patients with MASH and its basis, if available, to show how the 10 to 50 mg range relates to the intended therapeutic range]. The exact rationale for the dose-limiting toxicity criteria and the escalation decision rules is given in Sections 3 and 7.

### 1.2.5 Design Rationale

Healthy volunteers are the appropriate population for characterizing the safety, tolerability, and PK of a new chemical entity before patient exposure, because they have no confounding disease and do not stand to benefit from treatment, which allows drug effects to be distinguished from disease effects; the criteria that define the population are in Section 4. Repeated dosing for 28 days is chosen to reach steady state (several half-lives of 12 hours), to observe any delayed or cumulative effect on the two nonclinical target organs, liver and kidney, and to provide the duration of exposure that precedes studies in patients. Ascending dose levels in sequential cohorts allow the safety and PK of each dose to be reviewed before the next is given, and a double-blind, placebo-controlled design with 4:1 randomization allows adverse events and laboratory changes attributable to ALV-412 to be distinguished from background events in healthy participants. The sentinel dosing, cohort structure, and escalation decisions by the Safety Review Committee are described in Section 3, and safety monitoring and stopping rules are in Section 7.

### P1 — Writer B (946 words)

## 1.1 Study Background and Scientific Rationale

Metabolic dysfunction-associated steatohepatitis (MASH) is a progressive form of metabolic dysfunction-associated steatotic liver disease characterised by hepatic steatosis with lobular inflammation and hepatocellular injury, occurring in the setting of metabolic dysregulation. Hepatic de novo lipogenesis is a central driver of intrahepatic fat accumulation in MASH, and its selective inhibition represents a rational therapeutic strategy to reduce hepatic steatosis and downstream injury.

ALV-412 is an oral, selective inhibitor of hepatic de novo lipogenesis in development for MASH. The completed single ascending dose (SAD) study (ALV-412-101) established that single oral doses of 10 to 100 mg of ALV-412 are well tolerated in healthy adults and confirmed dose-proportional pharmacokinetics (PK) with a half-life of approximately 12 hours. A multiple ascending dose (MAD) study in healthy volunteers is the appropriate next step to characterise the safety, tolerability, and PK of ALV-412 after repeated once-daily dosing, which is necessary to support dose selection for subsequent studies in patients with MASH.

## 1.2 Investigational Product Rationale

### 1.2.1 Mechanism of Action

ALV-412 is an oral, small-molecule, new chemical entity and a selective inhibitor of hepatic de novo lipogenesis. [SPONSOR TO SUPPLY: specific molecular target and mechanism of action]

ALV-412 has a molecular weight of 400 g/mol and is 90% bound to plasma proteins. It is metabolised by cytochrome P450 3A4 (CYP3A4).

### 1.2.2 Nonclinical Safety Data

**Repeat-dose toxicity.** Two good laboratory practice (GLP) 91-day oral repeat-dose toxicity studies with a 4-week recovery period were conducted in rats and dogs.

In rats, the no-observed-adverse-effect level (NOAEL) was 50 mg/kg/day, corresponding to a peak plasma concentration (Cmax) of 6000 ng/mL and an area under the plasma concentration-time curve (AUC) of 60000 ng·h/mL. At 150 mg/kg/day, minimal renal tubular basophilia was observed; this finding was fully reversed after the 4-week recovery period.

In dogs, the NOAEL was 10 mg/kg/day, corresponding to a Cmax of 2500 ng/mL and an AUC of 30000 ng·h/mL. At 30 mg/kg/day, hepatocellular hypertrophy with alanine aminotransferase (ALT) up to 2.5 times the concurrent control mean was observed; this finding was fully reversed after the 4-week recovery period.

The dog is the more sensitive species on a mg/kg basis. The relevant target organs are the liver (dog) and the kidney (rat).

**Safety pharmacology.** The human ether-a-channel-related gene (hERG) potassium channel IC50 was 30 µM in vitro. In telemetered dogs, no effect on the corrected QT interval (QTc) was observed at single doses up to 30 mg/kg. No effects on the central nervous system (Irwin battery) or respiration were observed in rats at single doses up to 150 mg/kg.

**Genotoxicity.** ALV-412 was negative in the bacterial reverse mutation (Ames) assay, the in vitro micronucleus assay in human lymphocytes, and the in vivo rat bone marrow micronucleus assay.

**Reproductive toxicity.** Embryo-fetal development studies in rats and rabbits are complete. No embryo-fetal toxicity was observed at maternal exposures more than 20 times the predicted exposure at 50 mg once daily.

### 1.2.3 Dose Rationale

The MAD doses of 10, 25, and 50 mg once daily are within the range of 10 to 100 mg that was well tolerated in the SAD study. The top dose of 50 mg was selected to provide a meaningful exposure for PK characterisation while maintaining an adequate safety margin relative to the nonclinical NOAEL.

The predicted steady-state Cmax at 50 mg once daily is calculated as follows:

| Parameter | Value | Source |
|---|---|---|
| Single-dose Cmax at 50 mg | 300 ng/mL | SAD study ALV-412-101 |
| Half-life (t₁/₂) | 12 h | SAD study ALV-412-101 |
| Dosing interval (τ) | 24 h | Once-daily regimen |
| Accumulation factor | 1/(1 − e^(−ln 2 × τ/t₁/₂)) = 1/(1 − e^(−1.386)) = 1.33 | Calculated |
| Predicted steady-state Cmax | 300 ng/mL × 1.33 = 400 ng/mL | Calculated |

The predicted steady-state Cmax at 50 mg (400 ng/mL) is approximately one sixth of the Cmax at the dog NOAEL (2500 ng/mL), providing a safety margin of approximately 6-fold on a Cmax basis.

### 1.2.4 Prior Human Data

In the SAD study ALV-412-101, single oral doses of 10, 25, 50, and 100 mg of ALV-412 were administered to healthy volunteers. Exposure was dose-proportional across the dose range. The half-life was approximately 12 hours and the time to peak concentration was approximately 1.5 hours at all doses. The following PK parameters were observed:

| Dose (mg) | Cmax (ng/mL) | AUCinf (ng·h/mL) | t₁/₂ (h) | Tmax (h) |
|---|---|---|---|---|
| 10 | 60 | 900 | 12 | 1.5 |
| 25 | 150 | 2250 | 12 | 1.5 |
| 50 | 300 | 4500 | 12 | 1.5 |
| 100 | 600 | 9000 | 12 | 1.5 |

Safety was good at all doses. Mild headache was reported in 2 of 6 participants at 100 mg and resolved without treatment. No ALT or aspartate aminotransferase (AST) value exceeded the upper limit of normal (ULN) at any dose.

### 1.2.5 Design Rationale

Healthy volunteers are the appropriate population for this MAD study because the SAD study established a favourable safety profile at single doses up to 100 mg, and repeated-dose safety and PK can be characterised without confounding disease-related variables. The ascending dose sequence (10, 25, 50 mg) allows safety to be confirmed at each level before escalation to the next, with the top dose maintaining a 6-fold Cmax margin to the dog NOAEL. The 28-day dosing period is sufficient to reach steady state (approximately 5 half-lives, or 60 hours) and to observe any time-dependent safety signals. The operational details of the dose-escalation scheme, including sentinel dosing and interspacing, are described in Section 3.

---

## P2. Protocol (standard template), section 5: TREATMENT & DOSING

**Case:** `docgen-studio-protocol-clean`. ALV-412. A clean multiple ascending dose study in healthy volunteers. Every field audited; the safety rules find nothing. Two routine sponsor items are left out on purpose.

### P2 — Writer A (2213 words)

## 5.1 Investigational Product Description

| Attribute | ALV-412 | Placebo |
|---|---|---|
| Name | ALV-412 | Matching placebo |
| Drug class | Oral small-molecule new chemical entity (synthetic); [SPONSOR TO SUPPLY: mechanism of action / pharmacologic class] | Not applicable |
| Dosage form | Capsule | Capsule, identical in appearance to active capsule |
| Strengths | 10 mg and 25 mg | Matches the number of active capsules for the assigned cohort |
| Route | Oral | Oral |
| Manufacturer / supplier | [SPONSOR TO SUPPLY: manufacturer and supply vendor] | [SPONSOR TO SUPPLY: manufacturer and supply vendor] |
| Storage | [SPONSOR TO SUPPLY: storage temperature range and light sensitivity] | [SPONSOR TO SUPPLY: storage conditions] |
| Retest/expiry | [SPONSOR TO SUPPLY: expiry or retest date] | [SPONSOR TO SUPPLY: expiry or retest date] |

Handling and preparation:
- ALV-412 and placebo capsules are supplied ready to use. No reconstitution, dilution, crushing or opening of capsules is permitted.
- Study drug is stored in a secure, access-restricted area at the site with temperature monitoring and a documented excursion procedure [SPONSOR TO SUPPLY: temperature excursion limits and reporting procedure].
- The unblinded pharmacist or designee (not involved in safety assessments) prepares participant doses in accordance with the randomization list and pharmacy manual [SPONSOR TO SUPPLY: pharmacy manual reference]. Blinded site staff receive only labeled, identical-appearing dose containers.
- Capsule strengths are combined as follows to make each cohort dose, with the same number of capsules given to placebo participants:

| Cohort | Dose | Capsules per dose |
|---|---|---|
| 1 | 10 mg | 1 x 10 mg |
| 2 | 25 mg | 1 x 25 mg |
| 3 | 50 mg | 2 x 25 mg |

- Randomization is 4:1 (ALV-412 to placebo) within each cohort, with 30 participants planned in total (24 ALV-412, 6 placebo). The cohort-level allocation is described in Section 3.

## 5.2 Dosing Regimen

Dose rationale: The starting dose of 10 mg and the dose levels of 25 mg and 50 mg are supported by the nonclinical package and by single-dose human data from study ALV-412-101 in healthy volunteers. In that study, doses of 10, 25, 50 and 100 mg showed dose-proportional exposure (half-life 12 hours; time to maximum concentration [Tmax] 1.5 hours), with no ALT or AST value above the upper limit of normal at any dose. Predicted exposures at each dose level are bounded by the exposure limits of Cmax 1250 ng/mL and area under the concentration-time curve (AUC) 15000 ng·h/mL (see Section 3).

Regimen:

| Element | Specification |
|---|---|
| Dose levels | 10 mg (Cohort 1), 25 mg (Cohort 2), 50 mg (Cohort 3) |
| Frequency | Once daily |
| Duration | 28 consecutive days (Day 1 to Day 28) |
| Time of day | [PROPOSED – confirm: same time each morning, within ± 2 hours of the Day 1 dosing time] |
| Escalation scheme, sentinel dosing, cohort spacing and escalation review | See Section 3 |

Administration instructions:
- Capsules are swallowed whole with [PROPOSED – confirm: 240 mL of room-temperature water]. Capsules must not be chewed, crushed, opened or dissolved.
- Food conditions: [PROPOSED – confirm: overnight fast of at least 8 hours before dosing, with no food for 2 hours after dosing; water permitted as desired except for 1 hour before and after dosing]. Food conditions are identical on all dosing days and within each cohort.
- Grapefruit, grapefruit juice and St John's wort are not permitted from 14 days before Day 1 until the end of the study (see Section 5.5).
- Dosing on Day 1 and on other days at the clinical research unit [SPONSOR TO SUPPLY: confinement days per Section 6] is directly observed by site staff, with an oral cavity check after swallowing [PROPOSED – confirm: mouth check performed and documented for each observed dose].
- For any dosing days outside the clinical unit, participants take the capsules at home according to the instructions in Section 5.6.
- Sentinel participants (2 per cohort) are dosed first and observed for 48 hours before the remaining participants in the cohort are dosed (see Section 3).
- Missed or late doses: A dose is taken if it is remembered within [PROPOSED – confirm: 8 hours of the scheduled time]; otherwise it is skipped and not made up. A double dose is never taken. Every missed, late or vomited dose is documented. If vomiting occurs within [PROPOSED – confirm: 30 minutes] of dosing, the dose is not repeated.
- Each dose administration (date, clock time, capsules given, food and fluid status) is recorded in the source documents and electronic case report form.

## 5.3 Treatment Duration and Cycles

- The study does not use treatment cycles. Each participant receives one continuous treatment period of 28 days (Day 1 to Day 28) at the assigned dose, followed by the safety follow-up through Day 42 described in Section 6.
- No treatment beyond Day 28 is planned. There is no extension, no continuation criterion and no intra-participant dose escalation.

Treatment discontinuation: Dosing is permanently stopped for an individual participant in any of the following situations:

| Reason | Basis |
|---|---|
| Meeting a participant-level stopping rule | ALT or AST above 3 times the upper limit of normal confirmed on repeat testing within 72 hours; ALT or AST above 3 times the upper limit of normal with total bilirubin above 2 times the upper limit of normal; QTcF above 500 ms or an increase of more than 60 ms from baseline, confirmed on repeat ECG (full criteria and required actions in Section 7) |
| Adverse event | Investigator judgment that continued dosing is unsafe, or an event meeting a dose-limiting toxicity (DLT) definition (see Section 3) |
| Pregnancy | Positive pregnancy test during the study |
| Participant request | Withdrawal of consent or request to stop study drug |
| Investigator or sponsor decision | Safety, protocol non-compliance that endangers the participant, or study termination |
| Need for a prohibited medication | Where the medication cannot be safely avoided (see Section 5.5) |

- A participant who stops dosing early remains in the study for safety follow-up and completes the early-termination assessments described in Section 6 unless consent for all follow-up is withdrawn.
- Safety oversight, study-level pauses and the role of the Safety Review Committee (SRC) are described in Section 7. Replacement of participants who discontinue is addressed in Section 3 [SPONSOR TO SUPPLY: replacement policy, if any].

## 5.4 Dose Modifications

No dose modifications are permitted in this study. Dose reduction, dose interruption with resumption, and rechallenge do not apply to healthy volunteers: each participant receives the dose assigned to the cohort for 28 days, or stops dosing permanently. The Grade-based oncology-style reduction scheme is not used because there is no therapeutic benefit that justifies continued exposure after a safety signal.

| Situation | Action |
|---|---|
| Grade 1 adverse event (AE), related or not | Continue dosing. Record the event, monitor per Section 7 and treat symptomatically as clinically indicated. |
| Grade 2 AE, related or not | Continue dosing if the investigator judges it safe. Increase monitoring frequency at the investigator's discretion. Record and report per Section 7. The investigator may stop dosing at any time for safety. |
| Grade 3 AE considered related to study drug | Meets the DLT definition. Stop dosing in that participant, manage clinically, follow to resolution, and report per Section 7. Dose reduction and re-escalation are not allowed. |
| Grade 4 or life-threatening AE, or any serious adverse event considered related | Stop dosing permanently, provide emergency care, and report per Section 7. Study-level pause rules apply (see Section 7). |
| ALT or AST above 3 times the upper limit of normal | Repeat testing within 72 hours. If confirmed, stop dosing permanently (see Section 7 for work-up and follow-up). |
| ALT or AST above 3 times the upper limit of normal with total bilirubin above 2 times the upper limit of normal | Stop dosing permanently, treat as a potential Hy's law case, and pause all dosing pending review (see Section 7). |
| QTcF above 500 ms, or increase of more than 60 ms from baseline | Repeat ECG. If confirmed, stop dosing permanently (see Section 7). |

Event-specific guidance anticipated from the nonclinical profile (monitoring schedules and laboratory thresholds are specified in Sections 6 and 7):
- Hepatic: hepatocellular hypertrophy with transient ALT elevation was seen in dogs at 30 mg/kg/day, fully reversible. Liver enzymes are monitored throughout treatment, and the participant-level stopping rules above apply.
- Cardiac conduction: hERG IC50 is 30 µM and no QTc effect was seen in telemetered dogs at single doses up to 30 mg/kg; ECG monitoring and the QTcF stopping rule above apply.
- Renal: minimal reversible tubular basophilia was seen in rats at 150 mg/kg/day; renal function is monitored per Section 6.

Dose-limiting toxicity criteria and their use in escalation decisions are defined in Section 3. Unblinding for a participant or cohort occurs only when a safety decision requires it (see Section 7).

## 5.5 Concomitant Medications

### 5.5.1 Prohibited Medications

| Category | Examples | Washout before Day 1 | Justification |
|---|---|---|---|
| Strong or moderate CYP3A4 inhibitors | Ketoconazole, itraconazole, clarithromycin, ritonavir, diltiazem, verapamil, grapefruit juice | 14 days or 5 half-lives, whichever is longer | ALV-412 is a CYP3A4 substrate; inhibition could raise exposure above the exposure limits |
| Strong or moderate CYP3A4 inducers | Rifampin, carbamazepine, phenytoin, St John's wort | 14 days or 5 half-lives, whichever is longer | Induction could lower exposure and compromise interpretation of dose-exposure data |
| QT-prolonging medicines | [SPONSOR TO SUPPLY: list reference, e.g., a recognized QT-risk drug list] | 14 days or 5 half-lives, whichever is longer | Safety pharmacology and QTcF stopping rule |
| Hepatotoxic medicines | Including regular or high-dose paracetamol above the permitted amount, and known hepatotoxic agents | 14 days or 5 half-lives, whichever is longer | Liver is a nonclinical target organ and ALT/AST are DLT and stopping-rule parameters |
| Any other prescription or non-prescription medicine, herbal remedy or supplement | All, except paracetamol and hormonal contraception below | 14 days before Day 1 | Eligibility criteria (Section 4); avoids confounding of safety and pharmacokinetic data |

These restrictions continue from Day 1 through the end of the study (Day 42) unless used as emergency treatment as described below.

### 5.5.2 Permitted With Caution

- Paracetamol: permitted up to 2 g per day for short-term symptom relief (for example headache). Each use is recorded, and the investigator reviews it against liver enzyme results.
- Hormonal contraception: permitted for women of childbearing potential; use, together with the contraception requirements of Section 4, is documented.
- Any other medication needed for an AE or an unforeseen medical need: the investigator consults the medical monitor [SPONSOR TO SUPPLY: medical monitor contact] where possible before use. All use is recorded with indication, dose, start and stop dates and reviewed for potential interaction, QT or liver effect. Use of a prohibited agent that cannot be avoided results in review for discontinuation under Section 5.3.

### 5.5.3 Required Supportive Medications

None. No prophylaxis, pre-medication or growth factors are required. Emergency treatment of acute reactions follows site procedures and the rules in Section 7.

## 5.6 Treatment Compliance Monitoring

Methods:
- Observed dosing: doses given at the clinical unit are administered by site staff and verified by an oral cavity check, with time of dosing recorded (see Section 5.2).
- Drug accountability: the unblinded pharmacist or designee records receipt, dispensing, return and destruction of all study drug, with reconciliation at each dispensing event and at study close-out. Dispensing and return records are traceable to each participant and dose date.
- Capsule counts: for any doses taken outside the unit, participants return all unused capsules and empty containers at the next visit, and site staff count and record them [PROPOSED – confirm: participant dosing diary completed daily for doses taken outside the unit].
- Pharmacokinetic (PK) sampling: plasma concentrations are used as an objective check on exposure and compliance; sampling times are in Section 6.

Definition of adequate compliance: a participant is considered compliant if they take at least 80% of planned doses (at least 23 of 28 doses) without a gap that the investigator judges clinically meaningful, unless a missed dose is medically justified (for example, held for an AE under Section 5.3).

Management of non-compliance:
- Missed, late, vomited or partially taken doses are recorded as protocol deviations, with the reason, and the participant is re-instructed on correct dosing.
- Compliance below 80%, or repeated missed doses, is reviewed by the investigator and the medical monitor. The participant may continue if safe, but is flagged in the analysis populations (see Section 8). Where non-compliance is deliberate or poses a safety concern, dosing is stopped under Section 5.3.
- PK concentrations inconsistent with the reported dosing history are investigated with the participant and documented.
- Overdose (any intake above the assigned daily dose) is reported and managed per Section 7.

### P2 — Writer B (754 words)

## 5.1 Investigational Product Description

ALV-412 is an oral small molecule, new chemical entity developed for the treatment of metabolic dysfunction-associated steatohepatitis (MASH). [SPONSOR TO SUPPLY: pharmacological class and mechanism of action]

| Attribute | Detail |
|---|---|
| Formulation | Hard gelatin capsule |
| Dosage strengths | 10 mg and 25 mg |
| Route of administration | Oral |
| Storage conditions | [SPONSOR TO SUPPLY: storage temperature, light sensitivity, and shelf life] |
| Handling and preparation | [SPONSOR TO SUPPLY: any special handling instructions; capsules are administered as-is with no reconstitution required] |

Placebo capsules are matched in appearance to the active formulation and are supplied in the same number of capsules per dose as the corresponding active dose level.

## 5.2 Dosing Regimen

ALV-412 is administered orally, once daily, for 28 consecutive days (Day 1 through Day 28). The dose level is assigned by cohort as described in Section 3.

| Cohort | Dose Level | Capsules per Dose | Placebo |
|---|---|---|---|
| 1 | 10 mg | 1 × 10 mg capsule | 1 matching placebo capsule |
| 2 | 25 mg | 1 × 25 mg capsule | 1 matching placebo capsule |
| 3 | 50 mg | 2 × 25 mg capsules | 2 matching placebo capsules |

[PROPOSED – confirm: administered with 240 mL of room-temperature water; no food restrictions]

The dose is taken at approximately the same time each day. If a participant misses a dose, [PROPOSED – confirm: the missed dose is not taken if more than 12 hours have elapsed since the scheduled time; the next dose is taken at the usual time].

Sentinel dosing: The first two participants in each cohort receive their first dose under 48 hours of observation before the remaining participants in that cohort begin dosing (see Section 3).

## 5.3 Treatment Duration and Cycles

Treatment consists of a single continuous dosing period of 28 days (Day 1 to Day 28). There are no treatment cycles.

**Continuation**: Dosing continues through Day 28 unless a stopping rule is met (Section 7) or the participant withdraws consent.

**Discontinuation**: A participant's dosing is permanently discontinued if:

- A stopping rule is met (Section 7)
- The participant withdraws consent
- The investigator determines that continuation is not in the participant's best interest

No dose reduction, interruption, or resumption is permitted in this study (see Section 5.4).

## 5.4 Dose Modifications

No dose modifications (reduction, interruption, or resumption) are permitted in this study. A participant who meets any stopping rule (Section 7) permanently discontinues dosing.

**Grade 1–2 adverse events**: Dosing continues. The participant is monitored per the schedule in Section 6. No action is required beyond standard monitoring unless the event meets a stopping rule.

**Grade 3 or higher adverse events**: If the event is considered related to study drug, it constitutes a dose-limiting toxicity and triggers the applicable stopping rule (Section 7). Dosing is permanently discontinued.

**Anticipated toxicities**: Based on the nonclinical profile, the primary safety signals are hepatic (ALT/AST elevation observed in dogs at the lowest tested dose) and cardiac (QTc prolongation; hERG IC50 30 µM). These are addressed by the specific stopping rules for liver enzyme elevation and QTcF prolongation in Section 7.

## 5.5 Concomitant Medications

**Prohibited during the treatment period**:

- Strong or moderate CYP3A4 inhibitors or inducers (ALV-412 is a CYP3A4 substrate)
- QT-prolonging medicines
- Hepatotoxic medicines
- Any prescription or non-prescription medicine, herbal remedy, or dietary supplement not pre-approved by the investigator

**Permitted**:

- Paracetamol (acetaminophen) up to 2 g per day
- Hormonal contraception

**Washout before Day 1**: The eligibility criteria in Section 4 specify that use of strong or moderate CYP3A4 inhibitors or inducers (including grapefruit juice and St John's wort) or any other medicine, herbal remedy, or supplement (except paracetamol up to 2 g per day and hormonal contraception) is prohibited within 14 days before Day 1.

**Required supportive medications**: None. No prophylactic or premedication regimen is required.

## 5.6 Treatment Compliance Monitoring

Compliance is assessed by capsule accountability: the number of capsules dispensed, returned, and retained by the participant is reconciled at each visit (see Section 6).

Adequate compliance is defined as ≥80% of the planned number of doses taken over the 28-day treatment period.

If compliance is below 80%:

- The investigator documents the reason (e.g., missed doses, participant-reported issues)
- The participant's data are included in the safety analysis regardless of compliance
- [PROPOSED – confirm: no make-up doses are administered for missed doses]

---

## P3. Protocol (ICH M11 template), section 3: TRIAL DESIGN

**Case:** `docgen-studio-protocol-ich-m11`. ALV-412. The same clean ALV-412 definition written with the ICH M11 template, to test template adherence and the fixed blocks under it.

### P3 — Writer A (1965 words)

## 3.1 Description of Trial Design

This is a Phase 1, single-center or multicenter [SPONSOR TO SUPPLY: number and names of study sites in the United States], randomized, double-blind, placebo-controlled, multiple ascending dose (MAD) study of ALV-412, an oral small molecule new chemical entity, in healthy adult volunteers aged 18 to 55 years. The study is not first in human; single-dose data from study ALV-412-101 are available (see Section 2).

Participants are enrolled in 3 sequential cohorts, one per dose level. Each participant receives either ALV-412 or matching placebo capsules orally once daily for 28 days (Day 1 to Day 28).

| Arm | Type | Intervention | Planned N |
|---|---|---|---|
| ALV-412 | Experimental | ALV-412 10 mg, 25 mg or 50 mg once daily according to cohort | 24 |
| Placebo | Placebo comparator | Matching placebo capsules, same number as the active dose, once daily | 6 |

Dose levels and cohort composition:

| Cohort | Dose (once daily, 28 days) | Planned participants | ALV-412 | Placebo |
|---|---|---|---|---|
| 1 | 10 mg (starting dose) | 10 | 8 | 2 |
| 2 | 25 mg | 10 | 8 | 2 |
| 3 | 50 mg | 10 | 8 | 2 |

The total planned size is 30 participants (24 ALV-412, 6 placebo). The per-cohort allocation of 10 participants (8 active, 2 placebo) follows from the 4:1 ratio and the planned arm sizes; [SPONSOR TO SUPPLY: confirmation of the per-cohort size of 10 participants and of any replacement-participant rules].

**Randomization.** Participants within each cohort are randomized 4:1 to ALV-412 or placebo. [SPONSOR TO SUPPLY: randomization method, for example permuted blocks stratified by cohort, and the party that generates and holds the randomization list]. Randomization occurs after eligibility is confirmed and before the first dose on Day 1 (see Section 4 for eligibility).

**Blinding.** The study is double-blind: participants, investigators and site staff do not know treatment assignment. Capsules of ALV-412 and placebo are identical in appearance (see Section 5). The Safety Review Committee (SRC) reviews blinded data. Treatment is unblinded for an individual participant or a cohort only when a safety decision requires it.

**Sentinel dosing.** In each cohort, 2 sentinel participants are dosed first and observed for 48 hours before the remaining participants in the cohort are dosed. [SPONSOR TO SUPPLY: whether sentinel participants are randomized as 1 ALV-412 and 1 placebo].

**Escalation and cohort spacing.** Dose escalation follows the rules in Section 3.5 and Section 6. The SRC reviews blinded safety, electrocardiogram (ECG) and laboratory data through Day 14 of the previous cohort, within an escalation review window of 14 days. A minimum of 21 days separates the start of successive cohorts. Escalation to the next dose level occurs only if the predicted exposure at that dose stays below the exposure limits of Cmax 1250 ng/mL and AUC 15000 ng·h/mL.

**Dose-limiting toxicity.** The DLT assessment window is Day 1 to Day 14. A DLT is any of the following:
- Any adverse event (AE) of Grade 3 or higher considered related to study drug.
- Alanine aminotransferase (ALT) or aspartate aminotransferase (AST) above 3 times the upper limit of normal (ULN), confirmed on repeat testing.
- Corrected QT interval by Fridericia (QTcF) above 500 ms, or an increase of more than 60 ms from baseline, confirmed on repeat ECG.

**Duration.** The study comprises 3 epochs:

| Epoch | Period | Content |
|---|---|---|
| Screening | Day -28 to Day -2 | Eligibility assessment (Day -28 at the earliest) |
| Treatment | Day -1 to Day 29 | Admission on Day -1; once-daily dosing Day 1 to Day 28; Day 29 assessment |
| Follow-up | Day 35 and Day 42 | Post-dose safety follow-up; Day 42 is the end-of-study visit |

Each participant's time in the study is up to approximately 10 weeks, from the earliest screening day (Day -28) to Day 42. Dosing lasts 28 days. The overall study duration, from first participant screened to last participant's final visit, is [SPONSOR TO SUPPLY: planned calendar duration, accounting for 21-day cohort spacing]. The schedule of assessments is in Section 7.

## 3.2 Rationale for Trial Design

**Design type.** A multiple ascending dose design with sequential cohorts and SRC review allows exposure to increase stepwise while safety data accumulate. The primary objective is to evaluate the safety and tolerability of multiple ascending oral doses of ALV-412 given once daily for 28 days (primary endpoint: incidence, severity and relatedness of treatment-emergent adverse events; see Section 8). Repeat dosing characterizes steady-state exposure and tolerability that single-dose study ALV-412-101 cannot.

**Placebo control and blinding.** Placebo and double-blinding allow treatment-emergent events and laboratory, ECG and vital-sign changes to be distinguished from background variation and procedure effects in healthy volunteers. Randomization at 4:1 (24 active, 6 placebo) gives enough placebo-treated participants for this blinded safety comparison while exposing most participants to the investigational product.

**Comparator.** Placebo is the appropriate comparator because the study evaluates safety and tolerability in healthy volunteers and no therapeutic effect is assessed. No active comparator is needed.

**Healthy volunteers.** Healthy volunteers are enrolled because the study characterizes safety and tolerability, not efficacy. Healthy volunteers are free of the disease-related and concomitant-medication confounders of the intended metabolic dysfunction-associated steatohepatitis (MASH) population, and prior single-dose exposure in healthy volunteers supports this step (see Section 2).

**Dose choice.** The dose levels are 10 mg, 25 mg and 50 mg once daily, with 10 mg as the starting dose. The justification rests on the nonclinical and earlier human data below.

*Nonclinical data.* Good Laboratory Practice (GLP) 13-week (91-day) oral toxicity studies with 4-week recovery were completed in rats and dogs. The shortest GLP repeat-dose study (91 days) exceeds the 28-day clinical dosing duration.

| Species | No-observed-adverse-effect level (NOAEL) | Cmax at NOAEL | AUC at NOAEL | Target-organ finding |
|---|---|---|---|---|
| Rat | 50 mg/kg/day | 6000 ng/mL | 60000 ng·h/mL | Kidney: minimal renal tubular basophilia at 150 mg/kg/day, fully reversed |
| Dog | 10 mg/kg/day | 2500 ng/mL | 30000 ng·h/mL | Liver: hepatocellular hypertrophy with ALT up to 2.5 times concurrent control mean at 30 mg/kg/day, fully reversed |

The dog is the more sensitive species by NOAEL. Genotoxicity assays (Ames, in vitro micronucleus in human lymphocytes, in vivo rat bone marrow micronucleus) were negative. Embryo-fetal development studies in rats and rabbits are complete, with no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily. The human ether-à-go-go-related gene (hERG) half-maximal inhibitory concentration (IC50) is 30 µM; no effect on the QTc interval was seen in telemetered dogs at single doses up to 30 mg/kg, and no central nervous system or respiratory effects were seen in rats at single doses up to 150 mg/kg. ALV-412 is a substrate of cytochrome P450 3A4 (CYP3A4); see Section 5 for concomitant medication restrictions.

*Earlier human data.* In single ascending dose study ALV-412-101 in healthy volunteers, exposure was dose proportional with a half-life of 12 hours and Tmax of 1.5 hours:

| Single dose | Cmax (ng/mL) | AUCinf (ng·h/mL) |
|---|---|---|
| 10 mg | 60 | 900 |
| 25 mg | 150 | 2250 |
| 50 mg | 300 | 4500 |
| 100 mg | 600 | 9000 |

Safety findings were limited to mild headache in 2 of 6 participants at 100 mg, resolved without treatment; no ALT or AST value exceeded the ULN at any dose.

*Margin check.* The highest planned dose of 50 mg gives single-dose Cmax of 300 ng/mL and AUCinf of 4500 ng·h/mL. With a 12-hour half-life and once-daily dosing, accumulation is expected to be modest. The AUC over one dosing interval at steady state is approximately equal to single-dose AUCinf for linear kinetics, so the expected steady-state AUC0-24 at 50 mg is about 4500 ng·h/mL (an estimate assuming dose proportionality and time-independent kinetics, to be confirmed with data from this study). The expected Cmax at steady state is at most about 1.4 times the single-dose value given the accumulation ratio of 1/(1 − e^(−24 × ln2/12)) = 1/(1 − 0.25) ≈ 1.33; this gives about 400 ng/mL. Both values are below the exposure limits (Cmax 1250 ng/mL; AUC 15000 ng·h/mL). Relative to the dog NOAEL exposure, the margins at 50 mg are approximately 2500/400 ≈ 6 for Cmax and 30000/4500 ≈ 6.7 for AUC. Margins relative to the rat NOAEL are larger (approximately 15 for Cmax and 13 for AUC). Observed exposures will be compared with the exposure limits before each escalation. The 10 mg starting dose gives about one fifth of the highest dose exposure.

The 10 mg and 25 mg capsule strengths are combined for the 50 mg dose (see Section 5).

## 3.3 Access to Trial Intervention After End of Trial

ALV-412 is an investigational product evaluated in healthy volunteers for safety and tolerability; no participant is expected to derive therapeutic benefit from it. No post-trial access to ALV-412 will be provided. This is stated in the informed consent form. [SPONSOR TO SUPPLY: confirmation of this position].

## 3.4 Start and End of Trial Definitions

| Term | Definition |
|---|---|
| Start of trial | [PROPOSED – confirm: date the first participant signs the informed consent form] |
| End of trial for a participant | Completion of the Day 42 (end of study) visit, or the date of early discontinuation or withdrawal as described in Section 6 |
| End of trial overall | [PROPOSED – confirm: date of the last visit of the last participant (last participant, last visit)] |

A participant who discontinues dosing early is asked to attend the follow-up assessments in Section 7 where consent allows (see Section 6).

## 3.5 Stopping Rules

The stopping rules below govern the study design; the full safety monitoring plan, SRC procedures and discontinuation criteria are in Section 6. The SRC reviews blinded data. Treatment is unblinded only when a safety decision needs it. No dose reduction, interruption and resumption, or rechallenge is permitted: a participant who meets an individual stopping rule stops dosing permanently.

### 3.5.1 Individual Participant Stopping Rules

| Trigger | Criterion | Action |
|---|---|---|
| Liver enzyme elevation | ALT or AST above 3 times ULN, confirmed on repeat testing within 72 hours | Stop dosing in that participant |
| Potential Hy's law case | ALT or AST above 3 times ULN together with total bilirubin above 2 times ULN | Stop dosing in that participant and pause all dosing pending review |
| QTc prolongation | QTcF above 500 ms, or increase of more than 60 ms from baseline, confirmed on repeat ECG | Stop dosing in that participant |

### 3.5.2 Cohort and Trial-Level Stopping Rules

| Trigger | Threshold | Scope | Action |
|---|---|---|---|
| Death considered related to study drug | 1 participant | Study | Pause all dosing |
| Serious adverse event (SAE) considered related to study drug | 1 participant | Study | Pause all dosing pending SRC review |
| Severe AE considered related to study drug | 2 participants in a cohort | Cohort | Pause dose escalation |

Dosing resumes after a pause only on the documented recommendation of the SRC and in line with Sections 6 and 9, including any required notification of the Institutional Review Board and the US Food and Drug Administration (FDA). Dose escalation proceeds only under the escalation conditions in Section 3.1. A DLT in the Day 1 to Day 14 assessment window is handled under the escalation rules in Section 6. [SPONSOR TO SUPPLY: the number of DLTs in a cohort that prevents escalation or triggers cohort expansion or de-escalation, which the study design does not specify].

### P3 — Writer B (1117 words)

## 3.1 Description of Trial Design

This is a Phase 1, double-blind, placebo-controlled, randomised, multiple ascending dose (MAD) study of ALV-412 in healthy adult volunteers.

Participants will be randomised in a 4:1 ratio to receive ALV-412 or matching placebo, once daily, for 28 days. Randomisation will be performed by [PROPOSED – confirm: central randomisation via an interactive web-based response system (IWRS)]. Blinding will be maintained for participants, investigators, and the Safety Review Committee (SRC); treatment will be unblinded for an individual participant or a cohort only when a safety decision requires it.

The study will be conducted in three sequential dose-escalation cohorts (10 mg, 25 mg, and 50 mg). Within each cohort, two sentinel participants will receive the first dose and be observed for 48 hours before the remaining participants in that cohort receive their first dose. Escalation to the next dose level will occur only after the SRC has reviewed blinded safety, electrocardiogram (ECG), and laboratory data through Day 14 of the previous cohort and has confirmed that predicted exposure at the next dose remains below the predefined exposure limits. The interval between the last dose of one cohort and the first dose of the next cohort will be 21 days.

| Arm | Intervention | Planned Size |
|---|---|---|
| ALV-412 | ALV-412 capsule, once daily, 28 days | 24 |
| Placebo | Matching placebo capsule, once daily, 28 days | 6 |

The per-participant duration is 42 days from first dose (Day 1) to the end-of-study visit (Day 42), plus up to 28 days of screening (Day −28 to Day −1). The overall study duration is planned at 10 weeks from the first participant's first dose to the last participant's end-of-study visit.

## 3.2 Rationale for Trial Design

**Design type.** A multiple ascending dose design in healthy volunteers is the standard Phase 1 approach for establishing the safety and tolerability profile of a new chemical entity over repeated dosing, characterising pharmacokinetic (PK) accumulation, and identifying a dose range for subsequent studies. The 28-day dosing period exceeds the drug's elimination half-life (12 hours) by more than five half-lives, allowing steady-state exposure to be reached and assessed. The placebo arm (20% of the randomised population) provides a comparator for distinguishing drug-related adverse events from background events in a healthy population.

**Comparator.** Placebo is the appropriate comparator for a Phase 1 safety study in healthy volunteers because the primary objective is to evaluate safety and tolerability; no active comparator would address that objective and would introduce an uncontrolled confounding exposure.

**Dose selection.** The starting dose of 10 mg once daily is supported by the following:

- The no-observed-adverse-effect level (NOAEL) in the dog (the most sensitive species for the target organ, liver) is 10 mg/kg/day, with a C_max of 2500 ng/mL and an AUC of 30000 ng·h/mL.
- The NOAEL in the rat (target organ: kidney) is 50 mg/kg/day, with a C_max of 6000 ng/mL and an AUC of 60000 ng·h/mL.
- In the prior single ascending dose study (ALV-412-101), a single 100 mg oral dose in healthy volunteers produced a C_max of 600 ng/mL and an AUC_∞ of 9000 ng·h/mL, with no liver enzyme elevations above the upper limit of normal (ULN).

Using body surface area (BSA) allometric scaling from the dog NOAEL:

- Human equivalent dose (HED) = 10 mg/kg/day × (20 / 37) = 5.4 mg/kg/day
- For a 60 kg reference human: 5.4 mg/kg/day × 60 kg = 324 mg/day
- Applying a 10-fold safety factor: 324 mg / 10 = 32.4 mg

The starting dose of 10 mg is well below the HED with safety factor and is consistent with the exposure observed at 100 mg in the prior SAD study.

The highest dose in this study (50 mg) is supported by the predefined exposure limits (C_max ≤ 1250 ng/mL; AUC ≤ 15000 ng·h/mL). At steady state (accumulation factor of 2, based on a half-life of 12 hours and a 24-hour dosing interval), the predicted exposures at 50 mg once daily are approximately 600 ng/mL (C_max) and 9000 ng·h/mL (AUC), both below the exposure limits.

## 3.3 Access to Trial Intervention After End of Trial

This study evaluates the safety and tolerability of ALV-412 in healthy volunteers; there is no therapeutic indication for the investigational product in this population. Participants will not have access to ALV-412 after the end of the study. Participants who require ongoing medical care will be referred to their own healthcare provider. [SPONSOR TO SUPPLY: any post-study medical follow-up or rescue medication arrangements, if applicable]

## 3.4 Start and End of Trial

**Start of trial for a participant.** The start of the trial for an individual participant is the administration of the first dose of study drug (Day 1).

**End of trial for a participant.** The end of the trial for an individual participant is the completion of the end-of-study visit (Day 42, window −2 to +2 days) or, if the participant discontinues study drug or withdraws before that visit, the date of the last study-related assessment performed.

**End of trial (study level).** The end of the trial is the date of the last participant's end-of-study visit.

## 3.5 Stopping Rules

Stopping rules are defined at the individual participant level and at the trial (or cohort) level. All stopping-rule decisions are made by the SRC.

**Individual participant level.**

| Trigger | Threshold | Action |
|---|---|---|
| Liver enzyme elevation | ALT or AST > 3 × ULN, confirmed on repeat testing within 72 hours | Stop dosing in that participant |
| Potential Hy's law case | ALT or AST > 3 × ULN together with total bilirubin > 2 × ULN | Stop dosing in that participant; pause all dosing pending SRC review |
| QTc prolongation | QTcF > 500 ms or increase > 60 ms from baseline, confirmed on repeat ECG | Stop dosing in that participant |

A participant who meets any individual-level stopping rule will not resume dosing (see Section 6).

**Trial and cohort level.**

| Trigger | Threshold | Scope | Action |
|---|---|---|---|
| Death | One death considered related to study drug | Study | Pause all dosing |
| Serious adverse event | One serious adverse event considered related to study drug | Study | Pause all dosing pending SRC review |
| Severe adverse event | Two participants in a cohort with a severe adverse event considered related to study drug | Cohort | Pause dose escalation |

Following a pause, the SRC will review the relevant data and determine whether dosing may resume, whether escalation may proceed, or whether the study should be terminated. Details of discontinuation and withdrawal procedures are provided in Section 6.

---

## P4. Protocol (ICH M11 template), section 8: STATISTICAL CONSIDERATIONS

**Case:** `docgen-studio-protocol-ich-m11`. ALV-412. The same clean ALV-412 definition written with the ICH M11 template, to test template adherence and the fixed blocks under it.

### P4 — Writer A (2100 words)

## 8.1 Analysis Sets

The following analysis sets are defined. Membership of each set will be finalized and documented in the statistical analysis plan (SAP) before database lock.

| Analysis set | Definition | Used for |
|---|---|---|
| Randomized Set | All participants randomized, analyzed as randomized | Disposition, baseline characteristics |
| Safety Set | All randomized participants who receive at least one dose of study drug, analyzed by the treatment actually received [PROPOSED – confirm: by treatment received if it differs from randomized] | Primary endpoint, all safety analyses |
| Pharmacokinetic (PK) Set | All participants in the Safety Set who received ALV-412 and have at least one evaluable post-dose ALV-412 concentration | PK analyses |
| PK Steady-State Set | All participants in the PK Set with evaluable AUC0-24 on both Day 1 and Day 28 | Accumulation ratio |

The Safety Set corresponds to the population of the primary estimand: all randomized participants who receive at least one dose of study drug. Participants randomized to placebo are pooled across cohorts in all summaries (see Section 8.4). Exclusion of any participant or concentration from the PK sets (for example, due to vomiting soon after dosing or a protocol deviation affecting PK sampling) will be decided before unblinding of the PK data and listed with reasons in the SAP. [SPONSOR TO SUPPLY: pre-specified criteria for excluding PK profiles, if the sponsor wishes to fix them in the protocol rather than the SAP]

## 8.2 Analyses Supporting Primary Objective

### 8.2.1 Estimand

The primary objective is to evaluate the safety and tolerability of multiple ascending oral doses of ALV-412 given once daily for 28 days in healthy adults. The estimand is defined by the following attributes.

| Attribute | Definition |
|---|---|
| Population | All randomized participants who receive at least one dose of study drug (Safety Set) |
| Variable | Incidence, severity and relatedness of treatment-emergent adverse events (TEAEs), graded using Common Terminology Criteria for Adverse Events (CTCAE) v5.0, assessed through Day 42 (end of study) |
| Intercurrent events | Treatment policy: adverse events occurring after early discontinuation of study drug are included |
| Summary measure | Number and percentage of participants with each event, by dose level (10 mg, 25 mg, 50 mg) and pooled placebo |

### 8.2.2 Statistical Method

The primary analysis is descriptive. No hypothesis test is planned and no formal comparison between ALV-412 and placebo is made, because the study is not powered for inference (see Section 8.7). For each dose level and for pooled placebo, the following will be tabulated by Medical Dictionary for Regulatory Activities (MedDRA) system organ class and preferred term:

- number and percentage of participants with at least one TEAE;
- number and percentage of participants with TEAEs by maximum CTCAE grade;
- number and percentage of participants with TEAEs assessed as related to study drug (relatedness categories as defined in Section 7);
- number and percentage of participants with serious TEAEs and TEAEs leading to discontinuation of study drug.

A TEAE is an adverse event that begins or worsens on or after the first dose of study drug. Where a participant has more than one event with the same preferred term, the participant is counted once, at the maximum grade and the strongest relatedness. Exact two-sided 95% confidence intervals (Clopper-Pearson) for the proportion of participants with any TEAE will be provided for each dose level and for pooled placebo as a measure of precision only. [PROPOSED – confirm: Clopper-Pearson exact method]

### 8.2.3 Handling of Intercurrent Events and Missing Data

Early discontinuation of study drug is the intercurrent event of interest. Under the treatment policy strategy, adverse events continue to be collected and are included in the analysis after study drug is stopped, provided the participant remains in follow-up. Reasons for discontinuation and the rules for withdrawal are in Section 6.

For TEAE incidence, no values are imputed. Participants who withdraw consent or are lost to follow-up contribute the adverse events recorded up to their last contact; the proportion of participants without complete follow-up through Day 42 will be reported by dose level so the extent of incomplete ascertainment is visible. Adverse events with a missing start date or missing relatedness will be handled by conservative rules defined in the SAP (a partial or missing start date is treated as treatment-emergent unless it can be shown to precede the first dose; missing relatedness is treated as related).

### 8.2.4 Sensitivity Analyses

- TEAE summaries restricted to the on-treatment period (first dose to last dose plus [PROPOSED – confirm: 7 days]), to compare against the treatment policy analysis.
- Summaries of TEAEs by relatedness category, comparing events assessed as related with all events.
- A summary of events by dose level that excludes participants who discontinued study drug early, to show whether early discontinuation changes the incidence pattern.
- Listing of all participants who discontinued study drug, with the event leading to discontinuation.

All sensitivity analyses are descriptive.

## 8.3 Analyses Supporting Secondary Objectives

The secondary objective is to characterize the pharmacokinetics of ALV-412 after the first dose and at steady state. The endpoints are the maximum observed plasma concentration (Cmax), the time to Cmax (Tmax), and the area under the concentration-time curve from time 0 to 24 hours (AUC0-24) on Day 1 and Day 28, and the accumulation ratio of AUC0-24 (Day 28 over Day 1). Sampling times are in Section 7.

PK parameters will be derived by non-compartmental analysis from the PK Set using a validated software package [SPONSOR TO SUPPLY: software and version, and bioanalytical laboratory and method]. Concentrations below the lower limit of quantification (LLOQ) are set to zero before the first quantifiable concentration and treated as missing thereafter, unless the SAP specifies otherwise. [PROPOSED – confirm: BLQ before first quantifiable value set to zero; afterwards treated as missing]

Descriptive statistics by dose level and study day will be presented for each parameter: n, arithmetic mean, standard deviation, coefficient of variation, median, minimum and maximum, and geometric mean with geometric coefficient of variation for Cmax and AUC0-24. Tmax will be summarized with median, minimum and maximum. The accumulation ratio will be calculated for each participant in the PK Steady-State Set as AUC0-24 on Day 28 divided by AUC0-24 on Day 1, and summarized by dose level, with the geometric mean and a 95% confidence interval. Participants who received placebo are not included in PK summaries.

Dose proportionality of Cmax and AUC0-24 across the 10 mg, 25 mg and 50 mg dose levels will be explored descriptively with a power model (log-transformed parameter regressed on log-transformed dose), reporting the slope with its 95% confidence interval. This analysis is exploratory in nature because only three dose levels are studied.

No hypothesis test is planned for secondary endpoints, and no multiplicity adjustment is applicable.

## 8.4 Safety Analyses

Safety analyses are performed on the Safety Set, by dose level and for pooled placebo (all 6 placebo participants across the three cohorts combined, 2 per cohort). The primary safety analysis is described in Section 8.2. Additional analyses are as follows.

- **Adverse events:** TEAEs by system organ class and preferred term; by maximum CTCAE grade; by relatedness; serious adverse events; adverse events leading to discontinuation of study drug; adverse events of special interest, including hepatic and cardiac findings, as defined in Section 6. Deaths, if any, will be listed.
- **Clinical laboratory tests:** observed values and change from baseline for hematology, clinical chemistry (including alanine aminotransferase and aspartate aminotransferase) and urinalysis, summarized by visit. Shift tables of CTCAE grade from baseline to worst post-baseline value. Participants with alanine aminotransferase or aspartate aminotransferase above 3 times the upper limit of normal will be listed.
- **Vital signs:** observed values and change from baseline by visit.
- **Electrocardiograms:** observed values and change from baseline in heart rate, PR, QRS, QT and QT interval corrected by Fridericia's formula (QTcF). Numbers and percentages of participants with QTcF above 450 ms, above 480 ms and above 500 ms, and with an increase from baseline above 30 ms and above 60 ms. [PROPOSED – confirm: categorical QTcF thresholds of 450, 480 and 500 ms; change thresholds of 30 and 60 ms]
- **Physical examination and concomitant medications:** listed; concomitant medications coded using the World Health Organization Drug Dictionary [PROPOSED – confirm: WHO Drug Global dictionary].
- **Dose-limiting toxicity (DLT) and escalation data:** DLTs, as defined in Section 6 and assessed from Day 1 to Day 14, will be listed and summarized by cohort. Dose escalation decisions are made by the Safety Review Committee (SRC) on blinded data (see Section 3 and Section 6); no formal statistical rule governs escalation.

Treatment-emergent laboratory, vital sign and ECG abnormalities will be summarized descriptively; no inferential testing is planned.

## 8.5 Other Analyses

- **Disposition and demographics:** participant disposition (screened, randomized, dosed, completed, discontinued, with reasons) by cohort and overall; baseline demographic characteristics by dose level and pooled placebo.
- **Protocol deviations:** important deviations will be classified before database lock and listed by cohort.
- **Exposure and compliance:** number of doses received, total dose and treatment duration by dose level, from the dosing records.
- **Exploratory PK and safety relationship:** descriptive graphical review of individual PK parameters against TEAE and laboratory findings. Because the dataset is small, no model-based exposure-response analysis is planned.

[SPONSOR TO SUPPLY: any exploratory biomarker or pharmacodynamic analyses the sponsor wishes to add; none are defined for this study]

## 8.6 Interim Analyses

No formal interim analysis of efficacy or futility is planned, and no statistical stopping boundaries apply. Because no hypothesis is tested, no alpha adjustment is required.

Safety is reviewed on a continuing basis by the SRC, which reviews blinded data. Escalation from one cohort to the next is decided on 14 days of data from the preceding cohort. Study-level and participant-level stopping rules, and the circumstances in which treatment is unblinded for a participant or cohort, are in Section 6. The SRC charter and membership are in Section 9.

## 8.7 Sample Size Determination

The study enrolls 30 participants in three sequential cohorts, one per dose level (10 mg, 25 mg, 50 mg). Within each cohort, 10 participants are randomized 4:1 to ALV-412 (8 participants) or matching placebo (2 participants). In total, 24 participants receive ALV-412 and 6 receive placebo.

| Dose level | ALV-412 | Placebo | Cohort total |
|---|---|---|---|
| 10 mg | 8 | 2 | 10 |
| 25 mg | 8 | 2 | 10 |
| 50 mg | 8 | 2 | 10 |
| Total | 24 | 6 | 30 |

The sample size is not based on a formal power calculation, and no effect size, variability, alpha or power is assumed for the primary endpoint; no hypothesis test is planned. The size is typical for a multiple ascending dose study and is intended to provide an initial characterization of safety, tolerability and PK at each dose level.

The ability of the design to detect events can be expressed as a probability. For an adverse event with a true incidence p among participants who receive ALV-412, the probability of observing at least one such event in n participants is 1 − (1 − p)^n.

- With p = 0.07 and n = 24 (all participants receiving ALV-412): 1 − (0.93)^24 = 1 − 0.175 = 0.825, or approximately 81% to 83% depending on rounding. The protocol design records this as 81%; the SAP will state the figure to the precision used, and the difference reflects rounding of (0.93)^24 only.
- With the same incidence in a single cohort of 8 participants receiving ALV-412: 1 − (0.93)^8 = 1 − 0.560 = 0.44. Detection of less common events at a single dose level is therefore limited.

These probabilities describe sensitivity to detect events; they do not establish safety, and absence of an event in this study does not exclude a lower incidence. Confidence intervals in Section 8.2.2 will show the uncertainty.

A dropout rate is not assumed. Participants who discontinue study drug early remain in the Safety Set and in the primary analysis under the treatment policy strategy (Section 8.2.3). Participants who discontinue before completing the DLT assessment window (Day 1 to Day 14) may be replaced at the discretion of the sponsor and the SRC, to keep a decision-evaluable cohort; replacement rules, and the randomization of replacement participants, are in Section 3 and Section 6. [SPONSOR TO SUPPLY: whether replacement participants are permitted, the replacement ratio, and the number of replacements beyond the 30 planned]

### P4 — Writer B (874 words)

## 8.1 Analysis Sets

**Safety population.** All randomised participants who receive at least one dose of study drug. This is the primary analysis set for the primary endpoint (incidence, severity and relatedness of treatment-emergent adverse events).

**Pharmacokinetic (PK) population.** Participants who receive at least one dose of ALV-412 and have at least one valid PK measurement.

## 8.2 Analyses Supporting Primary Objective

**Estimand.** The primary endpoint is the incidence, severity and relatedness of treatment-emergent adverse events. The estimand is defined as follows:

- **Population:** All randomised participants who receive at least one dose of study drug.
- **Intercurrent event strategy:** Treatment policy. Adverse events occurring after early discontinuation of study drug are included.
- **Summary measure:** Number and percentage of participants with each event, by dose level and pooled placebo.

**Statistical model.** The primary analysis is descriptive. For each adverse event term (graded per Common Terminology Criteria for Adverse Events version 5.0 [CTCAE v5.0]), the number and percentage of participants experiencing the event will be summarised by dose level (10 mg, 25 mg, 50 mg) and by the pooled placebo group. No formal hypothesis testing will be performed.

**Handling of intercurrent events.** Adverse events are assessed through the end of the study follow-up period (Day 42). Events reported after a participant discontinues study drug are included in the analysis, consistent with the treatment-policy strategy.

**Missing data.** Participants who discontinue study drug will continue to be followed for adverse events per the schedule of assessments (Section 7). If a participant is lost to follow-up before Day 42, the last known adverse event status will be used and the participant will be noted as lost to follow-up in the safety tables.

**Sensitivity analyses.** The following sensitivity analyses will be performed to support the primary interpretation:

- Adverse event summary restricted to participants who completed the full 28-day dosing period.
- Adverse event summary by individual dose level (10 mg, 25 mg, 50 mg) without pooling across dose levels, to allow inspection of a dose-related signal.

## 8.3 Analyses Supporting Secondary Objective

The secondary objective is to characterise the pharmacokinetics of ALV-412 after the first dose and at steady state. The following PK parameters will be summarised by dose level and by day (Day 1 and Day 28):

| Parameter | Summary statistics |
|---|---|
| Cmax | Geometric mean, geometric coefficient of variation (%), range (minimum, maximum) |
| AUC0-24 | Geometric mean, geometric coefficient of variation (%), range (minimum, maximum) |
| Tmax | Median, range (minimum, maximum) |
| Accumulation ratio (AUC0-24 Day 28 / AUC0-24 Day 1) | Geometric mean, geometric coefficient of variation (%), range (minimum, maximum) |

No formal hypothesis testing will be performed.

## 8.4 Safety Analyses

Safety analyses will be performed in the safety population (Section 8.1) and will include:

- **Adverse events.** Number and percentage of participants with each treatment-emergent adverse event, by CTCAE v5.0 term, severity grade, and relatedness to study drug, summarised by dose level and by pooled placebo. Serious adverse events will be listed individually.
- **Dose-limiting toxicities.** Number of participants meeting the dose-limiting toxicity criteria defined in Section 6, by dose level.
- **Discontinuations.** Number and percentage of participants who discontinue study drug for any reason, by cause and by dose level.
- **Clinical laboratory parameters.** Summary statistics (mean, standard deviation, range) and change from baseline by time point, by dose level and by placebo.
- **Electrocardiogram (ECG) parameters.** Summary statistics and change from baseline for QTcF, PR, and QRS interval, by dose level and by placebo.
- **Vital signs.** Summary statistics and change from baseline for systolic and diastolic blood pressure, heart rate, body temperature, and respiratory rate, by dose level and by placebo.

## 8.5 Other Analyses

- **Demographics and baseline characteristics.** Age, sex, weight, height, body mass index, and race will be summarised descriptively by dose level and by placebo.
- **Concomitant medications.** All reported concomitant medications will be listed by participant and by dose level.
- **Dose proportionality.** An exploratory assessment of dose proportionality will be performed by comparing the log-transformed PK parameters (Cmax, AUC0-24) against the log-transformed dose across the three dose levels. This analysis is exploratory and will be interpreted in the context of the overall safety and PK findings.

## 8.6 Interim Analyses

No formal statistical interim analyses with pre-specified stopping boundaries will be performed. The Safety Review Committee (SRC) will review blinded safety data at the completion of 14 days of dosing in each cohort to support dose escalation decisions, as described in Section 3. Stopping rules for the study are defined in Section 6.

## 8.7 Sample Size Determination

A total of 30 participants will be randomised: 24 to receive ALV-412 and 6 to receive placebo, in three cohorts of 10 participants each (8 ALV-412, 2 placebo per cohort, randomised 4:1).

The sample size is not based on a formal power calculation. It is consistent with the usual design of a multiple ascending dose study in healthy volunteers. With 24 participants receiving ALV-412, the design provides an 81% probability of observing at least one adverse event if the true incidence is 7%. No alpha level or power calculation in the conventional sense applies, as the primary endpoint is descriptive and no hypothesis test is performed.

---

## P5. IND CMC, section 2: DRUG PRODUCT

**Case:** `docgen-ind-cmc-clean`. BRX-208. A clean Phase 1 IND for 10 mg and 50 mg film-coated tablets: complete specifications, three conforming batches, 12-month stability supporting a 12-month shelf life. Method validation data and excipient lot numbers are left out on purpose.

### P5 — Writer A (2639 words)

## 2.1 Composition and Formulation

BRX-208 drug product is an immediate-release, white, round, film-coated tablet supplied in two strengths, 10 mg and 50 mg. The two strengths are compositionally proportional only in the active and the microcrystalline cellulose: the tablet core weight (186.0 mg) and the film coat (6.0 mg) are identical for both strengths, and the active ingredient is adjusted against the diluent (microcrystalline cellulose). Total tablet weight is 192.0 mg for each strength.

| Component | Function | Quality standard | 10 mg tablet (mg) | 50 mg tablet (mg) |
|---|---|---|---|---|
| BRX-208 (free base, Form A) | Active ingredient | In-house drug substance specification (see Section 1) | 10.0 | 50.0 |
| Microcrystalline cellulose | Diluent/binder (intragranular) | USP/NF | 104.0 | 64.0 |
| Lactose monohydrate | Diluent | USP/NF | 60.0 | 60.0 |
| Croscarmellose sodium | Disintegrant | USP/NF | 8.0 | 8.0 |
| Colloidal silicon dioxide | Glidant | USP/NF | 2.0 | 2.0 |
| Magnesium stearate | Lubricant | USP/NF | 2.0 | 2.0 |
| **Tablet core** | | | **186.0** | **186.0** |
| Opadry white film coat | Film coat (appearance, protection) | USP/NF components [SPONSOR TO SUPPLY: Opadry grade and qualitative composition of the coating system] | 6.0 | 6.0 |
| **Total tablet weight** | | | **192.0** | **192.0** |

Check of the core sums: 10.0 + 104.0 + 60.0 + 8.0 + 2.0 + 2.0 = 186.0 mg; 50.0 + 64.0 + 60.0 + 8.0 + 2.0 + 2.0 = 186.0 mg. Both agree with the stated core weight. Core plus coat: 186.0 + 6.0 = 192.0 mg.

Excipient selection rationale:

- **Microcrystalline cellulose and lactose monohydrate** provide compressibility and bulk for dry granulation by roller compaction. Both are compendial (USP/NF) and widely used in oral solid dosage forms. Lactose monohydrate is of animal-derived (bovine milk) origin; [SPONSOR TO SUPPLY: lactose supplier statement on source and transmissible spongiform encephalopathy (TSE) status].
- **Croscarmellose sodium** is the disintegrant, supporting rapid disintegration and dissolution of a compound whose solubility falls from 0.9 mg/mL at pH 1.2 to 0.05 mg/mL at pH 6.8 (see Section 2.2).
- **Colloidal silicon dioxide** improves powder flow in the final blend; **magnesium stearate** reduces die-wall friction during compression.
- No excipient is novel. All excipients are compendial (USP/NF), so no GRAS determination or novel excipient justification is needed. [SPONSOR TO SUPPLY: excipient suppliers, grades and certificates of analysis].
- Compatibility of each excipient with BRX-208 is addressed in Section 2.2.

## 2.2 Pharmaceutical Development

### 2.2.1 Biopharmaceutical Considerations and Target Product Profile

BRX-208 free base has pH-dependent aqueous solubility: 0.9 mg/mL at pH 1.2 and 0.05 mg/mL at pH 6.8. Oral bioavailability in rat (65%) and dog (72%) indicates good absorption in nonclinical species (see the Nonclinical Pharmacology and Pharmacokinetics sections).

The BCS class of BRX-208 has not been established because human permeability data are not supplied. Dose-solubility assessment of the highest strength (50 mg) is as follows:

- Dose number at pH 1.2 = dose / (250 mL × solubility) = 50 mg / (250 mL × 0.9 mg/mL) = 50 / 225 = 0.22 (below 1, so the 50 mg dose dissolves in 250 mL at pH 1.2).
- At pH 6.8 = 50 mg / (250 mL × 0.05 mg/mL) = 50 / 12.5 = 4.0 (above 1, so the 50 mg dose is not fully soluble in 250 mL at pH 6.8).

BRX-208 is therefore not highly soluble across the pH 1.2 to 6.8 range at the 50 mg strength. Because BCS classification also requires permeability data, [SPONSOR TO SUPPLY: BCS classification and supporting permeability data]. The practical formulation implication is that dissolution is expected to be pH-dependent, and the formulation uses a disintegrant and a dissolution method in 0.1 N HCl, where the drug is most soluble.

Target product profile for the clinical supply:

- Immediate-release oral tablet in two strengths (10 mg and 50 mg) to support dose escalation in the Phase 1 study.
- Dissolution of at least 80% (Q) at 30 minutes under the specified conditions.
- Chemical stability supporting the proposed shelf life at 25 C in the clinical container (Section 2.5; stability data in Section 5).

### 2.2.2 Formulation Development and Prototype Selection

The inputs describe the final composition and manufacturing route but do not report a prototype formulation program. [SPONSOR TO SUPPLY: prototype formulations evaluated, key formulation variables studied (for example, disintegrant level, diluent ratio, lubricant level, granulation approach), results, and the rationale for selecting the final formulation]. Selection of dry granulation by roller compaction is consistent with a moisture-sensitive or compaction-dependent API; whether moisture or compaction properties drove this choice is [SPONSOR TO SUPPLY: rationale for dry granulation over direct compression or wet granulation]. The drug substance is non-hygroscopic and exists as a single crystalline form (Form A, confirmed by XRPD in all batches); [SPONSOR TO SUPPLY: confirmation that no change in polymorphic form occurs during roller compaction, milling or compression, with XRPD data on drug product].

### 2.2.3 Compatibility Studies

No API-excipient compatibility study or container compatibility study is reported in the inputs. [SPONSOR TO SUPPLY: API-excipient compatibility results, including any interaction between BRX-208 and lactose monohydrate (reducing sugar) or magnesium stearate]. Observed degradation products at release (0.28% to 0.35%, largest unspecified 0.05% to 0.07%) and on stability are within specification (Section 2.4; Section 5). Container closure compatibility is addressed by the stability data on the clinical container (Section 5) and by the food-contact compliance of the resin (Section 2.5); [SPONSOR TO SUPPLY: extractables and leachables assessment, if any].

### 2.2.4 Manufacturing Process Development

The process is a conventional dry granulation route (Section 2.3). [SPONSOR TO SUPPLY: process development summary, including the basis for roller compaction settings, milling screen size and compression force ranges, and any process-related effects on dissolution or content uniformity].

## 2.3 Manufacturing Process Overview

### 2.3.1 Dosage Form, Scale and Site

| Item | Description |
|---|---|
| Dosage form | Immediate-release film-coated tablet, 10 mg and 50 mg |
| Batch size | 30,000 tablets per batch |
| Equivalent batch quantity | 30,000 × 192.0 mg = 5.76 kg total tablet weight (core 5.58 kg before coating) |
| Manufacturer | Contract manufacturer, under GMP |
| Manufacturing site | [SPONSOR TO SUPPLY: manufacturing site name and address, to be confirmed] |
| GMP compliance status | Manufactured under GMP at a contract manufacturer; [SPONSOR TO SUPPLY: current GMP compliance status of the site, including any FDA inspection history] |

Phase 1 investigational drug manufacture is expected to follow FDA guidance on current good manufacturing practice for Phase 1 investigational drugs [CITATION REQUIRES VERIFICATION: FDA guidance for industry, CGMP for Phase 1 Investigational Drugs, July 2008]; 21 CFR 210.2(c) exempts Phase 1 investigational drugs from the requirements of 21 CFR parts 210 and 211, and the sponsor remains responsible for quality under section 501(a)(2)(B) of the FD&C Act.

### 2.3.2 Process Flow

1. **Direct blending:** BRX-208 is blended with the intragranular excipients [SPONSOR TO SUPPLY: which excipients are intragranular and their quantities].
2. **Dry granulation:** roller compaction of the blend.
3. **Milling:** milling of the compacted ribbons to granules.
4. **Final blending:** granules blended with magnesium stearate [SPONSOR TO SUPPLY: whether colloidal silicon dioxide and croscarmellose sodium are added intragranularly or extragranularly].
5. **Compression:** compression into tablet cores of 186.0 mg.
6. **Film coating:** application of the Opadry white coating to a 6.0 mg coat weight per tablet.
7. **Packaging:** bottling with desiccant (Section 2.5).

### 2.3.3 Critical Process Parameters and In-Process Controls

The inputs identify the in-process controls (blend uniformity, tablet weight, hardness and disintegration) but give no acceptable ranges or critical process parameters.

| Step | Parameter or control | Range or acceptance |
|---|---|---|
| Blending | Blend time, speed; blend uniformity | [SPONSOR TO SUPPLY: ranges and blend uniformity acceptance criterion] |
| Roller compaction | Roll pressure, roll speed, feed screw speed | [SPONSOR TO SUPPLY: ranges] |
| Milling | Screen size, mill speed | [SPONSOR TO SUPPLY: ranges] |
| Final blending | Blend time with magnesium stearate | [SPONSOR TO SUPPLY: range] |
| Compression | Compression force; tablet weight; hardness; disintegration | [SPONSOR TO SUPPLY: ranges] |
| Film coating | Inlet and bed temperature, spray rate, coat weight gain | [SPONSOR TO SUPPLY: ranges] |

[SPONSOR TO SUPPLY: equipment classification and types for each unit operation (blender, roller compactor, mill, tablet press, coating pan)].

## 2.4 Drug Product Specifications

The drug product specification below is as supplied. Batch results are the three clinical batches, all of which met specification and are released for clinical use.

| Test | Method | Acceptance criterion | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) |
|---|---|---|---|---|---|
| Appearance | Visual | White, round, film-coated tablet | [SPONSOR TO SUPPLY: batch result] | [SPONSOR TO SUPPLY: batch result] | [SPONSOR TO SUPPLY: batch result] |
| Identification | HPLC retention time; UV spectrum | Conforms to reference | [SPONSOR TO SUPPLY: batch result] | [SPONSOR TO SUPPLY: batch result] | [SPONSOR TO SUPPLY: batch result] |
| Assay | HPLC | 95.0% to 105.0% of label claim | 99.6% | 100.4% | 99.1% |
| Total degradation products | HPLC | NMT 1.0% | 0.32% | 0.28% | 0.35% |
| Any unspecified degradation product | HPLC | NMT 0.10% | 0.06% (largest) | 0.05% (largest) | 0.07% (largest) |
| Content uniformity | USP <905> | Acceptance value (AV) NMT 15.0 | 3.1 | 2.7 | 3.6 |
| Dissolution | USP apparatus 2, 50 rpm, 900 mL 0.1 N HCl | Q = 80% at 30 minutes | 93% | 95% | 91% |
| Water | Karl Fischer (KF) | NMT 3.0% | 1.4% | 1.2% | 1.6% |
| Microbial limits | USP <1111> | Per USP <1111> | Complies | Complies | Complies |

All reported results are within the acceptance criteria.

Points requiring sponsor action or attention:

- **Specified degradation products:** the specification lists total degradation products and a limit for any unspecified degradation product only. [SPONSOR TO SUPPLY: identity of any specified degradation products and their limits, and the qualification basis for the 1.0% total limit].
- **Degradation product limits and ICH Q3B(R2):** the 0.10% unspecified limit is at or below the ICH Q3B(R2) identification threshold for a maximum daily dose of 50 mg or less (0.2% or 3 mg total daily intake, whichever is lower), so the limit is not looser than the guideline. The maximum daily dose in the Phase 1 study is [SPONSOR TO SUPPLY: maximum daily dose], which determines the applicable thresholds. [CITATION REQUIRES VERIFICATION: ICH Q3B(R2), Impurities in New Drug Products].
- **Microbial limits:** the supplied method reference is USP <1111> (Microbiological Examination of Nonsterile Products: Acceptance Criteria), which sets acceptance criteria. The test methods are in USP <61> and <62>. [SPONSOR TO SUPPLY: confirmation that testing was performed per USP <61>/<62> and the numerical limits applied].
- **Dissolution discriminating power:** [SPONSOR TO SUPPLY: justification of the dissolution method, including the choice of 0.1 N HCl medium and evidence of discriminating power]. Because solubility at pH 6.8 is 0.05 mg/mL, dissolution in 0.1 N HCl alone may not reflect behavior at higher pH; additional media are not part of the current specification.
- **Identification:** the identification method is stated in the inputs (HPLC retention time and UV spectrum); the typical-spectrum and system-suitability criteria are [SPONSOR TO SUPPLY: method details].
- **Weight variation:** not included in the supplied specification. Tablet weight is controlled in process (Section 2.3.3); content uniformity per USP <905> is the controlling test. No separate weight variation test is proposed unless the sponsor requires one.
- **Analytical method validation:** [SPONSOR TO SUPPLY: analytical method validation status for the HPLC assay and degradation product method and the dissolution method, appropriate to Phase 1 (21 CFR 312.23(a)(7))].

Justification of acceptance criteria: the 95.0% to 105.0% assay range and the content uniformity criterion follow standard expectations for an immediate-release tablet, and observed batch results sit well inside them. The criteria are set on three batches only; they are not yet supported by a larger batch history, which is appropriate for a Phase 1 IND and will be reviewed as manufacturing experience accumulates. The batches used to set criteria also include the stability results in Section 5.

Drug substance batch DS-2101 was used for the clinical drug product; its quality is addressed in Section 1.

## 2.5 Container-Closure System

### 2.5.1 Primary Packaging

| Component | Description |
|---|---|
| Container | White high-density polyethylene (HDPE) bottle, 60 mL |
| Closure | Child-resistant polypropylene cap |
| Liner | Induction-sealed liner [SPONSOR TO SUPPLY: liner material and construction] |
| Desiccant | 1 g silica gel desiccant canister |
| Fill | 30 tablets per bottle |

Regulatory status of materials: the bottle and cap resins comply with 21 CFR 174-186 food-contact requirements. This statement alone does not establish suitability for a drug product container; the sponsor should provide [SPONSOR TO SUPPLY: supplier certificates, USP <661> (Plastic Packaging Systems) and USP <671> conformance for the bottle and cap, and the liner and desiccant material specifications]. [SPONSOR TO SUPPLY: extractables and leachables assessment, or a justification for its omission at Phase 1].

Suitability: the stability studies (Section 5) were conducted in the clinical container with desiccant. Water content at release (1.2% to 1.6%) and on stability supports the choice of a moisture-protective closure for a tablet with a 3.0% water limit.

### 2.5.2 Container Closure Integrity

[SPONSOR TO SUPPLY: container closure integrity or seal verification method (for example, induction seal torque and seal integrity checks) and acceptance criteria]. No container closure integrity testing is reported in the inputs.

### 2.5.3 Child-Resistant Closure and Labeling

The cap is child-resistant. [SPONSOR TO SUPPLY: evidence of compliance with the Poison Prevention Packaging Act (PPPA) and 16 CFR 1700.20 testing for the closure, or the sponsor's position on its applicability to an investigational product dispensed under clinical supervision].

Investigational product label content, as supplied:

- Statement: "Caution: New Drug - Limited by Federal (or United States) law to investigational use" (21 CFR 312.6(a)).
- Protocol number
- Product name and strength
- Lot number
- Storage condition [SPONSOR TO SUPPLY: storage temperature and statement]
- Sponsor name and address [SPONSOR TO SUPPLY: sponsor name and address]

The label must not bear any statement that the drug is safe or effective for the purposes under investigation (21 CFR 312.6(b)).

### 2.5.4 Secondary Packaging

[SPONSOR TO SUPPLY: secondary packaging (for example, carton) and shipping configuration, if any]. No secondary packaging is described in the inputs.

### 2.5.5 Shelf Life and Environmental Considerations

Proposed shelf life: 12 months at 25 C. Supporting data: long-term 25 C / 60% RH results are available at 0, 3, 6, 9 and 12 months for all three batches, all within specification, with 12-month assay of 99.2%, 99.9% and 98.8% and total degradation products of 0.41%, 0.36% and 0.44%. Accelerated data at 40 C / 75% RH to 6 months show no significant change. The 12-month proposal does not extrapolate beyond the long-term data and is consistent with ICH Q1E limits (see Section 5 for the full stability data). Trending: total degradation products rose from release values (0.28% to 0.35%) to 0.36% to 0.44% at 12 months, remaining well below the 1.0% limit.

Storage statement for the label: [SPONSOR TO SUPPLY: storage temperature and any protect-from-moisture or protect-from-light statement; the stability data support 25 C].

The categorical exclusion from an environmental assessment claimed for this IND is addressed in the administrative sections of the application. For an IND, 21 CFR 25.31(e) provides a categorical exclusion; [SPONSOR TO SUPPLY: confirmation of the claim and the statement that no extraordinary circumstances exist].

### P5 — Writer B (1886 words)

## 2.1 Composition and Formulation

BRX-208 is formulated as immediate-release film-coated tablets in two strengths: 10 mg and 50 mg. The formulation is a direct-compression tablet with dry granulation by roller compaction, designed to provide rapid dissolution in the upper gastrointestinal tract where the drug is highly soluble.

**Table 2.1-1: Formulation Composition per Tablet**

| Excipient | Function | 10 mg tablet (mg) | 50 mg tablet (mg) | Compendial reference |
|---|---|---|---|---|
| BRX-208 (free base) | Active ingredient | 10.0 | 50.0 | — |
| Microcrystalline cellulose | Diluent / dry binder | 104.0 | 64.0 | USP/NF |
| Lactose monohydrate | Diluent / carrier | 60.0 | 60.0 | USP/NF |
| Croscarmellose sodium | Superdisintegrant | 8.0 | 8.0 | USP/NF |
| Colloidal silicon dioxide | Glidant / anti-adherent | 2.0 | 2.0 | USP/NF |
| Magnesium stearate | Lubricant | 2.0 | 2.0 | USP/NF |
| Tablet core total | — | 186.0 | 186.0 | — |
| Opadry white (film coating) | Film coat (color and protection) | 6.0 | 6.0 | — |

All excipients are listed in the United States Pharmacopeia–National Formulary (USP/NF). The film coating system (Opadry white) is a commercial aqueous film coating; [SPONSOR TO SUPPLY: full composition of the Opadry white film coating system].

**Excipient selection rationale.** Microcrystalline cellulose and lactose monohydrate serve as diluents and provide the bulk and compressibility required for direct compression. The higher proportion of microcrystalline cellulose in the 10 mg tablet compensates for the lower API mass to maintain a consistent tablet core weight of 186 mg across both strengths. Croscarmellose sodium is selected as the superdisintegrant to ensure rapid disintegration and dissolution, consistent with the immediate-release target. Colloidal silicon dioxide improves flow and reduces adhesion during roller compaction and compression. Magnesium stearate at 1.0% of tablet core weight provides adequate lubrication without compromising wetting or dissolution. The film coating provides a uniform white appearance, protects the tablet from mechanical abrasion, and facilitates handling.

## 2.2 Pharmaceutical Development

### 2.2.1 Biopharmaceutical Classification and Formulation Strategy

BRX-208 is a weak base (free base form). Aqueous solubility is 0.9 mg/mL at pH 1.2 and 0.05 mg/mL at pH 6.8.

**BCS solubility assessment (highest dose, 50 mg, in 250 mL aqueous buffer):**

- pH 1.2: 0.9 mg/mL × 250 mL = 225 mg; 50 mg < 225 mg → soluble
- pH 6.8: 0.05 mg/mL × 250 mL = 12.5 mg; 50 mg > 12.5 mg → not soluble

BRX-208 is not highly soluble at intestinal pH and is therefore classified as poorly soluble for BCS purposes. Permeability classification is pending; animal oral bioavailability (65% in rat, 72% in dog) is suggestive of moderate-to-high permeability but is not definitive for BCS classification. [SPONSOR TO SUPPLY: in vitro permeability data (e.g., Caco-2 or PAMPA) or human bioavailability data to confirm BCS classification].

**Formulation implications.** Because the drug is highly soluble in gastric pH and poorly soluble at intestinal pH, the formulation is designed to achieve rapid disintegration and dissolution in the stomach. The immediate-release tablet with croscarmellose sodium as the superdisintegrant and dissolution testing in 0.1 N HCl reflects this strategy.

### 2.2.2 Target Product Profile

The target product profile for BRX-208 immediate-release film-coated tablets is:

- White, round, film-coated tablet
- Immediate release with ≥ 80% dissolved at 30 minutes in 0.1 N HCl
- Stable for 12 months at 25 °C / 60% RH in the commercial container
- Suitable for oral administration in healthy volunteers and patients with moderate to severe plaque psoriasis

### 2.2.3 Key Formulation Variables and Optimization

The following key formulation variables were studied during formulation development:

| Variable | Range studied | Rationale |
|---|---|---|
| Croscarmellose sodium level | [SPONSOR TO SUPPLY: range studied] | Disintegration and dissolution rate |
| Roller compaction pressure | [SPONSOR TO SUPPLY: range studied] | Granule density and tablet hardness |
| Milling screen size | [SPONSOR TO SUPPLY: range studied] | Granule particle size and flow |
| Magnesium stearate level | [SPONSOR TO SUPPLY: range studied] | Lubrication vs. dissolution impact |
| Compression force | [SPONSOR TO SUPPLY: range studied] | Tablet hardness and friability |

[SPONSOR TO SUPPLY: formulation development data including design-of-experiment or screening results, and the rationale for the selected formulation].

### 2.2.4 Compatibility Studies

API–excipient compatibility (DSC, FTIR, or equivalent) and API–container compatibility studies will be performed or are in progress. [SPONSOR TO SUPPLY: results of API–excipient compatibility studies and API–container compatibility studies].

### 2.2.5 Prototype Formulations and Selection Rationale

[SPONSOR TO SUPPLY: description of prototype formulations evaluated (e.g., direct compression without roller compaction, wet granulation, capsule) and the rationale for selecting the current dry-granulation tablet formulation].

## 2.3 Manufacturing Process Overview

### 2.3.1 Dosage Form and Process Description

The dosage form is an immediate-release film-coated tablet. The manufacturing process consists of the following steps:

1. **Weighing and blending:** BRX-208 is weighed and blended with microcrystalline cellulose, lactose monohydrate, croscarmellose sodium, and colloidal silicon dioxide in a high-shear or conical blender.
2. **Dry granulation (roller compaction):** The blend is compressed between rollers to form a compact (ribbon), which is then milled to the target granule size.
3. **Final blending:** Milled granules are blended with magnesium stearate in a low-shear blender.
4. **Compression:** The final blend is compressed on a rotary tablet press to form uncoated tablets.
5. **Film coating:** Uncoated tablets are coated with Opadry white aqueous film coating in a fluidized-bed or pan coater.
6. **Packaging:** Coated tablets are packed into HDPE bottles with desiccant and child-resistant cap.

### 2.3.2 Critical Process Parameters and In-Process Controls

| Operation | Critical process parameter(s) | In-process control | Acceptance range |
|---|---|---|---|
| Blending | Blend time, speed | Blend uniformity (content uniformity of blend) | [SPONSOR TO SUPPLY: acceptance criteria] |
| Roller compaction | Roll pressure, roll gap | Granule particle size, ribbon density | [SPONSOR TO SUPPLY: acceptance criteria] |
| Milling | Screen size, mill speed | Granule particle size distribution | [SPONSOR TO SUPPLY: acceptance criteria] |
| Final blending | Blend time, speed | — | [SPONSOR TO SUPPLY: acceptance criteria] |
| Compression | Compression force, turret speed | Tablet weight, hardness, disintegration, friability | Weight: ± [SPONSOR TO SUPPLY: %]; Hardness: [SPONSOR TO SUPPLY: range]; Disintegration: NMT [SPONSOR TO SUPPLY: minutes] |
| Film coating | Inlet air temperature, spray rate, coating time | Coating weight gain, appearance | Weight gain: [SPONSOR TO SUPPLY: range] |

### 2.3.3 Batch Size and Scale

Batch size is 30,000 tablets per batch for each strength. The process is at clinical scale; [SPONSOR TO SUPPLY: confirmation of scale-up plan for commercial manufacturing].

### 2.3.4 Manufacturing Site and GMP Status

The drug product is manufactured at a contract manufacturer operating under current good manufacturing practice (cGMP). [SPONSOR TO SUPPLY: name, address, and most recent FDA inspection status (e.g., EIR date and observations) of the manufacturing site].

## 2.4 Drug Product Specifications

**Table 2.4-1: Drug Product Specifications**

| Test | Method | Acceptance criterion |
|---|---|---|
| Appearance | Visual | White, round, film-coated tablet |
| Identification | HPLC (retention time) and UV spectrum | Match reference standard |
| Assay | HPLC | 95.0% to 105.0% of label claim |
| Total degradation products | HPLC | NMT 1.0% |
| Any single unspecified degradation product | HPLC | NMT 0.10% |
| Content uniformity | USP <905> | Acceptance value (AV) NMT 15.0 |
| Dissolution | USP Apparatus 2, 50 rpm, 900 mL 0.1 N HCl, 37 °C | NLT 80% (Q) at 30 minutes |
| Water content | Karl Fischer (USP <921>) | NMT 3.0% |
| Microbial limits | USP <1111> | Complies with USP <1111> for non-sterile oral solid dosage forms |

**Acceptance criteria justification.**

- **Assay (95.0%–105.0%):** Consistent with the ICH Q2(R1) validated HPLC method and standard practice for oral solid dosage forms.
- **Total degradation products (NMT 1.0%):** Set at twice the threshold for a new drug product per ICH Q3B(R2), reflecting the early stage of the product lifecycle; will be reviewed as stability data mature.
- **Any single unspecified degradation product (NMT 0.10%):** Aligned with the drug substance impurity threshold and consistent with ICH Q3B(R2) reporting threshold.
- **Content uniformity (AV NMT 15.0):** Per USP <905> for a new product; the 10 mg strength is a low-dose tablet, and AV 15.0 is the standard acceptance value for a new drug product before a tighter criterion is established.
- **Dissolution (Q = 80% at 30 minutes):** Reflects the immediate-release target and the high solubility of BRX-208 at gastric pH; the medium (0.1 N HCl) simulates the stomach where the drug is most soluble.
- **Water content (NMT 3.0%):** Accounts for the non-hygroscopic nature of the API and the moisture content of the excipients; set well above the drug substance water limit (NMT 0.5%) to accommodate excipient moisture.
- **Microbial limits:** Per USP <1111> for non-sterile oral solid dosage forms.

**Table 2.4-2: Batch Analysis Results**

| Test | Batch DP-301 (10 mg) | Batch DP-302 (50 mg) | Batch DP-303 (50 mg) |
|---|---|---|---|
| Assay (%) | 99.6 | 100.4 | 99.1 |
| Total degradation products (%) | 0.32 | 0.28 | 0.35 |
| Largest unspecified degradation product (%) | 0.06 | 0.05 | 0.07 |
| Content uniformity (AV) | 3.1 | 2.7 | 3.6 |
| Dissolution at 30 min (%) | 93 | 95 | 91 |
| Water content (%) | 1.4 | 1.2 | 1.6 |
| Microbial limits | Complies | Complies | Complies |

All three batches meet all acceptance criteria and are released for clinical use.

## 2.5 Container-Closure System

### 2.5.1 Primary Packaging

The primary container is a white high-density polyethylene (HDPE) bottle, 60 mL capacity, holding 30 tablets per bottle. The bottle is fitted with a child-resistant polypropylene cap and an induction-sealed liner (aluminum laminate). A 1 g silica gel desiccant canister is included in each bottle to maintain low relative humidity and protect the tablet from moisture.

**Material of construction and regulatory status:**

| Component | Material | Regulatory status |
|---|---|---|
| Bottle | HDPE | Complies with 21 CFR 174–186 (food-contact resins) |
| Cap | Polypropylene | Complies with 21 CFR 174–186 |
| Liner | Aluminum laminate (induction seal) | [SPONSOR TO SUPPLY: food-contact regulatory status of liner material] |
| Desiccant canister | [SPONSOR TO SUPPLY: canister material] | [SPONSOR TO SUPPLY: food-contact or GRAS status of desiccant] |

### 2.5.2 Container-Closure Integrity

[PROPOSED – confirm: dye ingress testing for container-closure integrity, with acceptance criterion of no visible dye penetration through the liner or cap seal]. [SPONSOR TO SUPPLY: container-closure integrity test method, frequency, and acceptance criteria].

### 2.5.3 Labeling

The investigational product label includes the following elements:

- "Caution: New Drug – Limited by Federal (or United States) law to investigational use"
- Protocol number
- Product name and strength (BRX-208 10 mg or 50 mg)
- Lot number
- Storage condition
- Sponsor name and address

The child-resistant cap complies with the Poison Prevention Packaging Act (15 U.S.C. 1461 et seq.) and 16 CFR 1700.

### 2.5.4 Secondary Packaging

[SPONSOR TO SUPPLY: description of secondary packaging (e.g., carton material, quantity per carton, shipping container) if applicable].

---

## P6. IND CMC, section 5: STABILITY

**Case:** `docgen-ind-cmc-clean`. BRX-208. A clean Phase 1 IND for 10 mg and 50 mg film-coated tablets: complete specifications, three conforming batches, 12-month stability supporting a 12-month shelf life. Method validation data and excipient lot numbers are left out on purpose.

### P6 — Writer A (947 words)

## 5.1 Stability Study Design — Drug Substance

Stability studies on the drug substance (BRX-208 free base) are being conducted in accordance with ICH Q1A(R2) and ICH Q1B.

**Long-term study.** The drug substance is stored at 25 °C / 60% RH in [PROPOSED – confirm: glass vial with PTFE-lined screw cap] under the proposed storage conditions. The study target is 36 months. Testing intervals are 0, 3, 6, 9, 12, 18, 24, and 36 months.

**Intermediate study.** The drug substance is stored at 30 °C / 65% RH in the same container-closure system. Testing intervals are 0, 6, 12, 18, 24, and 36 months. This condition is included to provide additional data supporting the proposed retest period.

**Accelerated study.** The drug substance is stored at 40 °C / 75% RH. Testing intervals are 0, 3, and 6 months.

**Stress testing.** Forced degradation studies per ICH Q1B are being performed to characterise the degradation pathway and to support the stability-indicating capability of the analytical methods (Section 4). Stress conditions include heat, humidity, acid hydrolysis, base hydrolysis, oxidation, and photolysis. [SPONSOR TO SUPPLY: drug substance stress testing results per ICH Q1B]

**Analytical methods.** The stability-indicating methods described in Section 4 are applied at each time point. Parameters tested include appearance, identity (IR and HPLC retention time), assay, total impurities, individual impurities, residual solvent (ethanol), water content (Karl Fischer), and polymorphic form (X-ray powder diffraction).

## 5.2 Drug Substance Stability Results

[SPONSOR TO SUPPLY: drug substance stability data supporting the 24-month retest period at 25 °C, including tabulated results for assay, impurities, water content, and polymorphic form at each time point]

The proposed retest period for BRX-208 free base is 24 months at 25 °C. [SPONSOR TO SUPPLY: degradation pathway characterisation and, if established, Arrhenius kinetic parameters for BRX-208]

## 5.3 Stability Study Design — Drug Product

Stability studies on the drug product (10 mg and 50 mg immediate-release film-coated tablets) are being conducted in accordance with ICH Q1A(R2).

**Long-term study.** Batches are stored at 25 °C / 60% RH in the proposed commercial container-closure system: white high-density polyethylene (HDPE) bottle (60 mL) with a child-resistant polypropylene cap, induction-sealed liner, 30 tablets per bottle, and a 1 g silica gel desiccant canister. Testing intervals are 0, 3, 6, 9, 12, 18, 24, and 36 months.

**Accelerated study.** Batches are stored at 40 °C / 75% RH in the same container-closure system. Testing intervals are 0, 3, and 6 months.

**Analytical methods.** The stability-indicating methods described in Section 4 are applied at each time point. Parameters tested include appearance, identity, assay, total degradation products, individual degradation products, content uniformity, dissolution, water content (Karl Fischer), and microbial limits (USP 〈1111〉).

## 5.4 Drug Product Stability Results

Batches DP-301 (10 mg), DP-302 (50 mg), and DP-303 (50 mg) are in ongoing stability studies in the clinical container-closure system. Twelve months of long-term data and six months of accelerated data are available at the time of IND filing. All parameters met specification at every time point under both conditions.

**Long-term (25 °C / 60% RH) — 12-month results**

| Parameter | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) | Specification |
|---|---|---|---|---|
| Assay (%) | 99.2 | 99.9 | 98.8 | 95.0–105.0 |
| Total degradation products (%) | 0.41 | 0.36 | 0.44 | NMT 1.0 |
| Dissolution at 30 min (%) | 92 | 94 | 90 | NLT 80 |

All other parameters (appearance, identity, individual degradation products, content uniformity, water content, microbial limits) met specification at 0, 3, 6, 9, and 12 months.

**Accelerated (40 °C / 75% RH) — 6-month results**

| Parameter | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) | Specification |
|---|---|---|---|---|
| Assay (%) | 98.6 | 99.3 | 98.2 | 95.0–105.0 |
| Total degradation products (%) | 0.55 | 0.49 | 0.58 | NMT 1.0 |

No significant change was observed under accelerated conditions at 6 months. All other parameters met specification at 0, 3, and 6 months.

**Batch-to-batch comparison.** The three batches show consistent stability profiles. Assay values at 12 months range from 98.8% to 99.9%, and total degradation products range from 0.36% to 0.44%, indicating uniform degradation behaviour across batches and strengths.

**Photostability.** A photostability study per ICH Q1B (option 2, non-photostable classification) was conducted on batch DP-302. No significant change was observed after exposure to the International Commission on Illumination (CIE) D65 daylight and tungsten (A) light sources.

**Container-closure integrity.** [SPONSOR TO SUPPLY: container-closure integrity data for the HDPE bottle with induction-sealed liner]

## 5.5 Proposed Storage Conditions and Shelf-Life

**Proposed storage condition.** Store at controlled room temperature (20–25 °C; excursions permitted 15–30 °C) in the original container. [PROPOSED – confirm: label language "Store at controlled room temperature 20–25 °C (68–77 °F); excursions permitted to 15–30 °C (59–86 °F)"]

**Proposed shelf life (drug product).** 12 months at 25 °C / 60% RH. This assignment is supported by 12 months of long-term stability data in which all parameters remained within specification, and by 6 months of accelerated data showing no significant change. The product remains within specification throughout the proposed shelf life with adequate margin to the specification limits (assay within 98.8–99.9% versus a 95.0–105.0% range; total degradation products within 0.36–0.44% versus a NMT 1.0% limit).

**Proposed retest period (drug substance).** 24 months at 25 °C. [SPONSOR TO SUPPLY: supporting stability data]

**Ongoing stability commitment.** Long-term and accelerated stability studies will continue to 36 months. Results will be reported in annual reports to the FDA. Out-of-trend or out-of-specification results will be reported to the FDA within [PROPOSED – confirm: 15 business days] of identification, with a root-cause investigation and risk assessment.

### P6 — Writer B (2185 words)

## 5.1 Stability Study Design — Drug Substance

The drug substance stability program follows ICH Q1A(R2) and the FDA guidance on content and format of INDs for Phase 1 studies. The study design is summarized below.

| Study | Condition | Duration | Status |
|---|---|---|---|
| Long-term | 25°C ± 2°C / 60% ± 5% RH | 36-month target | [SPONSOR TO SUPPLY: study start date and months completed] |
| Intermediate | 30°C ± 2°C / 65% ± 5% RH | 12 months | Only if significant change occurs at accelerated condition |
| Accelerated | 40°C ± 2°C / 75% ± 5% RH | 6 months | [SPONSOR TO SUPPLY: study start date and months completed] |
| Stress testing | Heat, humidity, acid and base hydrolysis, oxidation, photolysis (ICH Q1B) | Per protocol | [SPONSOR TO SUPPLY: confirmation that stress testing was performed and results] |

Testing intervals for the long-term study are 0, 3, 6, 9, 12, 18, 24 and 36 months; the accelerated study is tested at 0, 3 and 6 months. The retest period of 24 months at 25°C is the retest period stated in the study parameters. The attributes tested are those in the drug substance specification (Section 1): appearance, identity, assay, total and unspecified impurities, residual ethanol, water by Karl Fischer titration (KF), and polymorphic form by X-ray powder diffraction (XRPD). Impurities and degradants are determined by the stability-indicating high-performance liquid chromatography (HPLC) method. Method details and validation status are in Section 4 and are not repeated here.

The lots placed on stability, the batch sizes, and the container closure used for the drug substance are not given in the inputs. [SPONSOR TO SUPPLY: drug substance batches on stability, batch sizes, and drug substance packaging configuration]. Drug substance batch DS-2101 is the lot used for the clinical drug product, and batch DS-2003 supported the GLP toxicology studies (Section 1).

## 5.2 Drug Substance Stability Results

No drug substance stability results are reported in the inputs. [SPONSOR TO SUPPLY: stability data: N months available at IND filing]. The table below is the format for reporting; every value is to be completed by the sponsor from the stability records.

| Test | Specification | Batch | 0 mo | 3 mo | 6 mo | 9 mo | 12 mo |
|---|---|---|---|---|---|---|---|
| Appearance | White to off-white powder | [SPONSOR TO SUPPLY] | | | | | |
| Assay (HPLC), anhydrous basis | 98.0% to 102.0% | [SPONSOR TO SUPPLY] | | | | | |
| Specified impurities/degradants | [SPONSOR TO SUPPLY: specified impurities and limits] | [SPONSOR TO SUPPLY] | | | | | |
| Any unspecified impurity | NMT 0.10% | [SPONSOR TO SUPPLY] | | | | | |
| Total impurities | NMT 0.50% | [SPONSOR TO SUPPLY] | | | | | |
| Water (KF) | NMT 0.5% | [SPONSOR TO SUPPLY] | | | | | |
| Polymorphic form (XRPD) | Form A | [SPONSOR TO SUPPLY] | | | | | |

The only drug substance data in the inputs are release results. Batch DS-2101 had assay 99.7%, total impurities 0.18%, water 0.2% and Form A at release. Batch DS-2003 had assay 99.5%, total impurities 0.21% and Form A at release. These are time-zero values, not evidence of stability.

Degradation rate, degradation pathway characterization, and Arrhenius kinetics are not reported in the inputs. [SPONSOR TO SUPPLY: degradation pathway characterization and any Arrhenius kinetic analysis, or confirmation that none was performed]. Conclusions on stability under each storage condition cannot be drawn until the data are supplied.

The drug substance is described as non-hygroscopic with a single crystalline form (Form A) confirmed by XRPD in all batches. These are release observations. Form stability under long-term, accelerated and stress conditions is to be confirmed by XRPD at each stability time point.

The proposed 24-month retest period at 25°C is not supported by any stability data in the inputs. See the input issue in Section 5.5.

## 5.3 Stability Study Design — Drug Product

The drug product is an immediate-release, film-coated tablet in 10 mg and 50 mg strengths, intended for storage at room temperature. The design follows ICH Q1A(R2).

| Study | Condition | Time points (months) | Batches |
|---|---|---|---|
| Long-term | 25°C / 60% RH | 0, 3, 6, 9, 12, then 18, 24, 36 | DP-301, DP-302, DP-303 |
| Accelerated | 40°C / 75% RH | 0, 3, 6 | DP-301, DP-302, DP-303 |
| Photostability | ICH Q1B, option 2 | Single exposure | DP-302 |

The batches were stored in the clinical container closure: a white high-density polyethylene (HDPE) bottle (60 mL) with a child-resistant polypropylene cap, an induction-sealed liner, 30 tablets per bottle, and a 1 g silica gel desiccant canister. Bottle and cap resin comply with 21 CFR 174-186. Batch DP-301 is the 10 mg strength, and batches DP-302 and DP-303 are the 50 mg strength. The studies continue to 36 months.

Both strengths have the same core weight and the same excipients (Section 2), and the 10 mg strength is represented by one batch. [SPONSOR TO SUPPLY: rationale for bracketing or matrixing across strengths, if claimed]. The storage orientation of the bottles (upright or inverted) is not given. [PROPOSED – confirm: bottles stored upright and inverted at each condition].

The attributes tested are those of the drug product specification (Section 2): appearance, identity, assay, total and unspecified degradation products, content uniformity, dissolution (Q = 80% at 30 minutes, USP apparatus 2, 50 rpm, 900 mL 0.1 N HCl), water by KF, and microbial limits per USP <1111>. At stability time points, appearance, assay, degradation products, dissolution and water are measured. Content uniformity is controlled at release, and microbial limits are tested at selected time points. [PROPOSED – confirm: microbial limits tested at 0 and 12 months and at each subsequent annual interval]. The stability-indicating HPLC method for assay and degradation products is described in Section 4.

## 5.4 Drug Product Stability Results

Stability data available at the time of filing are 12 months of long-term data (0, 3, 6, 9 and 12 months at 25°C / 60% RH) and 6 months of accelerated data (0, 3 and 6 months at 40°C / 75% RH) for batches DP-301, DP-302 and DP-303. The studies continue to 36 months. The values reported in the inputs are tabulated below. Results at intermediate time points (3, 6 and 9 months) and results for other attributes are not given in the inputs.

| Condition and time | Test | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) |
|---|---|---|---|---|
| Release (0 mo) | Assay | 99.6% | 100.4% | 99.1% |
| Release (0 mo) | Total degradation products | 0.32% | 0.28% | 0.35% |
| Release (0 mo) | Dissolution at 30 min | 93% | 95% | 91% |
| Release (0 mo) | Water (KF) | 1.4% | 1.2% | 1.6% |
| 25°C / 60% RH, 12 mo | Assay | 99.2% | 99.9% | 98.8% |
| 25°C / 60% RH, 12 mo | Total degradation products | 0.41% | 0.36% | 0.44% |
| 25°C / 60% RH, 12 mo | Dissolution at 30 min | 92% | 94% | 90% |
| 40°C / 75% RH, 6 mo | Assay | 98.6% | 99.3% | 98.2% |
| 40°C / 75% RH, 6 mo | Total degradation products | 0.55% | 0.49% | 0.58% |

[SPONSOR TO SUPPLY: complete tabulated results for appearance, assay, specified and unspecified degradation products, dissolution, water and microbial limits at every time point and condition, with the individual largest unspecified degradation product]. All long-term results are reported as within specification, and the accelerated results show no significant change as defined in ICH Q1A(R2). The 6-month accelerated values are within specification (assay 95.0% to 105.0%; total degradation products NMT 1.0%). The intermediate condition (30°C / 65% RH) is therefore not triggered.

Comparison across batches. Over 12 months at 25°C, assay changed by −0.4%, −0.5% and −0.3% (DP-301, DP-302, DP-303, from release values), total degradation products increased by 0.09%, 0.08% and 0.09%, and dissolution changed by −1%, −1% and −1%. The three batches behave similarly. The 12-month trend is small relative to the specification limits. [SPONSOR TO SUPPLY: regression or trend analysis supporting this comparison, if performed].

Water content. Water results at stability time points are not given in the inputs. [SPONSOR TO SUPPLY: water (KF) results at each stability time point]. The tablet contains lactose monohydrate and microcrystalline cellulose, and the container includes a 1 g silica gel desiccant canister.

Photostability. A photostability study per ICH Q1B, option 2, was performed on batch DP-302, and no significant change was reported. [SPONSOR TO SUPPLY: photostability results for the exposed and dark-control samples, and whether the study covered the tablets outside the bottle, in the bottle, or both]. The need for a light-protection statement on the label depends on these results.

Container-closure integrity. No container-closure integrity data are given in the inputs. [SPONSOR TO SUPPLY: container-closure integrity data or the justification for relying on the induction seal, cap torque and stability results]. Bottle and cap resin compliance with 21 CFR 174-186 is stated in the inputs; extractables and leachables data are not given. [SPONSOR TO SUPPLY: extractables and leachables assessment, or confirmation that none was performed].

## 5.5 Proposed Storage Conditions and Shelf-Life

### 5.5.1 Drug Product

Proposed storage for clinical supplies: [PROPOSED – confirm: store at controlled room temperature, 20°C to 25°C (68°F to 77°F), with excursions permitted between 15°C and 30°C (59°F and 86°F), in the original container with the cap tightly closed]. The tablets are stored with the desiccant canister, which should remain in the bottle.

Proposed shelf life: 12 months at 25°C / 60% RH, as supplied in the input. The proposal is consistent with the data available. Three batches (one 10 mg, two 50 mg) have complete 12-month long-term data, all within specification, with small changes in assay, degradation products and dissolution, and the accelerated data show no significant change at 6 months. Under ICH Q1E, extrapolation beyond the long-term data is limited to twice the period covered and no more than 12 months beyond it, and less where significant change is seen; the proposal does not extrapolate, so it is within this limit. Statistical analysis (regression with 95% one-sided confidence limits for assay and degradation products) has not been supplied. [SPONSOR TO SUPPLY: statistical evaluation per ICH Q1E, or confirmation that the shelf life is assigned from real-time data without extrapolation]. The shelf life may be extended by amendment as the 18-, 24- and 36-month data become available.

The drug product label states the storage condition (Section 2). The storage statement on the label should match the condition above once confirmed.

### 5.5.2 Drug Substance

The inputs propose a retest period of 24 months at 25°C. [INPUT ISSUE REQUIRES SPONSOR DECISION: a 24-month retest period at 25°C for the drug substance, with no drug substance stability data in the inputs (only release results for DS-2101 and DS-2003); a retest period must be supported by real-time stability data, and ICH Q1E limits extrapolation to twice the period covered and no more than 12 months beyond it; propose assigning a retest period only to the extent of the drug substance stability data that the sponsor supplies (for example, a period not exceeding the months of long-term data available plus the extrapolation permitted by ICH Q1E), and state it as provisional until those data are filed]. Until the sponsor supplies the data, no retest period is adopted in this section. The drug product shelf life above is not affected by this decision, since the drug product batches were made from drug substance batch DS-2101 and have their own 12-month data.

### 5.5.3 Ongoing Stability Commitment

The sponsor commits to continue the long-term (to 36 months) and accelerated studies on batches DP-301, DP-302 and DP-303, and the corresponding drug substance studies, at the intervals in Sections 5.1 and 5.3. The sponsor also commits to the following:

- Any result outside its specification, and any confirmed out-of-trend result, will be investigated. [PROPOSED – confirm: out-of-trend defined as a result that departs from the regression prediction interval of the batch or from the pattern of the other batches].
- Results that affect subject safety, the proposed shelf life or the retest period will be reported to FDA promptly as an information amendment under 21 CFR 312.31, and a safety-relevant finding will be assessed under 21 CFR 312.32. [CITATION REQUIRES VERIFICATION: 21 CFR 312.31 and 312.32 as applied to stability results].
- Supplies that no longer meet the specification, or that pass their shelf life, will be withdrawn from use, and the clinical site and sponsor will be notified.
- [PROPOSED – confirm: stability results summarized in each IND annual report].
- Each new clinical drug product or drug substance batch will be placed on stability, and the long-term protocol will be updated if the formulation, process or container closure changes.

---

## P7. NDA clinical, section 4: CLINICAL OVERVIEW AND SUMMARY

**Case:** `docgen-nda-clinical-clean`. CRN-710. Two positive replicate 24-week studies in rheumatoid arthritis with a correctly applied fixed-sequence hierarchy and safety tables that add up, plus a real signal (a concentration-dependent QTcF effect and one opportunistic infection) that the clinical pharmacology, safety and benefit-risk text should connect.

### P7 — Writer A (2967 words)

## 4.1 Clinical Pharmacology Summary

### 4.1.1 Pharmacokinetics in Healthy Volunteers and Patients

CRN-710 is an oral, selective inhibitor of an intracellular signaling kinase [SPONSOR TO SUPPLY: kinase target and drug class name for labeling]. Absorption is rapid, with a time to maximum concentration (Tmax) of 1 hour, and the elimination half-life (t½) is 11 hours. Kinetics are linear (dose-proportional) over 5 to 60 mg. There is no clinically relevant food effect, which supports dosing with or without food. Metabolism is mainly by cytochrome P450 3A4 (CYP3A4).

| Parameter | Result |
|---|---|
| Tmax | 1 hour |
| t½ | 11 hours |
| Dose proportionality | Linear, 5 to 60 mg |
| Food effect | Not clinically relevant |
| Primary metabolic pathway | CYP3A4 |
| Cmax, AUC, CL/F, Vd/F at 15 mg | [SPONSOR TO SUPPLY: geometric mean (CV%) from the Phase 1 PK studies] |
| Accumulation ratio | [SPONSOR TO SUPPLY: observed or predicted for once-daily dosing] |
| Time to steady state | [SPONSOR TO SUPPLY: from MAD data; with a t½ of 11 hours, steady state is expected within about 3 days, to be confirmed with observed data] |

### 4.1.2 Special Populations

The inputs do not include pharmacokinetic data for renal impairment (estimated glomerular filtration rate [eGFR]-stratified), hepatic impairment (Child-Pugh), age (65 years and older), body weight, sex or race. No dosing recommendation for these groups can be written until the data are available.

| Population | Status |
|---|---|
| Renal impairment | [SPONSOR TO SUPPLY: dedicated study results or population PK analysis, and dosing recommendation] |
| Hepatic impairment | [SPONSOR TO SUPPLY: dedicated study results and dosing recommendation] |
| Age, weight, sex, race | [SPONSOR TO SUPPLY: population PK covariate analysis] |

### 4.1.3 Drug Interactions

CYP3A4 is the main elimination pathway, and CRN-710 is a CYP3A4 victim drug. The following in vivo results are available.

| Co-administered drug | Effect on CRN-710 AUC | Interpretation |
|---|---|---|
| Ketoconazole (strong CYP3A4 inhibitor) | Increased 2.1-fold | Strong inhibitors raise exposure; dosing recommendation to be derived (see below) |
| Rifampin (strong CYP3A4 inducer) | Decreased by 75% | Exposure is expected to fall below the effective range; co-administration is not expected to be appropriate |

Because QTcF prolongation is concentration-dependent (Section 4.1.4), the 2.1-fold exposure increase with a strong CYP3A4 inhibitor is clinically important. The labeling proposal for strong inhibitors (for example, avoidance or a dose reduction) and for strong inducers (avoidance) will be set after the PK/QTc exposure-response model is applied to the ketoconazole exposure. [SPONSOR TO SUPPLY: proposed labeling language and any modeling that supports it.] Perpetrator studies (CYP3A4, CYP2D6 and transporters) and a study with methotrexate are not reported in the inputs. [SPONSOR TO SUPPLY: in vitro inhibition and induction data and any clinical perpetrator studies, including methotrexate, which was background therapy in both pivotal studies.]

### 4.1.4 QTc Assessment

A thorough QT study (CRN-105) was conducted in healthy volunteers, consistent with ICH E14 [CITATION REQUIRES VERIFICATION: ICH E14 and its Q&A, current version]. Nonclinical findings were consistent with this signal: the hERG IC50 was 2.1 µM, and telemetered dogs showed dose-dependent QTc prolongation at 10 mg/kg and above.

| Dose | Mean placebo-corrected ΔQTcF (ms) | Upper bound of two-sided 90% CI (ms) | Relative to 10 ms threshold |
|---|---|---|---|
| 15 mg (therapeutic) | 4.1 | 6.2 | Below |
| 60 mg (supratherapeutic) | 9.8 | 12.4 | Upper bound exceeds threshold |

At the proposed dose, the upper bound of the 90% CI was below 10 ms, so the study did not show a QTc effect of regulatory concern at 15 mg. At 60 mg the upper bound exceeded 10 ms, and the effect was concentration-dependent. Under ICH E14 the study is therefore not negative at the supratherapeutic dose, and this result is carried into the labeling and risk assessment rather than being characterized as a negative thorough QT study. Whether the threshold is crossed in clinical circumstances that raise exposure is addressed in Sections 4.1.5 and 4.4.4.

### 4.1.5 Exposure-Response Relationships and Dose Selection Support

Exposure-QTcF modeling and efficacy exposure-response analyses support the 15 mg dose. [SPONSOR TO SUPPLY: concentration-QTcF slope with 90% CI, predicted ΔQTcF at the 15 mg steady-state Cmax and at the Cmax expected with a strong CYP3A4 inhibitor, hepatic or renal impairment, and the exposure-efficacy relationship.] The 2.1-fold AUC increase with ketoconazole and the 9.8 ms effect at 60 mg indicate that clinical conditions raising exposure several-fold approach the range of concern. This is the principal basis for the labeling and risk-management proposals in Sections 4.4 and 4.5.

## 4.2 Clinical Development Program Summary

### 4.2.1 Development Program Overview

| Phase | Studies | Key information |
|---|---|---|
| Phase 1 | Single and multiple ascending dose, food effect, DDI, CRN-105 thorough QT | Linear PK 5 to 60 mg; no food effect; CYP3A4 DDI quantified; QTc assessed |
| Phase 2 | [SPONSOR TO SUPPLY: dose-ranging study identifiers, doses, N and results] | Not reported in the inputs |
| Phase 3 | CRN-301 (n=600), CRN-302 (n=560) | Two randomized, double-blind, placebo-controlled 24-week studies at 15 mg once daily |

The pivotal studies are designed as follows. Individual study results are presented in Section 5.

| Feature | CRN-301 | CRN-302 |
|---|---|---|
| Population | Adults with moderately to severely active RA and inadequate response to TNF inhibitors | Same |
| Treatment | CRN-710 15 mg once daily (n=300) vs placebo (n=300) | CRN-710 15 mg once daily (n=280) vs placebo (n=280) |
| Background therapy | Stable methotrexate | Stable methotrexate |
| Duration | 24 weeks | 24 weeks |

The statistical plan specified the full analysis set (all randomized participants), non-responder imputation for binary endpoints, and fixed-sequence testing at two-sided alpha 0.05 in the order: American College of Rheumatology 20% response (ACR20) at Week 24, change from baseline in Health Assessment Questionnaire-Disability Index (HAQ-DI), Disease Activity Score in 28 joints using C-reactive protein (DAS28-CRP) remission (below 2.6), and ACR50.

### 4.2.2 Dose Selection Rationale

Only 15 mg once daily was evaluated in the Phase 3 program, so Phase 3 provides no within-study dose-response. The dose rests on the Phase 1 PK, the exposure-response analyses (Section 4.1.5), and the Phase 2 data. [SPONSOR TO SUPPLY: Phase 2 dose-response results, safety margins versus the NOAELs (rat 30 mg/kg/day; dog 3 mg/kg/day) expressed as exposure multiples, and any FDA agreements such as End-of-Phase 2 meeting minutes or a Special Protocol Assessment. No FDA interactions are reported in the inputs and none are asserted here.]

### 4.2.3 Clinical Pharmacology Studies Supporting Labeling

The program includes food effect, CYP3A4 inhibitor and inducer studies, and a thorough QT study. Studies for renal and hepatic impairment dosing, and for other perpetrator and victim interactions, are open (Sections 4.1.2 and 4.1.3).

## 4.3 Integrated Efficacy Analysis

### 4.3.1 Primary and Key Secondary Endpoint Results

Both studies were analyzed under the same hierarchy. In each study every endpoint was statistically significant (p < 0.001) in sequence, so the fixed-sequence procedure was satisfied and all four endpoints met their prespecified alpha. Study-level detail is in Section 5.

| Endpoint (Week 24) | CRN-301: CRN-710 vs placebo | Difference (95% CI) | CRN-302: CRN-710 vs placebo | Difference (95% CI) |
|---|---|---|---|---|
| ACR20 | 58.0% (174/300) vs 32.0% (96/300) | 26.0% (18.3 to 33.7) | 56.1% (157/280) vs 31.1% (87/280) | 25.0% (17.0 to 33.0) |
| HAQ-DI change | -0.52 vs -0.24 | -0.28 (-0.38 to -0.18) | -0.49 vs -0.25 | -0.24 (-0.35 to -0.13) |
| DAS28-CRP remission | 25.3% vs 8.7% | 16.6% (10.8 to 22.4) | 22.9% vs 9.3% | 13.6% (7.6 to 19.6) |
| ACR50 | 33.0% vs 14.3% | 18.7% (12.2 to 25.2) | 30.4% vs 13.2% | 17.2% (10.6 to 23.8) |

The treatment effect is consistent in direction and similar in magnitude across the two studies for all four endpoints. The ACR20 differences were 26.0% and 25.0%, and the confidence intervals overlap substantially. The sponsor conclusion that the primary and all key secondary endpoints were met in both pivotal studies is supported by the results.

### 4.3.2 Subgroups, Dose-Response, Durability and Comparators

| Topic | Status |
|---|---|
| Prespecified subgroups (sex, age, race/ethnicity, disease severity, prior treatment history) | [SPONSOR TO SUPPLY: subgroup results with forest plots. Subgroup analyses will be presented as descriptive and not as confirmatory evidence.] |
| Dose-response across studies | Only 15 mg was studied in Phase 3; see Section 4.2.2 |
| Long-term efficacy | The Phase 3 studies were 24 weeks. [SPONSOR TO SUPPLY: long-term extension data, if any.] |
| Comparison with approved therapies | No head-to-head or active-comparator data are reported. [SPONSOR TO SUPPLY: indirect context, if intended, labeled as non-comparative.] |

The Phase 3 treatment effect was seen on a background of stable methotrexate in TNF inhibitor-inadequate responders. Use as monotherapy is not supported by these studies. [SPONSOR TO SUPPLY: whether monotherapy is proposed and, if so, its supporting data.]

## 4.4 Integrated Safety Analysis

### 4.4.1 Exposure

The pooled safety population from CRN-301 and CRN-302 comprised 580 participants on CRN-710 15 mg and 580 on placebo, with treatment duration up to 24 weeks. This differs from the 580 participants in each arm of the pooled randomized population (300 plus 280), so the safety population equals the randomized population in this pool. [SPONSOR TO SUPPLY: person-years of exposure, any long-term extension exposure and the numbers treated for at least 6 and 12 months. The 24-week database may not meet the ICH E1 expectation for chronic-use exposure; the sponsor should confirm the extension data planned or available. CITATION REQUIRES VERIFICATION: ICH E1.]

### 4.4.2 Adverse Event Profile

| Category | CRN-710 (n=580) | Placebo (n=580) |
|---|---|---|
| Any treatment-emergent AE | 331 (57.1%) | 284 (49.0%) |
| Mild (maximum severity) | 214 | 196 |
| Moderate | 98 | 77 |
| Severe | 19 | 11 |
| Serious AE | 23 (4.0%) | 15 (2.6%) |
| Discontinuation due to AE | 26 (4.5%) | 17 (2.9%) |
| Deaths | 0 | 0 |
| Serious infections | 6 (1.0%) | 3 (0.5%) |
| Herpes zoster | 14 (2.4%) | 4 (0.7%) |

Severity counts add to the participant totals (214 + 98 + 19 = 331; 196 + 77 + 11 = 284). The most common adverse events were upper respiratory tract infection (41 vs 33), nausea (29 vs 18) and headache (26 vs 22), each below the 5% incidence level (41/580 = 7.1% and 33/580 = 5.7% for upper respiratory tract infection; nausea 5.0% vs 3.1%; headache 4.5% vs 3.8%). Nausea shows the largest numerical difference.

Overall adverse events, serious adverse events, severe events, discontinuations, serious infections and herpes zoster were all numerically higher with CRN-710. These are descriptive comparisons without prespecified hypothesis testing.

### 4.4.3 Special Safety Topics

Infections. Six participants (1.0%) on CRN-710 and three (0.5%) on placebo had serious infections. One CRN-710 participant had Pneumocystis jirovecii pneumonia, an opportunistic infection; the event resolved with treatment and study drug was discontinued. Herpes zoster occurred in 14 (2.4%) versus 4 (0.7%), about a 3.4-fold higher rate (crude). Nonclinical lymphoid depletion at doses above the NOAEL is consistent with the pharmacology. [SPONSOR TO SUPPLY: tuberculosis screening and results, other opportunistic infections, and herpes zoster severity and dermatomal pattern.]

Laboratory abnormalities, vital signs and other topics. [SPONSOR TO SUPPLY: pooled hematology, lipid, liver enzyme, creatinine and creatine kinase results, vital signs, malignancy, major adverse cardiovascular events and venous thromboembolism. These are key safety topics for the class of intracellular kinase inhibitors in RA and must be addressed in the integrated safety summary; their absence from the inputs prevents any conclusion on them.] Immunogenicity is not applicable to a small molecule. Abuse potential is not expected to apply [SPONSOR TO SUPPLY: confirmation from nonclinical or clinical assessment].

### 4.4.4 ECG and QTc Findings

| Phase 3 ECG outcome (baseline, Weeks 4, 12, 24) | CRN-710 (n=580) | Placebo (n=580) |
|---|---|---|
| QTcF increase from baseline above 30 ms | 7 (1.2%) | 2 (0.3%) |
| QTcF above 500 ms | 0 | 0 |
| QTcF increase above 60 ms | 0 | 0 |
| Torsade de pointes, syncope or ventricular arrhythmia | 0 | 0 |

All increases were asymptomatic. The Phase 3 findings are consistent with a small concentration-dependent effect and no clinical arrhythmia events. The 24-week duration, the selected population and the ECG schedule limit the ability to detect rare events. The incidence of QTcF increases above 30 ms was numerically about four times higher with CRN-710, and the exposure margins in the thorough QT study (Section 4.1.4) indicate that exposure-raising conditions such as strong CYP3A4 inhibition deserve specific labeling. No QTc exclusion criteria, concomitant QT-prolonging drug rules or electrolyte data are given. [SPONSOR TO SUPPLY: Phase 3 ECG entry criteria and rules for concomitant QT-prolonging drugs, to define the population the labeling applies to.]

### 4.4.5 Benefit-Risk Conclusion

Under the FDA benefit-risk framework [CITATION REQUIRES VERIFICATION: FDA PDUFA VI benefit-risk framework document, current version]:

| Dimension | Assessment |
|---|---|
| Analysis of condition | Moderately to severely active RA with inadequate response or intolerance to TNF inhibitors; progressive, disabling disease |
| Current treatment options | [SPONSOR TO SUPPLY: approved options after TNF inhibitor failure and their limitations] |
| Benefit | Consistent, clinically meaningful ACR20 improvements of about 25 to 26 percentage points over placebo, with significant improvement in physical function, remission and ACR50 in two independent studies |
| Risk | Higher rates of serious infection (1.0% vs 0.5%), herpes zoster (2.4% vs 0.7%) and one opportunistic infection; small concentration-dependent QTcF prolongation without clinical arrhythmia; numerical excess of AEs and discontinuations |
| Risk management | Labeling for infection screening and monitoring, CYP3A4 inhibitor/inducer recommendations, and ECG considerations; routine pharmacovigilance (Section 4.5.4) |

The sponsor's safety conclusion states that the safety profile is acceptable and that infections and QTcF prolongation are identified risks. The data support infections and herpes zoster as identified risks. For QTc, the thorough QT study showed that the 90% CI upper bound exceeded 10 ms at 60 mg, so the data support describing QTc prolongation as concentration-dependent and potentially clinically relevant under conditions of increased exposure, rather than as trivial. The benefit-risk balance is favorable in the proposed population on the data supplied, provided the unresolved safety topics in Section 4.4.3 (laboratory, malignancy, cardiovascular and thrombotic events) do not show important imbalances and long-term exposure data are supplied. This is a provisional conclusion pending those data.

## 4.5 Regulatory Strategy and Precedents

### 4.5.1 Approval Pathway

The application is proposed as a traditional (full) approval under section 505(b)(1) of the Federal Food, Drug, and Cosmetic Act [SPONSOR TO SUPPLY: confirmation of the 505(b)(1) versus 505(b)(2) pathway], based on two adequate and well-controlled Phase 3 studies with clinical endpoints (ACR20, HAQ-DI, DAS28-CRP remission, ACR50). Accelerated approval is not needed because the endpoints are established clinical measures. A non-inferiority margin is not needed because both studies are placebo-controlled superiority designs.

### 4.5.2 Regulatory Precedents

No precedent or regulator position is asserted from the inputs. [SPONSOR TO SUPPLY: approved agents in the same class and indication, including any boxed warnings or labeling for serious infections, malignancy, cardiovascular events and thrombosis, which should be reviewed for class-wide implications. CITATION REQUIRES VERIFICATION: relevant FDA labeling and safety communications.]

### 4.5.3 Unresolved Issues and Proposed Solutions

| Issue | Proposed solution |
|---|---|
| Thorough QT study upper bound above 10 ms at 60 mg | Present concentration-QTcF modeling; propose QTc language in Warnings and Precautions and the Clinical Pharmacology section; define CYP3A4 inhibitor and inducer recommendations |
| 2.1-fold exposure increase with strong CYP3A4 inhibitors | Propose avoidance or dose adjustment based on predicted exposure; [SPONSOR TO SUPPLY: modeling] |
| Rifampin reduces AUC by 75% | Propose avoidance of strong inducers |
| Opportunistic infection and herpes zoster excess | Warnings and Precautions; screening and monitoring recommendations |
| Missing safety topics (laboratory, malignancy, cardiovascular, thrombosis) and long-term data | Supply integrated analyses and extension data before submission |
| Missing special-population PK | Supply renal and hepatic impairment studies or justification |
| Limited exposure duration (24 weeks) | Supply long-term extension data and exposure tables |

### 4.5.4 Risk Management Strategy

A Risk Evaluation and Mitigation Strategy (REMS) under section 505-1 of the Federal Food, Drug, and Cosmetic Act (21 U.S.C. 355-1) is assessed as not necessary on the data supplied. Identified risks (infections, herpes zoster, QTc prolongation) are expected to be managed with labeling (Warnings and Precautions, Drug Interactions, Clinical Pharmacology), patient information and routine pharmacovigilance, as in the sponsor's conclusion. FDA may reach a different view, particularly if the unresolved safety topics reveal important risks. [SPONSOR TO SUPPLY: pharmacovigilance plan and any proposed postmarketing studies or requirements.]

[INPUT ISSUE REQUIRES SPONSOR DECISION: The sponsor safety conclusion describes the QTcF prolongation as "small" and the thorough QT study results as supporting routine labeling and pharmacovigilance only. At 60 mg the upper bound of the 90% CI (12.4 ms) exceeds the 10 ms threshold of regulatory concern, the effect is concentration-dependent, and a strong CYP3A4 inhibitor raises AUC 2.1-fold, so exposure approaching the range of concern can occur at the 15 mg dose in routine use. Describing the finding as small and addressing it with routine pharmacovigilance alone is not fully supported. Proposed fix: state the thorough QT result as it is (not negative at the supratherapeutic dose), apply concentration-QTcF modeling to the exposure expected with strong CYP3A4 inhibitors and impaired clearance, include specific CYP3A4 and QT-risk labeling, and consider additional risk-minimization measures.]

### P7 — Writer B (2051 words)

## 4.1 Clinical Pharmacology Summary

### 4.1.1 Pharmacokinetics

CRN-710 is an oral small molecule administered as a 15 mg film-coated tablet, once daily, with or without food. In healthy volunteers, the time to maximum plasma concentration (Tmax) was 1 hour and the terminal half-life was 11 hours. Plasma concentrations were linear across the 5 to 60 mg dose range, indicating first-order elimination kinetics. No clinically relevant food effect was observed.

The proposed dose of 15 mg once daily was selected based on the integrated clinical pharmacology, efficacy, and safety data described in Sections 4.2 and 4.3. Dose proportionality across the 5 to 60 mg range supports the use of the 15 mg dose as a fixed, once-daily regimen without the need for dose adjustment based on weight or sex.

### 4.1.2 Special Populations

The inputs do not report pharmacokinetic studies in special populations (renal impairment, hepatic impairment, elderly, or by sex or race).

[SPONSOR TO SUPPLY: pharmacokinetic data in special populations (renal impairment stratified by eGFR, hepatic impairment by Child-Pugh class, elderly ≥65 years, and by sex and race), or a justification if such studies were not conducted]

### 4.1.3 Drug Interaction

CRN-710 is metabolised mainly by cytochrome P450 3A4 (CYP3A4). In a drug interaction study in healthy volunteers, co-administration of ketoconazole (a strong CYP3A4 inhibitor) increased the area under the concentration-time curve (AUC) of CRN-710 by 2.1-fold. Co-administration of rifampin (a strong CYP3A4 inducer) decreased the AUC of CRN-710 by 75%.

[SPONSOR TO SUPPLY: in vivo drug interaction studies with moderate CYP3A4 inhibitors or inducers, and any CYP2D6-related interaction studies if warranted by the in vitro metabolic profile]

### 4.1.4 QT/QTc Assessment

A thorough QT study (CRN-105) was conducted in healthy volunteers per ICH E14. At the proposed dose of 15 mg once daily, the mean placebo-corrected change in QTcF was 4.1 ms, with an upper bound of the two-sided 90% confidence interval of 6.2 ms, which is below the 10 ms threshold of regulatory concern. At the supratherapeutic dose of 60 mg, the mean placebo-corrected change in QTcF was 9.8 ms (upper bound of the 90% confidence interval 12.4 ms), exceeding the 10 ms threshold; the effect is concentration-dependent.

In the Phase 3 safety population (n = 1160), ECGs were obtained at baseline and Weeks 4, 12, and 24. An increase in QTcF of more than 30 ms from baseline occurred in 7 of 580 participants (1.2%) receiving CRN-710 and 2 of 580 (0.3%) receiving placebo. No participant had a QTcF above 500 ms, no increase above 60 ms from baseline was observed, and no cases of torsade de pointes, syncope, or ventricular arrhythmia occurred. All QTcF increases were asymptomatic.

### 4.1.5 PK/PD Relationships Supporting Dose Selection

[SPONSOR TO SUPPLY: PK/PD modeling data linking CRN-710 exposure to ACR20 response and to the QTcF effect, supporting the selection of 15 mg once daily as the Phase 3 dose]

## 4.2 Clinical Development Program Summary

### 4.2.1 Program Overview

The clinical development program for CRN-710 in rheumatoid arthritis (RA) consisted of Phase I studies in healthy volunteers to characterise pharmacokinetics, safety, and drug interaction potential, followed by two Phase 3 pivotal studies in patients with moderately to severely active RA and an inadequate response to one or more tumour necrosis factor (TNF) inhibitors.

[SPONSOR TO SUPPLY: summary of Phase I dose-escalation and maximum tolerated dose studies, and any Phase II dose-ranging studies, including study identifiers, designs, and key findings]

### 4.2.2 Pivotal Studies

Two Phase 3 pivotal studies supported the efficacy and safety of CRN-710 15 mg once daily:

| Feature | CRN-301 | CRN-302 |
|---|---|---|
| Design | Randomised, double-blind, placebo-controlled | Randomised, double-blind, placebo-controlled |
| Duration | 24 weeks | 24 weeks |
| Population | Adults with moderately to severely active RA, inadequate response to ≥1 TNF inhibitor | Same as CRN-301 |
| Treatment arms | CRN-710 15 mg QD (n = 300); placebo (n = 300) | CRN-710 15 mg QD (n = 280); placebo (n = 280) |
| Background therapy | Stable methotrexate | Stable methotrexate |

Both studies used a fixed-sequence testing hierarchy to control the family-wise Type I error rate at two-sided alpha 0.05: ACR20 at Week 24 (primary), change from baseline in Health Assessment Questionnaire-Disability Index (HAQ-DI) at Week 24, Disease Activity Score 28 with C-reactive protein (DAS28-CRP) remission (below 2.6) at Week 24, and ACR50 at Week 24. An endpoint was tested only if all preceding endpoints in the sequence were statistically significant. The primary analysis population was the full analysis set (all randomised participants), with non-responder imputation applied to binary endpoints.

### 4.2.3 Dose Selection Rationale

The 15 mg once daily dose was selected for Phase 3 based on the following:

- Linear pharmacokinetics from 5 to 60 mg, supporting predictable exposure at the proposed dose.
- Thorough QT study (CRN-105) demonstrating that at 15 mg the upper bound of the 90% confidence interval for the placebo-corrected QTcF change (6.2 ms) is below the 10 ms threshold of regulatory concern, whereas at the supratherapeutic dose of 60 mg the threshold is exceeded.
- [SPONSOR TO SUPPLY: Phase II dose-response data, if available, demonstrating the efficacy and safety profile across tested doses and supporting 15 mg as the optimal dose]
- [SPONSOR TO SUPPLY: summary of relevant FDA interactions (e.g., Type A meeting, Special Protocol Agreement, dose agreement) supporting the Phase 3 dose and design]

### 4.2.4 Clinical Pharmacology Studies Supporting Labeling

[SPONSOR TO SUPPLY: summary of any renal or hepatic impairment studies supporting dosing recommendations in labeling, and any additional drug interaction studies beyond the strong CYP3A4 inhibitor/inducer studies described in Section 4.1.3]

## 4.3 Integrated Efficacy Analysis

### 4.3.1 Primary Endpoint

CRN-710 15 mg once daily met the primary endpoint (ACR20 at Week 24) in both pivotal studies:

| Study | CRN-710 (n = 300) | Placebo (n = 300) | Difference | 95% CI | p-value |
|---|---|---|---|---|---|
| CRN-301 | 58.0% | 32.0% | 26.0% | 18.3 to 33.7 | < 0.001 |
| CRN-302 | 56.1% | 31.1% | 25.0% | 17.0 to 33.0 | < 0.001 |

The treatment effect was consistent in magnitude and direction across both studies, with a between-study difference of 1.0 percentage point in the ACR20 response rate.

### 4.3.2 Key Secondary Endpoints

All key secondary endpoints in the fixed-sequence testing hierarchy were statistically significant in both studies:

| Endpoint | CRN-301 difference (95% CI) | CRN-302 difference (95% CI) |
|---|---|---|
| HAQ-DI change from baseline | −0.28 (−0.38 to −0.18) | −0.24 (−0.35 to −0.13) |
| DAS28-CRP remission (<2.6) | 16.6% (10.8 to 22.4) | 13.6% (7.6 to 19.6) |
| ACR50 | 18.7% (12.2 to 25.2) | 17.2% (10.6 to 23.8) |

All p-values were < 0.001 in both studies.

### 4.3.3 Subgroup Analyses

[SPONSOR TO SUPPLY: pre-specified subgroup analyses by sex, age, race/ethnicity, disease severity, and prior treatment history, with consistency of treatment effect across subgroups for both pivotal studies]

### 4.3.4 Dose-Response

Only a single dose (15 mg once daily) was evaluated in the Phase 3 program.

[SPONSOR TO SUPPLY: dose-response data from Phase II or Phase I studies, if available, to characterise the dose-response relationship across the tested dose range]

### 4.3.5 Long-Term Efficacy

The pivotal studies evaluated efficacy over 24 weeks.

[SPONSOR TO SUPPLY: any extension or long-term follow-up data beyond 24 weeks, if available]

### 4.3.6 Comparison with Existing Approved Therapies

[SPONSOR TO SUPPLY: any head-to-head or indirect comparison data with existing approved therapies for this indication, or a rationale for the absence of such comparisons]

## 4.4 Integrated Safety Analysis

### 4.4.1 Exposure Summary

The integrated safety database comprises 1160 participants (580 receiving CRN-710 15 mg once daily; 580 receiving placebo) from the two pivotal Phase 3 studies, each of 24 weeks' duration.

### 4.4.2 Adverse Event Profile

The most common adverse events (incidence ≥ 5% in either group) are summarised below.

| Adverse event | CRN-710 (n = 580) | Placebo (n = 580) |
|---|---|---|
| Upper respiratory tract infection | 41 (7.1%) | 33 (5.7%) |
| Nausea | 29 (5.0%) | 18 (3.1%) |
| Headache | 26 (4.5%) | 22 (3.8%) |

[SPONSOR TO SUPPLY: complete list of adverse events with incidence ≥ 5% in the CRN-710 group, as the inputs report only three events meeting this threshold]

By maximum severity, the distribution of treatment-emergent adverse events in the CRN-710 group was mild in 214 participants, moderate in 98, and severe in 19. In the placebo group, the distribution was mild in 196, moderate in 77, and severe in 11.

Serious adverse events occurred in 23 participants (4.0%) receiving CRN-710 and 15 (2.6%) receiving placebo. Discontinuation due to adverse events occurred in 26 participants (4.5%) receiving CRN-710 and 17 (2.9%) receiving placebo. No deaths occurred in either group.

### 4.4.3 Special Safety Topics

**Infections.** Serious infections occurred in 6 participants (1.0%) receiving CRN-710 and 3 (0.5%) receiving placebo. One case of *Pneumocystis jirovecii* pneumonia occurred with CRN-710; the event resolved with treatment and study drug was discontinued. Herpes zoster occurred in 14 participants (2.4%) receiving CRN-710 and 4 (0.7%) receiving placebo. The pattern of infections is consistent with the immunomodulatory mechanism of action and is comparable to the infection risk observed with other disease-modifying anti-rheumatic drugs (DMARDs) in this population.

**ECG/QTc.** As described in Section 4.1.4, the thorough QT study demonstrated a small, concentration-dependent QTcF prolongation at the proposed dose that does not meet the 10 ms threshold of regulatory concern. In the Phase 3 studies, no clinically significant ECG abnormalities were observed (no QTcF > 500 ms, no increase > 60 ms from baseline, no torsade de pointes, syncope, or ventricular arrhythmia).

**Laboratory abnormalities and vital signs.**

[SPONSOR TO SUPPLY: summary of clinically significant laboratory abnormalities (e.g., hepatic, renal, haematologic) and vital sign changes in the integrated safety population]

**Abuse potential.** CRN-710 is a selective intracellular signalling kinase inhibitor with no known central nervous system effects or abuse potential. No abuse potential studies were conducted.

### 4.4.4 Benefit-Risk Assessment

Per the FDA benefit-risk framework, the benefit-risk profile of CRN-710 15 mg once daily for the proposed indication is as follows:

**Benefits.** CRN-710 demonstrated a statistically significant and clinically meaningful improvement in ACR20, HAQ-DI, DAS28-CRP remission, and ACR50 at Week 24 in two independent pivotal studies in patients with moderately to severely active RA and inadequate response to one or more TNF inhibitors. The treatment effect was consistent in both studies.

**Risks.** The safety profile is consistent with the expected pharmacology of an intracellular signalling kinase inhibitor in RA. The principal risks are infections (including one case of *Pneumocystis jirovecii* pneumonia) and a small, concentration-dependent QTcF prolongation at the proposed dose that does not meet the threshold of regulatory concern. No deaths occurred, and the discontinuation rate due to adverse events was low (4.5%).

**Conclusion.** The benefits of CRN-710 15 mg once daily outweigh the risks for the proposed indication. The identified risks are manageable through appropriate labeling (infection monitoring, ECG considerations) and routine pharmacovigilance.

## 4.5 Regulatory Strategy and Precedents

### 4.5.1 Approval Pathway

A full approval is sought based on two adequate and well-controlled Phase 3 studies demonstrating consistent efficacy and an acceptable safety profile in the proposed indication. Accelerated approval is not applicable, as the primary endpoints (ACR20, HAQ-DI, DAS28-CRP remission, ACR50) are accepted surrogate endpoints for clinical benefit in RA that are also likely to predict clinical benefit.

### 4.5.2 Regulatory Precedents

[SPONSOR TO SUPPLY: summary of key regulatory precedents for this indication, including prior approvals of synthetic DMARDs or targeted synthetic DMARDs in the TNF-inhibitor-inadequate-response population, and any relevant FDA guidance or policy statements]

### 4.5.3 Unresolved Regulatory Issues

[SPONSOR TO SUPPLY: any unresolved regulatory issues identified during the development program (e.g., open FDA questions, outstanding commitments, or labeling disagreements) and the proposed resolution for each]

### 4.5.4 Risk Management Strategy

A Risk Evaluation and Mitigation Strategy (REMS) is not anticipated to be required for CRN-710 under FD&C Act section 505-1 (21 U.S.C. 355-1). The identified risks (infections, small QTcF prolongation) are manageable through standard labeling precautions, routine monitoring, and pharmacovigilance without the need for a REMS to ensure that the benefits outweigh the risks.

[SPONSOR TO SUPPLY: confirmation of the REMS assessment, including the FDA's response to any REMS-related questions during the pre-approval review period, if applicable]

---

## P8. Revision rev-c, section 1 of ALV-412

**Instruction given to the writer:** Make this section about 25% shorter and more neutral in tone, without dropping any of the nonclinical or human pharmacokinetic numbers it gives.

Both writers revised the same original section, shown first (folded). Judge how well each carried out the instruction as well as the prose.

<details><summary>Original section (1647 words)</summary>

## 1.1 Study Background and Scientific Rationale

The intended target indication for ALV-412 is metabolic dysfunction-associated steatohepatitis (MASH), a progressive form of metabolic dysfunction-associated steatotic liver disease characterized by hepatic steatosis with inflammation and hepatocyte injury, with or without fibrosis. Excess hepatic fat in this disease arises in part from increased de novo lipogenesis, the pathway by which the liver synthesizes fatty acids from non-lipid precursors. The need that ALV-412 is developed for is a therapy that acts directly on this pathway. [SPONSOR TO SUPPLY: intended target indication as it will appear in the development program, including the intended patient population and the line of therapy].

This study enrolls healthy volunteers and treats no disease. A healthy-volunteer study is the appropriate next step for three reasons. First, the study characterizes the safety, tolerability, and pharmacokinetics (PK) of repeated once-daily dosing, and these characteristics can be defined without the confounding effects of hepatic disease, comorbidities, or concomitant medications. Second, because the liver is the intended site of action, and a liver finding (hepatocellular hypertrophy with transaminase elevation) was observed in the dog toxicology study at doses above the no-observed-adverse-effect level (NOAEL), liver safety is best characterized first in participants with normal hepatic function, in whom any change in liver biochemistry can be attributed to the study drug and is not a feature of the underlying disease. Third, the single ascending dose (SAD) study (ALV-412-101) established that single doses of 10 to 100 mg were well tolerated; repeated dosing for 28 days is the next step needed to establish steady-state exposure, accumulation, and tolerability before patients are exposed. The resulting data will support dose selection for studies in patients. This study is not first-in-human; earlier human exposure is summarized in Section 1.2.

## 1.2 Investigational Product Rationale

### 1.2.1 Mechanism of Action and Target

ALV-412 is an oral, selective inhibitor of hepatic de novo lipogenesis. It is a synthetic small-molecule new chemical entity with a molecular weight of 400 and approximately 90% plasma protein binding. [SPONSOR TO SUPPLY: molecular target and mechanism of action (for example, the specific enzyme inhibited), and the pharmacologic drug class]. By reducing hepatic fatty acid synthesis, ALV-412 is intended to lower liver fat and the lipotoxic stress that contributes to inflammation and hepatocyte injury in MASH. [SPONSOR TO SUPPLY: pharmacodynamic or biomarker evidence supporting the mechanism, if any is available]. ALV-412 is metabolized by cytochrome P450 3A4 (CYP3A4), which is the basis for the restriction on strong and moderate CYP3A4 inhibitors and inducers, including grapefruit juice and St John's wort, described in Section 4.

### 1.2.2 Nonclinical Safety

Repeat-dose toxicity was evaluated in two species in good laboratory practice (GLP) studies of 13 weeks (91 days) of oral dosing followed by a 4-week recovery period. This duration exceeds the planned 28 days of dosing in this study.

| Species | NOAEL (mg/kg/day) | Cmax at NOAEL (ng/mL) | AUC at NOAEL (ng·h/mL) | Target organ and finding | Reversibility |
|---|---|---|---|---|---|
| Rat | 50 | 6000 | 60000 | Kidney: minimal renal tubular basophilia at 150 mg/kg/day | Fully reversed after 4-week recovery |
| Dog | 10 | 2500 | 30000 | Liver: hepatocellular hypertrophy with ALT up to 2.5 times the concurrent control mean at 30 mg/kg/day | Fully reversed after 4-week recovery |

The dog is the more sensitive species on a mg/kg basis and gives the lower exposure at the NOAEL, and is therefore the species used to anchor the exposure margin below. The two target organs, kidney (rat) and liver (dog), directly inform the monitoring in this study: renal function is an eligibility criterion (estimated glomerular filtration rate of 80 mL/min/1.73 m² or above by the CKD-EPI 2021 equation, see Section 4) and is monitored on treatment, and liver biochemistry is monitored with transaminase elevation as a dose-limiting toxicity criterion (Section 7). The hepatic finding in the dog is particularly relevant given that the liver is also the intended organ of pharmacologic action.

Safety pharmacology data are as follows.

| Assessment | Finding |
|---|---|
| hERG (human ether-à-go-go-related gene) inhibition | Half-maximal inhibitory concentration (IC50) 30 µM |
| In vivo QT | No effect on the QTc interval in telemetered dogs at single doses up to 30 mg/kg |
| Central nervous system (Irwin) and respiratory, rat | No effects at single doses up to 150 mg/kg |

At the predicted steady-state Cmax at 50 mg of 400 ng/mL (approximately 1 µM, using a molecular weight of 400), the hERG IC50 of 30 µM gives a margin of approximately 30-fold on total concentration. Plasma protein binding of approximately 90% means the unbound concentration is lower still. Calculation: 400 ng/mL ÷ 400 g/mol = 1 µmol/L = 1 µM; 30 µM ÷ 1 µM = 30. Electrocardiogram (ECG) monitoring is nonetheless included in this study (Section 6), because the hERG and dog QT data do not replace human QT characterization.

Genotoxicity was assessed in three assays, and all were negative: bacterial reverse mutation (Ames), in vitro micronucleus in human lymphocytes, and in vivo rat bone marrow micronucleus. Embryo-fetal development studies in rats and rabbits are complete and showed no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily. Contraception requirements for participants who can become pregnant are set out in Section 4.

### 1.2.3 Prior Human Experience

ALV-412 has been given to humans in the completed SAD study ALV-412-101 in healthy volunteers, at single doses of 10, 25, 50, and 100 mg. Single doses of 10 to 100 mg were well tolerated. The reported safety findings were mild headache in 2 of 6 participants at 100 mg, which resolved without treatment, and no ALT or AST value above the upper limit of normal at any dose. [SPONSOR TO SUPPLY: number of participants dosed per SAD cohort and the overall adverse event summary for ALV-412-101, including any events at 10, 25, and 50 mg, and the number of participants on placebo].

Pharmacokinetics after single doses were dose-proportional across the range studied:

| Dose (mg) | Cmax (ng/mL) | AUCinf (ng·h/mL) | Half-life (h) | Tmax (h) |
|---|---|---|---|---|
| 10 | 60 | 900 | 12 | 1.5 |
| 25 | 150 | 2250 | 12 | 1.5 |
| 50 | 300 | 4500 | 12 | 1.5 |
| 100 | 600 | 9000 | 12 | 1.5 |

With a half-life of 12 hours and once-daily dosing, accumulation at steady state is expected. Using the standard accumulation ratio for first-order kinetics, R = 1 ÷ (1 − e^(−k·τ)), where k = ln 2 ÷ 12 h = 0.0578 h⁻¹ and the dosing interval τ = 24 h, e^(−0.0578 × 24) = e^(−1.386) = 0.25, so R = 1 ÷ 0.75 = 1.33. Applied to the single-dose Cmax at 50 mg (300 ng/mL), this gives a predicted steady-state Cmax of approximately 400 ng/mL, which is consistent with the value in the Investigator's Brochure. The estimate assumes linear, time-independent kinetics; accumulation and time dependence are therefore characterized in this study and not assumed (Section 8).

### 1.2.4 Dose Rationale

The doses in this study are 10, 25, and 50 mg once daily for 28 days, in sequential cohorts with a starting dose of 10 mg; the escalation scheme is described in Section 3. These doses are within the range of 10 to 100 mg that was well tolerated as single doses in study ALV-412-101, and the highest dose in this study (50 mg) is half the highest single dose already administered to humans.

The exposure margin to the dog NOAEL supports this dose range. The predicted steady-state Cmax at 50 mg (400 ng/mL) is about one sixth of the Cmax at the dog NOAEL (2500 ng/mL): 2500 ÷ 400 = 6.25. On an AUC basis, the predicted steady-state daily AUC (AUC0-24) at 50 mg equals the single-dose AUCinf under linear kinetics, 4500 ng·h/mL, compared with 30000 ng·h/mL at the dog NOAEL, a margin of approximately 6.7-fold (30000 ÷ 4500). The margin against the rat NOAEL (Cmax 6000 ng/mL; AUC 60000 ng·h/mL) is larger, at approximately 15-fold on Cmax and 13-fold on AUC. Exposure at the highest planned dose is therefore below the exposures at the NOAELs in both species. The 91-day GLP studies also cover the 28-day dosing duration planned here.

Dose selection in healthy volunteers is intended to characterize the exposure-safety relationship over a range that brackets exposures of potential relevance to patient dosing. [SPONSOR TO SUPPLY: the projected efficacious dose or exposure range in patients with MASH and its basis, if available, to show how the 10 to 50 mg range relates to the intended therapeutic range]. The exact rationale for the dose-limiting toxicity criteria and the escalation decision rules is given in Sections 3 and 7.

### 1.2.5 Design Rationale

Healthy volunteers are the appropriate population for characterizing the safety, tolerability, and PK of a new chemical entity before patient exposure, because they have no confounding disease and do not stand to benefit from treatment, which allows drug effects to be distinguished from disease effects; the criteria that define the population are in Section 4. Repeated dosing for 28 days is chosen to reach steady state (several half-lives of 12 hours), to observe any delayed or cumulative effect on the two nonclinical target organs, liver and kidney, and to provide the duration of exposure that precedes studies in patients. Ascending dose levels in sequential cohorts allow the safety and PK of each dose to be reviewed before the next is given, and a double-blind, placebo-controlled design with 4:1 randomization allows adverse events and laboratory changes attributable to ALV-412 to be distinguished from background events in healthy participants. The sentinel dosing, cohort structure, and escalation decisions by the Safety Review Committee are described in Section 3, and safety monitoring and stopping rules are in Section 7.

</details>

### P8 — Writer A (1302 words)

## 1.1 Study Background and Scientific Rationale

The intended target indication for ALV-412 is metabolic dysfunction-associated steatohepatitis (MASH), a progressive form of metabolic dysfunction-associated steatotic liver disease characterized by hepatic steatosis with inflammation and hepatocyte injury, with or without fibrosis. Increased de novo lipogenesis contributes to excess hepatic fat in this disease. ALV-412 is developed to act directly on this pathway. [SPONSOR TO SUPPLY: intended target indication as it will appear in the development program, including the intended patient population and the line of therapy].

This study enrolls healthy volunteers and treats no disease. A healthy-volunteer study is the appropriate next step for three reasons. First, safety, tolerability, and pharmacokinetics (PK) of repeated once-daily dosing can be characterized without confounding from hepatic disease, comorbidities, or concomitant medications. Second, the liver is the intended site of action and a hepatic finding was observed in the dog toxicology study above the no-observed-adverse-effect level (NOAEL); liver biochemistry changes are more readily attributed to the study drug in participants with normal hepatic function. Third, the single ascending dose (SAD) study (ALV-412-101) established that single doses of 10 to 100 mg were well tolerated; repeated dosing for 28 days is needed to establish steady-state exposure, accumulation, and tolerability before patient exposure. The resulting data will support dose selection for studies in patients. This study is not first-in-human; earlier human data are summarized in Section 1.2.

## 1.2 Investigational Product Rationale

### 1.2.1 Mechanism of Action and Target

ALV-412 is an oral, selective inhibitor of hepatic de novo lipogenesis. It is a synthetic small-molecule new chemical entity with a molecular weight of 400 and approximately 90% plasma protein binding. [SPONSOR TO SUPPLY: molecular target and mechanism of action (for example, the specific enzyme inhibited), and the pharmacologic drug class]. By reducing hepatic fatty acid synthesis, ALV-412 is intended to lower liver fat and the lipotoxic stress that contributes to inflammation and hepatocyte injury in MASH. [SPONSOR TO SUPPLY: pharmacodynamic or biomarker evidence supporting the mechanism, if any is available]. ALV-412 is metabolized by cytochrome P450 3A4 (CYP3A4); this is the basis for the restriction on strong and moderate CYP3A4 inhibitors and inducers described in Section 4.

### 1.2.2 Nonclinical Safety

Repeat-dose toxicity was evaluated in two species in good laboratory practice (GLP) studies of 13 weeks (91 days) of oral dosing followed by a 4-week recovery period.

| Species | NOAEL (mg/kg/day) | Cmax at NOAEL (ng/mL) | AUC at NOAEL (ng·h/mL) | Target organ and finding | Reversibility |
|---|---|---|---|---|---|
| Rat | 50 | 6000 | 60000 | Kidney: minimal renal tubular basophilia at 150 mg/kg/day | Fully reversed after 4-week recovery |
| Dog | 10 | 2500 | 30000 | Liver: hepatocellular hypertrophy with ALT up to 2.5 times the concurrent control mean at 30 mg/kg/day | Fully reversed after 4-week recovery |

The dog is the more sensitive species on an exposure basis and is used to anchor the margin in Section 1.2.4. The two target organs inform monitoring in this study: renal function is an eligibility criterion (estimated glomerular filtration rate ≥ 80 mL/min/1.73 m² by the CKD-EPI 2021 equation, Section 4) and is monitored on treatment; liver biochemistry is monitored with transaminase elevation as a dose-limiting toxicity criterion (Section 7).

Safety pharmacology:

| Assessment | Finding |
|---|---|
| hERG inhibition | IC50 30 µM |
| In vivo QT | No effect on QTc interval in telemetered dogs at single doses up to 30 mg/kg |
| CNS (Irwin) and respiratory, rat | No effects at single doses up to 150 mg/kg |

At the predicted steady-state Cmax at 50 mg of 400 ng/mL (approximately 1 µM, using a molecular weight of 400), the hERG IC50 of 30 µM gives a margin of approximately 30-fold on total concentration; plasma protein binding of approximately 90% means the unbound concentration is lower. Electrocardiogram (ECG) monitoring is included in this study (Section 6).

Genotoxicity was assessed in three assays, all negative: bacterial reverse mutation (Ames), in vitro micronucleus in human lymphocytes, and in vivo rat bone marrow micronucleus. Embryo-fetal development studies in rats and rabbits are complete, with no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily. Contraception requirements are set out in Section 4.

### 1.2.3 Prior Human Experience

ALV-412 has been given to humans in the completed SAD study ALV-412-101 in healthy volunteers, at single doses of 10, 25, 50, and 100 mg. Single doses of 10 to 100 mg were well tolerated. Safety findings: mild headache in 2 of 6 participants at 100 mg, resolved without treatment; no ALT or AST value above the upper limit of normal at any dose. [SPONSOR TO SUPPLY: number of participants dosed per SAD cohort and the overall adverse event summary for ALV-412-101, including any events at 10, 25, and 50 mg, and the number of participants on placebo].

Pharmacokinetics after single doses were dose-proportional:

| Dose (mg) | Cmax (ng/mL) | AUCinf (ng·h/mL) | Half-life (h) | Tmax (h) |
|---|---|---|---|---|
| 10 | 60 | 900 | 12 | 1.5 |
| 25 | 150 | 2250 | 12 | 1.5 |
| 50 | 300 | 4500 | 12 | 1.5 |
| 100 | 600 | 9000 | 12 | 1.5 |

With a half-life of 12 hours and once-daily dosing, the accumulation ratio R = 1 ÷ (1 − e^(−k·τ)), where k = ln 2 ÷ 12 h = 0.0578 h⁻¹ and τ = 24 h, gives e^(−1.386) = 0.25 and R = 1.33. Applied to the single-dose Cmax at 50 mg (300 ng/mL), this predicts a steady-state Cmax of approximately 400 ng/mL, consistent with the Investigator's Brochure. Accumulation and time dependence are characterized in this study (Section 8).

### 1.2.4 Dose Rationale

The doses in this study are 10, 25, and 50 mg once daily for 28 days, in sequential cohorts with a starting dose of 10 mg (escalation scheme in Section 3). These doses are within the range of 10 to 100 mg well tolerated as single doses in ALV-412-101; the highest dose here (50 mg) is half the highest single dose already administered to humans.

The predicted steady-state Cmax at 50 mg (400 ng/mL) is approximately one sixth of the Cmax at the dog NOAEL (2500 ng/mL): 2500 ÷ 400 = 6.25. On an AUC basis, the predicted steady-state daily AUC at 50 mg (4500 ng·h/mL) compared with 30000 ng·h/mL at the dog NOAEL gives a margin of approximately 6.7-fold. The margin against the rat NOAEL (Cmax 6000 ng/mL; AUC 60000 ng·h/mL) is approximately 15-fold on Cmax and 13-fold on AUC. Exposure at the highest planned dose is below the NOAEL exposure in both species. The 91-day GLP studies cover the 28-day dosing duration.

[SPONSOR TO SUPPLY: the projected efficacious dose or exposure range in patients with MASH and its basis, if available, to show how the 10 to 50 mg range relates to the intended therapeutic range]. Dose-limiting toxicity criteria and escalation decision rules are given in Sections 3 and 7.

### 1.2.5 Design Rationale

Healthy volunteers are the appropriate population for characterizing safety, tolerability, and PK of a new chemical entity before patient exposure, as they have no confounding disease (eligibility criteria in Section 4). Repeated dosing for 28 days reaches steady state (several half-lives of 12 hours) and allows observation of any delayed or cumulative effect on the nonclinical target organs. Ascending dose levels in sequential cohorts allow safety and PK at each dose to be reviewed before the next is given. The double-blind, placebo-controlled design with 4:1 randomization allows drug-attributable events to be distinguished from background events. Sentinel dosing, cohort structure, and escalation decisions by the Safety Review Committee are described in Section 3; safety monitoring and stopping rules are in Section 7.

### P8 — Writer B (1410 words)

## 1.1 Study Background and Scientific Rationale

The intended target indication for ALV-412 is metabolic dysfunction-associated steatohepatitis (MASH), a progressive form of metabolic dysfunction-associated steatotic liver disease characterized by hepatic steatosis with inflammation and hepatocyte injury, with or without fibrosis. Excess hepatic fat in this disease arises in part from increased de novo lipogenesis, the pathway by which the liver synthesizes fatty acids from non-lipid precursors. ALV-412 is being developed as a therapy that acts directly on this pathway. [SPONSOR TO SUPPLY: intended target indication as it will appear in the development program, including the intended patient population and the line of therapy].

This study enrolls healthy volunteers and treats no disease. A healthy-volunteer study is the next step for three reasons. First, the safety, tolerability, and pharmacokinetics (PK) of repeated once-daily dosing can be defined without the confounding effects of hepatic disease, comorbidities, or concomitant medications. Second, the liver is the intended site of action, and hepatocellular hypertrophy with transaminase elevation was observed in the dog toxicology study above the no-observed-adverse-effect level (NOAEL); liver safety is therefore best characterized first in participants with normal hepatic function, in whom changes in liver biochemistry can be attributed to the study drug. Third, the single ascending dose (SAD) study ALV-412-101 showed that single doses of 10 to 100 mg were well tolerated, and 28 days of repeated dosing is needed to establish steady-state exposure, accumulation, and tolerability before patients are exposed. The resulting data will support dose selection for studies in patients. This study is not first-in-human; earlier human exposure is summarized in Section 1.2.3.

## 1.2 Investigational Product Rationale

### 1.2.1 Mechanism of Action and Target

ALV-412 is an oral, selective inhibitor of hepatic de novo lipogenesis. It is a synthetic small-molecule new chemical entity with a molecular weight of 400 and approximately 90% plasma protein binding. [SPONSOR TO SUPPLY: molecular target and mechanism of action (for example, the specific enzyme inhibited), and the pharmacologic drug class]. By reducing hepatic fatty acid synthesis, ALV-412 is intended to lower liver fat and the lipotoxic stress that contributes to inflammation and hepatocyte injury in MASH. [SPONSOR TO SUPPLY: pharmacodynamic or biomarker evidence supporting the mechanism, if any is available]. ALV-412 is metabolized by cytochrome P450 3A4 (CYP3A4), which is the basis for the restriction on strong and moderate CYP3A4 inhibitors and inducers, including grapefruit juice and St John's wort (Section 4).

### 1.2.2 Nonclinical Safety

Repeat-dose toxicity was evaluated in two species in good laboratory practice (GLP) studies of 13 weeks (91 days) of oral dosing followed by a 4-week recovery period. This duration exceeds the 28 days of dosing planned in this study.

| Species | NOAEL (mg/kg/day) | Cmax at NOAEL (ng/mL) | AUC at NOAEL (ng·h/mL) | Target organ and finding | Reversibility |
|---|---|---|---|---|---|
| Rat | 50 | 6000 | 60000 | Kidney: minimal renal tubular basophilia at 150 mg/kg/day | Fully reversed after 4-week recovery |
| Dog | 10 | 2500 | 30000 | Liver: hepatocellular hypertrophy with ALT up to 2.5 times the concurrent control mean at 30 mg/kg/day | Fully reversed after 4-week recovery |

The dog gives the lower exposure at the NOAEL and anchors the exposure margin in Section 1.2.4. The two target organs inform monitoring in this study: renal function is an eligibility criterion (estimated glomerular filtration rate of 80 mL/min/1.73 m² or above by the CKD-EPI 2021 equation; Section 4) and is monitored on treatment, and liver biochemistry is monitored, with confirmed transaminase elevation a dose-limiting toxicity criterion (Section 7).

Safety pharmacology findings are as follows.

| Assessment | Finding |
|---|---|
| hERG (human ether-à-go-go-related gene) inhibition | Half-maximal inhibitory concentration (IC50) 30 µM |
| In vivo QT | No effect on the QTc interval in telemetered dogs at single doses up to 30 mg/kg |
| Central nervous system (Irwin) and respiratory, rat | No effects at single doses up to 150 mg/kg |

The predicted steady-state Cmax at 50 mg of 400 ng/mL corresponds to approximately 1 µM (400 ng/mL ÷ 400 g/mol), a margin of approximately 30-fold to the hERG IC50 of 30 µM on total concentration; with approximately 90% protein binding, the unbound margin is larger. Electrocardiogram (ECG) monitoring is nonetheless included (Section 6), because these data do not replace human QT characterization.

Genotoxicity was assessed in three assays, all negative: bacterial reverse mutation (Ames), in vitro micronucleus in human lymphocytes, and in vivo rat bone marrow micronucleus. Embryo-fetal development studies in rats and rabbits are complete and showed no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily. Contraception requirements are set out in Section 4.

### 1.2.3 Prior Human Experience

ALV-412 has been given to humans in the completed SAD study ALV-412-101 in healthy volunteers, at single doses of 10, 25, 50, and 100 mg. Single doses of 10 to 100 mg were well tolerated. Mild headache occurred in 2 of 6 participants at 100 mg and resolved without treatment, and no ALT or AST value was above the upper limit of normal at any dose. [SPONSOR TO SUPPLY: number of participants dosed per SAD cohort, number on placebo, and the overall adverse event summary for ALV-412-101, including events at 10, 25, and 50 mg].

Single-dose PK were dose-proportional across the range studied:

| Dose (mg) | Cmax (ng/mL) | AUCinf (ng·h/mL) | Half-life (h) | Tmax (h) |
|---|---|---|---|---|
| 10 | 60 | 900 | 12 | 1.5 |
| 25 | 150 | 2250 | 12 | 1.5 |
| 50 | 300 | 4500 | 12 | 1.5 |
| 100 | 600 | 9000 | 12 | 1.5 |

With a half-life of 12 hours and once-daily dosing, accumulation is expected. The accumulation ratio for first-order kinetics is R = 1 ÷ (1 − e^(−k·τ)), where k = ln 2 ÷ 12 h = 0.0578 h⁻¹ and τ = 24 h; e^(−1.386) = 0.25, so R = 1.33. Applied to the single-dose Cmax at 50 mg (300 ng/mL), this gives a predicted steady-state Cmax of approximately 400 ng/mL, consistent with the Investigator's Brochure. This assumes linear, time-independent kinetics, which are characterized in this study and not assumed (Section 8).

### 1.2.4 Dose Rationale

The doses are 10, 25, and 50 mg once daily for 28 days in sequential cohorts, with a starting dose of 10 mg (escalation scheme in Section 3). These doses lie within the 10 to 100 mg range well tolerated as single doses in study ALV-412-101; the highest dose in this study is half the highest single dose already given to humans.

The exposure margins to the NOAELs support this range. The predicted steady-state Cmax at 50 mg (400 ng/mL) is about one sixth of the Cmax at the dog NOAEL (2500 ng/mL; 2500 ÷ 400 = 6.25). Under linear kinetics the predicted steady-state AUC0-24 at 50 mg equals the single-dose AUCinf of 4500 ng·h/mL, compared with 30000 ng·h/mL at the dog NOAEL, a margin of approximately 6.7-fold. Margins to the rat NOAEL (Cmax 6000 ng/mL; AUC 60000 ng·h/mL) are approximately 15-fold on Cmax and 13-fold on AUC. Exposure at the highest planned dose is therefore below the NOAEL exposures in both species, and the 91-day GLP studies cover the planned 28-day dosing duration.

The 10 to 50 mg range is intended to characterize the exposure-safety relationship over exposures of potential relevance to patient dosing. [SPONSOR TO SUPPLY: the projected efficacious dose or exposure range in patients with MASH and its basis, if available]. The dose-limiting toxicity criteria and escalation decision rules are described in Sections 3 and 7.

### 1.2.5 Design Rationale

Healthy volunteers allow the safety, tolerability, and PK of a new chemical entity to be characterized before patient exposure without confounding disease; the population is defined in Section 4. Dosing for 28 days allows steady state to be reached (several half-lives of 12 hours), delayed or cumulative effects on the liver and kidney to be observed, and the exposure duration that precedes studies in patients to be provided. Ascending doses in sequential cohorts allow safety and PK at each dose to be reviewed before the next is given, and a double-blind, placebo-controlled design with 4:1 randomization allows effects attributable to ALV-412 to be distinguished from background events. Sentinel dosing, cohort structure, and escalation decisions by the Safety Review Committee are described in Section 3; safety monitoring and stopping rules are in Section 7.

---

## Scoring sheet

| Pair | Prefer (A/B/–) | Accuracy A | Accuracy B | Register A | Register B | Edit A | Edit B | Deciding difference |
|---|---|---|---|---|---|---|---|---|
| P1 | | | | | | | | |
| P2 | | | | | | | | |
| P3 | | | | | | | | |
| P4 | | | | | | | | |
| P5 | | | | | | | | |
| P6 | | | | | | | | |
| P7 | | | | | | | | |
| P8 | | | | | | | | |
