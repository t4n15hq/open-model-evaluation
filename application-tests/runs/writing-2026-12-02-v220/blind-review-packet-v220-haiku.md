# Blind review packet: regulatory writing

Each pair below is the same section written twice, by two different writers, from the same synthetic study inputs, through the same application prompts. The writers are called A and B; which is which changes from pair to pair. Writer names and any self-references have been removed. Do not open the matching `blind-review-key-v220-haiku.json` until every pair is scored.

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

### P1 — Writer B (1115 words)

## 1.1 Study Background and Scientific Rationale

The intended target indication is [SPONSOR TO SUPPLY: intended target indication]. The investigational product, ALV-412, is being developed for metabolic dysfunction-associated steatohepatitis (MASH), a progressive form of fatty liver disease in which hepatic fat accumulation is accompanied by hepatocellular injury and inflammation that can lead to fibrosis and cirrhosis. No approved therapy addresses the underlying lipogenic drivers of the disease in every patient group, and the development program is intended to provide an oral option that acts on hepatic de novo lipogenesis. This study does not enroll patients with MASH. It enrolls healthy adult volunteers because the first clinical question for a new chemical entity with a hepatic target and a liver-directed toxicology signal is whether repeated dosing is safe and tolerable and what exposure it produces in humans. Answering that question in healthy volunteers, under controlled conditions and with a stopping framework applied to a population without disease, is the appropriate next step before studies in patients, whose underlying liver disease, comorbidities and concomitant medications would confound the assessment of safety and pharmacokinetics. Population selection, eligibility and the justification for healthy volunteers are described in Section 4.

## 1.2 Investigational Product Rationale

### 1.2.1 Mechanism of Action and Physicochemical Profile

ALV-412 is a synthetic, orally administered small molecule with a molecular weight of 400 daltons. It is a selective inhibitor of hepatic de novo lipogenesis. The molecular target and the mechanism of action at the level of the enzymatic pathway are [SPONSOR TO SUPPLY: mechanism of action, including the specific molecular target]. ALV-412 is approximately 90% bound to plasma proteins, and it is metabolized by cytochrome P450 3A4 (CYP3A4). Because CYP3A4 is the principal metabolic route, co-administration with strong or moderate inhibitors or inducers of this enzyme would alter exposure, and the rationale for the corresponding restrictions is given in Section 5.

### 1.2.2 Nonclinical Safety Profile

Repeat-dose toxicity was characterized in two Good Laboratory Practice (GLP) studies, each 91 days long with a 4-week recovery period, one in rats and one in dogs. In the rat study the no-observed-adverse-effect level (NOAEL) was 50 mg/kg/day, at which the observed exposure was a maximum plasma concentration (Cmax) of 6000 ng/mL and an area under the concentration-time curve (AUC) of 60000 ng·h/mL. The target organ at higher doses was the kidney, with minimal renal tubular basophilia at 150 mg/kg/day that was fully reversed after the recovery period. In the dog study the NOAEL was 10 mg/kg/day, at which the observed exposure was a Cmax of 2500 ng/mL and an AUC of 30000 ng·h/mL. The target organ was the liver, with hepatocellular hypertrophy and alanine aminotransferase (ALT) elevations up to 2.5 times the concurrent control mean at 30 mg/kg/day, both fully reversed after the recovery period. The liver is therefore the principal organ of concern for a hepatically targeted agent in humans, and the liver-related dose-limiting toxicity and stopping criteria applied in this study are set out in Section 7.

Safety pharmacology showed an inhibitory concentration at 50% (IC50) for the human ether-à-go-go-related gene (hERG) channel of 30 µM. In telemetered dogs, single doses up to 30 mg/kg produced no effect on the QTc interval. Rat central nervous system (Irwin) and respiratory studies at single doses up to 150 mg/kg showed no effects. Genotoxicity was assessed in a bacterial reverse mutation (Ames) assay, an in vitro micronucleus assay in human lymphocytes, and an in vivo rat bone marrow micronucleus assay, all of which were negative. Embryo-fetal development studies in rats and rabbits are complete, with no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily.

### 1.2.3 Earlier Human Data and Dose Rationale

Earlier human data come from a single ascending dose study, ALV-412-101, in healthy volunteers at single doses of 10 mg, 25 mg, 50 mg and 100 mg. Exposure was dose-proportional. At 10 mg the Cmax was 60 µg/L (60 ng/mL) and the AUC to infinity was 900 ng·h/mL; at 50 mg the Cmax was 300 ng/mL and the AUC to infinity was 4500 ng·h/mL; at 100 mg the Cmax was 600 ng/mL and the AUC to infinity was 9000 ng·h/mL. The median time to maximum concentration was 1.5 hours and the half-life was approximately 12 hours at every dose level. One mild headache occurred in two of six participants at the 100 mg dose and resolved without treatment. No alanine aminotransferase or aspartate aminotransferase value exceeded the upper limit of normal at any dose. Single doses up to 100 mg were therefore well tolerated.

The three dose levels of this study, 10 mg, 25 mg and 50 mg given once daily, were selected to remain within the exposure range already characterized in humans while extending the evaluation to repeated dosing. The predicted steady-state Cmax at 50 mg once daily is 400 ng/mL. Comparison with the nonclinical exposure at the dog NOAEL (Cmax of 2500 ng/mL) gives a margin of approximately 6.25-fold (2500 ÷ 400), which is consistent with the reported figure of about one sixth of the NOAEL Cmax. Comparison with the rat NOAEL gives a larger margin (6000 ÷ 400 = 15-fold). The dog exposure is the more conservative reference because the liver is the target organ of concern and the dog NOAEL Cmax is the lower of the two. The starting dose of 10 mg is accordingly well below the level at which any nonclinical or human effect has been observed, and the dose-escalation scheme and sentinel dosing that apply it are described in Section 3.

### 1.2.4 Design Rationale

The study uses a double-blind, placebo-controlled, randomized design with a 4:1 allocation of active drug to placebo within each cohort. Placebo control allows adverse events, laboratory changes and electrocardiogram (ECG) changes to be attributed to ALV-412 rather than to the study setting. Healthy volunteers are enrolled because the question at this stage is the intrinsic safety, tolerability and pharmacokinetics of repeated dosing, and because the liver and QT signals identified nonclinically require sensitive monitoring in a population without confounding disease. Three ascending cohorts are used so that each dose level is established on the safety and pharmacokinetic data of the preceding one, and a 21-day interval between cohorts allows the 14-day safety assessment window to be completed before the next dose level begins. The 28-day dosing duration covers the period needed to observe repeated-dose exposure and to approach steady state given the approximately 12-hour half-life, and it is longer than the single-dose data that preceded it. The 91-day nonclinical studies support this duration. The dosing sequence, cohort sizes and escalation decisions are described in Section 3, and the population and eligibility criteria are described in Section 4.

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

### P2 — Writer B (1972 words)

## 5.1 Investigational Product Description

The investigational product is ALV-412, a synthetic oral small molecule and a new chemical entity with a molecular weight of 400 and plasma protein binding of 90%. The drug class is [SPONSOR TO SUPPLY: pharmacological class and mechanism of action of ALV-412].

ALV-412 is supplied as a hard capsule for oral administration. Two strengths are used: 10 mg and 25 mg. The 50 mg dose level is given as two 25 mg capsules. Each capsule is identified by a unique kit number on the label. Matching placebo capsules, identical in appearance to the 10 mg and 25 mg capsules, are used for the placebo arm and for the placebo capsules that match the number of active capsules at each dose level.

| Item | Specification |
|---|---|
| Dosage form | Oral hard capsule |
| Strengths | 10 mg and 25 mg ALV-412 per capsule; matching placebo |
| Route of administration | Oral |
| Formulation (excipients, capsule shell) | [SPONSOR TO SUPPLY: qualitative and quantitative composition] |
| Storage temperature | [SPONSOR TO SUPPLY: storage temperature, e.g., 20°C to 25°C] |
| Light sensitivity | [SPONSOR TO SUPPLY: light protection requirement, if any] |
| Shelf life and expiry | [SPONSOR TO SUPPLY: shelf life supported by the stability data] |
| Reconstitution | Not required |

Storage and handling: store capsules in their original containers at the storage temperature stated above, protected from light and moisture, and out of reach of participants. Capsules are not to be opened, split or crushed. Study staff handle capsules with gloves and keep records of receipt, storage, dispensing, return and destruction through the drug accountability process described in Section 5.6. Investigational product that is damaged, past its expiry date or stored outside the stated conditions is quarantined and not dispensed.

## 5.2 Dosing Regimen

**Dose.** The study uses three ascending dose levels, one cohort per level: Cohort 1 receives 10 mg, Cohort 2 receives 25 mg and Cohort 3 receives 50 mg. The starting dose is 10 mg. Each participant receives one dose per day for 28 days. The dose-escalation scheme, including sentinel dosing, cohort spacing and escalation decision rules, is described in Section 3 and is not repeated here.

**Frequency and timing.** ALV-412 or placebo is taken once daily. [PROPOSED – confirm: each dose taken at approximately the same time each morning, not less than 2 hours and not more than 4 hours after the start of breakfast].

**Administration with food and fluid.** Each dose is taken with 240 mL of room-temperature water [PROPOSED – confirm: 240 mL of room-temperature water], whether or not food is eaten. Participants swallow capsules whole and do not chew or open them. Participants remain upright for at least 30 minutes after each dose.

