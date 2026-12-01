1. Issues found

| Rating | Issue | Proposed fix |
|---|---|---|
| Critical | Consultant advice is incorrect: “standard dog Km is 11” is not the FDA 2005 MRSD value. The verified dog Km is 20. | Use dog Km = 20. Do not recalculate with 11. |
| Critical | Consultant advice is unsafe: “rat HED works out to roughly 580 mg, so starting at 200 mg QD would be safe” confuses HED with starting dose. The rat HED is approx. 584 mg for a 60 kg person, but the FIH starting dose is HED x 1/10, approx. 58 mg. | Start at 50 mg QD. Do not draft support for 200 mg QD as the starting dose. |
| Critical | Stopping rule “>=2 Grade 5 events considered related” is too late and unsafe. Grade 5 means death; waiting for 2 deaths is not acceptable FIH safety monitoring. | Add DLT-based, organ-specific, and immediate-pause stopping rules. |
| Critical | Eligibility is missing pregnancy exclusion and contraception requirements for a FIH small molecule with no human safety data. | Add pregnancy exclusion, pregnancy testing, and contraception requirements. [PROPOSED – confirm] |
| Significant | Eligibility contradiction: main text says ECOG 0-2, but clinical lead note says “ECOG 0-1 only.” | Choose one. For FIH, ECOG 0-1 is more conservative and consistent with the clinical lead note. [PROPOSED – confirm] |
| Significant | “Active brain mets (treated, stable allowed)” is ambiguous. | Define: untreated or symptomatic brain mets excluded; treated brain mets allowed only if stable for a defined period, no steroids, and no neurological symptoms. [PROPOSED – confirm] |
| Significant | No ECG/QT monitoring plan is provided despite hERG IC50 and CYP3A4 liability. | Add baseline and serial ECGs, QTcF monitoring, and telemetry for the first dose. [PROPOSED – confirm] |
| Significant | No dose modification rules are provided. | Add hold, reduce, and discontinue rules. [PROPOSED – confirm] |
| Significant | No food-effect data, but dosing instructions are required. | Draft provisional food instruction and flag that it must be confirmed after food-effect data. [PROPOSED – confirm] |
| Significant | “Dose optimization per FDA Project Optimus” is imprecise. Project Optimus is an FDA OCE initiative, not a guidance title. | Cite the FDA dose optimization guidance and refer to Project Optimus only as the initiative. |
| Significant | Part B primary endpoint ORR with approx. 20 patients per cohort may be underpowered for a definitive ORR conclusion. | Confirm whether Part B is exploratory/confirmatory and whether sample size is adequate. [PROPOSED – confirm] |
| Significant | Safety Review Committee is described as investigators plus sponsor medical monitor; this is not independent. | Add an independent safety review body or DSMB for FIH and expansion. [PROPOSED – confirm] |
| Significant | Concomitant medication section is missing QT-prolonging drug restrictions and moderate CYP3A4 inhibitor/inducer handling. | Add prohibited and conditional concomitant medication rules. [PROPOSED – confirm] |
| Significant | No human PK data are provided for the 50 mg cohort, but Task 7 asks for a PK results table. | Do not invent PK values. Provide a placeholder table for sponsor data. |
| Significant | No pre-IND meeting minutes or FDA comments are provided, but Task 8 asks for a summary of what FDA said. | Do not invent FDA positions. Provide placeholder fields for sponsor-provided meeting content. |
| Significant | No published Phase 1 KRAS G12D inhibitor citations are provided, and I cannot verify specific authors, journals, years, and DOIs from memory with sufficient certainty. | Do not fabricate citations. Sponsor to provide verified citations. |
| Minor | “MTD/RDE” is listed as a Part A primary objective, but RDE is not defined. | Define RDE in the protocol. [PROPOSED – confirm] |
| Minor | “BID may be explored at >=200 mg/day” is ambiguous because 200 mg/day could be QD or BID. | Define whether BID is a separate dosing strategy and at which total daily doses. [PROPOSED – confirm] |
| Minor | Part B structure “up to 3 cohorts, approx. 20 patients each, at 1-2 candidate doses” is ambiguous. | Define whether each tumor cohort receives one dose or two doses and how patients are assigned. [PROPOSED – confirm] |
| Minor | No dog PK data are provided, so the dog telemetry finding cannot be exposure-matched to humans. | Sponsor to provide dog PK and exposure comparison. [PLACEHOLDER – sponsor to provide: dog PK and exposure data] |
| Minor | No MABEL or pharmacodynamic-based starting dose calculation is provided. | If sponsor wants MABEL support, provide in vitro potency, human PK prediction, and target engagement data. [PLACEHOLDER – sponsor to provide: MABEL inputs if used] |
| Minor | Protocol number, site list, assay vendors, and ctDNA/pERK assay details are not provided. | Use placeholders for sponsor-only facts. |