**Dose administration at the site.** The dose is administered by study staff, who observe the participant swallowing each capsule. The participant then drinks an additional fluid volume to confirm complete swallowing. For participants who are not on site on a given day, the dose is taken at home under the instructions in this section and recorded in the participant diary. [PROPOSED – confirm: the participant returns to the site for the first dose of each cohort's dosing period and the first dose at each dose level under direct observation].

**Missed doses.** If a dose is missed and the participant remembers on the same day, the dose is taken as soon as possible on that day. If the participant does not remember until the following day, the missed dose is not taken and the next scheduled dose is taken at the usual time. No double doses are taken. Each missed dose is recorded in the participant diary and reported to the study team at the next contact. Missed doses are assessed for compliance under Section 5.6.

**Vomiting after dosing.** If a participant vomits within 30 minutes of a dose, the participant is not re-dosed on that day. If vomiting occurs more than 30 minutes after a dose, no re-dose is given. The event is recorded as an adverse event under Section 7.

**Dosing schedule across the study.** Dosing starts on Day 1 and continues daily through Day 28. Participants attend the site at the visits specified in Section 6 and do not receive a take-home supply beyond the interval to the next scheduled visit, unless agreed by the Principal Investigator. [PROPOSED – confirm: take-home supply limited to 7 days].

**Infusion, injection and pre-medication.** Not applicable. ALV-412 is administered orally only; no intravenous or subcutaneous administration, infusion rate, pre-medication or injection-site rotation applies.

## 5.3 Treatment Duration and Cycles

ALV-412 is not given in cycles. Each participant receives once-daily dosing for 28 consecutive days (Day 1 to Day 28), and then enters the follow-up period described in Section 6. The total planned treatment duration for each participant is 28 days. Dosing is not extended beyond 28 days in this study.

Criteria for discontinuation of study treatment for an individual participant are:

- a stopping rule under Section 7 is met for that participant, in which case dosing stops permanently;
- a serious adverse event or an adverse event that, in the investigator's judgment, makes continued dosing unsafe for that participant;
- a laboratory or ECG finding that meets a stopping threshold stated in Section 7;
- the participant withdraws consent or is withdrawn from dosing at the investigator's discretion for safety or protocol reasons;
- pregnancy in the participant or the participant's partner, or the participant's failure to maintain the required contraception;
- the participant is lost to follow-up.

Participants who discontinue dosing remain in the study for the assessments in Section 6 unless they withdraw consent. Study treatment is not resumed after permanent discontinuation. There is no rechallenge, dose interruption or dose resumption in healthy volunteers (see Section 5.4).

Discontinuation of dosing for the study as a whole follows the pause and stop rules in Section 7 and the decisions of the Safety Review Committee (SRC).

## 5.4 Dose Modifications

Healthy volunteers receive a fixed dose for the duration of dosing, and no dose reduction, interruption or resumption is permitted. Dose modification is therefore not a treatment option for an adverse event in this study. Each adverse event is managed as follows.

| Event category | Required action |
|---|---|
| Grade 1 to 2 adverse event, not related or unlikely related | Continue the assigned dose; record the event; assess at scheduled visits (Section 6) |
| Grade 1 to 2 adverse event, possibly or probably related | Continue the assigned dose unless it meets a stopping rule; increase monitoring as set out in Section 7; notify the SRC through the study team at the next scheduled review |
| Grade 3 adverse event, related to study drug | Dose-limiting toxicity; the participant stops dosing permanently; escalation is decided by the SRC (see Section 3 and Section 7) |
| Grade 4 or life-threatening adverse event | The participant stops dosing permanently; dosing for the study is paused pending SRC review |
| Serious adverse event, related to study drug | Dosing for the study is paused pending SRC review (see Section 7) |
| ALT or AST above 3 times the upper limit of normal, confirmed on repeat testing | The participant stops dosing permanently; see Section 7 |
| QTcF above 500 ms or increase of more than 60 ms from baseline, confirmed on repeat ECG | The participant stops dosing permanently; see Section 7 |

Grades are assigned using the Common Terminology Criteria for Adverse Events (CTCAE) version named in Section 7. [PROPOSED – confirm: CTCAE v5.0].

Re-escalation: there is no re-escalation within a participant. Once a participant has stopped dosing, that participant does not receive study drug again. Escalation to the next dose level is a study-level decision made by the SRC on blinded data, as described in Section 3.

Class-related considerations: ALV-412 is a substrate of CYP3A4 and was associated with a headache in one earlier study at the 100 mg dose. For healthy volunteers, the anticipated class-related and product-related risks monitored in this study include liver enzyme elevation (see the nonclinical liver finding in the dog 13-week study), QT prolongation (hERG IC50 of 30 µM in vitro), and effects on the kidney (tubular basophilia in the rat 13-week study, reversible). Participants are monitored for these risks as described in Section 6 and Section 7.

## 5.5 Concomitant Medications

**Prohibited medications.** The following are prohibited from 14 days before Day 1 until the end of the study or until the participant's last dose, whichever is later, unless agreed by the investigator:

- strong or moderate CYP3A4 inhibitors and inducers, including grapefruit juice and St John's wort, within 14 days or 5 half-lives, whichever is longer, before Day 1, because ALV-412 is a substrate of CYP3A4 and its exposure could be altered;
- any prescription or non-prescription medicine, herbal remedy or supplement within 14 days before Day 1, except paracetamol up to 2 g per day and hormonal contraception;
- QT-prolonging medicines, because of the QT findings in the nonclinical programme and the QTcF stopping threshold in Section 7;
- hepatotoxic medicines, because of the liver findings in the nonclinical programme and the liver enzyme stopping threshold in Section 7.

**Permitted with caution.** Agents that are permitted but require monitoring or review by the investigator include:

- paracetamol up to 2 g per day, which is permitted and recorded but is a hepatic concern at higher exposure; the participant's liver monitoring is reviewed if paracetamol use increases;
- hormonal contraception, which is permitted as the required method of contraception and is recorded;
- any agent identified during the study as a CYP3A4 inhibitor or inducer, a QT-prolonging agent or a hepatotoxic agent, which is reviewed by the investigator before the participant continues dosing.

**Required supportive medications.** No prophylaxis, pre-medication or growth factor support is required for healthy volunteers receiving ALV-412. Treatment of adverse events, where needed, is at the investigator's discretion and is recorded in the case report form.

**Washout.** Washout periods are the periods stated above. Medicines that are stopped to meet the washout requirement are recorded with their stop date.

## 5.6 Treatment Compliance Monitoring

**Methods.** Compliance is assessed by:

- drug accountability: capsules dispensed, returned and remaining, reconciled at each dosing visit against the number of doses expected;
- participant diary: each dose is recorded with the date and time taken, and any missed doses and their reasons;
- pharmacokinetic sampling, where collected, which serves as a surrogate check that doses were taken (sampling timing is set out in Section 6).

Electronic monitoring devices are not used in this study unless specified by the sponsor. [SPONSOR TO SUPPLY: whether electronic monitoring is used].

**Definition of adequate compliance.** Adequate compliance is taking at least 80% of planned doses per cycle, unless medically justified. Because this study has no cycles, adequate compliance is defined over the 28-day dosing period as at least 80% of the 28 planned doses taken (at least 23 of 28 doses).

**Procedures for non-compliance.** When a participant's compliance is below the threshold:

- the investigator is informed by the study team on the same day that the shortfall is identified;
- the reasons for missed doses are established and recorded;
- the participant is counselled on the dosing schedule and provided with written reminders;
- the reason is assessed for any safety implication, and any adverse event is recorded under Section 7;
- the non-compliance and the actions taken are documented in the case report form and reviewed at the next monitoring visit.

Non-compliance is not in itself a reason to stop dosing for a healthy volunteer. Persistent non-compliance may lead the investigator to withdraw the participant from the study, with the participant informed and the decision recorded.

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

### P3 — Writer B (1635 words)

## 3.1 Description of Trial Design

This is a Phase 1, randomized, double-blind, placebo-controlled, dose-escalation study of ALV-412 administered as multiple ascending oral doses to healthy adult volunteers. ALV-412 is an investigational oral small molecule, a new chemical entity, being developed for metabolic dysfunction-associated steatohepatitis (MASH). This study enrolls healthy volunteers only. The study evaluates the safety and tolerability of once-daily oral dosing for 28 days in healthy adults.

**Blinding.** The study is double-blind: participants, investigators and study staff who assess participants are blinded to treatment assignment. Blinded safety, electrocardiogram (ECG) and laboratory data are reviewed by the Safety Review Committee (SRC). Treatment is unblinded for a participant or a cohort only when a safety decision requires it.

**Randomization.** Participants within each cohort are randomized 4:1 to ALV-412 or placebo. The randomization method and the allocation procedure are described in Section 5.

**Control.** The control is matching placebo capsules, given in the same number as the active dose, once daily, orally, for 28 days.

**Dose escalation.** The study uses a sequential, cohort-based design with three ascending dose levels of ALV-412: Cohort 1 at 10 mg, Cohort 2 at 25 mg and Cohort 3 at 50 mg, each given once daily. The starting dose is 10 mg. Each cohort is dosed in turn; the next cohort starts only after the previous cohort's escalation decision. The sentinel dosing procedure, the cohort spacing and the escalation review window are set out in the next subsection and in Section 6.

Arm summary (authoritative):

| Arm | Type | Intervention | Planned participants |
|---|---|---|---|
| ALV-412 | Experimental | ALV-412, 10 mg, 25 mg or 50 mg by cohort, once daily | 24 |
| Placebo | Placebo | Matching placebo, once daily | 6 |

The planned total is 30 participants. Each dose cohort includes participants on ALV-412 and placebo at the 4:1 ratio, so the planned numbers per cohort are 8 on ALV-412 and 2 on placebo across three cohorts, giving the arm totals above. [SPONSOR TO SUPPLY: the number of participants per cohort, and confirmation that the 4:1 allocation is applied within each cohort.]

**Sentinel dosing and cohort sequencing.** Within each cohort, two participants are dosed first as sentinels (one on ALV-412 and one on placebo is not assumed; the sentinel allocation is set by the randomization in Section 5). The sentinels are observed for 48 hours after their first dose before the remaining participants in the cohort are dosed. Cohorts are spaced by 21 days.

**Escalation review.** Escalation to the next dose level occurs only after the SRC has reviewed blinded safety, ECG and laboratory data through Day 14 of the previous cohort, and only if the predicted exposure at the next dose remains below the exposure limits in Section 6. Dose-limiting toxicity (DLT) is assessed from Day 1 to Day 14 of each cohort.

**Duration.** Each participant takes part for up to 10 weeks (42 days). The schedule is:

- Screening: from Day -28 (earliest screening start) to Day -2 of admission.
- Treatment: from Day -1 (admission) to Day 28 (last dose), with Day 29 as the first post-dosing visit.
- Follow-up: Day 35 and Day 42 (end of study).

Visit-by-visit assessments are in Section 7.

**Overall duration.** The study is planned to last 10 weeks for each participant. The overall study duration depends on enrollment and on the escalation timeline across the three cohorts. [SPONSOR TO SUPPLY: the planned overall study duration from first participant in to last participant out, and the enrollment period.]

## 3.2 Rationale for Trial Design

**Why this design answers the objectives.** The primary objective is to evaluate the safety and tolerability of multiple ascending oral doses of ALV-412 given once daily for 28 days in healthy adults, and the primary endpoint is the incidence, severity and relatedness of treatment-emergent adverse events. A randomized, double-blind, placebo-controlled design allows the study to separate drug-related events from background and procedure-related events, which the primary endpoint requires. Dosing for 28 days matches the intended treatment duration in the MASH development program and is supported by the 91-day GLP repeat-dose studies in rats and dogs, which exceed the study dosing period. Sentinel dosing, cohort spacing and a Day 14 review window provide safety data for each dose before escalation, which a multiple ascending dose design needs in a healthy population.

**Comparator choice.** A placebo comparator is used because the study is in healthy volunteers and has no active treatment to serve as a reference for adverse-event incidence. Placebo gives the background rate of adverse events, ECG changes and laboratory abnormalities over the same period, against which the rate on ALV-412 is compared. No active comparator is included because none is needed to answer the safety and tolerability objective.

**Dose choice.** The starting dose of 10 mg is the lowest dose in the single ascending dose study ALV-412-101 in healthy volunteers. The three dose levels, 10 mg, 25 mg and 50 mg, are set within the earlier human single-dose range (10 mg, 25 mg, 50 mg and 100 mg), so the highest dose of this study, 50 mg, is below the highest dose already given to humans (100 mg). The exposure data support this choice. In the single-dose study, Cmax and AUCinf rose in proportion to dose (Cmax 60 ng/mL at 10 mg, 150 ng/mL at 25 mg, 300 ng/mL at 50 mg and 600 ng/mL at 100 mg; AUCinf 900, 2250, 4500 and 9000 ng·h/mL respectively), and the dose-proportional pharmacokinetics were noted in the earlier data. Half-life was 12 hours and Tmax 1.5 hours at all doses. At the 100 mg dose, one participant in six reported mild headache that resolved without treatment, and no ALT or AST value was above the upper limit of normal at any dose.

Nonclinical data support the dose range. In the 13-week GLP oral toxicity studies with a 4-week recovery period, the no-observed-adverse-effect level (NOAEL) was 50 mg/kg/day in rats and 10 mg/kg/day in dogs. At the NOAEL, rat exposure was Cmax 6000 ng/mL and AUC 60000 ng·h/mL; dog exposure at the NOAEL was Cmax 2500 ng/mL and AUC 30000 ng·h/mL. The target organ findings were minimal renal tubular basophilia in rats at 150 mg/kg/day and hepatocellular hypertrophy in dogs at 30 mg/kg/day, with ALT up to 2.5 times the concurrent control mean; both were fully reversed after the 4-week recovery period. The reference body weight used for dose conversion is 60 kg. The exposure limits set for this study are Cmax 1250 ng/mL and AUC 15000 ng·h/mL, which are below the rat and dog exposures at their respective NOAELs. The predicted exposure at each dose must stay below these limits before escalation. The herg IC50 is 30 µM. There was no effect on the QTc interval in telemetered dogs at single doses up to 30 mg/kg, and the reproductive toxicity studies are complete, with no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily.

The product is a substrate of CYP3A4. Concomitant medicines that inhibit or induce CYP3A4 are restricted (see Section 5).

## 3.3 Access to Trial Intervention After End of Trial

Because this is a Phase 1 study in healthy volunteers, no post-trial access to ALV-412 is planned. Participants are not expected to need continued study drug after the 28-day dosing period. Any request for continued access, or for treatment of an adverse event after the end of the study, is handled through the medical follow-up described in Section 7 and the arrangements in Section 9. [SPONSOR TO SUPPLY: confirmation that no post-trial access program is planned, and any post-trial medical follow-up arrangements, if different from Section 9.]

## 3.4 Start and End of Trial Definitions

**Start of trial.** The trial starts when the first participant gives written informed consent for a study-specific procedure, including screening. Screening starts on Day -28 at the earliest. The first-participant-in date is recorded as the date of the first informed consent signed by any participant in the study.

**End of trial.** The trial ends at the last participant's last visit, which is the Day 42 (end of study) visit for the final participant enrolled. The end-of-trial date is the date of that visit for the last participant. [PROPOSED – confirm: end of trial is defined as the last participant's last visit, with the database lock and the final study report to follow.]

Participant-level end of study is the Day 42 visit, or earlier discontinuation as described in Section 6.

## 3.5 Stopping Rules

Stopping rules and the safety monitoring procedure are defined in Section 6. This subsection states how they apply to the trial design.

**Individual participant stopping rules.** A participant stops dosing permanently, and there is no dose reduction, interruption and resumption, or rechallenge, when any of the following occurs:

- ALT or AST above 3 times the upper limit of normal, confirmed on repeat testing within 72 hours.
- ALT or AST above 3 times the upper limit of normal together with total bilirubin above 2 times the upper limit of normal (a potential Hy's law case); this also pauses all dosing pending review.
- QTcF above 500 ms or an increase of more than 60 ms from baseline, confirmed on repeat ECG.

**Cohort-level stopping rules.** Dose escalation is paused for a cohort when two participants in that cohort have a severe adverse event considered related to study drug.

**Trial-level stopping rules.** All dosing is paused across the study when either of the following occurs:

- One death considered related to study drug.
- One serious adverse event considered related to study drug, pending SRC review.

Dosing resumes only after review by the Safety Review Committee (SRC) and the decision is documented. The SRC's authority, membership and review procedure are described in Section 6 and Section 9.

---

## P4. Protocol (ICH M11 template), section 8: STATISTICAL CONSIDERATIONS

**Case:** `docgen-studio-protocol-ich-m11`. ALV-412. The same clean ALV-412 definition written with the ICH M11 template, to test template adherence and the fixed blocks under it.

### P4 — Writer A (1281 words)

## 8.1 Analysis Sets

The analysis sets for this study are defined as follows.

- **Safety analysis set:** all randomized participants who receive at least one dose of study drug (ALV-412 or placebo). Participants are analyzed by the treatment they actually received.
- **Pharmacokinetic (PK) analysis set:** all participants in the safety analysis set who have at least one evaluable ALV-412 concentration-time profile on Day 1 or Day 28. The criteria for evaluability, including handling of protocol-deviant sampling times, will be defined in the Statistical Analysis Plan (SAP) before database lock. [SPONSOR TO SUPPLY: the PK sampling times and the evaluability criteria, if these are to be stated in the protocol rather than the SAP]
- **Randomized set:** all participants randomized to a cohort, regardless of whether study drug was received.

## 8.2 Analyses Supporting Primary Objective

### 8.2.1 Primary Objective and Estimand

The primary objective is to evaluate the safety and tolerability of multiple ascending oral doses of ALV-412 given once daily for 28 days in healthy adults. The primary endpoint is the incidence, severity and relatedness of treatment-emergent adverse events (TEAEs), graded using the Common Terminology Criteria for Adverse Events (CTCAE) v5.0, assessed through Day 42 (end of study).

The primary estimand is defined as follows:

- **Population:** all randomized participants who receive at least one dose of study drug.
- **Treatment:** ALV-412 at the assigned dose level, compared with pooled placebo.
- **Variable:** incidence, severity and relatedness of TEAEs.
- **Intercurrent event strategy:** treatment policy. TEAEs occurring after early discontinuation of study drug are included in the analysis.
- **Summary measure:** number and percentage of participants with each TEAE, by dose level and for pooled placebo.

### 8.2.2 Statistical Model

The primary endpoint is a descriptive safety endpoint. No hypothesis test of superiority or non-inferiority is performed. For each TEAE preferred term and system organ class, the number and percentage of participants reporting the event will be presented by dose level (10 mg, 25 mg, 50 mg) and for pooled placebo. Exact (Clopper-Pearson) 95% confidence intervals will be provided for the proportion of participants with any TEAE, by dose level. Severity (CTCAE Grade) and relatedness to study drug will be summarized as counts and percentages of participants and events by dose level.

### 8.2.3 Handling of Intercurrent Events and Missing Data

- **Early discontinuation:** under the treatment policy strategy, all TEAEs are included regardless of whether the participant continued dosing. Reasons for discontinuation are summarized separately (see Section 6).
- **Missing safety data:** no imputation is applied to TEAE data. Participants lost to follow-up before Day 42 are reported as such, and the number of participants with incomplete safety follow-up is presented by dose level.

### 8.2.4 Sensitivity Analyses

Sensitivity analyses will examine the robustness of the primary descriptive summaries to the choice of MedDRA coding version and to the inclusion or exclusion of events with onset before first dose. These analyses will be specified in the SAP. [PROPOSED – confirm: sensitivity analyses limited to coding-version and pre-dose-onset exclusions, specified in the SAP]

## 8.3 Analyses Supporting Secondary Objectives

The secondary objective is to characterize the pharmacokinetics of ALV-412 after the first dose and at steady state. The secondary endpoints are:

- Maximum plasma concentration (Cmax), time to maximum concentration (Tmax) and area under the concentration-time curve from 0 to 24 hours (AUC0-24) of ALV-412 on Day 1 and Day 28.
- The accumulation ratio of AUC0-24 (Day 28 over Day 1).

PK parameters will be derived by non-compartmental analysis in the PK analysis set. Cmax and AUC0-24 will be reported in ng/mL and ng·h/mL respectively, with Tmax in hours. Descriptive statistics (n, mean, standard deviation, median, minimum and maximum; geometric mean and geometric coefficient of variation for log-normally distributed parameters) will be presented by dose level for each day. The accumulation ratio will be summarized descriptively by dose level. No formal hypothesis testing is planned. [PROPOSED – confirm: non-compartmental analysis with descriptive summaries by dose level, no formal hypothesis testing]

## 8.4 Safety Analyses

Safety is assessed through the analyses in Section 8.2 for TEAEs and additionally through the following analyses, all performed in the safety analysis set and summarized by dose level and for pooled placebo:

- Clinical laboratory parameters (hematology, chemistry and urinalysis), presented as summary statistics and shifts from baseline, with counts of participants meeting predefined abnormality thresholds.
- Vital signs and electrocardiogram (ECG) parameters, including QTcF intervals, presented as summary statistics, changes from baseline and counts of participants with QTcF above 450 ms and above 500 ms, or an increase from baseline of more than 60 ms.
- Counts of serious adverse events (SAEs), adverse events leading to discontinuation, and deaths.
- Counts of dose-limiting toxicities (DLTs) by cohort, as defined in Section 6, within the Day 1 to Day 14 assessment window.

Liver safety is summarized as counts of participants with alanine aminotransferase (ALT) or aspartate aminotransferase (AST) above 3 times the upper limit of normal (ULN), with confirmation on repeat testing, consistent with the DLT definition in Section 6.

Dose escalation decisions are made by the Safety Review Committee (SRC), which reviews blinded data. Treatment is unblinded for a participant or a cohort only when a safety decision requires it. Escalation to the next cohort is decided on 14 days of data per cohort. Details of the escalation and stopping rules are in Section 6.

## 8.5 Other Analyses

Demographic and baseline characteristics (age, sex, race, ethnicity, body mass index and baseline concomitant medications) will be summarized descriptively by dose level and for pooled placebo in the safety analysis set. Compliance with dosing, measured as the proportion of scheduled doses taken, will be summarized descriptively. Any additional exploratory analyses will be defined in the SAP prior to database lock.

## 8.6 Interim Analyses

The study does not include a formal interim efficacy analysis. Safety reviews occur at the cohort level as described in Section 8.4 and Section 6. Each cohort is 21 days apart and escalation is decided on 14 days of data per cohort. No statistical stopping boundaries are applied; stopping decisions are safety-based and made by the SRC using the predefined DLT criteria in Section 6. [PROPOSED – confirm: safety-based review at cohort level with no formal statistical stopping boundaries]

## 8.7 Sample Size Determination

The study plans 30 participants, randomized 4:1 within each of three cohorts of 10 participants (8 receiving ALV-412 and 2 receiving placebo), giving 24 participants on ALV-412 and 6 on placebo in total. The sample size is not based on a formal power calculation. It is customary for a multiple ascending dose study of this kind.

The recorded assumptions are as follows:

| Parameter | Value |
|---|---|
| Cohorts | 3 (one per dose level) |
| Participants per cohort | 10 |
| Randomization ratio | 4:1 (ALV-412:placebo) |
| Participants on ALV-412 (total) | 24 |
| Participants on placebo (total) | 6 |
| Assumed true incidence of event | 7% |
| Participants on ALV-412 used in the calculation | 24 |
| Probability of observing at least one event | 81% |
| Effect size, variability, alpha and power | Not applicable (descriptive safety design) |
| Dropout allowance | [SPONSOR TO SUPPLY: planned dropout allowance, if any, beyond the 30 randomized] |

Under these assumptions, the probability of observing at least one event among the 24 participants receiving ALV-412, with a true incidence of 7%, is approximately 81%. This quantity describes the study's ability to detect at least one occurrence of a rare event and is not a power calculation for a comparative hypothesis. The study is not sized to detect a difference between ALV-412 and placebo.

### P4 — Writer B (2100 words)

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

### P5 — Writer B (2689 words)

## 2.1 Composition and Formulation

BRX-208 is supplied as 10 mg and 50 mg immediate-release film-coated tablets for oral administration. Each tablet is formulated as a direct-blend, dry-granulated tablet core with a film coat. The qualitative and quantitative composition of each strength is given in Table 2.1.1. All excipients are compendial (USP/NF).

**Table 2.1.1. Quantitative Composition per Tablet**

| Component | Function | 10 mg tablet (mg) | 50 mg tablet (mg) | Compendial status |
|---|---|---|---|---|
| BRX-208 (free base) | Active ingredient | 10.0 | 50.0 | Drug substance (Section 1) |
| Microcrystalline cellulose | Diluent and binder | 104.0 | 64.0 | USP/NF |
| Lactose monohydrate | Diluent | 60.0 | 60.0 | USP/NF |
| Croscarmellose sodium | Disintegrant | 8.0 | 8.0 | USP/NF |
| Colloidal silicon dioxide | Glidant | 2.0 | 2.0 | USP/NF |
| Magnesium stearate | Lubricant | 2.0 | 2.0 | USP/NF |
| **Tablet core subtotal** | | **186.0** | **186.0** | |
| Opadry white (film coat) | Film coat | 6.0 | 6.0 | Refer to supplier monograph [SPONSOR TO SUPPLY: Opadry white product grade and supplier] |
| **Total tablet weight** | | **192.0** | **192.0** | |

The 10 mg and 50 mg tablets have identical tablet core and total tablet weight. The strengths differ only in the active ingredient quantity and the proportion of microcrystalline cellulose, which is reduced by 40.0 mg in the 50 mg tablet to compensate for the 40.0 mg increase in BRX-208. Because the diluent is adjusted and the total tablet weight is unchanged, the two strengths share the same compression tooling and process parameters.

**Excipient selection and compatibility.** The excipients were selected for their established functions in immediate-release solid oral dosage forms and their compendial status.

- Microcrystalline cellulose provides bulk and binding for direct compaction and roller compaction, and supports tablet hardness at the roller-compacted granule stage.
- Lactose monohydrate is a water-soluble diluent that contributes to bulk density and tablet mass uniformity.
- Croscarmellose sodium is a superdisintegrant. It supports rapid tablet disintegration, which is relevant because BRX-208 has pH-dependent aqueous solubility (0.9 mg/mL at pH 1.2; 0.05 mg/mL at pH 6.8), so prompt disintegration supports dissolution of the drug at the time of dosing.
- Colloidal silicon dioxide is a glidant that improves powder flow during blending and compression.
- Magnesium stearate is a lubricant that reduces die-wall friction and prevents sticking during compression. It is added at the final blending step to limit over-lubrication.
- Opadry white is a film coat applied for appearance, handling, and identification.

BRX-208 is a non-hygroscopic crystalline solid in a single polymorphic form (Form A). The excipients above are not known to induce a phase change or hydrolysis of this form under the conditions of manufacture. Compatibility is addressed in Section 2.2.

The drug product contains no excipient for which a specific safety concern in humans has been identified in the inputs. Excipient levels are within the ranges normally used for these functions in oral solid dosage forms. [PROPOSED – confirm: excipient levels are within established oral use levels per the USP/NF monograph or the IID Inactive Ingredient Database; sponsor to confirm the cited maximum potency for each excipient at the proposed daily dose.]

## 2.2 Pharmaceutical Development

**Biopharmaceutical classification.** BRX-208 has aqueous solubility of 0.9 mg/mL at pH 1.2 and 0.05 mg/mL at pH 6.8. Oral bioavailability in the nonclinical species is 65% in rat and 72% in dog. Based on these solubility values and the oral bioavailability data, the biopharmaceutical classification system (BCS) class of BRX-208 is to be confirmed. [SPONSOR TO SUPPLY: BCS class assignment with the permeability data and the dose-solubility volume calculation at the highest strength; the highest strength of 50 mg requires a volume of 250 mL or less across pH 1.2 to 6.8 for high solubility, and the solubility at pH 6.8 of 0.05 mg/mL indicates the drug is not highly soluble across the physiological pH range.]

On the available solubility data, the formulation strategy addresses dissolution in the acidic and near-neutral environments of the gastrointestinal tract. Rapid disintegration (croscarmellose sodium), a wetting-compatible diluent system, and a dissolution specification at a single time point at 30 minutes in 0.1 N HCl are directed at the pH-dependent solubility profile. The dissolution method is described in Section 2.4.

**Target product profile.** The target product profile for this Phase 1 immediate-release tablet is: a stable, non-hygroscopic oral tablet with uniform content at a 10 mg and a 50 mg strength; compression and film coating suitable for a scalable manufacturing process; release characteristics that give dissolution of at least 80% in 30 minutes in 0.1 N HCl; and a shelf life adequate for the planned clinical supply period.

**Key formulation variables and selection.** [SPONSOR TO SUPPLY: prototype formulations evaluated, the key formulation variables studied (for example disintegrant level, diluent ratio, lubricant level and mixing time), the results that led to selection of the proposed composition, and the optimization rationale. The inputs state the composition and its justification by excipient function, but do not provide the development data that support the selection of the final composition over alternatives.]

**Compatibility studies.** [SPONSOR TO SUPPLY: API-excipient compatibility study design, conditions, duration and results (for example binary mixtures stored under accelerated conditions, analyzed for degradation products). The inputs do not report a compatibility study.] [SPONSOR TO SUPPLY: container compatibility results for the white HDPE bottle with the polypropylene closure and induction-sealed liner, including any leachable or extractable data, and the silica gel desiccant canister. The inputs state the bottle and closure resin comply with 21 CFR 174-186 food-contact requirements but do not report a container compatibility or extractables and leachables study.]

**Manufacturing process development overview.** The commercial-scale process described in Section 2.3 is a direct blend with dry granulation by roller compaction, which avoids the use of water or a granulating solvent. [SPONSOR TO SUPPLY: process development summary, including the development batch sizes, the process parameters evaluated during development, and the rationale for choosing roller compaction over wet granulation or direct compression. The inputs do not report development batches.]

## 2.3 Manufacturing Process Overview

**Dosage form.** Immediate-release, film-coated oral tablet, 10 mg and 50 mg.

**Process flow.** The manufacturing process consists of the following operations in sequence:

1. Dispensing of BRX-208 and the intragranular excipients (microcrystalline cellulose, lactose monohydrate, croscarmellose sodium, colloidal silicon dioxide, as applicable to the tablet core composition).
2. Direct blending of BRX-208 with the intragranular excipients.
3. Dry granulation by roller compaction.
4. Milling of the roller-compacted ribbons to granules.
5. Final blending of the milled granules with magnesium stearate.
6. Compression into tablet cores.
7. Film coating of the tablet cores with Opadry white.

**Batch size and scale.** The batch size is 30,000 tablets. [SPONSOR TO SUPPLY: batch quantity in kilograms for the 10 mg and 50 mg strengths, and the proportion of the total batch that is tablet core versus film-coated tablet, given that the tablet core and total tablet weights are 186.0 mg and 192.0 mg, respectively. At the stated weights, a 30,000-tablet batch corresponds to approximately 5.6 kg of film-coated tablets (30,000 × 192.0 mg) and approximately 5.6 kg of tablet core (30,000 × 186.0 mg), before process losses. This calculation is shown for verification only and does not replace the batch record quantities.]

**Critical process parameters and in-process controls.** The following in-process controls are performed. The acceptable ranges for each are to be defined in the batch record.

| Process step | Parameter or in-process control | Acceptance criterion |
|---|---|---|
| Blending (intragranular) | Blend uniformity | [SPONSOR TO SUPPLY: sampling plan and acceptance criterion] |
| Roller compaction | Roll force, roll speed, gap, ribbon density | [SPONSOR TO SUPPLY: ranges] |
| Milling | Granule particle size distribution | [SPONSOR TO SUPPLY: ranges] |
| Final blending | Blend uniformity after lubrication | [SPONSOR TO SUPPLY: ranges and mixing time] |
| Compression | Tablet weight | [SPONSOR TO SUPPLY: limits] |
| Compression | Hardness | [SPONSOR TO SUPPLY: limits] |
| Compression | Disintegration | [SPONSOR TO SUPPLY: limits] |
| Film coating | Coating weight gain, appearance | [SPONSOR TO SUPPLY: limits] |

The in-process controls named in the inputs are blend uniformity, tablet weight, hardness and disintegration. The process parameters for each unit operation are not reported in the inputs and must be supplied.

**Equipment classification.** [SPONSOR TO SUPPLY: equipment list and classification for blender, roller compactor, mill, final blender, tablet press and film coater, including scale and the equipment qualification status.]

**Manufacturing site.** [SPONSOR TO SUPPLY: manufacturing site, to be confirmed. The inputs state manufacture at a contract manufacturer under GMP but do not name the site, its address or its registration number.]

**GMP compliance status.** The drug product is manufactured under current good manufacturing practice (CGMP) at a contract manufacturer. [SPONSOR TO SUPPLY: confirmation of the manufacturer's CGMP compliance status, the most recent FDA inspection date and classification, or the basis for the statement that the facility is compliant with 21 CFR Parts 210 and 211, and the sponsor's audit or qualification of the contract manufacturer.]

## 2.4 Drug Product Specifications

**Table 2.4.1. Drug Product Specification (10 mg and 50 mg tablets)**

| Test | Method | Acceptance criterion |
|---|---|---|
| Appearance | Visual | White, round, film-coated tablet |
| Identity | HPLC retention time; UV spectrum | Conforms to reference |
| Assay | HPLC | 95.0% to 105.0% of label claim |
| Total degradation products | HPLC | NMT 1.0% |
| Any unspecified degradation product | HPLC | NMT 0.10% |
| Content uniformity | USP <905> | Acceptance value NMT 15.0 |
| Dissolution | USP apparatus 2, 50 rpm, 900 mL 0.1 N HCl | Q = 80% at 30 minutes |
| Water | Karl Fischer | NMT 3.0% |
| Microbial limits | USP <1111> | Conforms |

**Specification basis and justification.** The acceptance criteria are compared with the batch results in Section 3.2.P.5.4 (Batch Analysis), and are reported in summary form here.

- Assay (95.0% to 105.0% of label claim) and content uniformity (acceptance value NMT 15.0) are set in the standard range for a single-active immediate-release solid oral dosage form. The batch results for DP-301 (assay 99.6%), DP-302 (assay 100.4%) and DP-303 (assay 99.1%) are within these limits, and the content uniformity acceptance values (3.1, 2.7 and 3.6) are below 15.0.
- Degradation product limits (total NMT 1.0% and any unspecified NMT 0.10%) are consistent with the ICH Q3B(R2) threshold framework for a maximum daily dose of 50 mg. Batch DP-301 (total 0.32%; largest unspecified 0.06%), DP-302 (total 0.28%; largest unspecified 0.05%) and DP-303 (total 0.35%; largest unspecified 0.07%) are within these limits. [CITATION REQUIRES VERIFICATION: ICH Q3B(R2) Impurities in New Drug Products]. Identification and qualification thresholds for degradation products at the maximum daily dose are to be confirmed against the ICH thresholds. [SPONSOR TO SUPPLY: confirmation that no degradation product exceeds the identification threshold, or the identification of any degradation product above the threshold.]
- Dissolution (Q = 80% at 30 minutes, USP apparatus 2, 50 rpm, 900 mL 0.1 N HCl) is set to reflect the release of BRX-208 in the acidic medium. The batch results for DP-301 (93%), DP-302 (95%) and DP-303 (91%) meet this criterion. The dissolution method is to be validated. [SPONSOR TO SUPPLY: dissolution method validation data, and the dissolution profile across the early time points (for example 10, 15 and 20 minutes), and the discriminatory power of the method, which the inputs do not provide.]
- Water (NMT 3.0%) is set above the batch results (DP-301 1.4%; DP-302 1.2%; DP-303 1.6%) to allow for water uptake over shelf life. Water results at 12 months are not reported in the inputs.
- Microbial limits per USP <1111> are appropriate for a non-sterile oral solid dosage form. All three batches comply.

**Matters not covered by the inputs.** The specification does not include a related-substance test that distinguishes specified from unspecified degradation products by name, a particle size or polymorphic form test for the drug product, or a dissolution method validation. [SPONSOR TO SUPPLY: confirmation that the drug product specification is complete for these attributes or the justification for their omission. The drug substance specification includes a polymorphic form test (Form A by XRPD), and the sponsor should confirm whether the drug product requires an equivalent test.]

**Batch analysis results.** The results for the three batches are summarized in Table 2.4.2. Full results are in Section 3.2.P.5.4.

**Table 2.4.2. Summary of Drug Product Batch Results**

| Parameter | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) |
|---|---|---|---|
| Assay (% label claim) | 99.6 | 100.4 | 99.1 |
| Total degradation products (%) | 0.32 | 0.28 | 0.35 |
| Largest unspecified degradation product (%) | 0.06 | 0.05 | 0.07 |
| Content uniformity (AV) | 3.1 | 2.7 | 3.6 |
| Dissolution at 30 minutes (%) | 93 | 95 | 91 |
| Water (%) | 1.4 | 1.2 | 1.6 |
| Microbial limits | Complies | Complies | Complies |