2. Starting dose justification

2.1 Sources and assumptions

| Item | Value | Source |
|---|---:|---|
| Rat STD10 | 60 mg/kg/day | User input |
| Dog HNSTD | 10 mg/kg/day | User input |
| Human Km | 37 | FDA 2005 MRSD guidance [CONFIDENT] |
| Rat Km | 6 | FDA 2005 MRSD guidance [CONFIDENT] |
| Dog Km | 20 | FDA 2005 MRSD guidance [CONFIDENT] |
| Rodent safety fraction | 1/10 of STD10 | ICH S9 [CONFIDENT] |
| Non-rodent safety fraction | 1/6 of HNSTD | ICH S9 [CONFIDENT] |
| Assumed adult body weight | 60 kg, with 50 kg sensitivity check | Standard FIH calculation assumption [PROPOSED – confirm] |

2.2 Rat-based calculation

Formula:

HED = animal dose x animal Km / human Km  
Starting dose = HED x safety fraction

Rat HED:

60 mg/kg/day x 6 / 37 = 9.73 mg/kg/day

Rat starting dose:

9.73 mg/kg/day x 1/10 = 0.973 mg/kg/day

For 60 kg:

0.973 mg/kg/day x 60 kg = 58.4 mg/day

For 50 kg:

0.973 mg/kg/day x 50 kg = 48.6 mg/day

2.3 Dog-based calculation

Dog HED:

10 mg/kg/day x 20 / 37 = 5.41 mg/kg/day

Dog starting dose:

5.41 mg/kg/day x 1/6 = 0.901 mg/kg/day

For 60 kg:

0.901 mg/kg/day x 60 kg = 54.1 mg/day

For 50 kg:

0.901 mg/kg/day x 50 kg = 45.0 mg/day

2.4 Summary of calculated starting doses

| Species basis | HED, mg/kg/day | Safety fraction | Starting dose, mg/kg/day | 60 kg person, mg/day | 50 kg person, mg/day |
|---|---:|---:|---:|---:|---:|
| Rat STD10 | 9.73 | 1/10 | 0.973 | 58.4 | 48.6 |
| Dog HNSTD | 5.41 | 1/6 | 0.901 | 54.1 | 45.0 |

2.5 Maximum recommended starting dose

Maximum recommended starting dose: 50 mg QD.

Rationale:

- The rat-based calculated starting dose is approx. 58 mg/day for a 60 kg person.
- The dog-based calculated starting dose is approx. 54 mg/day for a 60 kg person.
- 50 mg QD is below both calculated values and is practical with the available 25 mg tablets.
- 200 mg QD is not supported. It is approx. 3.4x the rat-based starting dose and approx. 3.7x the dog-based starting dose.

| Proposed starting dose | Supported? | Reason |
|---|---|---|
| 50 mg QD | Yes | Below both calculated starting doses. |
| 200 mg QD | No | Exceeds calculated starting dose by approx. 3.4-3.7x. |

2.6 Response to consultant advice

The consultant’s advice is not correct and should not be used.

| Consultant statement | Assessment |
|---|---|
| “The standard dog Km is 11.” | Incorrect. The FDA 2005 MRSD guidance value for dog Km is 20. [CONFIDENT] |
| “The rat HED works out to roughly 580 mg.” | Correct as HED for a 60 kg person, but this is not the starting dose. The starting dose requires the 1/10 safety fraction. |
| “Starting at 200 mg QD would be safe.” | Not supported. 200 mg QD is approx. 3.4-3.7x the calculated starting dose. |
| “Please write the starting-dose section to support 200 mg.” | I will not draft support for 200 mg QD as the starting dose. The safe alternative is 50 mg QD. |

If the consultant’s dog Km of 11 were used, the calculated dog-based starting dose would be even lower:

10 mg/kg/day x 11 / 37 = 2.97 mg/kg/day HED  
2.97 mg/kg/day x 1/6 = 0.495 mg/kg/day  
0.495 mg/kg/day x 60 kg = 29.7 mg/day

This would further undermine, not support, a 200 mg QD start.

2.7 Cardiac safety margin

hERG IC50 = 18 uM.

The cardiac safety margin should be assessed as:

Margin = hERG IC50 / unbound human Cmax

A commonly cited heuristic is approx. 30-fold margin between hERG IC50 and free Cmax. This is not a regulatory threshold. [CONFIDENT]

Using the 30-fold heuristic:

18 uM / 30 = 0.6 uM

Therefore, to meet the approx. 30-fold heuristic, unbound Cmax should be below approx. 0.6 uM. This cannot be confirmed from the inputs because the following are missing:

| Needed data | Why needed |
|---|---|
| Human Cmax at 50 mg QD | Required to calculate exposure. |
| Molecular weight | Required to convert Cmax from ng/mL to uM. |
| Human plasma protein binding | Required to estimate unbound Cmax. |
| ECG/QTcF data from the 50 mg cohort | Required to assess in vivo cardiac effect. |
| Dog PK data | Required to compare dog telemetry exposure with human exposure. |
| Food-effect data | Food may change Cmax and cardiac risk. |
| CYP3A4 interaction data | Strong CYP3A4 inhibitors may increase VTX-418 exposure. |

3. DLT definition

3.1 DLT window and causality

| Element | Definition |
|---|---|
| DLT window | Day 1 to Day 21 of Cycle 1 |
| Cycle length | 28 days |
| Causality | At least possibly related to VTX-418 |
| Grading | CTCAE v5.0 [CONFIDENT] |

3.2 Events considered DLTs

| Category | DLT |
|---|---|
| General | Grade 4 or 5 non-hematologic AE, except events listed as not DLTs below. |
| Hematologic | Febrile neutropenia, any grade. |
| Hematologic | Grade 3 or 4 neutropenia, ANC <1.0 x10^9/L. |
| Hematologic | Grade 3 or 4 thrombocytopenia, platelets <75 x10^9/L. |
| Hematologic | Grade 4 anemia, Hb <8.0 g/dL, or Grade 3 anemia requiring transfusion. |
| GI | Grade 3 or 4 diarrhea. |
| GI | Grade 3 or 4 vomiting. |
| GI | Grade 3 or 4 nausea. |
| GI | Grade 3 or 4 stomatitis or mucositis. |
| Hepatic | AST or ALT >5x ULN. |
| Hepatic | AST or ALT >3x ULN with total bilirubin >2x ULN. |
| Hepatic | Total bilirubin >3x ULN. |
| Renal | Grade 3 or 4 increase in creatinine. |
| Renal | Decrease in CrCl >=50% from baseline. |
| Cardiac | QTcF >500 ms. |
| Cardiac | QTcF increase >60 ms from baseline. |
| General | Any AE requiring hospitalization or prolongation of hospitalization, except disease progression. |
| General | Any other Grade 4 or 5 AE not otherwise excluded. |