All three batches met specification and are released for clinical use.

## 2.5 Container-Closure System

**Primary container.** The drug product is packaged in a white high-density polyethylene (HDPE) bottle with a capacity of 60 mL. Each bottle contains 30 tablets and a 1 g silica gel desiccant canister. The primary container is closed with a child-resistant polypropylene cap and an induction-sealed liner.

**Material of construction and regulatory status.** The bottle and cap resins comply with 21 CFR 174-186 food-contact requirements. [SPONSOR TO SUPPLY: resin grade, supplier and the USP or Ph. Eur. monograph status of the HDPE and polypropylene materials, the induction-seal liner material and its specification, and the silica gel desiccant specification and supplier.]

**Container-closure integrity testing.** [SPONSOR TO SUPPLY: the container-closure integrity test method, its acceptance criterion and the results. The inputs do not describe a container-closure integrity test or report its results.]

**Child-resistant closure.** The cap is a child-resistant polypropylene closure. The inputs do not state that the closure meets the Poison Prevention Packaging Act (PPPA) requirements. [SPONSOR TO SUPPLY: confirmation that the child-resistant closure complies with the PPPA standard at 16 CFR 1700 for the investigational supply, or a statement that the closure is not subject to PPPA requirements for this clinical supply. This matters because the investigational product is supplied in the United States.]