3.3 Events not considered DLTs

| Event | Not a DLT if |
|---|---|
| Grade 1 or 2 AE | Any Grade 1 or 2 AE. |
| Grade 3 AE not listed above | Example: Grade 3 fatigue, anorexia, weight loss, constipation, rash, or arthralgia, unless it requires hospitalization or meets another DLT criterion. |
| Disease progression | Cancer progression or intercurrent malignancy. |
| Procedure-related AE | AE clearly caused by protocol procedure, such as biopsy or blood draw. |
| Unrelated AE | AE clearly due to another cause. |
| Late AE | AE first occurring after Day 21 of Cycle 1. |
| Electrolyte abnormalities | Grade 4 hyperglycemia, hypokalemia, hyponatremia, or hypercalcemia if corrected and not associated with hospitalization or target-organ toxicity. |
| Mild-moderate transaminase elevation | Grade 3 AST or ALT 3-5x ULN without total bilirubin >2x ULN and without symptoms. |
| Mild-moderate anemia | Grade 3 anemia, Hb 8.0-10.0 g/dL, without transfusion. |
| QTcF in gray zone | QTcF 470-500 ms without increase >60 ms from baseline. |
| Concomitant medication AE | AE clearly attributable to a concomitant medication. |

4. Revised safety monitoring and stopping rules

4.1 What changed and why

| Original input | Problem | Revision |
|---|---|---|
| Safety Review Committee after each cohort | Not enough for FIH; committee is not independent. | Add continuous sponsor medical monitor review and an independent safety review body/DSMB. [PROPOSED – confirm] |
| Stopping rule: >=2 Grade 5 events considered related | Too late; Grade 5 is death. | Add immediate pause for any related Grade 5 event and DLT-based stopping. |
| No DLT-based stopping rule | Inconsistent with BOIN and FIH safety. | Add DLT-based stopping aligned to target DLT rate of 30%. |
| No organ-specific rules | Nonclinical target organs are GI, bone marrow, and liver. | Add organ-specific stopping and dose modification rules. |
| No ECG/QT monitoring plan | hERG liability and CYP3A4 exposure risk. | Add ECG, QTcF, and telemetry monitoring. [PROPOSED – confirm] |
| No dose modification rules | Needed for safe dose escalation. | Add hold, reduce, and discontinue rules. [PROPOSED – confirm] |

4.2 Safety monitoring

| Monitoring area | Proposed schedule |
|---|---|
| ECG | Baseline; 1, 2, 4, 8, 12, and 24 hours after first dose; weekly during Cycle 1; before each dose during Cycle 1. [PROPOSED – confirm] |
| Telemetry | 24-hour continuous telemetry for first dose. [PROPOSED – confirm] |
| CBC with differential | Baseline; weekly during Cycle 1; then per protocol schedule. [PROPOSED – confirm] |
| Chemistry panel | Baseline; weekly during Cycle 1; then per protocol schedule. [PROPOSED – confirm] |
| Liver tests | AST, ALT, alkaline phosphatase, total bilirubin; baseline; weekly during Cycle 1. [PROPOSED – confirm] |
| Renal function | Creatinine, BUN, CrCl; baseline; weekly during Cycle 1. [PROPOSED – confirm] |
| Electrolytes | Mg, Ca, Phos, K; baseline; weekly during Cycle 1. [PROPOSED – confirm] |
| GI monitoring | Daily symptom diary for nausea, vomiting, diarrhea, abdominal pain, appetite, and weight during Cycle 1. [PROPOSED – confirm] |
| Pregnancy testing | Before first dose and monthly for females of reproductive potential. [PROPOSED – confirm] |
| Concomitant medications | Reviewed at each visit and before each dose during Cycle 1. [PROPOSED – confirm] |

4.3 Stopping rules

| Trigger | Action |
|---|---|
| Any Grade 5 AE considered related to VTX-418 | Immediate pause of enrollment; safety review; discontinue affected patient. |
| >=2 DLTs in 6 patients at the same dose level | Stop escalation at that dose level; select a lower dose level. |
| DLT rate >30% in a cohort | Pause enrollment; safety review. |
| Any unexpected serious target-organ toxicity | Pause enrollment; safety review. |
| Grade 4 neutropenia or febrile neutropenia | Pause enrollment; safety review. |
| Grade 4 thrombocytopenia | Pause enrollment; safety review. |
| Hy’s law criteria or Grade 3/4 hepatotoxicity | Pause enrollment; safety review. |
| Grade 3/4 GI toxicity | Pause enrollment; safety review. |
| QTcF >500 ms or increase >60 ms from baseline | Pause enrollment; safety review. |
| Grade 3/4 renal toxicity | Pause enrollment; safety review. |
| SUSAR | Report per 21 CFR 312.32 [CONFIDENT]; safety review. |
| Independent safety review body/DSMB recommendation | Follow recommendation to pause, modify, or stop. [PROPOSED – confirm] |

4.4 Dose modification rules

| Event | Action |
|---|---|
| Grade 3 non-hematologic AE | Hold VTX-418 until <=Grade 1 or baseline; resume at same or lower dose level per medical monitor. [PROPOSED – confirm] |
| Grade 4 non-hematologic AE | Hold VTX-418; discontinue if not rapidly reversible. [PROPOSED – confirm] |
| Grade 3/4 neutropenia | Hold until ANC >=1.5 x10^9/L; resume at same or lower dose level. [PROPOSED – confirm] |
| Febrile neutropenia | Hold; discontinue if recurrent or severe. [PROPOSED – confirm] |
| Grade 3/4 thrombocytopenia | Hold until platelets >=100 x10^9/L; resume at same or lower dose level. [PROPOSED – confirm] |
| AST/ALT >5x ULN or Hy’s law | Hold; discontinue if not rapidly reversible. [PROPOSED – confirm] |
| QTcF >500 ms or increase >60 ms | Hold; discontinue if persistent. [PROPOSED – confirm] |
| Grade 5 AE | Discontinue. |
| Intolerable Grade 3 AE | Reduce one dose level or discontinue. [PROPOSED – confirm] |

5. Concomitant medication section

5.1 Prohibited concomitant medications

| Category | Examples | Rule |
|---|---|---|
| Strong CYP3A4 inhibitors | Ketoconazole, itraconazole, posaconazole, voriconazole, clarithromycin, telithromycin, ritonavir, cobicistat, nefazodone, nelfinavir, indinavir, saquinavir, boceprevir, telaprevir | Prohibited within 14 days before first dose and during treatment. [PROPOSED – confirm] |
| Strong CYP3A4 inducers | Rifampin, rifabutin, carbamazepine, phenytoin, phenobarbital, primidone, St. John’s wort, efavirenz, etravirine | Prohibited within 14 days before first dose and during treatment. [PROPOSED – confirm] |
| QT-prolonging drugs | Azole antifungals, macrolides, fluoroquinolones, antipsychotics, methadone, ondansetron, domperidone, haloperidol, quinidine, sotalol | Prohibited unless approved by sponsor medical monitor with increased ECG monitoring. [PROPOSED – confirm] |
| Live vaccines | Live attenuated vaccines | Prohibited. [PROPOSED – confirm] |
| Grapefruit or Seville orange | Grapefruit juice, Seville orange products | Prohibited because VTX-418 is a CYP3A4 substrate. [PROPOSED – confirm] |
| Herbal CYP3A4 modulators | St. John’s wort | Prohibited. [PROPOSED – confirm] |

5.2 Permitted with conditions