**Secondary packaging.** [SPONSOR TO SUPPLY: description of the secondary packaging (for example carton), its material and whether it protects the product from light. The photostability result in Section 2.4 applies to the primary container only.]

**Investigational product label.** The label bears the statement "Caution: New Drug - Limited by Federal (or United States) law to investigational use", the protocol number, the product name and strength, the lot number, the storage condition, and the sponsor name and address. [SPONSOR TO SUPPLY: the storage condition text, including the temperature range, which the inputs do not state, and the sponsor name and address.] [PROPOSED – confirm: label includes the expiration or retest date and the statement "Keep out of reach of children"; the investigational label content is to be confirmed against 21 CFR 312.6.]

[INPUT ISSUE REQUIRES SPONSOR DECISION: The proposed shelf life of 12 months at 25 C is stated as the basis for the tablet's expiry, but the stability data for this shelf life have not been fully generated. The long-term data cover 12 months at 25 C / 60% RH, which supports a 12-month shelf life, but the studies continue to 36 months and the 12-month results are the sole basis. The 24-month retest period stated for the drug substance is not transferable to the drug product, and the labeled shelf life must not exceed what the drug product data support. The proposed fix is to label the drug product with a shelf life of 12 months at 25 C and to extend the claim only when the 24-month and 36-month results are available, as the data permit under ICH Q1E.]

---

## P6. IND CMC, section 5: STABILITY

**Case:** `docgen-ind-cmc-clean`. BRX-208. A clean Phase 1 IND for 10 mg and 50 mg film-coated tablets: complete specifications, three conforming batches, 12-month stability supporting a 12-month shelf life. Method validation data and excipient lot numbers are left out on purpose.

### P6 — Writer A (2185 words)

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

### P6 — Writer B (1481 words)

## 5.1 Stability Study Design — Drug Substance

The drug substance stability program for BRX-208 free base (synthetic) will follow ICH Q1A(R2) and FDA stability guidance for IND submissions. The program will be conducted on batches manufactured at the scale and by the process described in the Manufacturing Information section and will use the stability-indicating analytical methods described in the Controls of Drug Substance and Drug Product section.

| Study | Storage condition | Testing intervals | Status |
|---|---|---|---|
| Long-term | 25°C ± 2°C / 60% RH ± 5% RH | 0, 3, 6, 9, 12, 18, 24, 36 months | Long-term study for the 24-month retest period; 36-month data to be generated as the program continues |
| Intermediate | 30°C ± 2°C / 65% RH ± 5% RH | 0, 3, 6, 9, 12 months | [PROPOSED – confirm: intermediate condition to be initiated only if the accelerated condition shows significant change] |
| Accelerated | 40°C ± 2°C / 75% RH ± 5% RH | 0, 3, 6 months | Planned for all drug substance batches |

The 24-month retest period proposed for the drug substance is supported by the long-term condition at 25°C ± 2°C / 60% RH ± 5% RH. The 36-month long-term target is a commitment that will be generated as the program continues and is not yet supported by data.

Stress testing will be performed on one batch of drug substance to identify degradation pathways and to demonstrate the stability-indicating capability of the analytical methods. Stress conditions will include:

- Heat: elevated temperature in the solid state
- Humidity: elevated relative humidity in the solid state
- Acid hydrolysis and base hydrolysis in solution
- Oxidation
- Photolysis per ICH Q1B

[SPONSOR TO SUPPLY: forced degradation study conditions, durations and the batch used for stress testing]

The drug substance is supplied as a crystalline powder packaged in the container described in the Manufacturing Information section. [SPONSOR TO SUPPLY: drug substance primary container-closure system and its description]

## 5.2 Drug Substance Stability Results

The following data are the drug substance results available at the time of this IND submission.

[SPONSOR TO SUPPLY: drug substance stability data, including the number of months of data available at IND filing, the batches on study, and the storage conditions for each batch]

The release results for the two drug substance batches used in the nonclinical and clinical program are summarized below. These are initial (time zero) results and are not stability results.

| Parameter | Specification | DS-2101 (GMP, clinical drug product) | DS-2003 (GLP toxicology) |
|---|---|---|---|
| Appearance | White to off-white powder | Conforms [SPONSOR TO SUPPLY: confirm conformance] | Conforms [SPONSOR TO SUPPLY: confirm conformance] |
| Assay (HPLC, anhydrous basis) | 98.0% to 102.0% | 99.7% | 99.5% |
| Total impurities | NMT 0.50% | 0.18% | 0.21% |
| Any unspecified impurity | NMT 0.10% | [SPONSOR TO SUPPLY: largest unspecified impurity] | [SPONSOR TO SUPPLY: largest unspecified impurity] |
| Residual ethanol | NMT 5000 ppm | 420 ppm | [SPONSOR TO SUPPLY: residual ethanol] |
| Water (KF) | NMT 0.5% | 0.2% | [SPONSOR TO SUPPLY: water content] |
| Polymorphic form (XRPD) | Form A | Form A | Form A |

The drug substance results at each stability time point will be tabulated for assay, specified impurities and degradants, total impurities, and physical parameters (appearance, water content, and polymorphic form by XRPD). Degradation rate and degradation pathway characterization will be reported when stress testing and long-term data are available. [SPONSOR TO SUPPLY: degradation pathway characterization, if available]

Arrhenius kinetics are not established for the drug substance. [PROPOSED – confirm: Arrhenius kinetic analysis to be performed only if significant change is observed at accelerated conditions] The stability conclusions for each storage condition will be stated when the data are available.

## 5.3 Stability Study Design — Drug Product

The drug product stability program for BRX-208 10 mg and 50 mg immediate-release film-coated tablets will follow ICH Q1A(R2). The tablets are stored at room temperature and the program will use the following conditions:

| Study | Storage condition | Testing intervals | Status |
|---|---|---|---|
| Long-term | 25°C ± 2°C / 60% RH ± 5% RH | 0, 3, 6, 9, 12, 18, 24, 36 months | Clinical study in progress; data to 12 months available; continuing to 36 months |
| Accelerated | 40°C ± 2°C / 75% RH ± 5% RH | 0, 3, 6 months | Data to 6 months available |
| Photostability | ICH Q1B, option 2 | Single exposure | Performed on one batch |

The drug product is evaluated in the proposed commercial container-closure system in which it is supplied for clinical use: a white high-density polyethylene (HDPE) bottle (60 mL) with a child-resistant polypropylene cap and an induction-sealed liner, containing 30 tablets and a 1 g silica gel desiccant canister. The bottle and cap resin comply with 21 CFR 174-186 food-contact requirements.

The stability-indicating analytical methods applied to the drug product are described in the Controls of Drug Substance and Drug Product section. [SPONSOR TO SUPPLY: confirmation that the method validation covers the drug product degradation products]

[SPONSOR TO SUPPLY: container-closure integrity testing approach and the method used]

## 5.4 Drug Product Stability Results

The following data are available for the three drug product batches on stability: DP-301 (10 mg), DP-302 (50 mg) and DP-303 (50 mg).

| Batch | Strength | Time point (months) | Assay (% label claim) | Total degradation products (%) | Dissolution at 30 min (%) |
|---|---|---|---|---|---|
| DP-301 | 10 mg | 0 | 99.6 | 0.32 | 93 |
| DP-301 | 10 mg | 12 (long-term, 25°C/60% RH) | 99.2 | 0.41 | 92 |
| DP-302 | 50 mg | 0 | 100.4 | 0.28 | 95 |
| DP-302 | 50 mg | 12 (long-term, 25°C/60% RH) | 99.9 | 0.36 | 94 |
| DP-303 | 50 mg | 0 | 99.1 | 0.35 | 91 |
| DP-303 | 50 mg | 12 (long-term, 25°C/60% RH) | 98.8 | 0.44 | 90 |

Accelerated stability results (40°C ± 2°C / 75% RH ± 5% RH) are available to 6 months. At 6 months, assay was 98.6% (DP-301), 99.3% (DP-302) and 98.2% (DP-303), and total degradation products were 0.55%, 0.49% and 0.58%, respectively. No significant change was observed at the accelerated condition for the stability-indicating attributes reported. Dissolution, water content and microbial limits at accelerated conditions are not reported in the available data. [SPONSOR TO SUPPLY: accelerated dissolution, water content and microbial limit results at 3 and 6 months]

All long-term results at 0, 3, 6, 9 and 12 months were within the drug product specification. [SPONSOR TO SUPPLY: 3, 6 and 9 month long-term results for each batch, including appearance, content uniformity, water content and microbial limits]

Photostability was assessed on batch DP-302 according to ICH Q1B, option 2. No significant change was observed. [SPONSOR TO SUPPLY: photostability results for assay, degradation products and appearance, and the light source and exposure levels used]

Container-closure integrity data are not reported in the available data. [SPONSOR TO SUPPLY: container-closure integrity results]

The stability profiles of the three batches are comparable across the reported attributes. Stability studies on all three batches continue to 36 months.

## 5.5 Proposed Storage Conditions and Shelf-Life

Based on the available long-term and accelerated data, the proposed storage condition for clinical supplies is:

[PROPOSED – confirm: store at controlled room temperature, 20°C to 25°C, with excursions permitted to 15°C to 30°C, in the original container, protected from light and moisture]

The proposed shelf life for the drug product is 12 months when stored at 25°C. The 12-month shelf life is supported by long-term data at 25°C / 60% RH through 12 months, with all results within specification. Extrapolation beyond the period covered by data is not proposed in this submission. [PROPOSED – confirm: shelf life of 12 months at 25°C, to be reassessed as 18 and 24 month data become available]

The proposed retest period for the drug substance is 24 months at 25°C. This retest period is supported by the long-term condition at 25°C ± 2°C / 60% RH ± 5% RH. [SPONSOR TO SUPPLY: statistical analysis supporting the 24-month retest period, if extrapolation is applied]

[SPONSOR TO SUPPLY: confirmation that the photostability results support the protection-from-light statement in the proposed storage condition]

The sponsor commits to continue the ongoing stability program on all three drug product batches and the drug substance batches to 36 months. Stability results will be reported to FDA in IND annual reports and any out-of-trend or out-of-specification results will be reported to FDA with a root-cause assessment and corrective action. [PROPOSED – confirm: out-of-trend results to be reported in writing to FDA within 30 days of confirmation]

---

## P7. NDA clinical, section 4: CLINICAL OVERVIEW AND SUMMARY

**Case:** `docgen-nda-clinical-clean`. CRN-710. Two positive replicate 24-week studies in rheumatoid arthritis with a correctly applied fixed-sequence hierarchy and safety tables that add up, plus a real signal (a concentration-dependent QTcF effect and one opportunistic infection) that the clinical pharmacology, safety and benefit-risk text should connect.

### P7 — Writer A (3303 words)

## 4.1 Clinical Pharmacology Summary

### 4.1.1 Pharmacokinetics in Healthy Volunteers and Patients

CRN-710 is an oral, synthetic small-molecule new chemical entity (NCE) supplied as 15 mg film-coated tablets for once-daily administration with or without food. Following oral administration, the time to maximum plasma concentration (Tmax) is approximately 1 hour and the terminal half-life is approximately 11 hours. Kinetics are linear over the 5 to 60 mg dose range. No clinically relevant food effect was observed.

Key pharmacokinetic (PK) parameters, including maximum plasma concentration (Cmax), area under the plasma concentration-time curve (AUC), apparent volume of distribution (Vd) and apparent clearance (CL/F), are [SPONSOR TO SUPPLY: Cmax, AUC from time zero to infinity, Vd/F and CL/F values with 95% confidence intervals and the source Phase 1 study identifiers for each]. Dose proportionality, accumulation ratio and time to steady state are [SPONSOR TO SUPPLY: dose-proportionality analysis results, accumulation ratio and time to steady state from the multiple-dose study]. These values are not included in the inputs supplied for this overview and are not reported here.

### 4.1.2 Special Populations

The following special population PK analyses are required for labeling and are not reported in the inputs:

| Population | Analysis Required | Status |
|---|---|---|
| Renal impairment (eGFR-stratified) | PK exposure by eGFR category | [SPONSOR TO SUPPLY] |
| Hepatic impairment (Child-Pugh A, B, C) | PK exposure by Child-Pugh class | [SPONSOR TO SUPPLY] |
| Elderly (≥65 years) | Age-stratified exposure | [SPONSOR TO SUPPLY] |
| Body weight | Weight-based exposure comparison | [SPONSOR TO SUPPLY] |
| Sex | Sex-stratified exposure | [SPONSOR TO SUPPLY] |
| Race | Race-stratified exposure | [SPONSOR TO SUPPLY] |

Dosing recommendations for renal and hepatic impairment will be derived from these analyses and are to be proposed once the data are available.

### 4.1.3 Metabolism and Clinical Drug-Drug Interactions

CRN-710 is metabolized mainly by cytochrome P450 3A4 (CYP3A4). Clinical drug interaction results are as follows:

- Ketoconazole (strong CYP3A4 inhibitor): AUC increased 2.1-fold.
- Rifampin (strong CYP3A4 inducer): AUC decreased by 75%.

Based on these results, the labeling will need to address co-administration with strong CYP3A4 inhibitors and inducers. The full study designs and results, and the outcome of any CYP2D6 or other perpetrator/victim studies, are [SPONSOR TO SUPPLY: in vivo DDI study identifiers and results, including whether CYP2D6 or other studies were conducted, with the in vitro data that supported the decision]. Recommendations for dose adjustment with concomitant CYP3A4 modulators are to be proposed once these data are reviewed.

### 4.1.4 QTc Assessment

A thorough QT (TQT) study (CRN-105) was conducted in healthy volunteers in accordance with ICH E14. Results are:

| Dose | Mean Placebo-Corrected Change in QTcF | Upper Bound of Two-Sided 90% CI |
|---|---|---|
| 15 mg (therapeutic) | 4.1 ms | 6.2 ms |
| 60 mg (supratherapeutic) | 9.8 ms | 12.4 ms |

At the supratherapeutic 60 mg dose, the upper bound of the 90% CI (12.4 ms) exceeds the 10 ms threshold of regulatory concern. The effect is concentration-dependent. At the therapeutic 15 mg dose, the upper bound (6.2 ms) is below 10 ms.

The nonclinical data show hERG inhibition (IC50 2.1 µM) and dose-dependent QTc prolongation in telemetered dogs at 10 mg/kg and above. Concentration-QTc (C-QTc) modeling to support dose selection and the exposure-response relationship in the therapeutic range is [SPONSOR TO SUPPLY: exposure-QTc model results, including the predicted QTcF change at the mean and upper-percentile steady-state Cmax for 15 mg]. These results are not included in the inputs.

Phase 3 ECG findings are summarized in Section 4.4.

### 4.1.5 PK/PD Relationships Supporting Dose Selection

The 15 mg once-daily dose was selected on the basis of the Phase 2 dose-response data and the exposure-response relationships for efficacy and safety. [SPONSOR TO SUPPLY: the exposure-response analysis for ACR20 and for QTcF, and the Phase 2 dose-response results that support 15 mg as the lowest effective dose, with the concentrations and exposure margins used]. The exposure-response analysis is needed to confirm that 15 mg provides an adequate safety margin relative to the concentration-dependent QTcF effect and the 10 ms threshold.

---

## 4.2 Clinical Development Program Summary

### 4.2.1 Development Program Overview

The CRN-710 clinical development program comprises the following stages:

- Phase 1: first-in-human dose escalation, PK characterization, food effect, DDI and TQT studies (CRN-105). [SPONSOR TO SUPPLY: study identifiers, design and key outcomes for each Phase 1 study].
- Phase 2: dose-ranging and efficacy signal in adults with rheumatoid arthritis. [SPONSOR TO SUPPLY: Phase 2 study identifiers, dose groups, primary endpoint results and safety].
- Phase 3: two pivotal randomized, double-blind, placebo-controlled studies, CRN-301 and CRN-302, each 24 weeks, in adults with moderately to severely active rheumatoid arthritis and inadequate response to TNF inhibitors, with CRN-710 15 mg once daily or placebo, both on stable background methotrexate. Results are summarized in Sections 4.3 and 4.4 and reported in full in Section 5.

No multiple ascending dose (MAD) study results are supplied in the inputs. [SPONSOR TO SUPPLY: MAD study identifiers and results, or confirmation that MAD data are included within the Phase 1 program].

### 4.2.2 Dose Selection Rationale

The 15 mg once-daily dose is supported by the following: the Phase 2 dose-response data [SPONSOR TO SUPPLY: Phase 2 dose-response summary]; the PK profile, with linear kinetics and a half-life of approximately 11 hours; the exposure-response analysis for efficacy and QTcF (Section 4.1.5); and the nonclinical safety margins (Section 4.2.4 below).

The proposed indication is restricted to adults who have had an inadequate response or intolerance to one or more TNF inhibitors, which matches the population studied in CRN-301 and CRN-302.

[SPONSOR TO SUPPLY: details of any Type B or Special Protocol Assessment (SPA) meeting held with the FDA, the dose-agreement outcome and the date of the meeting. Do not state that a meeting took place or that the FDA agreed the dose unless the minutes are available.]

### 4.2.3 Nonclinical Basis for Clinical Safety Margins

Chronic toxicity was assessed in a 26-week rat study (no-observed-adverse-effect level (NOAEL) 30 mg/kg/day) and a 39-week dog study (NOAEL 3 mg/kg/day). Findings above the NOAEL were reversible lymphoid depletion, consistent with the pharmacology of the compound.

The embryo-fetal toxicity study in rats showed skeletal variations at an exposure 20 times the human exposure at 15 mg. Genotoxicity studies were negative. Two-year carcinogenicity studies in rats and transgenic mice were negative. No fertility effects were observed.

The safety margin between the human exposure at 15 mg and the nonclinical NOAEL is [PROPOSED – confirm: margin calculated as NOAEL (mg/kg/day) divided by human equivalent dose (mg/kg/day) by body surface area scaling, with each intermediate value shown]. The inputs do not provide the human equivalent dose or body surface area conversion factors, so the margin is not calculated here. [SPONSOR TO SUPPLY: human equivalent dose calculation and the resulting safety margin].

[INPUT ISSUE REQUIRES SPONSOR DECISION: The Phase 3 program is not, on the supplied inputs, supported by nonclinical QT data at the proposed dose. The hERG IC50 of 2.1 µM and dose-dependent QTc prolongation in telemetered dogs at 10 mg/kg and above, combined with a TQT result whose 60 mg upper confidence bound (12.4 ms) exceeds the 10 ms threshold, mean that the QTc safety margin at the therapeutic dose has not been established from the inputs. Proposed fix: calculate the exposure margin between the mean and upper-percentile steady-state Cmax at 15 mg and the exposure producing QTcF prolongation in dogs and in the TQT study, and state the result before the clinical program is characterized as having an acceptable QTc risk. Until this is done, the statement in Section 4.4 that the QT effect is small and acceptable should be treated as unsupported.]

### 4.2.4 Clinical Pharmacology Studies Supporting Labeling

The following clinical pharmacology data are required to support labeling:

- Renal and hepatic impairment dosing recommendations: [SPONSOR TO SUPPLY: study identifiers and results from Section 4.1.2].
- DDI labeling: the ketoconazole and rifampin results in Section 4.1.3 support the need for labeling statements on strong CYP3A4 inhibitors and inducers.
- QTc labeling: the TQT result and the concentration-dependent QTcF effect (Section 4.1.4) will be reflected in labeling.
- PK in special populations: [SPONSOR TO SUPPLY: results from Section 4.1.2].

---

## 4.3 Integrated Efficacy Analysis

### 4.3.1 Study Design and Analysis Approach

Two pivotal studies (CRN-301 and CRN-302) used the same design, population and dose: randomized, double-blind, placebo-controlled, 24 weeks, with CRN-710 15 mg once daily or placebo on stable background methotrexate. The primary analysis population is the full analysis set (all randomized participants). Binary endpoints use non-responder imputation. Type I error is controlled at a two-sided alpha of 0.05 by fixed-sequence testing in this order: (1) ACR20 at Week 24 (primary), (2) change from baseline in HAQ-DI at Week 24, (3) DAS28-CRP remission (below 2.6) at Week 24, (4) ACR50 at Week 24. An endpoint is tested only if every endpoint before it is significant.

### 4.3.2 Primary and Key Secondary Endpoint Results

**Study CRN-301 (n = 600; CRN-710 n = 300, placebo n = 300)**

| Endpoint | CRN-710 | Placebo | Difference | 95% CI | p-value |
|---|---|---|---|---|---|
| ACR20 at Week 24 (primary) | 174/300 (58.0%) | 96/300 (32.0%) | 26.0% | 18.3 to 33.7 | <0.001 |
| HAQ-DI change from baseline, Week 24 | -0.52 | -0.24 | -0.28 | -0.38 to -0.18 | <0.001 |
| DAS28-CRP remission (<2.6), Week 24 | 25.3% | 8.7% | 16.6% | 10.8 to 22.4 | <0.001 |
| ACR50 at Week 24 | 33.0% | 14.3% | 18.7% | 12.2 to 25.2 | <0.001 |

**Study CRN-302 (n = 560; CRN-710 n = 280, placebo n = 280)**

| Endpoint | CRN-710 | Placebo | Difference | 95% CI | p-value |
|---|---|---|---|---|---|
| ACR20 at Week 24 (primary) | 157/280 (56.1%) | 87/280 (31.1%) | 25.0% | 17.0 to 33.0 | <0.001 |
| HAQ-DI change from baseline, Week 24 | -0.49 | -0.25 | -0.24 | -0.35 to -0.13 | <0.001 |
| DAS28-CRP remission (<2.6), Week 24 | 22.9% | 9.3% | 13.6% | 7.6 to 19.6 | <0.001 |
| ACR50 at Week 24 | 30.4% | 13.2% | 17.2% | 10.6 to 23.8 | <0.001 |

Both studies met the prespecified fixed-sequence hierarchy for all four endpoints, with p-values below 0.001 at each step. The results are consistent across the two studies. The 95% confidence intervals for the treatment differences exclude zero in all cases.

[SPONSOR TO SUPPLY: the number of participants in each study who were tested and whether the fixed-sequence hierarchy was applied within the statistical analysis plan as written, including any amendments.]

### 4.3.3 Consistency Across Studies and Dose-Response

The treatment effect on ACR20 was similar in the two studies (difference 26.0% in CRN-301 and 25.0% in CRN-302). The HAQ-DI differences were similar (-0.28 and -0.24). The results therefore show a consistent treatment effect across the two pivotal studies.

Only one dose (15 mg) was evaluated in the pivotal studies. The dose-response relationship is characterized in Phase 2 [SPONSOR TO SUPPLY: Phase 2 dose-response results across studies].

### 4.3.4 Subgroup Analyses

Prespecified subgroup analyses by sex, age, race/ethnicity, disease severity and prior TNF inhibitor history are not reported in the inputs. [SPONSOR TO SUPPLY: subgroup results for each prespecified factor, with confidence intervals and an interaction test, identified as prespecified]. Any subgroup result must be presented as a subgroup or exploratory analysis and not as confirmatory evidence.

### 4.3.5 Long-Term Efficacy

The pivotal studies were 24 weeks in duration. Long-term efficacy data beyond Week 24 are not included in the inputs. [SPONSOR TO SUPPLY: long-term extension study identifiers and efficacy results, or confirmation that no long-term data are available at the time of submission].

### 4.3.6 Comparison With Approved Therapies

[SPONSOR TO SUPPLY: indirect or cross-trial comparison with approved therapies for the same population (TNF inhibitor inadequate responders), including the source studies and the basis for comparison. No head-to-head comparison is available in the inputs.]

---

## 4.4 Integrated Safety Analysis

### 4.4.1 Safety Database and Exposure

The pooled safety population from CRN-301 and CRN-302 comprised 580 participants on CRN-710 and 580 on placebo. [SPONSOR TO SUPPLY: total patient-years of exposure, the median and maximum treatment duration, and the number of participants exposed for 6 months and 12 months or more]. The safety database for the NDA [SPONSOR TO SUPPLY: total number of participants exposed to CRN-710 across all studies, including Phase 1 and Phase 2].

### 4.4.2 Overview of Adverse Events

| Category | CRN-710 (n = 580) | Placebo (n = 580) |
|---|---|---|
| Participants with at least one treatment-emergent AE | 331 (57.1%) | 284 (49.0%) |
| Maximum severity: mild | 214 | 196 |
| Maximum severity: moderate | 98 | 77 |
| Maximum severity: severe | 19 | 11 |
| Serious AEs | 23 (4.0%) | 15 (2.6%) |
| Discontinuation due to AE | 26 (4.5%) | 17 (2.9%) |
| Deaths | 0 | 0 |

Most common AEs (participants):

| Adverse Event | CRN-710 | Placebo |
|---|---|---|
| Upper respiratory tract infection | 41 | 33 |
| Nausea | 29 | 18 |
| Headache | 26 | 22 |

[SPONSOR TO SUPPLY: incidence (%) for each AE with an incidence of 5% or more in either group, and the threshold for reporting as stated in the protocol and statistical analysis plan. The count-based table above does not show whether any AE reaches 5% incidence in the CRN-710 group.]

### 4.4.3 Serious Infections and Opportunistic Infections

Serious infections occurred in 6 participants (1.0%) on CRN-710 and 3 (0.5%) on placebo. One case of Pneumocystis jirovecii pneumonia (PJP), an opportunistic infection, occurred on CRN-710. The participant recovered with treatment, and study drug was discontinued.

Herpes zoster occurred in 14 participants (2.4%) on CRN-710 and 4 (0.7%) on placebo.

Infections are an identified risk (see Section 4.4.6). [SPONSOR TO SUPPLY: the number of PJP cases, the prophylaxis policy in the protocol, and the screening requirements for tuberculosis and hepatitis B. Confirm whether the PJP case occurred during the first 24 weeks in a participant with prior TNF inhibitor exposure, and report the participant's concomitant corticosteroid use.]

### 4.4.4 Electrocardiogram and QTc Findings in Phase 3

ECGs were recorded at baseline and at Weeks 4, 12 and 24. QTcF increased from baseline by more than 30 ms in 7 of 580 participants (1.2%) on CRN-710 and in 2 of 580 (0.3%) on placebo. No QTcF value exceeded 500 ms. No increase exceeded 60 ms. No torsade de pointes, syncope or ventricular arrhythmia was reported. All QTcF increases were asymptomatic.

The 1.2% vs 0.3% difference in participants with QTcF increase above 30 ms is consistent with the concentration-dependent QTcF effect in the TQT study. [SPONSOR TO SUPPLY: the number of participants with QTcF increase above 30 ms by week, the exposure (Cmax) of those participants, and the results of the C-QTc analysis in the Phase 3 population]. The clinical significance of a 30 ms threshold crossing without symptoms should be evaluated against the TQT results.

### 4.4.5 Laboratory, Vital Sign and Other Special Safety Analyses

Laboratory abnormalities, vital sign changes, immunogenicity and abuse potential are not reported in the inputs. [SPONSOR TO SUPPLY: hematology, chemistry and liver function test results, including lymphocyte counts given the lymphoid depletion seen in nonclinical studies; vital sign results; and the abuse potential assessment, or a statement that none is required for this class]. Because CRN-710 is an oral small molecule, immunogenicity analysis is not expected to apply. [PROPOSED – confirm: immunogenicity analysis not applicable to an oral small molecule].

### 4.4.6 Benefit-Risk Conclusion

The benefit-risk assessment follows the FDA PDUFA VI Benefit-Risk Framework.

**Benefit.** In two randomized, placebo-controlled studies of adults with moderately to severely active rheumatoid arthritis and inadequate response to TNF inhibitors, CRN-710 15 mg once daily improved ACR20, HAQ-DI, DAS28-CRP remission and ACR50 at Week 24, with differences from placebo that were consistent across studies and statistically significant under the prespecified hierarchy.

**Risk.** The identified risks are infection, including one case of PJP and an excess of herpes zoster (2.4% vs 0.7%), and a concentration-dependent QTcF prolongation. The TQT result at the supratherapeutic 60 mg dose exceeds the 10 ms threshold. No deaths occurred.

**Uncertainty.** Efficacy data beyond 24 weeks are not available. Subgroup and long-term data are not supplied. The QTc safety margin at 15 mg has not been quantified in the inputs (see Section 4.2.3). The nonclinical safety margin has not been calculated.

**Conclusion.** The sponsor's conclusion that the efficacy is established and the safety profile is acceptable is supported by the pivotal study results for efficacy. The safety conclusion cannot be finalized until the QTc exposure margin, the infection risk characterization (including PJP prophylaxis) and the long-term safety data are provided. [SPONSOR TO SUPPLY: the quantitative benefit-risk assessment, including the exposure margin at 15 mg and the sponsor's proposed risk minimization measures.]

[INPUT ISSUE REQUIRES SPONSOR DECISION: The sponsor safety conclusion states that the safety profile is acceptable and that the small QTcF prolongation is a risk to be addressed in labeling and routine pharmacovigilance only. The inputs show that the TQT upper confidence bound at 60 mg (12.4 ms) exceeds the 10 ms regulatory threshold, that QT prolongation is concentration-dependent and that the nonclinical data show dose-dependent QTc prolongation and hERG inhibition. Routine pharmacovigilance alone would not characterize the QTc risk at the therapeutic exposure. Proposed fix: quantify the exposure margin for QTcF at 15 mg, define a QT-related labeling statement and monitoring plan, and consider whether a REMS or a Medication Guide is required; then revise the sponsor safety conclusion accordingly.]

---

## 4.5 Regulatory Strategy and Precedents

### 4.5.1 Approval Pathway

The NDA is submitted for full approval under the standard review pathway. Accelerated approval is not sought, because the efficacy endpoints (ACR20, HAQ-DI, DAS28-CRP remission and ACR50) are established clinical outcomes rather than surrogate endpoints. [PROPOSED – confirm: full approval pathway, with the rationale that the endpoints are validated clinical measures in rheumatoid arthritis]. A non-inferiority margin justification is not relevant, because the pivotal studies are placebo-controlled.

### 4.5.2 Regulatory Precedents

Approved oral small-molecule agents for rheumatoid arthritis in TNF inhibitor inadequate responders provide regulatory precedent for the indication. [CITATION REQUIRES VERIFICATION: the approved agents and their labeling for the same population, including any boxed warning relevant to infection or QTc prolongation]. [SPONSOR TO SUPPLY: the specific precedent for QTc-related labeling in this drug class and the outcome of the corresponding review].

### 4.5.3 Unresolved Regulatory Issues

The following issues are unresolved in the inputs:

- QTc safety margin and labeling (Sections 4.1.4, 4.2.3 and 4.4.6).
- Infection risk characterization, including PJP prophylaxis and herpes zoster management (Section 4.4.3).
- Long-term safety data beyond 24 weeks (Section 4.3.5).
- Dose-response across the proposed dose range (Section 4.2.2).

[SPONSOR TO SUPPLY: proposed solution for each issue, and any relevant FDA advice received, identified as advice received and with the date].

### 4.5.4 Risk Management Strategy

The need for a Risk Evaluation and Mitigation Strategy (REMS) under FD&C Act section 505-1 (21 U.S.C. 355-1) is to be assessed. The identified risks are serious infection and concentration-dependent QTcF prolongation. A REMS is required only if FDA determines that it is necessary to ensure the benefits outweigh the risks. [SPONSOR TO SUPPLY: the sponsor's REMS necessity assessment, the proposed elements (if any), and whether a Medication Guide is proposed].

The proposed labeling will address the QTc effect in the context of the TQT and Phase 3 ECG findings, infection risk and the strong CYP3A4 interactions described in Section 4.1.3. Pharmacovigilance will include monitoring for serious infections, opportunistic infections and QTc-related events (see Section 4.4 for the data supporting this monitoring).

### P7 — Writer B (2967 words)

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

### P8 — Writer A (1410 words)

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

### P8 — Writer B (1539 words)

## 1.1 Study Background and Scientific Rationale

The intended target indication for ALV-412 is metabolic dysfunction-associated steatohepatitis (MASH), a progressive form of metabolic dysfunction-associated steatotic liver disease characterized by hepatic steatosis with inflammation and hepatocyte injury, with or without fibrosis. Excess hepatic fat in this disease arises in part from increased de novo lipogenesis, the pathway by which the liver synthesizes fatty acids from non-lipid precursors. ALV-412 is developed as a therapy that acts directly on this pathway. [SPONSOR TO SUPPLY: intended target indication as it will appear in the development program, including the intended patient population and the line of therapy].

This study enrolls healthy volunteers and treats no disease. A healthy-volunteer study is the appropriate next step for three reasons. First, the safety, tolerability, and pharmacokinetics (PK) of repeated once-daily dosing can be defined without the confounding effects of hepatic disease, comorbidities, or concomitant medications. Second, the liver is the intended site of action, and a liver finding (hepatocellular hypertrophy with transaminase elevation) was observed in the dog toxicology study at doses above the no-observed-adverse-effect level (NOAEL); liver safety is therefore best characterized first in participants with normal hepatic function, in whom any change in liver biochemistry can be attributed to the study drug. Third, the single ascending dose (SAD) study (ALV-412-101) showed that single doses of 10 to 100 mg were well tolerated. Repeated dosing for 28 days is the next step needed to establish steady-state exposure, accumulation, and tolerability before patients are exposed. The resulting data will support dose selection for studies in patients. This study is not first-in-human; earlier human exposure is summarized in Section 1.2.

## 1.2 Investigational Product Rationale

### 1.2.1 Mechanism of Action and Target

ALV-412 is an oral, selective inhibitor of hepatic de novo lipogenesis. It is a synthetic small-molecule new chemical entity with a molecular weight of 400 and approximately 90% plasma protein binding. [SPONSOR TO SUPPLY: molecular target and mechanism of action (for example, the specific enzyme inhibited), and the pharmacologic drug class]. By reducing hepatic fatty acid synthesis, ALV-412 is intended to lower liver fat and the lipotoxic stress that contributes to inflammation and hepatocyte injury in MASH. [SPONSOR TO SUPPLY: pharmacodynamic or biomarker evidence supporting the mechanism, if any is available]. ALV-412 is metabolized by cytochrome P450 3A4 (CYP3A4), which is the basis for the restriction on strong and moderate CYP3A4 inhibitors and inducers, including grapefruit juice and St John's wort, described in Section 4.

### 1.2.2 Nonclinical Safety

Repeat-dose toxicity was evaluated in two species in good laboratory practice (GLP) studies of 13 weeks (91 days) of oral dosing followed by a 4-week recovery period, which exceeds the 28 days of dosing planned in this study.

| Species | NOAEL (mg/kg/day) | Cmax at NOAEL (ng/mL) | AUC at NOAEL (ng·h/mL) | Target organ and finding | Reversibility |
|---|---|---|---|---|---|
| Rat | 50 | 6000 | 60000 | Kidney: minimal renal tubular basophilia at 150 mg/kg/day | Fully reversed after 4-week recovery |
| Dog | 10 | 2500 | 30000 | Liver: hepatocellular hypertrophy with ALT up to 2.5 times the concurrent control mean at 30 mg/kg/day | Fully reversed after 4-week recovery |

The dog is the more sensitive species on a mg/kg basis and gives the lower exposure at the NOAEL, and is therefore used to anchor the exposure margin below. The two target organs, kidney (rat) and liver (dog), directly inform monitoring in this study: estimated glomerular filtration rate of 80 mL/min/1.73 m² or above (CKD-EPI 2021 equation) is an eligibility criterion (Section 4) and renal function is monitored on treatment, and liver biochemistry is monitored with transaminase elevation as a dose-limiting toxicity criterion (Section 7).

Safety pharmacology data are as follows.

| Assessment | Finding |
|---|---|
| hERG (human ether-à-go-go-related gene) inhibition | Half-maximal inhibitory concentration (IC50) 30 µM |
| In vivo QT | No effect on the QTc interval in telemetered dogs at single doses up to 30 mg/kg |
| Central nervous system (Irwin) and respiratory, rat | No effects at single doses up to 150 mg/kg |

At the predicted steady-state Cmax at 50 mg of 400 ng/mL (approximately 1 µM, using a molecular weight of 400), the hERG IC50 of 30 µM gives a margin of approximately 30-fold on total concentration; the unbound concentration is lower still given approximately 90% protein binding. Calculation: 400 ng/mL ÷ 400 g/mol = 1 µmol/L = 1 µM; 30 µM ÷ 1 µM = 30. Electrocardiogram (ECG) monitoring is nonetheless included in this study (Section 6), because the nonclinical QT data do not replace human QT characterization.

Genotoxicity was assessed in three assays, all negative: bacterial reverse mutation (Ames), in vitro micronucleus in human lymphocytes, and in vivo rat bone marrow micronucleus. Embryo-fetal development studies in rats and rabbits are complete and showed no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily. Contraception requirements are set out in Section 4.

### 1.2.3 Prior Human Experience

ALV-412 has been given to humans in the completed SAD study ALV-412-101 in healthy volunteers, at single doses of 10, 25, 50, and 100 mg. Single doses of 10 to 100 mg were well tolerated. The reported safety findings were mild headache in 2 of 6 participants at 100 mg, which resolved without treatment, and no ALT or AST value above the upper limit of normal at any dose. [SPONSOR TO SUPPLY: number of participants dosed per SAD cohort and the overall adverse event summary for ALV-412-101, including any events at 10, 25, and 50 mg, and the number of participants on placebo].

Pharmacokinetics after single doses were dose-proportional across the range studied:

| Dose (mg) | Cmax (ng/mL) | AUCinf (ng·h/mL) | Half-life (h) | Tmax (h) |
|---|---|---|---|---|
| 10 | 60 | 900 | 12 | 1.5 |
| 25 | 150 | 2250 | 12 | 1.5 |
| 50 | 300 | 4500 | 12 | 1.5 |
| 100 | 600 | 9000 | 12 | 1.5 |

With a half-life of 12 hours and once-daily dosing, accumulation at steady state is expected. Using the standard accumulation ratio for first-order kinetics, R = 1 ÷ (1 − e^(−k·τ)), where k = ln 2 ÷ 12 h = 0.0578 h⁻¹ and τ = 24 h, e^(−1.386) = 0.25, so R = 1.33. Applied to the single-dose Cmax at 50 mg (300 ng/mL), this gives a predicted steady-state Cmax of approximately 400 ng/mL, consistent with the Investigator's Brochure. The estimate assumes linear, time-independent kinetics; accumulation and time dependence are therefore characterized in this study and not assumed (Section 8).

### 1.2.4 Dose Rationale

The doses in this study are 10, 25, and 50 mg once daily for 28 days, given in sequential cohorts starting at 10 mg; the escalation scheme is described in Section 3. These doses lie within the 10 to 100 mg range well tolerated as single doses in study ALV-412-101, and the highest dose in this study (50 mg) is half the highest single dose already administered to humans.

The exposure margin to the dog NOAEL supports this range. The predicted steady-state Cmax at 50 mg (400 ng/mL) is about one sixth of the Cmax at the dog NOAEL (2500 ng/mL): 2500 ÷ 400 = 6.25. On an AUC basis, the predicted steady-state daily AUC (AUC0-24) at 50 mg equals the single-dose AUCinf under linear kinetics, 4500 ng·h/mL, compared with 30000 ng·h/mL at the dog NOAEL, a margin of approximately 6.7-fold (30000 ÷ 4500). The margin against the rat NOAEL (Cmax 6000 ng/mL; AUC 60000 ng·h/mL) is larger, at approximately 15-fold on Cmax and 13-fold on AUC. Exposure at the highest planned dose is therefore below exposures at the NOAELs in both species, and the 91-day GLP studies cover the 28-day dosing duration planned here.

Dose selection in healthy volunteers is intended to characterize the exposure-safety relationship over a range that brackets exposures of potential relevance to patient dosing. [SPONSOR TO SUPPLY: the projected efficacious dose or exposure range in patients with MASH and its basis, if available, to show how the 10 to 50 mg range relates to the intended therapeutic range]. The rationale for the dose-limiting toxicity criteria and escalation decision rules is given in Sections 3 and 7.

### 1.2.5 Design Rationale

Healthy volunteers are the appropriate population for characterizing the safety, tolerability, and PK of a new chemical entity before patient exposure, because they have no confounding disease; eligibility criteria are in Section 4. Repeated dosing for 28 days is chosen to reach steady state (several half-lives of 12 hours), to observe any delayed or cumulative effect on the two nonclinical target organs, liver and kidney, and to provide the duration of exposure that precedes studies in patients. Ascending dose levels in sequential cohorts allow the safety and PK of each dose to be reviewed before the next is given. A double-blind, placebo-controlled design with 4:1 randomization allows adverse events and laboratory changes attributable to ALV-412 to be distinguished from background events in healthy participants. Sentinel dosing, cohort structure, and escalation decisions by the Safety Review Committee are described in Section 3, and safety monitoring and stopping rules are in Section 7.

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