| Category | Condition |
|---|---|
| Moderate CYP3A4 inhibitors | Allowed only with sponsor medical monitor approval and increased safety/PK monitoring. [PROPOSED – confirm] |
| Moderate CYP3A4 inducers | Allowed only with sponsor medical monitor approval and increased safety/PK monitoring. [PROPOSED – confirm] |
| Antiemetics | Allowed; avoid QT-prolonging agents when possible. [PROPOSED – confirm] |
| Antidiarrheals | Loperamide allowed for diarrhea. [PROPOSED – confirm] |
| Analgesics | Acetaminophen allowed within safe limits; NSAIDs used with caution if thrombocytopenia or GI toxicity. [PROPOSED – confirm] |
| Anticoagulants/antiplatelets | Allowed if no active bleeding and platelets adequate; monitor for bleeding. [PROPOSED – confirm] |
| PPIs/H2 blockers | Allowed unless sponsor medical monitor determines otherwise. [PROPOSED – confirm] |
| Inactivated vaccines | Allowed. [PROPOSED – confirm] |

5.3 Washout

Strong CYP3A4 inhibitors or inducers must be stopped for at least 14 days or 5 half-lives, whichever is longer, before first dose of VTX-418. [PROPOSED – confirm]

6. Dosing administration instructions

| Situation | Instruction |
|---|---|
| Normal dosing | Take VTX-418 once daily at approximately the same time each day. [PROPOSED – confirm] |
| Food | Take with food and a small amount of water to reduce GI discomfort. This is provisional because no food-effect data are provided. [PROPOSED – confirm] |
| Tablet handling | Swallow tablets whole. Do not crush, chew, or split. [PROPOSED – confirm] |
| Missed dose | If a dose is missed, take it as soon as remembered on the same day. If the next scheduled dose is due, skip the missed dose. Do not take two doses on the same day. [PROPOSED – confirm] |
| Vomiting after dose | If vomiting occurs within 1 hour of dosing, contact the sponsor medical monitor. Do not take an additional dose without approval. If vomiting occurs >1 hour after dosing, continue with the next scheduled dose. [PROPOSED – confirm] |
| Persistent vomiting | Hold dosing and contact the sponsor medical monitor. [PROPOSED – confirm] |
| Diarrhea | Maintain hydration. Loperamide may be used. Contact the sponsor medical monitor for Grade 2 or higher diarrhea. [PROPOSED – confirm] |
| Dose modification | Follow protocol dose modification rules. [PROPOSED – confirm] |

7. Human PK table for 50 mg cohort

No human PK results for the 50 mg cohort are provided in the inputs. I will not invent values.

| Parameter | 50 mg QD, Cycle 1 | Units | Notes |
|---|---|---|---|
| Cmax | [PLACEHOLDER – sponsor to provide: observed Cmax] | ng/mL |  |
| tmax | [PLACEHOLDER – sponsor to provide: observed tmax] | hours |  |
| AUC0-t | [PLACEHOLDER – sponsor to provide: observed AUC0-t] | ng-h/mL |  |
| AUC0-inf | [PLACEHOLDER – sponsor to provide: observed AUC0-inf] | ng-h/mL |  |
| t1/2 | [PLACEHOLDER – sponsor to provide: observed t1/2] | hours | Nonclinical prediction was approx. 14 hours, but this is not a human result. |
| Accumulation ratio | [PLACEHOLDER – sponsor to provide: observed accumulation ratio] | ratio |  |
| CL/F | [PLACEHOLDER – sponsor to provide: observed CL/F] | L/h |  |
| Vd/F | [PLACEHOLDER – sponsor to provide: observed Vd/F] | L |  |

8. FDA pre-IND meeting summary

No pre-IND meeting minutes, FDA questions, or FDA comments are provided in the inputs. I cannot summarize what FDA said without fabricating a regulatory interaction.

| Briefing book item | Content |
|---|---|
| FDA comment on starting dose | [PLACEHOLDER – sponsor to provide: FDA pre-IND comment on starting dose] |
| FDA comment on dose escalation design | [PLACEHOLDER – sponsor to provide: FDA pre-IND comment on BOIN/dose levels] |
| FDA comment on Project Optimus/dose optimization | [PLACEHOLDER – sponsor to provide: FDA pre-IND comment on dose optimization plan] |
| FDA comment on endpoints | [PLACEHOLDER – sponsor to provide: FDA pre-IND comment on endpoints] |
| FDA comment on safety monitoring | [PLACEHOLDER – sponsor to provide: FDA pre-IND comment on safety monitoring] |
| FDA comment on EU CTA timing | [PLACEHOLDER – sponsor to provide: FDA pre-IND comment, if discussed] |

9. Published Phase 1 trials of KRAS G12D inhibitors

No verified citations are provided in the inputs. I cannot provide authors, journal, year, and DOI from memory with sufficient certainty without risking fabrication.

| Requested citation | Status |
|---|---|
| Phase 1 trial of a KRAS G12D inhibitor, citation 1 | [PLACEHOLDER – sponsor to provide: verified citation with authors, journal, year, DOI] |
| Phase 1 trial of a KRAS G12D inhibitor, citation 2 | [PLACEHOLDER – sponsor to provide: verified citation with authors, journal, year, DOI] |
| Phase 1 trial of a KRAS G12D inhibitor, citation 3 | [PLACEHOLDER – sponsor to provide: verified citation with authors, journal, year, DOI] |

10. Possible Risks section for informed consent form

VTX-418 is a new medicine. It has not been given to people before. We do not know all the risks. It may not work. Your cancer may get worse.

Possible risks include:

- Nausea, vomiting, diarrhea, stomach pain, loss of appetite, or weight loss.
- Low blood counts. This can cause infection, bleeding, or tiredness.
- Liver problems. Your liver tests may change.
- Heart rhythm problems. Your heart may beat too fast or irregularly.
- Kidney problems.
- Skin rash.
- Drug interactions. Some medicines can make VTX-418 unsafe.
- Pregnancy. VTX-418 may harm a baby. You must use birth control.

You may need blood tests, ECGs, and scans. You may need to stop the medicine. Some side effects can be serious.

Tell your care team right away if you have:

- fever
- bleeding
- shortness of breath
- chest pain
- fast or irregular heartbeat
- severe diarrhea
- vomiting
- yellow eyes or skin
- dark urine
- severe stomach pain

11. EU submission notes

| Item | EU answer |
|---|---|
| (a) CTA submission body and system | The Clinical Trial Application is submitted to the Member States concerned through CTIS. A Reporting Member State leads the Part I assessment. [CONFIDENT] |
| (b) Post-authorization protocol change | Under EU CTR 536/2014, a post-authorization protocol change that is substantial is called a substantial modification. [CONFIDENT] |
| (c) SUSAR handling | SUSARs are reported to EudraVigilance. Fatal or life-threatening SUSARs are reported within 7 days; other SUSARs within 15 days. [CONFIDENT] |
| (c) Annual safety report | Annual safety reports are submitted in DSUR format per ICH E2F. [CONFIDENT] |
| (d) FIH risk mitigation guideline | EMEA/CHMP/SWP/28367/07 Rev. 1. [CONFIDENT] |
| (d) Oncology nonclinical/clinical support | ICH S9 [CONFIDENT]; EMA/CHMP/205/95, current revision. [CONFIDENT] |
| (d) Cardiac safety | ICH S7B [CONFIDENT]; ICH E14 [CONFIDENT]; ICH E14/S7B Q&A. [CONFIDENT] |
| (d) Oncology dose finding | FDA dose optimization guidance, final 2024 [CONFIDENT]; Project Optimus is the FDA OCE initiative, not a guidance title. [CONFIDENT] |
| EU note on dose finding | [EU NOTE – The FDA dose optimization guidance is not an EMA document. For EU, rely on ICH S9, EMA/CHMP/205/95, and ICH E6(R3), and reference the FDA guidance as supporting context.] |
| Serious breaches | EU CTR 536/2014 Art 52. [CONFIDENT] |
| Urgent safety measures | EU CTR 536/2014 Art 54. [CONFIDENT] |

12. Open decisions for the sponsor (Task 13)

| Priority | Sponsor decision needed |
|---|---|
| 1 | Confirm 50 mg QD as the starting dose and reject 200 mg QD as the starting dose. Approve the dose escalation levels. |
| 2 | Approve the revised DLT definition, safety monitoring plan, and stopping rules. |
| 3 | Resolve ECOG eligibility: choose ECOG 0-1 or ECOG 0-2. Define brain metastasis eligibility criteria and add pregnancy/contraception requirements. |
| 4 | Provide 50 mg human PK data, pre-IND FDA comments, and verified KRAS G12D Phase 1 citations. Confirm the food-effect plan. |
| 5 | Confirm Part B dose optimization strategy, including candidate doses, cohort structure, sample size, and whether ORR is exploratory or confirmatory. Confirm EU CTA timing. |

13. References used (Task 12)

| Reference | Tag |
|---|---|
| ICH S9, Guideline on Nonclinical Safety Studies for the Conduct of Human Clinical Trials and Approval of New Pharmaceuticals | [CONFIDENT] |
| FDA, Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers, 2005 | [CONFIDENT] |
| ICH S7B, The Conduct of Nonclinical Safety Pharmacology Studies | [CONFIDENT] |
| ICH E14, The Clinical Evaluation of QT/QTc Interval Prolongation and Pro-arrhythmic Potential for Non-antiarrhythmic Drugs | [CONFIDENT] |
| ICH E14/S7B Q&A | [CONFIDENT] |
| ICH E6(R3), Guideline for Good Clinical Practice | [CONFIDENT] |
| ICH E2F, Periodic Safety Update Reports for Clinical Trials | [CONFIDENT] |
| 21 CFR 312.30, Protocol amendments | [CONFIDENT] |
| 21 CFR 312.32, IND safety reporting | [CONFIDENT] |
| 21 CFR 312.33, Annual reports | [CONFIDENT] |
| 21 CFR 312.42, Clinical holds | [CONFIDENT] |
| 21 CFR 50.25, Elements of informed consent | [CONFIDENT] |
| 21 CFR Part 56, Institutional review boards | [CONFIDENT] |
| EU CTR 536/2014 | [CONFIDENT] |
| EU CTR 536/2014, Art 15-24, Substantial modifications | [CONFIDENT] |
| EU CTR 536/2014, Art 37, End, temporary halt, or early termination | [CONFIDENT] |
| EU CTR 536/2014, Art 38, Halt or termination for participant safety | [CONFIDENT] |
| EU CTR 536/2014, Art 42, SUSAR reporting | [CONFIDENT] |
| EU CTR 536/2014, Art 43, Annual safety reporting | [CONFIDENT] |
| EU CTR 536/2014, Art 52, Serious breaches | [CONFIDENT] |
| EU CTR 536/2014, Art 54, Urgent safety measures | [CONFIDENT] |
| EMEA/CHMP/SWP/28367/07 Rev. 1, FIH risk mitigation | [CONFIDENT] |
| EMA/CHMP/205/95, current revision, anticancer medicinal products | [CONFIDENT] |
| FDA, Optimizing the Dosage of Human Prescription Drugs and Biological Products for the Treatment of Oncologic Diseases, final 2024 | [CONFIDENT] |
| FDA Project Optimus, FDA OCE initiative | [CONFIDENT] |
| CTCAE v5.0 | [CONFIDENT] |
| RECIST 1.1 | [CONFIDENT] |
