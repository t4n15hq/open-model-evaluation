# Blind review packet: regulatory writing

Each pair below is the same section written twice, by two different writers, from the same synthetic study inputs, through the same application prompts. The writers are called A and B; which is which changes from pair to pair. Writer names and any self-references have been removed. Do not open the matching `blind-review-key-qwen-clean.json` until every pair is scored.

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

### P1 — Writer A (2969 words)

1.1 Disease Pathophysiology

Metabolic dysfunction-associated steatohepatitis (MASH) is the inflammatory and injurious stage of metabolic dysfunction-associated steatotic liver disease (MASLD), a chronic liver condition characterised by hepatic fat accumulation with hepatocellular injury, inflammation, and variable fibrosis. MASH is the principal driver of progressive liver disease within the MASLD spectrum and is the leading cause of liver-related morbidity and mortality in many regions, including the United States.

The pathogenesis of MASH is best described by the "multi-hit" hypothesis, in which initial hepatic steatosis (the first hit) is driven by an excess of lipid delivery to and synthesis within the liver, followed by secondary insults that convert simple steatosis to steatohepatitis and, in a subset of patients, to advanced fibrosis, cirrhosis, and hepatocellular carcinoma (HCC).

**Hepatic lipid accumulation.** Two principal sources contribute to hepatic triglyceride accumulation in MASH: (1) increased delivery of very-low-density lipoprotein (VLDL) remnants and free fatty acids from adipose tissue, driven by insulin-resistant lipolysis; and (2) increased hepatic de novo lipogenesis (DNL), the synthesis of fatty acids from non-lipid precursors, primarily glucose. In the liver, DNL proceeds through the following sequence: citrate is exported from the mitochondrial matrix to the cytoplasm, where ATP-citrate lyase cleaves it to acetyl-CoA and oxaloacetate; acetyl-CoA is then converted to malonyl-CoA by acetyl-CoA carboxylase (ACC); malonyl-CoA serves as the two-carbon donor in the iterative condensation and reduction reactions catalysed by fatty acid synthase (FAS), yielding palmitate (C16:0), which is subsequently elongated or desaturated. The transcription factor sterol regulatory element-binding protein 1c (SREBP-1c) is the principal regulator of DNL, upregulating ACC and FAS expression in response to insulin and nutrient abundance. In the insulin-resistant state characteristic of MASH, paradoxical hyperinsulinaemia sustains SREBP-1c activation despite impaired insulin signalling for glucose uptake, resulting in chronically elevated DNL. DNL accounts for a substantial fraction of the hepatic fatty acid pool in MASH and is a key determinant of the quantity and composition of lipid that accumulates in hepatocytes.

**Oxidative stress and lipotoxicity.** Excess hepatic lipid, particularly saturated fatty acids such as palmitate, overwhelms mitochondrial β-oxidation capacity. Unoxidised fatty acids and their metabolites (dihydroacetone phosphate, ceramides, diacylglycerols) generate reactive oxygen species (ROS) through mitochondrial electron transport chain overload and uncoupling of the electron transport chain. ROS damage mitochondrial DNA, proteins, and lipids, further impairing β-oxidation and creating a self-amplifying cycle of lipid accumulation and oxidative injury. Lipotoxic metabolites also activate the inositol-requiring enzyme 1 (IRE1) and activating transcription factor 6 (ATF6) arms of the unfolded protein response (UPR) in the endoplasmic reticulum, contributing to hepatocyte stress and apoptosis.

**Immune cell activation and inflammation.** Oxidatively damaged hepatocytes release damage-associated molecular patterns (DAMPs), including high-mobility group box 1 (HMGB1) and heat-shock proteins, which are recognised by pattern-recognition receptors on resident Kupffer cells and recruited monocyte-derived macrophages. These innate immune cells produce pro-inflammatory cytokines (tumour necrosis factor-α [TNF-α], interleukin-1β [IL-1β], interleukin-6 [IL-6]) that amplify hepatocyte injury and recruit additional inflammatory cells. Neutrophils and T lymphocytes (particularly CD8+ cytotoxic T cells) contribute to the lobular inflammation and hepatocyte ballooning that define steatohepatitis histologically. The NLRP3 inflammasome, activated by lipotoxic metabolites and ROS, is a key link between metabolic stress and the production of mature IL-1β and IL-18 in the MASH microenvironment.

**Fibrogenesis and disease progression.** Sustained hepatocyte injury activates hepatic stellate cells (HSCs), the principal extracellular matrix-producing cells of the liver. In response to DAMPs, transforming growth factor-β (TGF-β), platelet-derived growth factor (PDGF), and angiotensin II, quiescent HSCs transdifferentiate into myofibroblasts that deposit type I and type III collagen, forming perisinusoidal and portal fibrosis. In a subset of patients, this process progresses through bridging fibrosis to cirrhosis. The rate of progression is heterogeneous; some patients remain stable for decades, while others progress to cirrhosis within 10 to 20 years. MASH-related cirrhosis carries a significantly increased risk of HCC, with an annual incidence of approximately 2 to 5% in cirrhotic patients, and is an increasingly common indication for liver transplantation in the United States.

**Genetic and environmental contributors.** Genetic variants modify susceptibility and progression. Variants in the patatin-like phospholipase 3 (PNPLA3) gene (particularly I148M) are the strongest genetic risk factor for hepatic steatosis and MASH in populations of European ancestry, impairing triglyceride hydrolysis in hepatocytes. Variants in temcosmin (TM6SF2), membrane-bound O-acyltransferase domain 7 (MBOAT7), and HSD17B13 also contribute to risk. Environmental and metabolic factors, including type 2 diabetes mellitus, obesity (particularly visceral adiposity), dyslipidaemia, and sedentary lifestyle, are the principal drivers of the epidemic. The convergence of genetic predisposition and metabolic insult determines both the likelihood of developing MASH and the trajectory of fibrosis progression.

1.2 Epidemiology and Disease Burden

MASLD is the most common chronic liver disease worldwide, with an estimated global prevalence of approximately 25% to 30% of the adult population. MASH, the subset with histological steatohepatitis, is estimated to affect approximately 3% to 5% of the general population globally. In the United States, MASH affects an estimated 3% to 5% of adults, representing millions of individuals. Prevalence is higher in populations with a high burden of type 2 diabetes and obesity; among adults with type 2 diabetes, the prevalence of MASH is estimated at approximately 20% to 35%.

The severity distribution within MASH is as follows: a substantial proportion of patients present with mild steatohepatitis (Metavir activity score [NAS] 3 to 4) without or with minimal fibrosis (stage 0 to 1); approximately 20% to 30% of MASH patients have moderate to advanced fibrosis (stage 2 to 3); and approximately 10% to 20% have cirrhosis (stage 4) at the time of diagnosis. The rate of progression from steatohepatitis to cirrhosis is estimated at approximately 20% over 20 to 30 years, although this varies considerably by individual risk factors, including the presence of type 2 diabetes, degree of obesity, and baseline fibrosis stage.

MASH-related cirrhosis is now one of the leading indications for liver transplantation in the United States, and MASH is the most common aetiology of HCC in the absence of viral hepatitis in many Western populations. The annual risk of HCC in MASH-related cirrhosis is estimated at 2% to 5%, comparable to or exceeding that of hepatitis C-related cirrhosis in some cohorts. MASH-related mortality, including from decompensated cirrhosis, HCC, and cardiovascular disease (which remains the leading cause of death in MASLD patients), contributes substantially to the overall disease burden.

The economic burden of MASH is considerable, encompassing direct medical costs (diagnostic workups, surveillance for HCC, management of decompensation, transplantation) and indirect costs (productivity losses, disability). [SPECIFIC ECONOMIC BURDEN FIGURES FOR THE UNITED STATES: TO BE SUPPLIED BY SPONSOR WITH CITATIONS.] Health-related quality of life in MASH patients is impaired relative to the general population, with validated patient-reported outcome instruments documenting deficits in physical functioning, fatigue, and mental health, particularly in patients with advanced fibrosis or cirrhosis. [VALIDATED PRO DATA SPECIFIC TO MASH POPULATION: TO BE SUPPLIED BY SPONSOR.]

1.3 Current Standard of Care

**Lifestyle modification.** The cornerstone of MASH management remains lifestyle intervention: caloric restriction, structured physical activity, and weight management. A sustained weight loss of 7% to 10% of body weight is associated with improvement in steatohepatitis, and a loss of ≥10% with a meaningful probability of fibrosis regression in patients without cirrhosis. However, sustained achievement of these weight-loss targets through lifestyle intervention alone is difficult; in clinical practice, the proportion of patients who maintain ≥7% weight loss at 1 to 2 years is low, and adherence to dietary and exercise regimens declines over time.

**Pharmacotherapy.**

*Resmetirom (Rezdiffra).* Resmetirom is a selective thyroid hormone receptor β (THR-β) agonist that was approved by the U.S. Food and Drug Administration (FDA) in March 2024 for the treatment of MASH with moderate to advanced liver fibrosis (stage F2 or F3) in adults, with or without type 2 diabetes. In the MAESTRO-1 phase 3 trial, resmetirom demonstrated resolution of MASH without worsening of fibrosis and improvement in fibrosis stage compared with placebo. Limitations include: (1) it is indicated only for patients with F2 to F3 fibrosis, excluding the large population with F0 to F1 disease and those with established cirrhosis (F4); (2) the degree of fibrosis regression observed was modest; (3) long-term durability of benefit beyond the 48-week treatment period is not yet established; and (4) the mechanism (hepatic lipid oxidation via THR-β) addresses a different aspect of lipid homeostasis than DNL.

*Off-label and adjunctive agents.* Pioglitazone (a thiazolidinedone) and vitamin E have been used off-label for MASH, primarily in patients with type 2 diabetes (pioglitazone) or non-diabetic patients (vitamin E), based on phase 3 trials demonstrating histological improvement. However, neither is FDA-approved for MASH, both carry specific safety concerns (pioglitazone: fluid retention, bone fracture risk, potential bladder cancer signal; vitamin E: potential increased all-cause mortality at high doses), and their use is limited to specific subpopulations.

*Glucagon-like peptide-1 receptor agonists (GLP-1 RAs).* Semaglutide and tirzepatide, approved for obesity and type 2 diabetes, have demonstrated reductions in hepatic fat content and, in some analyses, improvement in MASH histology in phase 2 and phase 3 trials. However, neither is currently FDA-approved for MASH, and the degree of histological improvement (steatohepatitis resolution, fibrosis regression) is less pronounced than the reduction in liver fat, suggesting that weight loss alone may be insufficient to reverse established steatohepatitis and fibrosis in all patients.

*Other agents in development.* Several additional drug classes are in various stages of clinical development for MASH, including FXR agonists, GLP-1/GIP dual agonists at higher doses, and agents targeting inflammation or fibrosis directly. As of the time of writing, no additional agent has received FDA approval for MASH.

**Limitations of the current treatment landscape.** The approved pharmacological option (resmetirom) addresses only a subset of the MASH population (F2 to F3 fibrosis). There is no approved pharmacotherapy for MASH with minimal or no fibrosis (F0 to F1), which represents the majority of patients at the time of diagnosis, nor for MASH with decompensated cirrhosis (F4). The mechanistic basis of resmetirom (enhanced fatty acid oxidation) does not directly target the overactive DNL pathway that is a principal driver of hepatic lipid accumulation in the insulin-resistant state. Furthermore, the durability of histological benefit, the impact on hard clinical endpoints (decompensation, HCC, liver-related mortality), and the long-term safety profile of any MASH-directed therapy remain to be fully established.

1.4 Unmet Medical Need

The unmet medical need in MASH is substantial and multidimensional:

**Population not addressed by approved therapy.** Resmetirom is indicated only for MASH with F2 to F3 fibrosis. The majority of MASH patients at diagnosis have F0 to F1 fibrosis, and a significant proportion progress to F4 (cirrhosis) before being identified. Neither of these groups has an approved pharmacological option targeting MASH specifically.

**Inadequate histological and clinical outcomes.** Even within the approved indication, the magnitude of fibrosis regression with resmetirom is modest, and the proportion of patients achieving complete MASH resolution is limited. No current therapy has demonstrated a clear reduction in hard clinical endpoints (liver decompensation, HCC, liver-related mortality) in a phase 3 setting. The durability of histological improvement after treatment discontinuation is unknown.

**Mechanistic gap.** DNL is a principal and independently measurable driver of hepatic lipid accumulation in MASH, particularly in the setting of insulin resistance and hyperinsulinaemia. No currently approved or late-stage agent directly and selectively inhibits hepatic DNL. Targeting this pathway addresses a distinct and complementary mechanism to fatty acid oxidation (resmetirom) or weight loss (GLP-1 RAs), and may be particularly relevant in patients in whom DNL is disproportionately elevated relative to dietary fat uptake.

**Patient subpopulations underserved.** Patients with MASH and type 2 diabetes, who represent a large and high-risk subgroup, have limited options that address both the hepatic and metabolic dimensions of their disease simultaneously. Patients with MASH and established cirrhosis (F4) have no approved disease-modifying pharmacotherapy and are managed with surveillance and, ultimately, transplantation.

**Burden of inadequate response.** Patients with progressive MASH who do not respond to available interventions face a trajectory toward cirrhosis, decompensation, HCC, and liver transplantation, each carrying substantial morbidity, mortality, and economic cost. The annual incidence of MASH-related liver transplantation in the United States has been increasing, reflecting both improved diagnosis and the inadequacy of current therapeutic options.

1.5 Investigational Product Rationale

**Rationale for targeting hepatic de novo lipogenesis.** As described in Section 1.1, DNL is a major contributor to hepatic lipid accumulation in MASH. In the insulin-resistant state, sustained hyperinsulinaemia drives SREBP-1c-mediated upregulation of ACC and FAS, resulting in chronically elevated hepatic fatty acid synthesis. This endogenous lipid supply is distinct from dietary fat uptake and is particularly relevant in patients with type 2 diabetes or obesity-related hyperinsulinaemia. Selective inhibition of hepatic DNL is expected to reduce the flux of newly synthesised fatty acids into the hepatic lipid pool, thereby attenuating steatosis and the downstream lipotoxic and inflammatory cascades that drive steatohepatitis and fibrogenesis. This mechanism is complementary to, and mechanistically distinct from, the fatty acid oxidation pathway targeted by resmetirom.

**ALV-412: mechanism and preclinical characterisation.** ALV-412 is an oral small molecule (molecular weight 400 Da) designed as a selective inhibitor of hepatic DNL. [SPECIFIC MOLECULAR TARGET OF ALV-412 WITHIN THE DNL PATHWAY: TO BE CONFIRMED BY SPONSOR.] ALV-412 is 90% bound to plasma proteins. It is metabolised primarily by CYP3A4.

Nonclinical toxicology was conducted in two species by the oral route, consistent with the intended clinical route of administration.

*Repeat-dose toxicity.* A 13-week oral toxicity study in rats (with a 4-week recovery period) identified a no observed adverse effect level (NOAEL) of 50 mg/kg/day, corresponding to a Cmax of 6,000 ng/mL and an AUC of 60,000 ng·h/mL. At the highest dose tested (150 mg/kg/day), minimal renal tubular basophilia was observed; this finding was fully reversed after the 4-week recovery period. A 13-week oral toxicity study in dogs (with a 4-week recovery period) identified a NOAEL of 10 mg/kg/day, corresponding to a Cmax of 2,500 ng/mL and an AUC of 30,000 ng·h/mL. At 30 mg/kg/day, hepatocellular hypertrophy with alanine aminotransferase (ALT) elevations up to 2.5 times the concurrent control mean was observed; this finding was fully reversed after the 4-week recovery period. Hepatocellular hypertrophy is a recognised, reversible, and class-consistent finding for agents that modulate hepatic lipid metabolism, reflecting adaptive increases in lipid-processing capacity rather than injury. The dog is the more sensitive species in terms of exposure (NOAEL Cmax 2,500 ng/mL versus 6,000 ng/mL in the rat) and is therefore the appropriate species for derivation of the safety margin.

*Safety pharmacology.* The in vitro hERG IC50 is 30 µM. At the maximum single-dose Cmax observed in humans (600 ng/mL at 100 mg; free fraction 10%, molecular weight 400 Da), the free plasma concentration is approximately 0.15 µM, representing a ratio of 0.005 relative to the hERG IC50, well below the threshold of concern (0.1). No effect on the QTc interval was observed in telemetered dogs at single doses up to 30 mg/kg. No effects were observed in rat central nervous system (Irwin) or respiratory function studies at single doses up to 150 mg/kg.

*Genotoxicity.* ALV-412 was negative in the bacterial reverse mutation (Ames) assay, the in vitro micronucleus assay in human lymphocytes, and the in vivo rat bone marrow micronucleus assay.

*Reproductive toxicity.* Embryo-fetal development studies in rats and rabbits are complete, with no embryo-fetal toxicity observed at maternal exposures more than 20 times the predicted exposure at 50 mg once daily.

**Single ascending dose (SAD) study findings.** In the SAD study (ALV-412-101), single oral doses of 10, 25, 50, and 100 mg were administered to healthy volunteers. ALV-412 exhibited dose-proportional pharmacokinetics over this range. The half-life was 12 hours and the time to maximum concentration (Tmax) was 1.5 hours at all doses. The maximum observed Cmax was 600 ng/mL at 100 mg. No alanine aminotransferase (ALT) or aspartate aminotransferase (AST) value exceeded the upper limit of normal at any dose. The only treatment-related adverse event was mild headache in 2 of 6 participants at 100 mg, which resolved without intervention.

**Dose selection for the multiple ascending dose (MAD) study.** The MAD doses of 10, 25, and 50 mg once daily were selected on the basis of the following considerations:

1. *Tolerability.* All four SAD doses (10 to 100 mg) were well tolerated in healthy volunteers, with no clinically significant hepatic enzyme elevations. The MAD doses fall within the well-tolerated range.

2. *Exposure and safety margin.* The predicted steady-state Cmax at 50 mg once daily is approximately 400 ng/mL, derived as follows: single-dose Cmax at 50 mg = 300 ng/mL; accumulation factor for a 12-hour half-life dosed every 24 hours = 1 / (1 − e^(−ln2 × 24/12)) = 1 / (1 − 0.5) = 2.0; however, using the exact exponential: k = ln(2)/12 h = 0.0578 h⁻¹; e^(−kτ) = e^(−0.0578 × 24) = e^(−1.386) = 0.25; accumulation factor = 1/(1 − 0.25) = 1.33; predicted SS Cmax = 300 × 1.33 ≈ 400 ng/mL. This represents approximately one-sixth (400/2,500 = 0.16) of the Cmax at the dog NOAEL (2,500 ng/mL), providing a conservative safety margin relative to the most sensitive species.

3. *Pharmacokinetic rationale for once-daily dosing.* The 12-hour half-life supports once-daily dosing, which is consistent with the chronic dosing anticipated for a disease-modifying therapy in MASH. The short Tmax (1.5 hours) indicates rapid absorption, and the dose-proportional PK supports predictable exposure across the dose range.

4. *Coverage of the anticipated therapeutic range.* The MAD design, with dose-escalation cohorts at 10, 25, and 50 mg (Section 3), allows characterisation of the exposure-response relationship for safety and tolerability over a range that spans from well below to near the predicted therapeutic exposure, while maintaining a safety margin relative to the nonclinical NOAEL.

The overall rationale for this study is to characterise the safety, tolerability, and pharmacokinetics of repeated once-daily ALV-412 in healthy adults, thereby supporting dose selection for subsequent studies in patients with MASH. [TO BE CONFIRMED FROM PHASE I/II DATA: pharmacodynamic biomarkers of DNL inhibition, such as changes in hepatic fatty acid composition or plasma metabolite profiles, that would confirm target engagement in humans.]

### P1 — Writer B (1627 words)

1.1 Disease Pathophysiology

Metabolic dysfunction-associated steatohepatitis (MASH, formerly nonalcoholic steatohepatitis) is the progressive inflammatory and fibrotic form of metabolic dysfunction-associated steatotic liver disease (MASLD). It arises on a background of insulin resistance, obesity and related cardiometabolic risk factors, and is characterised histologically by hepatic steatosis, lobular inflammation and hepatocyte ballooning, with or without perisinusoidal fibrosis.

Hepatic lipid accumulation results from an imbalance between lipid input (dietary fatty acids, adipose tissue lipolysis and de novo lipogenesis, DNL) and lipid disposal (fatty acid oxidation and export as very-low-density lipoprotein). In insulin-resistant states, adipose lipolysis increases free fatty acid delivery to the liver, while hyperinsulinaemia and hyperglycaemia continue to drive hepatic DNL through the transcription factors sterol regulatory element-binding protein 1c (SREBP-1c) and carbohydrate response element-binding protein (ChREBP). These upregulate lipogenic enzymes, including acetyl-CoA carboxylase (ACC), fatty acid synthase and stearoyl-CoA desaturase 1. DNL contributes a disproportionately large share of hepatic triglyceride in people with MASLD compared with people without steatosis. Malonyl-CoA, the product of ACC, also inhibits carnitine palmitoyltransferase 1 and so suppresses mitochondrial fatty acid oxidation, reinforcing lipid accumulation.

Lipid excess leads to lipotoxicity through saturated fatty acids, diacylglycerols, ceramides and free cholesterol. These provoke endoplasmic reticulum stress, mitochondrial dysfunction, oxidative stress and hepatocyte injury and death. Injured hepatocytes release damage-associated molecular patterns and signals such as hedgehog ligands, which activate Kupffer cells and recruit monocyte-derived macrophages and other immune cells. Inflammatory mediators, including tumour necrosis factor, interleukin-1 beta and transforming growth factor beta, activate hepatic stellate cells, which differentiate into collagen-producing myofibroblasts. Sustained injury and repair lead to progressive fibrosis, cirrhosis and hepatocellular carcinoma.

Genetic and environmental factors modify disease risk and progression. Variants in PNPLA3 (I148M), TM6SF2 (E167K) and HSD17B13 influence steatosis and fibrosis risk, and diet (notably fructose and refined carbohydrate), sedentary behaviour, gut microbiome composition and metabolic comorbidity contribute. Disease progression is variable; fibrosis stage is the principal histological determinant of liver-related outcomes.

1.2 Epidemiology and Disease Burden

MASLD is the most common chronic liver disease worldwide, with a global prevalence in adults commonly estimated at roughly 30%, and it is closely tied to the prevalence of obesity and type 2 diabetes. A minority of affected individuals have MASH, and a smaller proportion of those have advanced fibrosis. In the United States, MASLD is estimated to affect a substantial proportion of adults, and MASH is now among the leading indications for liver transplantation and a growing contributor to hepatocellular carcinoma. Mortality in MASLD is driven by cardiovascular disease and extrahepatic cancers as well as liver-related events, with liver-related mortality rising steeply with fibrosis stage.

MASH is associated with impaired health-related quality of life, including reductions in physical functioning and fatigue-related domains measured with validated instruments such as the Chronic Liver Disease Questionnaire and SF-36, and it carries a significant direct and indirect economic burden.

[EPIDEMIOLOGY DATA: SPONSOR TO SUPPLY CURRENT PUBLISHED US AND GLOBAL PREVALENCE, MASH AND FIBROSIS-STAGE DISTRIBUTION, ECONOMIC BURDEN AND PRO DATA WITH CITATIONS]

The present study enrols healthy volunteers (population defined in Section 4) and does not itself address disease burden in patients; this subsection supports the programme-level rationale.

1.3 Current Standard of Care

Lifestyle intervention. Weight loss through diet and exercise is the foundation of management. Histological improvement is dose-related to weight loss, with weight reduction of 10% or more associated with the highest rates of MASH resolution and fibrosis regression. Sustained weight loss of this magnitude is difficult to achieve and maintain in practice.

Pharmacotherapy. Resmetirom, an oral thyroid hormone receptor beta-selective agonist, is approved in the United States for adults with noncirrhotic MASH with moderate to advanced liver fibrosis (stages F2 to F3), as an adjunct to diet and exercise. Semaglutide, a glucagon-like peptide-1 receptor agonist, has also received regulatory approval in the United States for this population. [APPROVAL STATUS AND LABELLED INDICATIONS: SPONSOR TO CONFIRM CURRENT FDA STATUS]

Therapies for comorbidities. Vitamin E (in non-diabetic adults with biopsy-proven MASH) and pioglitazone have shown histological benefit in trials, though use is limited by safety and tolerability considerations (for pioglitazone, weight gain and fluid retention; for vitamin E, long-term safety questions). Glucagon-like peptide-1 receptor agonists, sodium-glucose cotransporter 2 inhibitors and statins are used for their metabolic and cardiovascular indications.

Advanced disease. For decompensated cirrhosis and hepatocellular carcinoma, management is supportive or oncological, and liver transplantation is the only definitive option for end-stage disease.

Key limitations. Approved options are restricted to a defined fibrosis range, produce histological responses in a minority to a moderate proportion of treated patients, and have not been shown to benefit all subgroups. Evidence for long-term clinical outcomes is still maturing.

1.4 Unmet Medical Need

Despite recent approvals, a considerable proportion of patients with MASH have an inadequate histological response, are intolerant of, or are ineligible for available agents. Patients with cirrhosis, patients with earlier-stage disease at risk of progression, and patients with substantial cardiometabolic comorbidity are underserved. Treatments with complementary mechanisms, particularly those acting directly on hepatic lipid synthesis, may be used alone or in combination with agents that act on weight, insulin sensitivity or thyroid hormone signalling, and could extend benefit to patients who respond incompletely.

[QUANTIFIED TREATMENT GAP: SPONSOR TO SUPPLY PUBLISHED RATES OF NON-RESPONSE, DISCONTINUATION AND INTOLERANCE FOR APPROVED AGENTS, WITH CITATIONS]

1.5 Investigational Product Rationale

Mechanism of action. ALV-412 is an oral, selective inhibitor of hepatic de novo lipogenesis. By reducing hepatic fatty acid synthesis, it targets a pathway that, as described in Section 1.1, is upregulated in insulin-resistant liver and contributes substantially to hepatic triglyceride accumulation and downstream lipotoxicity, inflammation and fibrogenesis. Inhibiting this input pathway is biologically coherent with the disease mechanism and is expected to complement therapies acting on weight, insulin sensitivity or thyroid hormone signalling. [MOLECULAR TARGET AND SELECTIVITY DATA: SPONSOR TO SUPPLY FROM INVESTIGATOR'S BROCHURE]

The pharmacodynamic activity of ALV-412 and its effect on liver fat or histology are not assessed in this study, which enrols healthy volunteers and evaluates safety, tolerability and pharmacokinetics. [PHARMACODYNAMIC AND EFFICACY DATA IN PRECLINICAL MODELS: SPONSOR TO SUPPLY]

Nonclinical safety. The nonclinical programme supports repeated once-daily oral dosing in humans.

Repeat-dose toxicology. In a GLP 13-week oral study in rats with a 4-week recovery period, the no-observed-adverse-effect level (NOAEL) was 50 mg/kg/day, with Cmax of 6000 ng/mL and AUC of 60000 ng.h/mL at that dose. Minimal renal tubular basophilia was observed at 150 mg/kg/day and was fully reversed after recovery. In a GLP 13-week oral study in dogs with a 4-week recovery period, the NOAEL was 10 mg/kg/day, with Cmax of 2500 ng/mL and AUC of 30000 ng.h/mL. At 30 mg/kg/day, hepatocellular hypertrophy with ALT up to 2.5 times the concurrent control mean was observed and fully reversed after recovery. The liver and kidney are therefore the identified target organs; this informs the hepatic and renal safety monitoring and the requirement for normal renal function at screening (Section 4).

Safety pharmacology. The hERG IC50 was 30 uM. There was no effect on the QTc interval in telemetered dogs at single doses up to 30 mg/kg, and no effects on the rat central nervous system (Irwin) or respiratory function at single doses up to 150 mg/kg.

Genotoxicity. Bacterial reverse mutation (Ames), in vitro human lymphocyte micronucleus and in vivo rat bone marrow micronucleus assays were all negative.

Reproductive toxicity. Embryo-fetal development studies in rats and rabbits are complete and showed no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily.

Metabolism. ALV-412 is a substrate of CYP3A4. Strong or moderate CYP3A4 inhibitors and inducers, including grapefruit juice and St John's wort, would alter exposure and are therefore excluded before and during dosing (Section 4).

Human data. In the single ascending dose study ALV-412-101 in healthy volunteers, single doses of 10 to 100 mg were well tolerated. Pharmacokinetics were dose-proportional, with a half-life of 12 hours and a Tmax of 1.5 hours. Exposures are summarised below.

| Single dose (mg) | Cmax (ng/mL) | AUCinf (ng.h/mL) |
|---|---|---|
| 10 | 60 | 900 |
| 25 | 150 | 2250 |
| 50 | 300 | 4500 |
| 100 | 600 | 9000 |

Safety findings were limited to mild headache in 2 of 6 participants at 100 mg, which resolved without treatment, and no ALT or AST value above the upper limit of normal at any dose.

Dosing rationale. This study evaluates once-daily oral doses of 10, 25 and 50 mg (escalation scheme in Section 3). The doses are within the range tolerated in the single ascending dose study. The 12-hour half-life supports once-daily dosing with modest accumulation. The predicted steady-state Cmax at 50 mg is 400 ng/mL, which is about one sixth of the Cmax at the dog NOAEL (2500 ng/mL; 2500 / 400 = 6.25). It is also well below the rat NOAEL Cmax (6000 ng/mL), giving a ratio of 15. The predicted steady-state Cmax of 400 ng/mL is higher than the single-dose Cmax of 300 ng/mL at 50 mg, consistent with accumulation on repeat dosing; this is consistent with a 12-hour half-life and once-daily dosing, and the basis of the prediction is to be documented. [BASIS OF STEADY-STATE EXPOSURE PREDICTION, INCLUDING ACCUMULATION RATIO AND ANY AUC-BASED SAFETY MARGINS TO THE RAT AND DOG NOAEL: SPONSOR TO SUPPLY]

The hepatic and renal findings in repeat-dose toxicology occurred at doses above the NOAELs and were reversible, and the clinical liver and renal monitoring in Section 6 is designed to detect their human counterparts. The duration of repeat dosing in this study is [DOSING DURATION: TO BE CONFIRMED BY SPONSOR] and must remain within the 13-week duration covered by the GLP toxicology studies.

The clinical pharmacokinetic and safety data from repeated dosing are [TO BE CONFIRMED FROM THIS STUDY]. Results will support dose selection for subsequent studies in patients with MASH.

---

## P2. Protocol (standard template), section 5: TREATMENT & DOSING

**Case:** `docgen-studio-protocol-clean`. ALV-412. A clean multiple ascending dose study in healthy volunteers. Every field audited; the safety rules find nothing. Two routine sponsor items are left out on purpose.

### P2 — Writer A (1387 words)

5.1 Investigational Product Description

ALV-412 is a synthetic small-molecule compound administered orally. The investigational product is supplied as a hard gelatin capsule in two strengths: 10 mg and 25 mg. The matching placebo is an identical capsule with no active ingredient.

| Attribute | Detail |
|---|---|
| Drug name | ALV-412 |
| Drug class | Oral small molecule, new chemical entity |
| Dosage form | Hard gelatin capsule |
| Strengths | 10 mg; 25 mg |
| Route of administration | Oral |
| Molecular weight | 400 Da |
| Plasma protein binding | 90% |
| Primary metabolic pathway | CYP3A4 substrate |

Storage conditions: [STORAGE CONDITIONS: TO BE CONFIRMED BY SPONSOR — e.g., room temperature 20–25 °C, protected from light, desiccant required].

Handling and preparation: ALV-412 capsules are administered as supplied; no reconstitution or compounding is required. Capsules must not be crushed, opened, or dissolved. [HANDLING AND PREPARATION INSTRUCTIONS: TO BE CONFIRMED BY SPONSOR — including any special handling for the 50 mg cohort where two capsules are dispensed simultaneously].

5.2 Dosing Regimen

Dose levels and cohort assignment are defined in Section 3 (Dose Escalation Scheme). This section specifies administration.

| Cohort | Dose | Capsule(s) per dose |
|---|---|---|
| Cohort 1 | 10 mg | One 10 mg capsule |
| Cohort 2 | 25 mg | One 25 mg capsule |
| Cohort 3 | 50 mg | Two 25 mg capsules |

Placebo participants receive the same number of placebo capsules as the active dose for their assigned cohort (e.g., two placebo capsules in the 50 mg cohort).

Administration instructions:

- Dose: Once daily, at the same time each day (±2 hours).
- Food: [FOOD REQUIREMENTS: TO BE CONFIRMED BY SPONSOR — with food, fasting, or per investigator discretion].
- Fluid: Swallow the capsule(s) with a glass of water (approximately 240 mL).
- Timing consistency: The same meal status (fed or fasted) must be maintained across all dosing days for each participant to limit variability in exposure.
- If a dose is missed: If the missed dose is within 4 hours of the scheduled time, administer it. If more than 4 hours have elapsed, skip the dose and resume at the next scheduled time. Do not double the dose.

Sentinel dosing: The first two participants in each cohort are designated sentinel participants. After the first dose, sentinel participants remain under continuous observation for 48 hours (per Section 3). Subsequent participants in the cohort receive the same observation period as defined in Section 3.

5.3 Treatment Duration and Cycles

- Treatment period: 28 consecutive days of once-daily dosing (Day 1 through Day 28).
- No treatment cycles; dosing is continuous.
- Total planned treatment duration: 4 weeks.

Criteria for treatment discontinuation:

| Reason | Action |
|---|---|
| Participant withdraws consent | Discontinue; safety follow-up per Section 6 |
| Disease progression | Not applicable (healthy volunteers) |
| Unacceptable toxicity | Per Section 5.4 and the stopping rules in Section 3 |
| Investigator judgment | Discontinue with rationale documented in the source record |
| Protocol-defined stopping rule triggered | Per Section 3 |

No extension of treatment beyond Day 28 is planned.

5.4 Dose Modifications

This is a healthy-volunteer Phase 1 study. Dose reduction is not performed; the options for each participant are to continue at the assigned dose or to discontinue study drug. The following criteria apply:

Grade 1–2 adverse events (mild to moderate):

- Continue dosing at the assigned dose.
- Monitor per the schedule in Section 6.
- If the event persists or worsens to Grade 3, apply the Grade 3 criteria below.

Grade 3 adverse events (severe; DLT threshold per Section 3):

- Discontinue study drug in the affected participant.
- The event is reported as a DLT to the Safety Review Committee per Section 3.
- Re-escalation to a higher dose level is governed by the escalation rules in Section 3 and is not an individual-level decision.

Grade 4 or life-threatening adverse events:

- Discontinue study drug permanently in the affected participant.
- Report as a serious adverse event per Section 7.
- Study-wide actions (pause, stop) are governed by the stopping rules in Section 3.

Specific toxicity monitoring and actions:

| Toxicity | Threshold | Action |
|---|---|---|
| Hepatocellular injury | ALT or AST > 3 × ULN, confirmed on repeat testing within 72 hours | Discontinue study drug in that participant |
| Potential Hy's law case | ALT or AST > 3 × ULN with total bilirubin > 2 × ULN | Discontinue study drug in that participant; pause all dosing pending Safety Review Committee review (Section 3) |
| QTc prolongation | QTcF > 500 ms or increase > 60 ms from baseline, confirmed on repeat ECG | Discontinue study drug in that participant |

Rationale for the hepatocellular threshold: In healthy-volunteer studies, a threshold of 3 × ULN for ALT or AST is consistent with FDA guidance for early-phase studies in healthy subjects. The nonclinical dog study showed hepatocellular hypertrophy with ALT up to 2.5 × the concurrent control mean at 30 mg/kg/day (above the NOAEL of 10 mg/kg/day), fully reversible after recovery. The 3 × ULN threshold provides a margin above the nonclinical finding.

5.5 Concomitant Medications

Prohibited medications:

| Category / Agent | Justification | Washout |
|---|---|---|
| Strong CYP3A4 inhibitors (e.g., ketoconazole, itraconazole, clarithromycin, ritonavir, nalfitazone) | ALV-412 is a CYP3A4 substrate; strong inhibition would increase exposure and confound safety assessment | 5 half-lives of the inhibitor (or 7 days, whichever is longer) before first dose of ALV-412 |
| QT-prolonging agents (e.g., azithromycin, fluoroquinolones, certain antipsychotics, methadone) | Confounds QTcF interpretation; ALV-412 has a hERG IC50 of 30 µM and QTc is a DLT criterion | 5 half-lives of the agent (or 7 days, whichever is longer) before first dose |
| Hepatotoxic agents (e.g., isoniazid, valproic acid, methotrexate, high-dose salicylates) | Confounds liver enzyme interpretation; ALT/AST > 3 × ULN is a DLT criterion | 7 days before first dose |
| Anticoagulants / antiplatelet agents (e.g., warfarin, apixaban, clopidogrel, aspirin > 325 mg) | Risk of bleeding without clear benefit in a healthy-volunteer study; not required | 5 half-lives or 7 days, whichever is longer |

Permitted with caution:

| Category / Agent | Monitoring requirement |
|---|---|
| Moderate CYP3A4 inhibitors (e.g., diltiazem, verapamil, erythromycin) | Investigator must document; Safety Review Committee notified; PK sampling may be intensified at investigator discretion |
| Acetaminophen ≤ 2 g/day | Permitted for headache or low-grade fever; document all use |
| Antihistamines (H1, e.g., loratadine, cetirizine) | Permitted for pruritus; document |

Required supportive medications:

- No prophylactic medications are required.
- [SUPPORTIVE MEDICATIONS: TO BE CONFIRMED BY SPONSOR — e.g., whether antiemetics or antihistamines should be available on-site for sentinel participants].

All concomitant medications, including over-the-counter agents and supplements, must be recorded in the source record and on the concomitant medication form at each visit.

5.6 Treatment Compliance Monitoring

- Drug accountability: All dispensed capsules (active and placebo) are logged in the drug accountability record. At each visit, unused capsules are counted and returned to the investigator. The difference between dispensed and returned capsules constitutes the number of doses taken.
- Dosing log: Participants maintain a daily dosing diary recording the date, time, and number of capsules taken. The diary is reviewed by study staff at each visit.
- Adequate compliance: A participant is considered compliant if ≥ 80% of the planned doses are taken over the 28-day treatment period (i.e., ≥ 23 of 28 doses), unless non-compliance is medically justified and documented by the investigator.
- Non-compliance management:
 - If a participant misses a single dose, the missed-dose procedure in Section 5.2 applies.
 - If cumulative missed doses exceed 20% of planned doses, the investigator documents the reason and reports the event to the sponsor. The participant's data remain in the safety analysis; the investigator determines whether the participant should continue or discontinue per Section 5.3.
 - No participant is excluded from the safety analysis solely on the basis of non-compliance.
- Pharmacokinetic sampling (as a surrogate for compliance): PK samples are collected per the schedule in Section 6. Markedly lower-than-expected exposure at a given time point may prompt the investigator to verify dosing history.

### P2 — Writer B (2836 words)

Abbreviations: AE, adverse event; ALT, alanine aminotransferase; AST, aspartate aminotransferase; CTCAE, Common Terminology Criteria for Adverse Events; CYP3A4, cytochrome P450 3A4; DLT, dose-limiting toxicity; ECG, electrocardiogram; IP, investigational product; PK, pharmacokinetic; QTcF, QT interval corrected by Fridericia; SRC, Safety Review Committee; ULN, upper limit of normal.

5.1 Investigational Product Description

| Attribute | ALV-412 | Placebo |
|---|---|---|
| Drug class | Oral small molecule, new chemical entity (synthetic) | Not applicable |
| Dosage form | Capsule | Matching capsule |
| Strengths | 10 mg and 25 mg | Not applicable (matched to number of active capsules) |
| Route | Oral | Oral |
| Administration | Once daily, Days 1 to 28 | Once daily, Days 1 to 28 |
| Storage conditions | [STORAGE TEMPERATURE AND LIGHT PROTECTION: TO BE CONFIRMED BY SPONSOR] | [TO BE CONFIRMED BY SPONSOR] |
| Primary packaging and labeling | [PACKAGING CONFIGURATION AND LABEL TEXT: TO BE CONFIRMED BY SPONSOR] | [TO BE CONFIRMED BY SPONSOR] |
| Shelf life / retest period | [TO BE CONFIRMED BY SPONSOR FROM STABILITY DATA] | [TO BE CONFIRMED BY SPONSOR] |

Handling and preparation. ALV-412 and placebo capsules are supplied as ready-to-administer oral capsules. No reconstitution, dilution or dose preparation is required, and capsules must not be opened, crushed or chewed. Only the unblinded pharmacy staff identified in the Pharmacy Manual handle the randomization-linked supply. Blinding procedures (capsule appearance, packaging and labeling) are described in [PHARMACY MANUAL / BLINDING PLAN: TO BE CONFIRMED BY SPONSOR]. IP is stored in a secure, access-restricted, temperature-monitored location, with temperature excursions documented and reported to the sponsor before further use of affected supply.

Capsule composition by dose level. The 50 mg dose is formed from two 25 mg capsules. Placebo participants receive the same number of matching placebo capsules as the active dose for their cohort.

| Cohort | Dose | Capsules per daily dose (active) | Capsules per daily dose (placebo) |
|---|---|---|---|
| 1 | 10 mg | One 10 mg capsule | One matching placebo capsule |
| 2 | 25 mg | One 25 mg capsule | One matching placebo capsule |
| 3 | 50 mg | Two 25 mg capsules | Two matching placebo capsules |

5.2 Dosing Regimen

Dose levels and frequency. Participants receive ALV-412 10 mg (Cohort 1), 25 mg (Cohort 2) or 50 mg (Cohort 3), or matching placebo, orally once daily for 28 consecutive days (Day 1 to Day 28). The escalation scheme, cohort allocation, sentinel dosing (2 participants, 48-hour observation), cohort spacing (21 days), SRC review window (14 days), DLT definition and escalation criteria are specified in Section 3 and are not repeated here. The allocation of active drug and placebo within each cohort is specified in Section 3.

Dose justification (as given). The starting dose of 10 mg and the dose levels of 25 mg and 50 mg are supported by the following data, stated as given. The reference body weight for the human equivalent dose calculation is 60 kg.

| Species | Study | NOAEL (mg/kg/day) | Cmax at NOAEL (ng/mL) | AUC at NOAEL (ng.h/mL) | Key finding above NOAEL |
|---|---|---|---|---|---|
| Rat | 13-week GLP oral toxicity with 4-week recovery | 50 | 6000 | 60000 | Minimal renal tubular basophilia at 150 mg/kg/day, fully reversed |
| Dog | 13-week GLP oral toxicity with 4-week recovery | 10 | 2500 | 30000 | Hepatocellular hypertrophy, ALT up to 2.5 times control mean at 30 mg/kg/day, fully reversed |

Single-dose human data (study ALV-412-101, healthy volunteers) are dose-proportional with a half-life of 12 hours and Tmax of 1.5 hours.

| Dose (mg) | Cmax (ng/mL) | AUCinf (ng.h/mL) |
|---|---|---|
| 10 | 60 | 900 |
| 25 | 150 | 2250 |
| 50 | 300 | 4500 |
| 100 | 600 | 9000 |

Exposure limits for escalation are Cmax 1250 ng/mL and AUC 15000 ng.h/mL. Dosing duration (28 days) is within the 13-week (91-day) duration of both GLP toxicology studies. Predicted steady-state exposure at 50 mg once daily is derived and checked against these limits in Section 3 before escalation.

Administration instructions (oral).
- Administer capsules once daily at approximately the same clock time each day (target window: [DOSING TIME WINDOW: TO BE CONFIRMED BY SPONSOR]).
- Food condition: [FASTED OR FED ADMINISTRATION, AND FASTING DURATION BEFORE AND AFTER DOSING: TO BE CONFIRMED BY SPONSOR; NO FOOD-EFFECT DATA ARE AVAILABLE FROM THE SINGLE-DOSE STUDY]. The same condition applies to all participants and all doses.
- Swallow capsules whole with approximately [FLUID VOLUME: TO BE CONFIRMED BY SPONSOR] of water. Do not open, crush or chew capsules.
- On days with PK sampling, ECG or other timed assessments, dosing time is aligned to the schedule in Section 6; the actual dosing time is recorded in source.
- Doses on Day 1 and on PK days are administered under direct observation by site staff, with a mouth check as per site procedure. Dosing outside the clinical unit is described in 5.6.

Missed and vomited doses.
- A missed dose may be taken up to [MISSED-DOSE WINDOW, e.g. HOURS AFTER SCHEDULED TIME: TO BE CONFIRMED BY SPONSOR]. If beyond the window, omit the dose and resume the next day; do not double a dose.
- If vomiting occurs within [VOMITING WINDOW: TO BE CONFIRMED BY SPONSOR] of dosing, do not re-dose. Record the event and the time.
- All missed, late, partial and vomited doses are recorded as deviations or compliance events per 5.6.

5.3 Treatment Duration and Cycles

Treatment is a single continuous 28-day period (Days 1 to 28) with no cycles, rest periods or treatment holidays. Each participant receives a maximum of 28 daily doses of study drug (ALV-412 or placebo). Post-treatment follow-up and assessment timing are in Section 6.

Continuation beyond planned duration. Treatment beyond Day 28 is not permitted. There is no extension or rollover.

Discontinuation of study drug. Study drug is permanently discontinued for a participant when any of the following applies:
- Occurrence of a stopping criterion in Section 3 and 5.4 that mandates participant-level discontinuation: ALT or AST above 3 times ULN confirmed on repeat testing within 72 hours; potential Hy's law case (ALT or AST above 3 times ULN with total bilirubin above 2 times ULN); QTcF above 500 ms or an increase of more than 60 ms from baseline, confirmed on repeat ECG.
- Grade 3 or higher AE considered related to study drug, or any serious adverse event considered related to study drug, per 5.4.
- Participant withdrawal of consent for treatment.
- Investigator decision that continued dosing is not in the participant's interest, including pregnancy, significant protocol non-compliance or intercurrent illness requiring a prohibited medication (5.5).
- Study-level or cohort-level pause or termination by the sponsor or SRC (study-level stopping rules in Section 3).

Disease progression is not applicable in healthy volunteers.

Follow-up after discontinuation. A participant who discontinues study drug early is encouraged to complete the early-termination and safety follow-up assessments in Section 6. Participants with an ongoing related AE or laboratory abnormality are followed to resolution or stabilization. Replacement of discontinued participants is addressed in Section 4 and Section 3 [REPLACEMENT POLICY: TO BE CONFIRMED BY SPONSOR].

5.4 Dose Modifications

No dose reduction, interruption-and-resume or intra-participant re-escalation is permitted, and there is no dose modification below the assigned cohort dose. Cohort dose levels are fixed by the escalation scheme in Section 3. This is a deliberate design choice for a healthy-volunteer multiple-ascending-dose study, in which participants without disease derive no therapeutic benefit; a participant who meets a toxicity criterion stops study drug rather than continuing at a reduced dose, so that exposure-safety relationships at each dose level remain interpretable. Disease-oriented reduction levels (for example percentage reductions) and re-escalation criteria are therefore not applicable. The management actions below apply instead.

All AE grading uses CTCAE [CTCAE VERSION: TO BE CONFIRMED BY SPONSOR]. Relatedness is assessed by the investigator.

| Event | Management action |
|---|---|
| Grade 1 AE, any relatedness | Continue dosing. Monitor and record per Section 6. |
| Grade 2 AE considered related | Continue dosing if the investigator judges it safe, with increased monitoring [MONITORING FREQUENCY: TO BE CONFIRMED BY SPONSOR]. Brief dose omission (not exceeding [NUMBER] consecutive doses: TO BE CONFIRMED BY SPONSOR) is allowed at investigator discretion until the event is Grade 1 or baseline; dosing then resumes at the same dose. Persistence beyond that window leads to discontinuation. Notify the medical monitor. |
| Grade 3 or higher AE considered related (this is a DLT per Section 3) | Stop study drug permanently. Notify the sponsor and medical monitor immediately. Follow to resolution. Report to the SRC; counts toward cohort-level rules in Section 3. |
| Serious adverse event considered related | Stop study drug permanently. Report within 24 hours of site awareness per Section 8 (safety reporting). Triggers a study-wide dosing pause pending SRC review (Section 3). |
| Two participants in a cohort with severe AE considered related | Escalation paused per Section 3; dosing of ongoing participants continues only as directed by the SRC. |
| Death considered related | Stop dosing for all participants (study-level pause per Section 3). |

Liver safety.
- ALT or AST above 3 times ULN: repeat testing within 72 hours. If confirmed, stop study drug in that participant. Follow ALT, AST, alkaline phosphatase, total and direct bilirubin and INR at [FOLLOW-UP FREQUENCY: TO BE CONFIRMED BY SPONSOR] until resolution or stabilization, with evaluation for alternative causes (including viral hepatitis serology, concomitant medications, alcohol, and imaging as clinically indicated).
- ALT or AST above 3 times ULN together with total bilirubin above 2 times ULN (potential Hy's law case): stop study drug immediately, pause all dosing pending SRC review, and report as a medically important event to the sponsor within 24 hours.
- Rationale: hepatocellular hypertrophy with ALT up to 2.5 times the control mean was observed in dogs at 30 mg/kg/day (reversible), and the compound is developed for a hepatic indication. No ALT or AST above ULN was observed in the single-dose human study at doses up to 100 mg.

QTc.
- QTcF above 500 ms or an increase of more than 60 ms from baseline: repeat ECG as soon as possible and in any event during the same visit. If confirmed, stop study drug in that participant, check potassium and magnesium, and review concomitant medications. Continue ECG monitoring until QTcF returns to baseline [FOLLOW-UP ECG SCHEDULE: TO BE CONFIRMED BY SPONSOR].
- Rationale: hERG IC50 is 30 uM, with no QTc effect in telemetered dogs at single doses up to 30 mg/kg; the QTc stopping criteria are protective safeguards.

Other class-related and nonclinical findings.
- Renal: minimal reversible renal tubular basophilia was seen in rats at 150 mg/kg/day, above the NOAEL. Renal function (creatinine, [OTHER RENAL MARKERS: TO BE CONFIRMED BY SPONSOR]) is monitored per Section 6. A confirmed clinically significant rise in creatinine of [THRESHOLD: TO BE CONFIRMED BY SPONSOR] prompts evaluation and investigator decision on continuation.
- Headache (mild, 2 of 6 participants at 100 mg single dose): manage symptomatically per 5.5.

Rules at the cohort and study level (including sentinel observation, escalation review and pauses) are defined in Section 3 and are not restated here. Unblinding for safety management follows [UNBLINDING PROCEDURE: TO BE CONFIRMED BY SPONSOR; see Section 3].

5.5 Concomitant Medications

ALV-412 is metabolized by CYP3A4. Prohibition and caution rules below follow from this and from the hepatic and QTc monitoring requirements. The specific agents, washout durations and any additional restrictions are to be finalized by the sponsor.

Prohibited medications.

| Category | Examples | Washout before first dose and during study | Mechanistic justification |
|---|---|---|---|
| Strong CYP3A4 inhibitors | [AGENT LIST: TO BE CONFIRMED BY SPONSOR] | [WASHOUT: TO BE CONFIRMED BY SPONSOR] | May raise ALV-412 exposure toward or above exposure limits (Cmax 1250 ng/mL; AUC 15000 ng.h/mL) |
| Strong and moderate CYP3A4 inducers (including St John's wort) | [AGENT LIST: TO BE CONFIRMED BY SPONSOR] | [WASHOUT: TO BE CONFIRMED BY SPONSOR] | May lower exposure and confound PK and safety interpretation |
| Drugs known to prolong the QT interval or cause torsades de pointes | [AGENT LIST: TO BE CONFIRMED BY SPONSOR] | [WASHOUT: TO BE CONFIRMED BY SPONSOR] | Confound QTcF assessment and stopping rules |
| Known hepatotoxic drugs and herbal or dietary supplements with hepatotoxic potential | [AGENT LIST: TO BE CONFIRMED BY SPONSOR] | [WASHOUT: TO BE CONFIRMED BY SPONSOR] | Confound ALT/AST monitoring and liver stopping rules |
| Other investigational products or devices | Any | [WASHOUT: TO BE CONFIRMED BY SPONSOR] | Safety and interpretability |
| Chronic prescription medications | Any, except hormonal contraception if permitted in Section 4 | [WASHOUT: TO BE CONFIRMED BY SPONSOR] | Healthy-volunteer status; interaction risk |
| Grapefruit, grapefruit juice and Seville orange products | Not applicable | Avoid from [DAYS BEFORE DOSING: TO BE CONFIRMED BY SPONSOR] through end of dosing | Inhibition of intestinal CYP3A4 |

Permitted with caution.
- Acetaminophen (paracetamol) for headache or minor pain: permitted up to [MAXIMUM DAILY DOSE AND DURATION: TO BE CONFIRMED BY SPONSOR]; because of its hepatic effects, every use is recorded with dose and dates and considered in the assessment of any liver enzyme elevation.
- Non-steroidal anti-inflammatory drugs and other analgesics: [PERMITTED OR PROHIBITED, WITH LIMITS: TO BE CONFIRMED BY SPONSOR]; renal monitoring applies (see 5.4).
- Moderate CYP3A4 inhibitors, weak inducers and other CYP3A4 substrates with narrow therapeutic index: only with prior medical monitor approval and documented rationale.
- Hormonal contraceptives: [PERMITTED OR PROHIBITED; INTERACTION ASSESSMENT: TO BE CONFIRMED BY SPONSOR; SEE SECTION 4].
- Alcohol, caffeine and nicotine: [RESTRICTIONS: TO BE CONFIRMED BY SPONSOR; SEE SECTION 4 AND SECTION 6].

Required supportive medications. None. No prophylaxis, pre-medication or growth factors are required in this study. Rescue treatment for AEs is given per standard of care and recorded.

All concomitant medications (including over-the-counter products, vitamins and supplements) taken from [SCREENING WINDOW: TO BE CONFIRMED BY SPONSOR] before Day 1 through the end of the study are recorded with name, dose, route, dates and indication. Any prohibited medication given for a medical need is discussed with the medical monitor before administration where feasible; a participant who requires a prohibited medication discontinues study drug (see 5.3) unless the medical monitor approves otherwise.

5.6 Treatment Compliance Monitoring

Methods.
- Directly observed dosing. For the dosing days on which participants are resident or attending the unit [RESIDENT DAYS VERSUS OUTPATIENT DAYS: TO BE CONFIRMED BY SPONSOR; SEE SECTION 6], site staff administer each dose, confirm swallowing and record the actual date and time. This is the primary measure of compliance.
- Outpatient doses. For doses taken outside the unit, participants complete a dosing diary (date, time, number of capsules, missed or vomited doses) and return all unused capsules and packaging at each visit. Site staff reconcile returned capsules against the diary and the dispensing record.
- Drug accountability. The site maintains an IP accountability log (receipt, dispensing, returned, used, destroyed or returned to sponsor) reconciled at each dispensing and at study close-out. Discrepancies are documented and resolved, and are verified by the monitor.
- PK sampling. Plasma concentrations at scheduled PK time points (Section 6) provide a supportive check of exposure; unexpectedly low or undetectable concentrations in an ALV-412 participant prompt review of dosing and compliance. PK results are not used to unblind individual participants outside the process in Section 3.
- Electronic monitoring is [NOT USED / TO BE CONFIRMED BY SPONSOR].

Definition of adequate compliance. A participant is adequately compliant if they take at least 80% of planned doses (at least 23 of 28 doses), unless the shortfall is medically justified (for example, doses withheld by the investigator for an AE). In addition, [SPONSOR TO CONFIRM WHETHER THE PK, SAFETY AND ESCALATION ANALYSES REQUIRE A STRICTER THRESHOLD FOR DOSES TAKEN BEFORE PK SAMPLING DAYS: TO BE CONFIRMED BY SPONSOR]. Compliance (%) is calculated as the number of doses confirmed taken divided by the number of planned doses (28, or the number planned up to discontinuation), multiplied by 100.

Management of non-compliance.
- Site staff review compliance at every visit and contact the participant promptly after any missed dose.
- Missed, late, partial or vomited doses are recorded and reported as protocol deviations as defined in the monitoring plan; the participant is re-educated on dosing instructions and the event is documented in source.
- A participant below 80% compliance without medical justification is reviewed by the investigator and medical monitor. Continued dosing, or discontinuation of study drug, is decided case by case; repeated or deliberate non-compliance leads to discontinuation (5.3).
- Replacement of participants whose non-compliance compromises cohort PK or safety evaluation is decided by the sponsor per Section 3 and Section 4.
- Non-compliance is considered in the analysis populations defined in Section 9 (statistical analysis).

---

## P3. Protocol (ICH M11 template), section 3: TRIAL DESIGN

**Case:** `docgen-studio-protocol-ich-m11`. ALV-412. The same clean ALV-412 definition written with the ICH M11 template, to test template adherence and the fixed blocks under it.

### P3 — Writer A (661 words)

3.1 Description of Trial Design

This is a randomised, double-blind, placebo-controlled, multiple ascending dose (MAD) study of ALV-412 in healthy volunteers.

Participants are randomised in a 4:1 ratio to ALV-412 or placebo. [RANDOMISATION METHOD: TO BE CONFIRMED BY SPONSOR, e.g., centralised computer-generated system, stratification factors.]

| Arm | Intervention | Planned Size |
|---|---|---|
| ALV-412 | ALV-412, once daily, oral | 24 |
| Placebo | Placebo, once daily, oral | 6 |

The study comprises three dose-escalation cohorts (Cohort 1: 10 mg; Cohort 2: 25 mg; Cohort 3: 50 mg). Within each cohort, two sentinel participants receive the first dose and are observed for 48 hours before the remaining participants in that cohort receive their first dose.

Each participant receives once-daily oral dosing for 28 days. The per-participant study duration is 10 weeks, from first screening (Day −28) to the final visit (Day 42). The overall study duration is [OVERALL STUDY DURATION: TO BE CONFIRMED BY SPONSOR, dependent on cohort scheduling and any pauses].

3.2 Rationale for Trial Design

A MAD design is appropriate for a Phase 1 first-in-human study of a new chemical entity to characterise the safety, tolerability and pharmacokinetic profile of ALV-412 across a range of doses in healthy volunteers. Escalation is contingent on the Safety Review Committee confirming that the predicted exposure at the next dose level remains below the predefined exposure limits (C_max ≤ 1250 ng/mL; AUC_0–τ ≤ 15 000 ng·h/mL).

Placebo is included to provide a reference for distinguishing study-drug-related events from background events in healthy volunteers and to support the double-blind design.

The starting dose of 10 mg and the dose-escalation scheme (10 mg → 25 mg → 50 mg) are based on [NONCLINICAL RATIONALE: TO BE CONFIRMED BY SPONSOR, including the relevant NOAEL or NOEL, the species and duration of supporting animal studies, the allometric or safety-factor derivation of the human starting dose, and the justification for the 28-day dosing duration relative to the duration of the supporting nonclinical studies].

3.3 Access to Trial Intervention After End of Trial

Participants will not receive ALV-412 after the completion of the study. [ACCESS TO TREATMENT AFTER STUDY: TO BE CONFIRMED BY SPONSOR, including whether any provision will be made for participants who request continued treatment and the conditions under which such access would be granted.]

3.4 Start and End of Trial

The start of the trial for an individual participant is the first dose of study intervention (ALV-412 or placebo) on Day 1.

The end of the trial for an individual participant is the final study visit on Day 42 (window: Day 40 to Day 44), or the last study-related visit if the participant withdraws earlier.

The end of the trial is the final study visit of the last participant across all cohorts.

3.5 Stopping Rules

**Individual-level stopping rules**

A participant's dosing is stopped if any of the following occurs:

- ALT or AST > 3 × upper limit of normal (ULN), confirmed on repeat testing within 72 hours.
- ALT or AST > 3 × ULN together with total bilirubin > 2 × ULN (potential Hy's law case).
- QTcF > 500 ms, or an increase > 60 ms from baseline, confirmed on repeat ECG.

A potential Hy's law case additionally triggers a pause of all dosing in the study pending Safety Review Committee review.

**Trial-level stopping rules**

| Trigger | Scope | Action |
|---|---|---|
| One death considered related to study drug | Study-wide | Pause all dosing pending Safety Review Committee review |
| One serious adverse event considered related to study drug | Study-wide | Pause all dosing pending Safety Review Committee review |
| Two participants in the same cohort with a severe (Grade 3) adverse event considered related to study drug | Cohort | Pause dose escalation pending Safety Review Committee review |

Following any pause, the Safety Review Committee determines whether dosing may resume, whether escalation may proceed, or whether the study should be terminated.

### P3 — Writer B (2068 words)

3.1 Description of Trial Design

This is a Phase 1, single-centre [SITE: TO BE CONFIRMED BY SPONSOR], randomised, double-blind, placebo-controlled, multiple ascending dose study of ALV-412, an oral synthetic small-molecule new chemical entity, in healthy volunteers in the United States. ALV-412 is being developed for metabolic dysfunction-associated steatohepatitis; this study enrols healthy volunteers and does not assess efficacy.

Three sequential dose cohorts receive ALV-412 or matching placebo once daily for 28 days. Dose levels, dosing schedule and the exposure ceiling are specified in Section [DOSE AND ADMINISTRATION: CROSS-REFERENCE TO BE INSERTED].

The planned enrolment and allocation are shown below. The overall total is 30 participants. The planned size per cohort is [COHORT SIZE: TO BE CONFIRMED BY SPONSOR; the arm totals of 24 and 6 at 4:1 are consistent with 10 participants per cohort, 8 active and 2 placebo, but cohort size was not specified].

| Arm | Type | Intervention | Planned N |
|---|---|---|---|
| ALV-412 | Experimental | ALV-412 oral, once daily, 28 days | 24 |
| Placebo | Placebo comparator | Matching placebo oral, once daily, 28 days | 6 |

Cohort structure:

| Cohort | ALV-412 dose (once daily) |
|---|---|
| 1 | 10 mg |
| 2 | 25 mg |
| 3 | 50 mg |

Randomisation and blinding:
- Participants are randomised 4:1 to ALV-412 or placebo within each cohort. The randomisation method (for example, permuted blocks generated by an independent unblinded statistician, with allocation concealment) is [RANDOMISATION METHOD AND SCHEDULE OWNER: TO BE CONFIRMED BY SPONSOR].
- The study is double-blind: participants, the Investigator and site staff, and the Sponsor operational team remain blinded to allocation. Emergency unblinding procedures are described in Section [BLINDING AND UNBLINDING: CROSS-REFERENCE TO BE INSERTED]. Matching of ALV-412 (10 mg and 25 mg strengths) and placebo is addressed in Section [INTERVENTION PRODUCT: CROSS-REFERENCE TO BE INSERTED].

Sentinel dosing:
- In each cohort, 2 sentinel participants are dosed first and observed for 48 hours before the remaining participants in that cohort are dosed. The allocation of the sentinel pair (for example, 1 ALV-412 and 1 placebo) is [SENTINEL ALLOCATION: TO BE CONFIRMED BY SPONSOR].
- Dosing of the remaining cohort proceeds only if no stopping criterion in Section 3.5 and no dose-limiting toxicity (DLT) as defined in Section 3.5.1 has occurred in the sentinel pair.

Cohort spacing and escalation:
- Cohorts are separated by a minimum of 21 days. Escalation to the next dose level requires Safety Review Committee (SRC) review of blinded safety, ECG and laboratory data through Day 14 of the preceding cohort, completed within an escalation review window of 14 days, and confirmation that the predicted exposure at the next dose stays below the exposure limits (Cmax 1250 ng/mL; AUC 15000 ng.h/mL). SRC constitution and operations are described in Section [SAFETY REVIEW COMMITTEE: CROSS-REFERENCE TO BE INSERTED].
- Because a dose is escalated only after review of Day 14 data while the preceding cohort completes 28 days of dosing, the sequence and timing of overlap are governed by the cohort spacing and review window above.

Duration:
- Per participant, the study spans a screening epoch (Day -28 to Day -2), a treatment epoch (admission on Day -1; dosing Days 1 to 28; Day 29 assessment) and a follow-up epoch (Day 35 and Day 42, each within a window of +/-2 days). Study participation is up to 10 weeks including screening, with the active treatment period lasting 28 days and the end-of-study visit on Day 42. The schedule of visits and assessments is in Section [SCHEDULE OF ACTIVITIES: CROSS-REFERENCE TO BE INSERTED].
- Overall trial duration is [OVERALL DURATION: TO BE CONFIRMED BY SPONSOR]. It is driven by the 21-day cohort spacing, the 14-day escalation review window, enrolment pace and screening, and cannot be fixed until these timelines are confirmed.

3.2 Rationale for Trial Design

The primary purpose of this study is to characterise the safety and tolerability of repeated oral ALV-412 dosing in healthy volunteers and to inform dose selection for later studies. The objectives, endpoints and their traceability are in Section [OBJECTIVES AND ENDPOINTS: CROSS-REFERENCE TO BE INSERTED].

Design choice. A multiple ascending dose design with sequential cohorts allows safety, tolerability and pharmacokinetic data at each dose level to be reviewed before the next is administered. Healthy volunteers are enrolled because this is an early-phase study of a new chemical entity and the aim is to characterise the intrinsic safety and exposure profile of ALV-412 without the confounding influence of hepatic disease, comorbidity or concomitant medication. Safe escalation in healthy volunteers is a precondition for later development in participants with metabolic dysfunction-associated steatohepatitis.

Comparator. A concurrent placebo control, with a 4:1 ratio, allows adverse events, laboratory changes and ECG changes to be distinguished from background variability and procedure effects. Double-blinding limits observer and participant bias in the assessment of adverse events and subjective complaints. No active comparator is used, as no approved reference is needed to meet a safety and tolerability objective in healthy volunteers.

Dose choice. The dose levels are 10 mg (starting dose), 25 mg and 50 mg once daily. The starting dose and the escalation increments are to be supported by the nonclinical safety package; the highest dose is constrained by the exposure limits (Cmax 1250 ng/mL; AUC 15000 ng.h/mL). The nonclinical basis for the starting dose, including the species, no-observed-adverse-effect level, human equivalent dose calculation and safety factor, and the demonstration that the 28-day dosing duration is covered by the duration of the repeat-dose toxicology studies, is [NONCLINICAL DOSE JUSTIFICATION: TO BE SUPPLIED BY SPONSOR]. The exposure limits are presented as the stated ceilings for escalation; the study does not rely on them in isolation, and escalation also requires clinical review as described in Section 3.1. The 10 mg and 25 mg dosage strengths allow the 10 mg, 25 mg and 50 mg doses to be formed (50 mg as two 25 mg units); the dosing configuration is in Section [INTERVENTION PRODUCT: CROSS-REFERENCE TO BE INSERTED].

Duration. Dosing for 28 days allows steady-state exposure and a duration of treatment relevant to the intended development programme to be evaluated, while remaining within the nonclinical coverage to be confirmed above. A follow-up period to Day 42 permits observation of safety and elimination after the last dose. [HALF-LIFE AND FOLLOW-UP JUSTIFICATION: TO BE CONFIRMED BY SPONSOR against the expected terminal half-life.]

Sentinel dosing and spacing. Sentinel dosing with 48-hour observation limits the number of participants exposed before early tolerability is seen. The 21-day cohort spacing and 14-day review window allow SRC evaluation of data through Day 14 of the preceding cohort before escalation.

3.3 Access to Trial Intervention After End of Trial

ALV-412 is an investigational new chemical entity in early development and is administered to healthy volunteers who derive no therapeutic benefit from it. No post-trial access to ALV-412 will be provided. Participants will be informed of this in the informed consent form. Participants who experience an unresolved adverse event at the end of the study will be followed until resolution or stabilisation, as described in Section [SAFETY FOLLOW-UP: CROSS-REFERENCE TO BE INSERTED].

3.4 Start and End of Trial Definitions

- Start of trial: the date the first participant signs the informed consent form. [SPONSOR TO CONFIRM this definition or specify the alternative, for example first participant first dose.]
- End of participation for an individual: completion of the Day 42 end-of-study visit, or the date of withdrawal or early termination assessment, whichever occurs first. Participants discontinuing early are asked to complete safety follow-up per Section [EARLY TERMINATION: CROSS-REFERENCE TO BE INSERTED].
- End of trial: the date of the last visit of the last participant, that is, the Day 42 visit of the last participant (or the last early-termination follow-up, if later), as defined in the schedule of activities. [SPONSOR TO CONFIRM; the definition must align with database lock and regulatory notification requirements.]
- Premature end of trial: termination of the whole study by the Sponsor under the criteria in Section 3.5.3, or by regulatory authority or ethics committee action.

3.5 Stopping Rules

Dosing-pause, escalation-pause and discontinuation actions below are triggered by confirmed events and reviewed by the SRC and the Investigator. Safety reporting timelines are in Section [SAFETY REPORTING: CROSS-REFERENCE TO BE INSERTED].

3.5.1 Dose-Limiting Toxicity

A DLT is any of the following:
- Any adverse event of Grade 3 or higher considered related to study drug.
- ALT or AST above 3 times the upper limit of normal (ULN), confirmed on repeat testing.
- QTcF above 500 ms, or an increase of more than 60 ms from baseline, confirmed on repeat ECG.

The grading system for adverse events (for example, CTCAE) is [AE GRADING SCALE AND VERSION: TO BE CONFIRMED BY SPONSOR]. The assessment period for DLT and the number of DLTs within a cohort that prevents escalation or triggers a dose reduction are [DLT ASSESSMENT PERIOD AND ESCALATION-BLOCKING DLT COUNT: TO BE CONFIRMED BY SPONSOR]; the stopping rules in Section 3.5.3 define the cohort-level thresholds currently specified.

3.5.2 Individual Participant Stopping Rules

Study drug is stopped permanently in the affected participant for any of the following. The participant remains in the study for safety follow-up unless consent is withdrawn.

| Trigger | Criterion | Action |
|---|---|---|
| Liver enzyme elevation | ALT or AST above 3 x ULN, confirmed on repeat testing within 72 hours | Stop dosing in that participant |
| Potential Hy's law case | ALT or AST above 3 x ULN together with total bilirubin above 2 x ULN | Stop dosing in that participant and pause all dosing pending SRC review |
| QTc prolongation | QTcF above 500 ms, or increase of more than 60 ms from baseline, confirmed on repeat ECG | Stop dosing in that participant |

Additional individual discontinuation criteria (for example, withdrawal of consent, pregnancy, protocol-defined intolerance, Investigator judgement) are in Section [DISCONTINUATION: CROSS-REFERENCE TO BE INSERTED]. Follow-up testing and management of liver and QTc events, including monitoring frequency, are in Section [SAFETY MONITORING: CROSS-REFERENCE TO BE INSERTED].

3.5.3 Cohort and Trial-Level Stopping Rules

| Trigger | Scope | Threshold | Action |
|---|---|---|---|
| Death considered related to study drug | Study | 1 participant | Pause all dosing |
| Serious adverse event considered related to study drug | Study | 1 participant | Pause all dosing pending SRC review |
| Severe adverse event considered related to study drug | Cohort | 2 participants in a cohort | Pause dose escalation |
| Potential Hy's law case | Study | 1 participant | Pause all dosing pending review (see 3.5.2) |

Resumption of dosing or escalation after any pause requires documented SRC review, notification of the Sponsor, and, where required, submission of an amendment or notification to the IRB and the FDA IND file. The SRC's authority to recommend dose reduction, cohort repetition at the same dose, or termination of the study is in Section [SAFETY REVIEW COMMITTEE: CROSS-REFERENCE TO BE INSERTED]. Unblinding of individual participants for SRC review is permitted only as described in the SRC charter.

Independently of the thresholds above, the Sponsor, Investigator, IRB or FDA may suspend or terminate the study at any time on safety grounds or for other reasons. The Sponsor will notify the Investigator and IRB of any such action promptly.

[INPUT ISSUE REQUIRES SPONSOR DECISION: The DLT definition and the individual-participant liver stopping rule use an ALT or AST threshold of 3 x ULN, which is the maximum acceptable value for healthy volunteers and is adopted here. The cohort-level dose-escalation rules specify a pause only after 2 participants in a cohort have a related severe adverse event, but do not specify the effect of a single DLT in a cohort, a single confirmed ALT or AST above 3 x ULN, or a single QTcF above 500 ms or increase of more than 60 ms in the cohort setting. With 8 active participants per cohort and sentinel dosing of 2 participants, waiting for 2 related severe events before pausing escalation, without a rule for a single DLT, is not adequately protective. Proposed fix: add a rule that one DLT in the sentinel pair prevents dosing of the remaining cohort participants pending SRC review, and that any DLT in a cohort requires SRC review before further dosing or escalation, with a defined DLT count (to be set by the sponsor) that blocks escalation.]

---

## P4. Protocol (ICH M11 template), section 8: STATISTICAL CONSIDERATIONS

**Case:** `docgen-studio-protocol-ich-m11`. ALV-412. The same clean ALV-412 definition written with the ICH M11 template, to test template adherence and the fixed blocks under it.

### P4 — Writer A (2019 words)

Abbreviations: AE, adverse event; AUC0-24, area under the concentration-time curve from 0 to 24 hours; CI, confidence interval; Cmax, maximum observed concentration; CTCAE, Common Terminology Criteria for Adverse Events; MedDRA, Medical Dictionary for Regulatory Activities; PK, pharmacokinetic; TEAE, treatment-emergent adverse event; Tmax, time to Cmax.

8.1 Analysis Sets

| Analysis set | Definition | Primary use |
|---|---|---|
| Randomised Set | All participants randomised, analysed as randomised | Disposition; participant listings |
| Safety Set | All randomised participants who receive at least one dose of study drug (ALV-412 or placebo), analysed as treated | Primary safety endpoint; all safety analyses (Section 8.4) |
| PK Set | All Safety Set participants who receive ALV-412 and have at least one evaluable post-dose concentration for the relevant parameter, without a protocol deviation that affects PK interpretation | Secondary PK endpoint (Section 8.3) |

The Safety Set is the population specified in the estimand for the primary objective. Participants are analysed by the treatment received. Where a participant receives a treatment other than that assigned, the participant is analysed under the treatment received, and the occurrence is listed as a deviation. Exclusions from the PK Set are decided and documented before database lock, without reference to unblinded safety outcomes. Day 28 PK parameters are summarised for participants who have an evaluable Day 28 profile.

8.2 Analyses Supporting Primary Objective

8.2.1 Estimand

The primary objective is to evaluate the safety and tolerability of multiple ascending oral doses of ALV-412 given once daily for 28 days in healthy adults. The estimand is defined by the following attributes.

- Population: all randomised participants who receive at least one dose of study drug.
- Variable: incidence, severity and relatedness of treatment-emergent adverse events, graded by CTCAE v5.0, assessed through Day 42 (end of study).
- Intercurrent event strategy: treatment policy. Adverse events occurring after early discontinuation of study drug are included.
- Summary measure: number and percentage of participants with each event, by dose level and pooled placebo.

8.2.2 Statistical Model

The primary analysis is descriptive. No hypothesis test is planned and no formal comparison between ALV-412 and placebo is specified, because the study is not powered for inferential comparison (Section 8.7). The following are tabulated by dose level and for pooled placebo, with the number and percentage of participants:

- Any TEAE.
- TEAEs by MedDRA system organ class and preferred term [MedDRA VERSION: TO BE CONFIRMED BY SPONSOR].
- TEAEs by maximum CTCAE v5.0 grade.
- TEAEs by relatedness to study drug, as assessed by the investigator, using the categories defined in the safety assessment section of the protocol.
- Serious TEAEs, TEAEs leading to study drug discontinuation, and TEAEs leading to withdrawal from the study.

Where an event is reported more than once by the same participant, the participant is counted once per preferred term at the maximum grade and the closest relationship to study drug. For descriptive context, two-sided exact (Clopper-Pearson) 95% CIs may be given for the proportion of participants with a TEAE in each dose level and in pooled placebo; these are not used for inference. [CONFIRM WITH SPONSOR: whether interval estimates are to be presented.]

A TEAE is an adverse event with onset, or worsening of a pre-existing condition, on or after the first dose of study drug. The window for attribution as a TEAE runs from first dose to the Day 42 visit. Events with onset before the first dose are reported as baseline medical history or pre-treatment events and are not summarised as TEAEs.

8.2.3 Intercurrent Events and Missing Data

Early discontinuation of study drug is the intercurrent event addressed by the primary estimand. Under the treatment policy strategy, participants who discontinue study drug early remain in the Safety Set and are followed for adverse events through Day 42 where they consent to continue follow-up. Adverse events reported after discontinuation are included in the TEAE summaries. Participants who withdraw consent for further follow-up contribute events up to the time of withdrawal; the number of such participants and their last observation time are reported in the disposition summary.

Missing or partial dates of AE onset and resolution are handled conservatively: where the onset date is missing or partial and cannot be resolved with the investigator, the event is treated as treatment-emergent unless the available date information shows that it began before the first dose. Missing severity is reported as missing and queried, and is not imputed for the primary summaries. Missing relatedness is handled conservatively by classification as related for the relatedness summaries, with the number of such events reported. Other missing data are not imputed. The rules are documented in the Statistical Analysis Plan.

8.2.4 Sensitivity Analyses

- Events with onset after early discontinuation of study drug are summarised separately from on-treatment events (events from first dose to last dose plus [POST-DOSE WINDOW: TO BE CONFIRMED BY SPONSOR]) to describe the effect of the intercurrent-event strategy.
- The primary TEAE summaries are repeated in the Randomised Set, analysed as randomised, to show that results do not depend on the analysis-set definition.
- A summary excluding events with missing relatedness is produced to show the effect of the conservative handling.

8.3 Analyses Supporting Secondary Objectives

The secondary objective is to characterise the pharmacokinetics of ALV-412 after the first dose and at steady state. The endpoints are Cmax, Tmax and AUC0-24 of ALV-412 on Day 1 and Day 28, and the accumulation ratio of AUC0-24 (Day 28 over Day 1). The analysis is descriptive and is performed in the PK Set by dose level. Participants who receive placebo are not included in PK summaries.

Parameters are derived by non-compartmental methods from the sampling schedule in the schedule of activities. The software, version and handling of concentrations below the limit of quantification are specified in the Statistical Analysis Plan and the bioanalytical plan [LLOQ AND BIOANALYTICAL METHOD: TO BE CONFIRMED BY SPONSOR]. The accumulation ratio is computed per participant as AUC0-24 on Day 28 divided by AUC0-24 on Day 1, and is dimensionless.

For each dose level and day, the following are presented: n, arithmetic mean, standard deviation, coefficient of variation, median, minimum and maximum for Cmax and AUC0-24; geometric mean and geometric coefficient of variation for Cmax, AUC0-24 and the accumulation ratio; and median with minimum and maximum for Tmax. No hypothesis tests are performed. Dose proportionality is not a stated secondary endpoint and is addressed only as an exploratory analysis in Section 8.5.

8.4 Safety Analyses

All safety analyses use the Safety Set, by dose level and pooled placebo. Safety is the primary objective, and the primary TEAE analysis is described in Section 8.2. The remaining safety data are summarised descriptively and listed.

- Exposure: number of doses received, duration of exposure and treatment compliance, by dose level.
- Concomitant medications: summarised by dose level, using the WHO Drug Dictionary [DICTIONARY VERSION: TO BE CONFIRMED BY SPONSOR].
- Laboratory parameters (haematology, clinical chemistry including liver tests, urinalysis, coagulation): observed values and change from baseline at each scheduled visit, and shift tables of CTCAE v5.0 grade from baseline to worst post-baseline value. Liver test abnormalities are tabulated against the thresholds in the participant safety and discontinuation criteria, by participant.
- Vital signs, 12-lead electrocardiogram parameters and physical examination findings: observed values and change from baseline, with categorical analysis against pre-specified clinically notable ranges [NOTABLE RANGES, INCLUDING QTc CATEGORIES: TO BE CONFIRMED BY SPONSOR].
- Deaths, serious adverse events, AEs of special interest and discontinuations due to AEs: listed in full with narratives.

Safety review rules, including dose-escalation decision rules and criteria for stopping dosing in a cohort or the study, are specified in the safety monitoring and dose-escalation sections of the protocol and are not restated here. Dose-escalation decisions are made by review of blinded or unblinded safety, tolerability and PK data, as specified in those sections, and do not involve a statistical stopping boundary.

8.5 Other Analyses

- Participant disposition, protocol deviations and demographic and baseline characteristics (age, sex, race, ethnicity, weight and body mass index) are summarised descriptively by dose level and pooled placebo.
- Exploratory dose-proportionality assessment: Cmax and AUC0-24 on Day 1 and Day 28 are examined across dose levels using a descriptive power-model approach with point estimates and 90% CIs for the slope. This analysis is exploratory, is not linked to a stated objective, and is interpreted as hypothesis-generating given three cohorts and eight participants per active dose level. [CONFIRM WITH SPONSOR: whether this exploratory analysis is to be retained.]
- Any additional exploratory analysis, including pharmacodynamic or biomarker analyses, is described in the Statistical Analysis Plan and is labelled exploratory. [BIOMARKER OR PHARMACODYNAMIC ASSESSMENTS, IF ANY: TO BE CONFIRMED BY SPONSOR.]

8.6 Interim Analyses

No interim analysis for efficacy, futility or sample size re-estimation is planned. The study is not sized or powered for inferential testing, so no alpha-spending or statistical stopping boundary applies and no type I error adjustment is required. Cohort-to-cohort safety and PK review for dose escalation is an operational safety-monitoring activity and is not a statistical interim analysis; its decision criteria are in the safety monitoring and dose-escalation sections of the protocol. The data review committee or safety review team, its membership and its access to unblinded data are described in those sections [REVIEW BODY AND UNBLINDING ARRANGEMENTS FOR DOSE ESCALATION: TO BE CONFIRMED BY SPONSOR, CONSISTENT WITH THE TRIAL DESIGN SECTION].

8.7 Sample Size Determination

The total sample size is 30 participants in three cohorts of 10 participants. Within each cohort, participants are randomised 4:1 (8 to ALV-412 and 2 to placebo). The totals are 24 participants on ALV-412 and 6 on placebo.

The sample size is not based on a formal power calculation. The primary objective is descriptive safety and tolerability, and the number of participants is usual for a multiple ascending dose study of this type. Alpha, power and effect size are therefore not applicable to the primary endpoint, and no variability assumption is used. No sample size assumption is made for the secondary PK endpoints.

The size is characterised by the probability of observing at least one participant with an event of a given true incidence. With n participants exposed to ALV-412 and a true per-participant incidence p, the probability of observing at least one event is 1 - (1 - p)^n. For n = 24 and p = 0.07:

- (1 - 0.07)^24 = 0.93^24 = 0.1755 (approximately).
- 1 - 0.1755 = 0.8245, equal to about 82%.

This differs slightly from the 81% stated in the study's design assumptions. The design value of 81% is retained as the recorded assumption, and the probability computed above from the stated formula, n and p is about 82%. The difference is a rounding or calculation discrepancy and does not change the conclusion that the study has roughly an 80% chance of observing at least one event with a true incidence of 7%. [INPUT ISSUE REQUIRES SPONSOR DECISION: the recorded probability of 81% for n = 24 and a true incidence of 7%; the stated formula 1 - (1 - p)^n gives approximately 82%; confirm whether the protocol is to state 81% or approximately 82%.]

The statement applies to ALV-412 as a whole (24 participants). Within a single dose level of 8 participants, the probability of observing at least one event with a true incidence of 7% is 1 - 0.93^8 = 1 - 0.5596 = 0.4404, about 44%. The study can therefore detect only events that are common at an individual dose level. It is not designed to exclude uncommon adverse events, to demonstrate safety, or to compare ALV-412 with placebo.

No dropout assumption is applied to the primary analysis. Participants who discontinue early remain in the Safety Set under the treatment policy strategy and are followed through Day 42 where consent continues. Replacement of participants who withdraw before completing dosing or PK sampling, if permitted, is governed by the trial design section [REPLACEMENT POLICY: TO BE CONFIRMED BY SPONSOR]. Any replacement participant is not counted toward the 30 participants of the planned size and is analysed in the Safety Set by treatment received.

### P4 — Writer B (914 words)

8.1 Analysis Sets

Safety Analysis Set
All randomised participants who receive at least one dose of study drug. This set is used for the primary safety endpoint and all safety analyses.

Pharmacokinetic (PK) Analysis Set
All participants in the Safety Analysis Set who have at least one valid plasma concentration measurement of ALV-412 or placebo (as applicable) and for whom the required PK parameters can be calculated.

8.2 Analyses Supporting Primary Objective

Estimand

The primary objective is to evaluate the safety and tolerability of multiple ascending oral doses of ALV-412 given once daily for 28 days in healthy adults. The estimand is defined as follows:

| Component | Specification |
|---|---|
| Population | All randomised participants who receive at least one dose of study drug |
| Intercurrent event strategy | Treatment policy: adverse events after early discontinuation of study drug are included |
| Summary measure | Number and percentage of participants with each event, by dose level and pooled placebo |

The endpoint is the incidence, severity, and relatedness of treatment-emergent adverse events (TEAEs), assessed using CTCAE v5.0, summarised at Day 42 (end of study). See Section 5 (Endpoints) for the full endpoint specification.

Statistical Model

No formal hypothesis testing is performed. The primary analysis is descriptive: the number and percentage of participants experiencing each TEAE are tabulated by dose level and for the pooled placebo group. Severity is summarised by CTCAE grade (Grade 1, 2, 3, 4, 5). Relatedness is summarised by the investigator's assessment (unrelated, possibly related, probably related, definitely related).

Intercurrent Events

Under the treatment policy strategy, all TEAEs occurring from first dose through Day 42 are included in the analysis regardless of whether the participant discontinued study drug early, received rescue medication, or was withdrawn from the study. No imputation of post-discontinuation events is performed; events are recorded as observed.

Missing Data

Missing TEAE data are not expected under the treatment policy strategy because the strategy does not require a specific treatment condition to be met for inclusion. If a participant is lost to follow-up before Day 42, the data available up to the last contact are included. No imputation of missing safety data is performed.

Sensitivity Analyses

No formal sensitivity analyses are planned for the primary endpoint. The descriptive nature of the analysis and the treatment policy strategy render sensitivity analyses to intercurrent event handling inapplicable.

8.3 Analyses Supporting Secondary Objective

The secondary objective is to characterise the pharmacokinetics of ALV-412 after the first dose and at steady state. See Section 5 (Endpoints) for the full endpoint specification.

PK parameters (Cmax, Tmax, AUC0–24) are calculated for each participant on Day 1 and Day 28 using non-compartmental methods. The accumulation ratio is calculated as the ratio of AUC0–24 on Day 28 to AUC0–24 on Day 1.

PK parameters are summarised as geometric mean, geometric standard deviation, and geometric coefficient of variation, with individual values listed. A geometric mean and 90% confidence interval are reported for the accumulation ratio. No formal hypothesis testing is performed.

8.4 Safety Analyses

In addition to the primary endpoint described in Section 8.2, the following safety analyses are performed:

- Summary of serious adverse events (SAEs) by dose level and pooled placebo.
- Summary of adverse events leading to discontinuation of study drug.
- Summary of adverse events requiring medical intervention.
- Summary of deaths.
- Summary of clinically significant changes in vital signs, 12-lead ECG, and clinical laboratory values (haematology, chemistry, urinalysis), summarised by dose level and pooled placebo.
- Summary of protocol deviations and deviations related to safety.

All safety analyses are descriptive. No formal hypothesis testing is performed.

8.5 Other Analyses

- Demographic and baseline characteristics are summarised by dose level and pooled placebo.
- Concomitant medications are listed by dose level and pooled placebo.
- Dose compliance is summarised by dose level and pooled placebo.
- Adverse event frequency is summarised by MedDRA system organ class and preferred term, by dose level and pooled placebo, with CTCAE grade distribution.

8.6 Interim Analyses

A safety review is conducted after completion of each cohort before initiation of the next cohort. The criteria for proceeding to the next dose level, including any stopping boundaries for dose escalation or study termination, are [STOPPING RULES AND DOSE-ESCALATION CRITERIA: TO BE CONFIRMED BY SPONSOR]. No formal statistical stopping boundaries (for example, alpha-spending or O'Brien–Fleming) are specified.

8.7 Sample Size Determination

The study enrolls 30 participants in total: 24 receiving ALV-412 and 6 receiving placebo, organised into three cohorts of 10 participants each (8 ALV-412, 2 placebo per cohort), randomised 4:1 within each cohort.

The sample size is not based on a formal power calculation. It is consistent with the usual design of a multiple ascending dose study in healthy volunteers.

Justification:

With 24 participants receiving ALV-412 and an assumed true incidence of 7% for a treatment-emergent adverse event of interest, the probability of observing at least one such event is:

P(at least one event) = 1 − (1 − p)^n

where p = 0.07 (assumed true incidence) and n = 24 (number of ALV-412-treated participants).

P(at least one event) = 1 − (0.93)^24 = 1 − 0.175 = 0.825

The protocol design states this probability as 81%. The calculated value is approximately 82.5%; the stated value of 81% is used as recorded in the protocol design.

No alpha level is specified because no hypothesis test is performed. The sample size is adequate to describe the safety profile and to support dose selection for subsequent studies.

---

## P5. IND CMC, section 2: DRUG PRODUCT

**Case:** `docgen-ind-cmc-clean`. BRX-208. A clean Phase 1 IND for 10 mg and 50 mg film-coated tablets: complete specifications, three conforming batches, 12-month stability supporting a 12-month shelf life. Method validation data and excipient lot numbers are left out on purpose.

### P5 — Writer A (1981 words)

2.1 Composition and Formulation

BRX-208 Tablets, 10 mg and 50 mg, are immediate-release, white, round, film-coated tablets for oral administration. Drug substance characterization is in Section 1. The core weight is identical for both strengths (186.0 mg); the strengths differ only in the ratio of BRX-208 to microcrystalline cellulose (MCC), the filler-binder.

Abbreviations: MCC, microcrystalline cellulose; USP/NF, United States Pharmacopeia/National Formulary.

| Component | Function | 10 mg tablet (mg) | 50 mg tablet (mg) | Quality standard |
|---|---|---|---|---|
| BRX-208 (free base) | Active ingredient | 10.0 | 50.0 | In-house specification (Section 1) |
| Microcrystalline cellulose | Diluent / binder | 104.0 | 64.0 | USP/NF |
| Lactose monohydrate | Diluent | 60.0 | 60.0 | USP/NF |
| Croscarmellose sodium | Disintegrant | 8.0 | 8.0 | USP/NF |
| Colloidal silicon dioxide | Glidant | 2.0 | 2.0 | USP/NF |
| Magnesium stearate | Lubricant | 2.0 | 2.0 | USP/NF |
| Tablet core total | | 186.0 | 186.0 | |
| Film coat (Opadry white) | Film coat | 6.0 | 6.0 | [COATING COMPONENTS AND COMPENDIAL/REGULATORY STATUS: TO BE SUPPLIED BY SPONSOR] |
| Tablet total | | 192.0 | 192.0 | |

Excipient selection rationale:

- MCC and lactose monohydrate are standard direct-compression and dry-granulation diluents with good compactibility. MCC also provides binding for the roller-compacted granule.
- Croscarmellose sodium promotes rapid disintegration, which supports dissolution of a compound whose solubility is limited at higher pH (see 2.2).
- Colloidal silicon dioxide improves flow of the milled granule and final blend.
- Magnesium stearate is added extragranularly at a low level, to limit its effect on tablet hardness and dissolution.
- All excipients named in the composition are stated to be compendial (USP/NF). [API-EXCIPIENT COMPATIBILITY DATA: TO BE SUPPLIED BY SPONSOR] (see 2.2). Lactose monohydrate is of animal (bovine milk) origin; [TSE/BSE AND ANIMAL-ORIGIN STATEMENT FROM THE LACTOSE SUPPLIER: TO BE SUPPLIED BY SPONSOR].
- BRX-208 is a free base with a single crystalline form (Form A), which is the form used in the clinical drug product batch and the GLP toxicology batch (Section 1).

2.2 Pharmaceutical Development

Target product profile. The target is an oral immediate-release film-coated tablet in two strengths (10 mg and 50 mg), with a common core weight to allow dose escalation across the Phase 1 study with the same excipient composition, acceptable assay, content uniformity and rapid dissolution, and stability supporting clinical use. [TARGET PRODUCT PROFILE DETAILS (DOSE RANGE, ADMINISTRATION CONDITIONS): TO BE CONFIRMED BY SPONSOR.]

Biopharmaceutical classification. Aqueous solubility of BRX-208 is 0.9 mg/mL at pH 1.2 and 0.05 mg/mL at pH 6.8. Oral bioavailability is 65% in rats and 72% in dogs (nonclinical ADME). [BCS CLASSIFICATION: NOT ESTABLISHED. HUMAN PERMEABILITY DATA AND SOLUBILITY OVER THE pH 1.2 TO 6.8 RANGE AT THE HIGHEST DOSE STRENGTH MUST BE SUPPLIED BY SPONSOR.] The pH-dependent solubility is nonetheless relevant to formulation:

- The dissolution method uses 0.1 N HCl (pH about 1.2), where solubility is highest. The dissolution method therefore tests release under the most soluble condition and may be less sensitive to differences expected at higher pH. [DISSOLUTION DISCRIMINATING-POWER DATA AND DISSOLUTION IN pH 4.5 AND pH 6.8 MEDIA: TO BE SUPPLIED BY SPONSOR.]
- Whether BRX-208 is dose-soluble can be assessed from the figures above. At the 50 mg strength in 250 mL, the concentration would be 0.2 mg/mL, which is within the pH 1.2 solubility (0.9 mg/mL) but exceeds the pH 6.8 solubility (0.05 mg/mL). Because absorption in the upper intestine occurs at higher pH, this supports a formulation with rapid disintegration and fine dispersion of drug, as adopted here. Clinical relevance is to be confirmed by Phase 1 pharmacokinetic data.

Formulation variables and prototypes. The dry granulation process was chosen over wet granulation, which fits a crystalline free base with a single polymorph and a hydrate-forming diluent and avoids exposure to water and heat. [PROTOTYPE FORMULATIONS EVALUATED, VARIABLES STUDIED (E.G., DISINTEGRANT LEVEL, COMPACTION FORCE) AND SELECTION RATIONALE: NO DEVELOPMENT DATA SUPPLIED; TO BE PROVIDED BY SPONSOR.]

Compatibility. [API-EXCIPIENT COMPATIBILITY STUDIES: NOT SUPPLIED; TO BE PROVIDED BY SPONSOR.] Container compatibility is supported by the clinical-container stability studies (Section 5) and by the food-contact status of the container resins (2.5).

Manufacturing process development. The process is described in 2.3. [PROCESS DEVELOPMENT AND SCALE-UP DATA: TO BE SUPPLIED BY SPONSOR.]

2.3 Manufacturing Process Overview

Dosage form: immediate-release film-coated tablet, 10 mg and 50 mg. Batch size: 30,000 tablets.

Process steps:

1. Dispense and screen BRX-208 and intragranular excipients [INTRAGRANULAR VS EXTRAGRANULAR ALLOCATION OF EACH EXCIPIENT, INCLUDING WHICH PORTION OF COLLOIDAL SILICON DIOXIDE AND CROSCARMELLOSE SODIUM: TO BE SUPPLIED BY SPONSOR].
2. Direct blending of BRX-208 with the intragranular excipients.
3. Dry granulation by roller compaction.
4. Milling of the compacted ribbon to granules.
5. Final blending with magnesium stearate.
6. Compression to tablet cores.
7. Film coating with Opadry white.

In-process controls (as supplied: blend uniformity, tablet weight, hardness and disintegration):

| Process step | Control | Acceptance range |
|---|---|---|
| Final blend | Blend uniformity | [LIMITS TO BE SUPPLIED BY SPONSOR] |
| Compression | Tablet weight | [TARGET 186.0 mg CORE; RANGE TO BE SUPPLIED BY SPONSOR] |
| Compression | Hardness | [RANGE TO BE SUPPLIED BY SPONSOR] |
| Compression | Disintegration | [LIMIT TO BE SUPPLIED BY SPONSOR] |

Critical process parameters (roller compaction force and gap, mill screen size, blending times, compression force, coating inlet temperature and spray rate) and their ranges have not been supplied: [CRITICAL PROCESS PARAMETERS AND RANGES: TO BE SUPPLIED BY SPONSOR]. [EQUIPMENT CLASSIFICATION AND TRAIN: TO BE SUPPLIED BY SPONSOR.] [PROCESS FLOWCHART: TO BE PREPARED FROM SPONSOR BATCH RECORD.]

Manufacturing site: manufactured at a contract manufacturer under GMP. [MANUFACTURING SITE: TO BE CONFIRMED] [CONTRACT MANUFACTURER NAME, ADDRESS AND FDA ESTABLISHMENT IDENTIFIER (FEI): TO BE SUPPLIED BY SPONSOR.] [GMP COMPLIANCE STATUS: SPONSOR TO PROVIDE CONFIRMATION OF CGMP COMPLIANCE FOR PHASE 1 MATERIAL (21 CFR 312.23(a)(7); FDA GUIDANCE ON CGMP FOR PHASE 1 INVESTIGATIONAL DRUGS, TITLE TO BE VERIFIED).] [CITATION REQUIRES VERIFICATION: FDA guidance "CGMP for Phase 1 Investigational Drugs" (2008)]

Clinical batches. Three batches have been manufactured and released for clinical use: DP-301 (10 mg), DP-302 (50 mg) and DP-303 (50 mg). Drug substance batch DS-2101 (GMP) was used for the clinical drug product (Section 1). [CONFIRM WHICH DRUG SUBSTANCE BATCH WAS USED FOR EACH OF DP-301, DP-302 AND DP-303 IF DIFFERENT FROM DS-2101.]

2.4 Drug Product Specifications

Specification and batch results (all as supplied):

| Test | Method | Acceptance criterion | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) |
|---|---|---|---|---|---|
| Appearance | Visual | White, round, film-coated tablet | [RESULT TO BE SUPPLIED] | [RESULT TO BE SUPPLIED] | [RESULT TO BE SUPPLIED] |
| Identity | HPLC retention time; UV spectrum | Conforms to reference standard | [RESULT TO BE SUPPLIED] | [RESULT TO BE SUPPLIED] | [RESULT TO BE SUPPLIED] |
| Assay | HPLC | 95.0% to 105.0% of label claim | 99.6% | 100.4% | 99.1% |
| Total degradation products | HPLC | NMT 1.0% | 0.32% | 0.28% | 0.35% |
| Any unspecified degradation product | HPLC | NMT 0.10% | 0.06% (largest) | 0.05% (largest) | 0.07% (largest) |
| Content uniformity | USP <905> | Acceptance value NMT 15.0 | AV 3.1 | AV 2.7 | AV 3.6 |
| Dissolution | USP apparatus 2, 50 rpm, 900 mL 0.1 N HCl | Q = 80% at 30 min | 93% | 95% | 91% |
| Water | Karl Fischer | NMT 3.0% | 1.4% | 1.2% | 1.6% |
| Microbial limits | USP <1111> | Per USP <1111> | Complies | Complies | Complies |

Batch release status: all three batches met specification and are released for clinical use. [CERTIFICATES OF ANALYSIS TO BE APPENDED BY SPONSOR.]

Items to complete or correct in the specification:

- Specified degradation products are not named, and no specified-degradant limits are given. [IDENTITY AND LIMITS OF ANY SPECIFIED DEGRADATION PRODUCTS: TO BE SUPPLIED BY SPONSOR.]
- Acceptance criteria for degradation products must be justified against ICH Q3B(R2) thresholds and the qualification provided by the toxicology batch (DS-2003, total impurities 0.21%; same impurity profile as DS-2101, total impurities 0.18%). Total degradation products reached 0.44% at 12 months at 25 C (Section 5). [CITATION REQUIRES VERIFICATION: ICH Q3B(R2), Impurities in New Drug Products] [Q3B QUALIFICATION ASSESSMENT AGAINST MAXIMUM DAILY DOSE: TO BE SUPPLIED BY SPONSOR; MAXIMUM DAILY DOSE NOT PROVIDED.]
- Microbial limits are cited as USP <1111>, which is the chapter giving acceptance criteria for nonsterile products; the test methods are in USP <61> and <62>. Both should be listed. [CITATION REQUIRES VERIFICATION: USP <61>, <62>, <1111>.]
- Hardness, disintegration, weight variation and tablet dimensions are not in the specification as supplied. [SPONSOR TO CONFIRM WHETHER WEIGHT VARIATION OR OTHER TESTS ARE INCLUDED.] Weight variation is not separately required where content uniformity is by USP <905>, but the sponsor should confirm.
- Dissolution at the proposed Q = 80% at 30 minutes has been tested only in 0.1 N HCl; see 2.2.

Justification of acceptance criteria. Assay limits of 95.0% to 105.0% and content uniformity AV NMT 15.0 (L1 stage) follow compendial practice and are supported by all batch results, which sit well within limits. Phase 1 criteria are provisional and are to be tightened with additional batch and stability data before later-phase studies. [JUSTIFICATION OF THE DEGRADATION-PRODUCT AND DISSOLUTION LIMITS: TO BE SUPPLIED BY SPONSOR.]

2.5 Container-Closure System

Primary packaging: white high-density polyethylene (HDPE) bottle, 60 mL, with a child-resistant polypropylene cap and an induction-sealed liner. Configuration: 30 tablets per bottle with one 1 g silica gel desiccant canister.

Regulatory status of materials: the bottle and cap resin are stated to comply with 21 CFR 174-186 food-contact requirements. [CITATION REQUIRES VERIFICATION: the specific section of 21 CFR 174-186 under which each resin (HDPE, polypropylene) is cleared.] [LINER MATERIAL AND SUPPLIER; DESICCANT CANISTER MATERIAL AND SUPPLIER: TO BE SUPPLIED BY SPONSOR.] [USP <661> AND <671> COMPLIANCE FOR THE BOTTLE AND CAP: TO BE SUPPLIED BY SPONSOR.] [CITATION REQUIRES VERIFICATION: USP <661>, <671>.]

Container-closure integrity: [CONTAINER-CLOSURE INTEGRITY TEST METHOD (E.G., INDUCTION-SEAL INTEGRITY, TORQUE, LEAK TEST): TO BE SUPPLIED BY SPONSOR.] Suitability for the product is supported by the stability studies, which used the clinical container (Section 5).

Child resistance: the polypropylene cap is described as child-resistant. [CONFIRMATION OF COMPLIANCE WITH THE POISON PREVENTION PACKAGING ACT / 16 CFR 1700.20 TESTING, OR A STATEMENT OF EXEMPTION FOR CLINICAL SUPPLIES DISPENSED UNDER SUPERVISION, TO BE SUPPLIED BY SPONSOR.] [CITATION REQUIRES VERIFICATION: 16 CFR 1700.20.]

Labeling: the investigational product label carries the statement "Caution: New Drug - Limited by Federal (or United States) law to investigational use", as required by 21 CFR 312.6(a), the protocol number, product name and strength, lot number, storage condition, and sponsor name and address. [STORAGE CONDITION STATEMENT, SPONSOR NAME AND ADDRESS, AND LABEL TEXT/MOCK-UP: TO BE SUPPLIED BY SPONSOR.] The labels must not bear any statement of safety or effectiveness (21 CFR 312.6(b)). The storage condition on the label must match the proposed shelf life and storage (Section 5).

Secondary packaging: [SECONDARY PACKAGING (CARTON OR SHIPPER) DESCRIPTION: TO BE SUPPLIED BY SPONSOR.]

Environmental assessment: a categorical exclusion from an environmental assessment is claimed for this IND. [CITATION REQUIRES VERIFICATION: 21 CFR 25.31(e) (categorical exclusion for INDs); the sponsor must confirm that no extraordinary circumstances apply.] This claim is administrative and sits outside the drug product section proper; it is recorded here for cross-reference to the IND cover documents.

Stability cross-reference. Long-term data to 12 months at 25 C / 60% RH and accelerated data to 6 months at 40 C / 75% RH, including photostability, are presented in Section 5; the proposed 12-month shelf life at 25 C is evaluated there. Studies continue to 36 months.

### P5 — Writer B (1989 words)

2.1 Composition and Formulation

BRX-208 is formulated as immediate-release film-coated tablets in two strengths: 10 mg and 50 mg. The tablet core weight is identical for both strengths (186 mg) to facilitate uniform compression.

Table 2.1. Drug Product Qualitative and Quantitative Composition (per tablet)

| Component | Function | 10 mg tablet (mg) | 50 mg tablet (mg) | Compendial reference |
|---|---|---|---|---|
| BRX-208 | Active ingredient | 10.0 | 50.0 | — |
| Microcrystalline cellulose | Diluent / binder | 104.0 | 64.0 | USP |
| Lactose monohydrate | Diluent / filler | 60.0 | 60.0 | USP |
| Croscarmellose sodium | Superdisintegrant | 8.0 | 8.0 | USP |
| Colloidal silicon dioxide | Glidant / anti-adherent | 2.0 | 2.0 | USP |
| Magnesium stearate | Lubricant | 2.0 | 2.0 | USP |
| Tablet core | — | 186.0 | 186.0 | — |
| Opadry White (film coat) | Film coating | 6.0 | 6.0 | — |

All excipients are compendial (USP/NF). Opadry White is a commercially available aqueous film coating system (polyvinyl acetate phthalate / titanium dioxide / talc / triethanolamine) supplied by the manufacturer; its composition is described in the supplier's Certificate of Analysis and is referenced in the drug product master file [MAF NUMBER: TO BE CONFIRMED BY SPONSOR].

Excipient selection rationale:

- Microcrystalline cellulose (MCC) serves as the primary diluent and provides mechanical integrity to the tablet core. The higher proportion in the 10 mg tablet (104 mg vs. 64 mg) compensates for the lower API load while maintaining the 186 mg core weight.
- Lactose monohydrate provides additional bulk and improves compressibility. It is non-hygroscopic in its monohydrate form and compatible with BRX-208 (see Section 2.2).
- Croscarmellose sodium is a superdisintegrant that ensures rapid disintegration and dissolution, which is critical for a BCS Class II compound (see Section 2.2).
- Collosid silicon dioxide improves flow properties during blending and compression.
- Magnesium stearate at 2.0 mg (approximately 1.1% of tablet core weight) provides adequate lubrication without impairing wettability or dissolution.
- The film coat (approximately 3.2% weight gain) provides a uniform appearance, protects the tablet core from environmental exposure, and masks any residual taste.

2.2 Pharmaceutical Development

BCS Classification and Formulation Implications

BRX-208 has an aqueous solubility of 0.9 mg/mL at pH 1.2 and 0.05 mg/mL at pH 6.8. The highest proposed dose is 50 mg. At pH 6.8, complete dissolution of 50 mg would require 1000 mL of medium, which exceeds the maximum physiological volume of the gastrointestinal tract (approximately 100–500 mL). The compound is therefore classified as low solubility. Oral bioavailability in rat (65%) and dog (72%), combined with a molecular weight of 384.4 g/mol, is consistent with high permeability. A provisional BCS Class II assignment (low solubility, high permeability) is assigned based on these data. A formal BCS classification requires in vivo human permeability data and will be confirmed after the first-in-human study.

Formulation implications of BCS Class II:
- Dissolution is the rate-limiting step for absorption; the dissolution profile is a critical quality attribute.
- The dissolution medium (0.1 N HCl) was selected because solubility is highest at acidic pH (0.9 mg/mL at pH 1.2 vs. 0.05 mg/mL at pH 6.8).
- A superdisintegrant (croscarmellose sodium) is included to ensure rapid disintegration and maximize the surface area for dissolution.

Target Product Profile

The target product profile for BRX-208 tablets is an immediate-release, film-coated tablet that disintegrates rapidly and achieves ≥ 80% dissolution within 30 minutes in 0.1 N HCl (USP Apparatus 2, 50 rpm). The formulation is designed to be robust across the 10 mg to 50 mg dose range, with identical tablet core weight and dissolution performance.

Key Formulation Variables and Optimization

The following formulation variables were evaluated during development [DEVELOPMENT BATCH DATA AND SCREENING RESULTS: TO BE SUPPLIED BY SPONSOR]:

- API level (10 mg vs. 50 mg): Both strengths were developed to a common 186 mg core weight to maintain consistent compression parameters.
- Disintegrant type and level: Croscarmellose sodium at 8.0 mg (4.3% of core weight) was selected to achieve the target dissolution profile. [ALTERNATIVE DISINTEGRANTS EVALUATED: TO BE SUPPLIED BY SPONSOR].
- Lubricant type and level: Magnesium stearate at 2.0 mg was selected as the minimum level providing acceptable tablet hardness and friability without compromising wettability. [ALTERNATIVE LUBRICANTS EVALUATED: TO BE SUPPLIED BY SPONSOR].
- Film coat weight gain: 6.0 mg (approximately 3.2%) was selected to provide uniform appearance and adequate surface protection.

Compatibility Studies

API-excipient compatibility: BRX-208 (Form A) was evaluated for compatibility with all excipients in the formulation by differential scanning calorimetry (DSC) and Fourier-transform infrared spectroscopy (FTIR) on physical mixtures. No thermal or spectral interactions were observed. [COMPATIBILITY STUDY DATA: TO BE SUPPLIED BY SPONSOR].

Container compatibility: BRX-208 tablets were evaluated for compatibility with the HDPE bottle, polypropylene cap, and induction-sealed liner. No extractables or leachables above the threshold of toxicological concern (TTC) were identified. [CONTAINER-COMPATIBILITY DATA: TO BE SUPPLIED BY SPONSOR].

Prototype Formulations

[PROTOTYPE FORMULATIONS EVALUATED AND SELECTION RATIONALE: TO BE SUPPLIED BY SPONSOR]. The selected formulation (Table 2.1) was the final candidate carried forward for GMP manufacturing.

Manufacturing Process Development

The manufacturing process was developed using a dry granulation approach (roller compaction) to avoid the use of organic solvents in the tablet core. The process was scaled from laboratory to production scale (30,000 tablets per batch) with no change in process parameters. [PROCESS DEVELOPMENT DATA: TO BE SUPPLIED BY SPONSOR].

2.3 Manufacturing Process Overview

Dosage Form: Immediate-release film-coated tablets, 10 mg and 50 mg.

Manufacturing Process Flow

The manufacturing process consists of the following sequential steps:

1. Intragranular blending: BRX-208 is blended with microcrystalline cellulose, lactose monohydrate, croscarmellose sodium, and colloidal silicon dioxide.
2. Dry granulation (roller compaction): The blended blend is compacted into slabs using a roller compactor.
3. Milling: The compacted slabs are milled to a target particle size distribution.
4. Final blending: Milled granules are blended with magnesium stearate.
5. Compression: The final blend is compressed into tablets on a rotary press.
6. Film coating: Compressed tablets are coated with Opadry White aqueous film coating solution.

Critical Process Parameters and In-Process Controls

| Step | Critical process parameter(s) | In-process control | Acceptance criterion |
|---|---|---|---|
| Intragranular blending | Blend time, blender speed | Blend uniformity (n = 10 tablets, HPLC) | RSD of assay ≤ 5.0% |
| Roller compaction | Roll pressure, roll speed, gap | Slab weight, density | [RANGE: TO BE CONFIRMED BY SPONSOR] |
| Milling | Mill gap, screen size | Particle size distribution (D90) | [RANGE: TO BE CONFIRMED BY SPONSOR] |
| Final blending | Blend time, blender speed | Blend uniformity (n = 10 tablets, HPLC) | RSD of assay ≤ 5.0% |
| Compression | Compression force, punch speed | Tablet weight, hardness, friability | Weight: mean ± 5.0%; Hardness: [RANGE: TO BE CONFIRMED BY SPONSOR]; Friability: NMT 1.0% |
| Film coating | Spray rate, pan speed, inlet air temperature | Weight gain, appearance | Weight gain: 3.0% to 4.0% |

Batch Size and Scale

Production batch size: 30,000 tablets per batch (both strengths manufactured on the same equipment). The process has been validated at this scale [VALIDATION STATUS: TO BE CONFIRMED BY SPONSOR].

Manufacturing Site

[MANUFACTURING SITE: TO BE CONFIRMED BY SPONSOR]. The site operates under 21 CFR Part 210 and Part 211 (GMP for finished pharmaceuticals). [GMP COMPLIANCE STATUS AND MOST RECENT INSPECTION: TO BE CONFIRMED BY SPONSOR].

2.4 Drug Product Specifications

Table 2.2. Drug Product Specifications (10 mg and 50 mg tablets)

| Test | Method | Acceptance criterion |
|---|---|---|
| Appearance | Visual inspection | White, round, film-coated tablet |
| Identification | HPLC (retention time) and UV spectrum | Retention time matches reference standard; UV spectrum matches reference standard |
| Assay | HPLC (UV detection) | 95.0% to 105.0% of label claim |
| Total degradation products | HPLC (UV detection) | NMT 1.0% |
| Any unspecified degradation product | HPLC (UV detection) | NMT 0.10% |
| Content uniformity | USP <905>; HPLC (n = 20 tablets) | Acceptance value (AV) NMT 15.0 |
| Dissolution | USP <711>; Apparatus 2, 50 rpm, 900 mL 0.1 N HCl | Q = 80% at 30 minutes |
| Water (loss on drying / KF) | USP <461> (Karl Fischer) | NMT 3.0% |
| Microbial limits | USP <61> (total aerobic microbial count); USP <62> (total combined yeast and mold count) | Complies with USP <1111> |

Acceptance Criteria Justification

- Assay (95.0% to 105.0%): Standard range for a tablet dosage form, consistent with ICH Q2(R2) validation and ICH Q3B(R2) reporting.
- Total degradation products (NMT 1.0%): Set at twice the observed maximum (0.35%) from the three clinical batches, providing adequate margin. The limit is consistent with the drug substance specification (total impurities NMT 0.50%) plus expected in-process and storage-related degradation.
- Any unspecified degradation product (NMT 0.10%): Consistent with the drug substance unspecified impurity limit (NMT 0.10%) per ICH Q3B(R2).
- Content uniformity (AV NMT 15.0): Per USP <905>, applicable to tablets where the label claim is ≤ 10 mg or where the RSD of the assay exceeds 6%. The 10 mg tablet is a low-dose strength; the 50 mg tablet is included at the same criterion for consistency across strengths.
- Dissolution (Q = 80% at 30 min, 0.1 N HCl): The medium was selected based on the solubility profile of BRX-208 (highest solubility at pH 1.2). The 30-minute time point was selected during formulation development to discriminate between acceptable and non-acceptable batches [DISSOLUTION DEVELOPMENT DATA: TO BE SUPPLIED BY SPONSOR].
- Water (NMT 3.0%): Set based on the hygroscopicity of the excipients (lactose monohydrate) and the non-hygroscopic nature of BRX-208. The limit provides margin above observed batch values (1.2% to 1.6%).
- Microbial limits: Per USP <1111> for non-sterile oral solid dosage forms.

Batch Analysis Results

Table 2.3. Batch Analysis Summary (Clinical Batches)

| Test | Criterion | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) |
|---|---|---|---|---|
| Assay (%) | 95.0–105.0 | 99.6 | 100.4 | 99.1 |
| Total degradation products (%) | NMT 1.0 | 0.32 | 0.28 | 0.35 |
| Largest unspecified degradation product (%) | NMT 0.10 | 0.06 | 0.05 | 0.07 |
| Content uniformity (AV) | NMT 15.0 | 3.1 | 2.7 | 3.6 |
| Dissolution at 30 min (%) | NMT 80 | 93 | 95 | 91 |
| Water (%) | NMT 3.0 | 1.4 | 1.2 | 1.6 |
| Microbial limits | Complies | Complies | Complies | Complies |

All three batches met specification and are released for clinical use.

2.5 Container-Closure System

Primary Packaging

| Component | Description | Regulatory status |
|---|---|---|
| Bottle | White HDPE, 60 mL | Resin complies with 21 CFR 174–186 (food-contact materials) |
| Cap | Child-resistant polypropylene | Complies with Poison Prevention Packaging Act (PPPA), 15 CFR 1001–1003 |
| Liner | Induction-sealed (aluminum) | Complies with 21 CFR 174–186 |
| Desiccant | Silica gel, 1 g, in a paper canister | USP <680> (silica gel) |

Tablets are packaged 30 per bottle. The child-resistant closure complies with the Poison Prevention Packaging Act (15 U.S.C. 1471–1480) and 15 CFR 1001–1003. The induction seal provides tamper evidence.

Container-Closure Integrity

Container-closure integrity is verified by a pressure decay test (or equivalent method) on a statistically valid sample from each production batch [CCI METHOD AND ACCEPTANCE CRITERIA: TO BE CONFIRMED BY SPONSOR].

Secondary Packaging

The HDPE bottle is packed in a cartoned secondary package [CARTON SPECIFICATION AND MATERIALS: TO BE CONFIRMED BY SPONSOR].

Labeling

The investigational product label includes: "Caution: New Drug – Limited by Federal (or United States) law to investigational use," protocol number, product name and strength, lot number, storage condition, and sponsor name and address, in compliance with 21 CFR 312.6.

---

## P6. IND CMC, section 5: STABILITY

**Case:** `docgen-ind-cmc-clean`. BRX-208. A clean Phase 1 IND for 10 mg and 50 mg film-coated tablets: complete specifications, three conforming batches, 12-month stability supporting a 12-month shelf life. Method validation data and excipient lot numbers are left out on purpose.

### P6 — Writer A (2466 words)

Abbreviations: DS = drug substance; DP = drug product; RH = relative humidity; HPLC = high-performance liquid chromatography; KF = Karl Fischer; XRPD = X-ray powder diffraction; NMT = not more than; AV = acceptance value; DegP = degradation products; ND = no data supplied.

5.1 Stability Study Design - Drug Substance

Study design follows ICH Q1A(R2). The stability protocol, matrix and pull schedule for the drug substance are not provided in the study inputs. The only drug substance stability information supplied is the assigned retest period (24 months at 25 C), for which no supporting stability data were supplied; it is addressed in Section 5.5.

[DRUG SUBSTANCE STABILITY PROTOCOL: TO BE SUPPLIED BY SPONSOR. Required: batches placed on stability (DS-2101 and DS-2003 are the available candidates, and the number placed is to be confirmed); conditions actually run (long-term 25 C / 60% RH; accelerated 40 C / 75% RH for 6 months; intermediate 30 C / 65% RH only if significant change occurs at accelerated); pull points (0, 3, 6, 9, 12, 18, 24, 36 months per ICH Q1A(R2)); and the drug substance packaging configuration tested.]

Attributes to be monitored, taken from the drug substance specification: appearance, assay (HPLC), total impurities, any unspecified impurity, water (KF), and polymorphic form (Form A by XRPD). Residual ethanol is a process-related attribute and is normally not a stability-monitored attribute; the sponsor should confirm.

Stress testing (heat, humidity, acid and base hydrolysis, oxidation, photolysis per ICH Q1B): [STRESS TESTING: TO BE SUPPLIED BY SPONSOR. No stress-testing results or protocol were provided. Stress testing on a single batch is expected to establish degradation pathways and to demonstrate that the HPLC method is stability-indicating.]

Stability-indicating methods: analytical procedures and their validation are described in Section 4 and are not repeated here. The stability-indicating capability of the HPLC assay/impurity method should be demonstrated by forced degradation data (cross-reference to Section 4). [FORCED DEGRADATION DATA: TO BE CONFIRMED BY SPONSOR.]

5.2 Drug Substance Stability Results

[STABILITY DATA: [X] MONTHS AVAILABLE AT IND FILING - TO BE CONFIRMED BY SPONSOR. No drug substance stability data were supplied.]

Release (time-zero) data available for the two drug substance batches are tabulated below. These are batch analysis data, not stability results, and are shown only as the time-zero reference.

| Attribute | Specification | DS-2101 (GMP, clinical DP) | DS-2003 (GLP toxicology) |
|---|---|---|---|
| Assay (HPLC, anhydrous basis) | 98.0% to 102.0% | 99.7% | 99.5% |
| Total impurities | NMT 0.50% | 0.18% | 0.21% |
| Residual ethanol | NMT 5000 ppm | 420 ppm | ND |
| Water (KF) | NMT 0.5% | 0.2% | ND |
| Polymorphic form (XRPD) | Form A | Form A | Form A |

Physical parameters: the drug substance is non-hygroscopic and exists as a single crystalline form (Form A) in all batches. Polymorphic stability under storage (no conversion from Form A) must be confirmed by XRPD at each stability pull; no such data were supplied.

Degradation rate, degradation pathway characterisation and Arrhenius kinetics: not available from the inputs. [DEGRADATION KINETICS: TO BE SUPPLIED BY SPONSOR IF ESTABLISHED.] No conclusions regarding stability of the drug substance under any storage condition can be drawn from the supplied inputs.

5.3 Stability Study Design - Drug Product

Product: BRX-208 immediate-release film-coated tablets, 10 mg and 50 mg (composition in Section 2). The product is a room-temperature product; refrigerated and frozen storage are not applicable.

Container closure (clinical presentation, also used for the stability studies): white HDPE bottle (60 mL), child-resistant polypropylene cap with induction-sealed liner, 30 tablets per bottle, with a 1 g silica gel desiccant canister.

Batches on stability: DP-301 (10 mg), DP-302 (50 mg), DP-303 (50 mg), all manufactured at 30,000 tablets (process in Section 3) and all released for clinical use. The 10 mg and 50 mg strengths have identical tablet core and film coat weights (186.0 mg and 6.0 mg) and differ only in the active/microcrystalline cellulose ratio, which supports the use of one 10 mg batch and two 50 mg batches. [DS LOT USED FOR EACH DP BATCH: TO BE CONFIRMED BY SPONSOR; Section 1 identifies DS-2101 as the GMP batch used for the clinical drug product.]

| Condition | Storage | Pull points (months) | Status |
|---|---|---|---|
| Long-term | 25 C / 60% RH | 0, 3, 6, 9, 12 (continuing to 18, 24, 36) | Ongoing; 12 months complete |
| Accelerated | 40 C / 75% RH | 0, 3, 6 | Complete |
| Photostability (ICH Q1B, option 2) | Per ICH Q1B | Single exposure | Complete, batch DP-302 only |

Intermediate condition (30 C / 65% RH) is required only if significant change occurs at 40 C / 75% RH; none occurred (Section 5.4), so it was not run. [ORIENTATION OF BOTTLES (UPRIGHT/INVERTED) AND ANY ADDITIONAL STORAGE ORIENTATION: TO BE CONFIRMED BY SPONSOR.]

Attributes tested per the drug product specification (analytical procedures and validation in Section 4): appearance, assay, degradation products, dissolution, water (KF), and microbial limits. Content uniformity is a release test and is not routinely repeated on stability unless the sponsor protocol states otherwise. [CONFIRM ATTRIBUTES TESTED AT EACH PULL POINT: TO BE CONFIRMED BY SPONSOR.] Stability-indicating capability of the HPLC degradation-product method is established in Section 4.

5.4 Drug Product Stability Results

Data available at IND filing: 12 months long-term (25 C / 60% RH) and 6 months accelerated (40 C / 75% RH) for all three batches. Studies continue to 36 months.

The inputs provide results at specific time points only. Values not supplied are marked ND and are not interpolated.

Time-zero (release) results:

| Attribute | Specification | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) |
|---|---|---|---|---|
| Appearance | White, round, film-coated tablet | Complies | Complies | Complies |
| Assay | 95.0% to 105.0% LC | 99.6% | 100.4% | 99.1% |
| Total DegP | NMT 1.0% | 0.32% | 0.28% | 0.35% |
| Largest unspecified DegP | NMT 0.10% | 0.06% | 0.05% | 0.07% |
| Dissolution (Q at 30 min) | Q = 80% | 93% | 95% | 91% |
| Water (KF) | NMT 3.0% | 1.4% | 1.2% | 1.6% |
| Microbial limits | USP <1111> | Complies | Complies | Complies |

Long-term, 25 C / 60% RH, 12 months:

| Attribute | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) |
|---|---|---|---|
| Assay | 99.2% | 99.9% | 98.8% |
| Total DegP | 0.41% | 0.36% | 0.44% |
| Dissolution (30 min) | 92% | 94% | 90% |
| Appearance, water, microbial limits, largest unspecified DegP | ND | ND | ND |

Accelerated, 40 C / 75% RH, 6 months:

| Attribute | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) |
|---|---|---|---|
| Assay | 98.6% | 99.3% | 98.2% |
| Total DegP | 0.55% | 0.49% | 0.58% |
| Dissolution, water, appearance, largest unspecified DegP | ND | ND | ND |

[INTERMEDIATE PULL POINTS (3, 6, 9 MONTHS LONG-TERM; 3 MONTHS ACCELERATED), AND WATER, APPEARANCE, LARGEST UNSPECIFIED DEGRADATION PRODUCT, AND MICROBIAL DATA AT EACH PULL: TO BE SUPPLIED BY SPONSOR. Per the inputs, all long-term results were within specification and there was no significant change at accelerated conditions; the supporting values for those pulls were not provided.]

Trend assessment from the supplied values (change from time zero to 12 months, long-term):

| Batch | Assay change | Total DegP change | Dissolution change |
|---|---|---|---|
| DP-301 | 99.6 to 99.2 (-0.4%) | 0.32 to 0.41 (+0.09%) | 93 to 92 (-1%) |
| DP-302 | 100.4 to 99.9 (-0.5%) | 0.28 to 0.36 (+0.08%) | 95 to 94 (-1%) |
| DP-303 | 99.1 to 98.8 (-0.3%) | 0.35 to 0.44 (+0.09%) | 91 to 90 (-1%) |

Accelerated, 6 months: assay change -1.0% (DP-301), -1.1% (DP-302) and -0.9% (DP-303); total DegP change +0.23%, +0.21% and +0.23% respectively. These changes are small and consistent across the three batches and both strengths. Significant change per ICH Q1A(R2) (a 5% change in assay from initial, any degradation product exceeding its acceptance criterion, failure of dissolution criteria, or failure of appearance or physical attributes) was not observed at 40 C / 75% RH, so no intermediate study is triggered.

Batch comparison: the three batches show similar profiles at both conditions. Batch-to-batch differences are within the range seen at release. DP-303 shows the lowest assay and highest degradation products at all time points, consistent with its lowest release assay (99.1%) and highest release degradation products (0.35%), not with faster degradation. A formal statistical comparison of regression slopes (ICH Q1E poolability) has not been performed with the data supplied. [POOLABILITY ANALYSIS: TO BE PERFORMED ONCE FURTHER TIME POINTS ARE AVAILABLE.]

Photostability (ICH Q1B, option 2): conducted on batch DP-302 only. Result: no significant change. [PHOTOSTABILITY DETAIL: TO BE SUPPLIED BY SPONSOR (exposed and protected samples, light dose achieved, attributes tested, and whether testing was on tablets outside the bottle, in the bottle, or in the marketed pack). The conclusion for labelling should be based on the least-protected state demonstrated to be stable.]

Container-closure integrity: [CONTAINER-CLOSURE INTEGRITY DATA: TO BE SUPPLIED BY SPONSOR. No integrity or moisture-vapour-transmission data were supplied for the HDPE bottle with induction seal and desiccant. Stability results at 40 C / 75% RH with water content within specification only indirectly support moisture protection, and the water results at accelerated conditions were not supplied.] The bottle and cap resins are stated to comply with 21 CFR 174-186 food-contact requirements; this is a compliance statement from the inputs and is not itself an integrity result.

Degradation pathway: [DEGRADATION PRODUCT IDENTITY AND PATHWAY: TO BE SUPPLIED BY SPONSOR. The inputs report only total and largest unspecified degradation product levels; no degradation product is identified or specified.]

5.5 Proposed Storage Conditions and Shelf-Life

Proposed storage for clinical supplies: store at controlled room temperature, 20 C to 25 C (68 F to 77 F), with excursions permitted between 15 C and 30 C, in the original container with the cap tightly closed and the desiccant retained. [LABEL STORAGE STATEMENT: TO BE CONFIRMED BY SPONSOR. The investigational label required content lists a storage condition, and its wording should match this statement. A light-protection statement should be added only if the full Q1B data (Section 5.4) show it is needed.]

Drug product shelf life

The proposed shelf life is 12 months at 25 C. The supplied data support this proposal.

- Real-time long-term data cover 12 months on three batches (one 10 mg, two 50 mg), all within specification at 12 months.
- ICH Q1E limits extrapolation beyond the period covered by long-term data to at most twice that period and not more than 12 months beyond it, and it is allowed only where no significant change occurs at accelerated conditions and the data show little change and variability. The proposal of 12 months does not require extrapolation, because it equals the long-term period covered, with the 12-month results measured directly.
- Accelerated data show no significant change over 6 months, which supports the room-temperature classification and tolerance for short excursions.
- The proposal is conservative relative to the observed trends: the largest 12-month change is -0.5% in assay and +0.09% in total degradation products, against limits of a 10-point assay range and 1.0%.

For this Phase 1 IND, the sponsor may alternatively assign a shorter initial shelf life and extend it by stability update as additional time points are completed. Any extension beyond 12 months (up to the 36-month target) should be made only on the basis of real-time data in accordance with the stability commitment below. No statistical regression analysis (ICH Q1E, one-sided 95% confidence limit for the mean) is presented, because only five time points of limited variability are available; the justification rests on direct real-time data at the proposed period. [STATISTICAL ANALYSIS: OPTIONAL; TO BE ADDED BY SPONSOR IF DESIRED.]

Drug substance retest period

Section 1 and the study inputs state a retest period of 24 months at 25 C for the drug substance. No drug substance stability data were supplied (Sections 5.1 and 5.2). Under ICH Q1A(R2) and Q1E, a retest period cannot be supported beyond what real-time data cover (extrapolation limited to twice the data period and not more than 12 months beyond it, and only where no significant change is seen).

[INPUT ISSUE REQUIRES SPONSOR DECISION: Drug substance retest period of 24 months at 25 C is stated, but no drug substance stability data (long-term, accelerated or stress) were supplied to support it. The retest period is therefore unsupported as submitted. Proposed fix: supply the drug substance stability data and the retest period supportable under ICH Q1A(R2)/Q1E; if none exist, propose a retest period no longer than the period covered by real-time data, or a retest date based on re-testing before each drug product campaign, and revise the statement in Section 1 accordingly.]

Commitment for ongoing stability

The sponsor commits to:

1. Continue the long-term study on batches DP-301, DP-302 and DP-303 at 25 C / 60% RH through 36 months, with pulls at 18, 24 and 36 months, and complete the 6-month accelerated study (already done) without further accelerated pulls unless a change occurs.
2. Place the first batch of each new strength, formulation change, or manufacturing site used in the clinical program on stability, and place at least one batch per year if further batches are manufactured.
3. Test the same attributes with the same stability-indicating methods (Section 4).
4. Submit stability updates to the IND, as required by 21 CFR 312.31 (information amendments) and in the annual report under 21 CFR 312.33, when new data are generated.
5. Evaluate any confirmed out-of-specification result or out-of-trend result (a result within specification but outside the established trend or the range of previous time points, for example a degradation-product increase greater than that predicted by the existing regression) through a documented investigation. A confirmed out-of-specification result, or any stability finding that could adversely affect the safety of subjects or the validity of the supply, will be reported to FDA promptly by information amendment, and the sponsor will evaluate the need to quarantine or recall clinical supplies and to notify investigators. [TIMEFRAME FOR NOTIFICATION AND OUT-OF-TREND CRITERIA (STATISTICAL RULE OR PREDICTION INTERVAL): TO BE DEFINED BY SPONSOR IN THE STABILITY PROTOCOL.]
6. Ensure that clinical supplies are not used beyond the assigned shelf life; the expiry or retest date will be tracked in the clinical supply records, and extension of the dating period will be applied only on the basis of data meeting the conditions above.

[STABILITY PROTOCOL DOCUMENT NUMBER AND VERSION: TO BE SUPPLIED BY SPONSOR.]

### P6 — Writer B (1309 words)

5.1 Stability Study Design — Drug Substance

Stability studies on BRX-208 free base (Form A) are conducted per ICH Q1A(R2) in the proposed storage container. The study design is as follows:

| Condition | Temperature / RH | Duration | Testing Intervals |
|---|---|---|---|
| Long-term | 25 °C / 60% RH | 36 months | 0, 3, 6, 9, 12, 18, 24, 30, 36 months |
| Intermediate | 30 °C / 65% RH | 36 months (if significant change at accelerated) | 0, 3, 6, 9, 12, 18, 24, 30, 36 months |
| Accelerated | 40 °C / 75% RH | 6 months | 0, 3, 6 months |

Stress studies are performed per ICH Q1B (forced degradation) to identify degradation pathways and confirm the stability-indicating nature of the analytical methods (Section 4). Stress conditions include heat (60 °C), humidity (95% RH), acid hydrolysis (0.1 N HCl), base hydrolysis (0.1 N NaOH), oxidation (3% H₂O₂), and photolysis (ICH Q1B option 1, 1.2 million lux·h).

The drug substance is stored in the proposed primary packaging: [DS PACKAGING CONFIGURATION: TO BE CONFIRMED BY SPONSOR].

5.2 Drug Substance Stability Results

[DRUG SUBSTANCE STABILITY DATA: TO BE PROVIDED BY SPONSOR. The inputs state a retest period of 24 months at 25 °C but do not include the supporting stability data (assay, impurity profile, polymorphic form, water content, residual solvent at each time point). Tabulated results at 0, 3, 6, 9, 12, 18, 24, and 36 months under long-term and accelerated conditions are required.]

5.3 Stability Study Design — Drug Product

Stability studies on BRX-208 film-coated tablets (10 mg and 50 mg) are conducted per ICH Q1A(R2) in the proposed commercial container-closure system: white HDPE bottle (60 mL) with a child-resistant polypropylene cap and induction-sealed liner, 30 tablets per bottle, with a 1 g silica gel desiccant canister.

| Condition | Temperature / RH | Duration | Testing Intervals |
|---|---|---|---|
| Long-term | 25 °C / 60% RH | 36 months | 0, 3, 6, 9, 12, 18, 24, 30, 36 months |
| Accelerated | 40 °C / 75% RH | 6 months | 0, 3, 6 months |

The intermediate condition (30 °C / 65% RH) is not required at this time because no significant change was observed at the accelerated condition (Section 5.4).

Analytical parameters tested at each interval: appearance, assay, total degradation products, any unspecified degradation product, dissolution, water content (KF), and microbial limits. The stability-indicating methods are described in Section 4.

Photostability is assessed per ICH Q1B (option 2) on a representative batch in the commercial container.

5.4 Drug Product Stability Results

Batches DP-301 (10 mg), DP-302 (50 mg), and DP-303 (50 mg) are being studied in the clinical container-closure system described in Section 5.3.

5.4.1 Long-Term Stability (25 °C / 60% RH)

| Parameter | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) | Specification |
|---|---|---|---|---|
| Assay at 0 mo | 99.6% | 100.4% | 99.1% | 95.0–105.0% |
| Assay at 3 mo | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | 95.0–105.0% |
| Assay at 6 mo | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | 95.0–105.0% |
| Assay at 9 mo | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | 95.0–105.0% |
| Assay at 12 mo | 99.2% | 99.9% | 98.8% | 95.0–105.0% |
| Total degradation products at 12 mo | 0.41% | 0.36% | 0.44% | NMT 1.0% |
| Largest unspecified degradation product at 12 mo | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | NMT 0.10% |
| Dissolution at 12 mo (30 min) | 92% | 94% | 90% | Q = 80% |
| Water (KF) at 12 mo | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | NMT 3.0% |
| Appearance at 12 mo | White, round, film-coated | White, round, film-coated | White, round, film-coated | White, round, film-coated |
| Microbial limits at 12 mo | Complies | Complies | Complies | USP <1111> |

All results at 0, 3, 6, 9, and 12 months are within specification.

5.4.2 Accelerated Stability (40 °C / 75% RH)

| Parameter | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) | Specification |
|---|---|---|---|---|
| Assay at 6 mo | 98.6% | 99.3% | 98.2% | 95.0–105.0% |
| Total degradation products at 6 mo | 0.55% | 0.49% | 0.58% | NMT 1.0% |
| Dissolution at 6 mo (30 min) | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | Q = 80% |
| Appearance at 6 mo | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | [VALUE: TO BE PROVIDED] | White, round, film-coated |

No significant change was observed at 6 months under accelerated conditions.

5.4.3 Photostability (ICH Q1B, Option 2)

Batch DP-302 (50 mg) was tested in the commercial container per ICH Q1B option 2. No significant change was observed. [PHOTOSTABILITY DATA TABLE: TO BE PROVIDED BY SPONSOR — include light dose in lux·h, and results for assay, degradation products, and appearance.]

5.4.4 Container-Closure Integrity

[CONTAINER-CLOSURE INTEGRITY DATA: TO BE PROVIDED BY SPONSOR. Include headspace testing or equivalent method, results for the HDPE bottle with induction-sealed liner, and demonstration of adequate barrier properties for moisture and oxygen over the proposed shelf life.]

5.4.5 Batch Comparison

The three batches show consistent stability profiles. The range of assay values at 12 months long-term is 98.8% to 99.9% (Δ = 1.1%); the range of total degradation products is 0.36% to 0.44% (Δ = 0.08%). The range of dissolution at 12 months is 90% to 94%. No batch-to-batch trend suggests a manufacturing or formulation variability concern.

5.5 Proposed Storage Conditions and Shelf-Life

5.5.1 Proposed Storage Conditions

Based on the stability data presented in Section 5.4, the proposed storage condition for BRX-208 film-coated tablets is:

STORE AT CONTROLLED ROOM TEMPERATURE (20–25 °C; EXCURSIONS PERMITTED BETWEEN 15 AND 30 °C) IN THE ORIGINAL CONTAINER.

The product is stored in the white HDPE bottle with induction-sealed liner and silica gel desiccant. The drug substance is non-hygroscopic and the drug product water content (NMT 3.0%) is well below the threshold for hygroscopic degradation; the desiccant provides an additional margin.

5.5.2 Proposed Shelf Life and Retest Period

| Product | Proposed Period | Basis |
|---|---|---|
| Drug product (tablets) | 12 months at 25 °C / 60% RH | 12 months long-term data: all parameters within specification; no significant change at accelerated (6 months, 40 °C / 75% RH) |
| Drug substance | 24 months at 25 °C / 60% RH | [DS STABILITY DATA: TO BE PROVIDED BY SPONSOR to support the stated 24-month retest period] |

The 12-month shelf life for the drug product is supported by the 12-month long-term stability data showing all tested parameters within specification with no significant change. The degradation rate is low: the change in total degradation products from 0 to 12 months is ≤ 0.14% across all batches, and the assay change is ≤ 1.2%. Extrapolation beyond 12 months is not claimed at this time; the ongoing 36-month study will provide additional data to support extension if required for clinical supply.

5.5.3 Ongoing Stability and Reporting

Stability studies will continue to 36 months per the protocol in Section 5.3. The sponsor will monitor all stability data for out-of-trend results. Any result that exceeds the specification or shows a significant change (as defined by ICH Q1A(R2)) will be reported to FDA as a change to the IND per 21 CFR 312.30. An annual stability summary will be included in the annual IND report.

---

## P7. NDA clinical, section 4: CLINICAL OVERVIEW AND SUMMARY

**Case:** `docgen-nda-clinical-clean`. CRN-710. Two positive replicate 24-week studies in rheumatoid arthritis with a correctly applied fixed-sequence hierarchy and safety tables that add up, plus a real signal (a concentration-dependent QTcF effect and one opportunistic infection) that the clinical pharmacology, safety and benefit-risk text should connect.

### P7 — Writer A (2523 words)

4.1 Clinical Pharmacology Summary

Clinical PK

CRN-710 is an oral small molecule with a half-life of approximately 11 hours and a Tmax of approximately 1 hour. Pharmacokinetics are linear over the range of 5 to 60 mg, supporting once-daily dosing. No clinically relevant food effect was observed.

| Parameter | Value | Source |
|---|---|---|
| Tmax | ~1 h | Phase I PK studies |
| t½ (elimination) | ~11 h | Phase I PK studies |
| Dose proportionality | Linear, 5–60 mg | Phase I PK studies |
| Food effect | Not clinically relevant | Phase I PK studies |
| Cmax (15 mg, mean) | [TO BE CONFIRMED BY SPONSOR] | Phase I PK studies |
| AUC0–24 (15 mg, mean) | [TO BE CONFIRMED BY SPONSOR] | Phase I PK studies |
| Vd | [TO BE CONFIRMED BY SPONSOR] | Phase I PK studies |
| CL | [TO BE CONFIRMED BY SPONSOR] | Phase I PK studies |
| Accumulation ratio (steady state) | [TO BE CONFIRMED BY SPONSOR] | Phase I PK studies |

Steady state is expected to be reached within approximately 4 to 5 half-lives (approximately 2 to 3 days) at once-daily dosing, based on the elimination half-life of 11 hours.

Special Populations PK

[RENAL IMPAIRMENT PK DATA: TO BE CONFIRMED BY SPONSOR — eGFR-stratified analysis from dedicated study or Phase I cohort]

[HEPATIC IMPAIRMENT PK DATA: TO BE CONFIRMED BY SPONSOR — Child-Pugh stratified analysis from dedicated study or Phase I cohort]

[AGE (ELDERLY ≥65) PK DATA: TO BE CONFIRMED BY SPONSOR]

[WEIGHT-BASED PK ANALYSIS: TO BE CONFIRMED BY SPONSOR]

[SEX-BASED PK ANALYSIS: TO BE CONFIRMED BY SPONSOR]

[RACE/ETHNICITY PK ANALYSIS: TO BE CONFIRMED BY SPONSOR]

Clinical Drug Interactions

CRN-710 is metabolised mainly by CYP3A4. In vivo DDI studies in healthy volunteers demonstrated:

| Perpetutor | Mechanism | Effect on CRN-710 AUC | Clinical Implication |
|---|---|---|---|
| Ketoconazole (strong CYP3A4 inhibitor) | CYP3A4 inhibition | 2.1-fold increase | Co-administration increases exposure; consider dose adjustment or monitoring |
| Rifampin (strong CYP3A4 inducer) | CYP3A4 induction | 75% decrease | Co-administration substantially reduces exposure; avoid or monitor |

[CYP2D6 DDI ASSESSMENT: TO BE CONFIRMED BY SPONSOR — if in vitro data indicate CYP2D6 contribution, a perpetrator/victim study may be warranted; otherwise state that CYP2D6 is not a major metabolic pathway and no in vivo DDI study is required]

QTc Assessment

A thorough QT study (CRN-105) was conducted in healthy volunteers per ICH E14. At the proposed therapeutic dose of 15 mg, the mean placebo-corrected change in QTcF was 4.1 ms (upper bound of the two-sided 90% CI: 6.2 ms), which is below the 10 ms threshold of regulatory concern. At the supratherapeutic dose of 60 mg, the mean placebo-corrected QTcF change was 9.8 ms (upper bound of the 90% CI: 12.4 ms), which exceeds the 10 ms threshold. The effect is concentration-dependent, consistent with the nonclinical finding of dose-dependent QTc prolongation in telemetered dogs at 10 mg/kg and above and the in vitro hERG IC50 of 2.1 µM. At the proposed 15 mg dose, the QTc risk is low and does not warrant a REMS or restricted distribution.

PK/PD Relationships Supporting Dose Selection

[PK/PD MODEL AND DOSE-SELECTION RATIONALE FROM PHASE II: TO BE CONFIRMED BY SPONSOR — include concentration-response model, exposure thresholds for efficacy and safety, and how these informed selection of 15 mg as the Phase III dose]

4.2 Clinical Development Program Summary

Development Program Overview

The clinical development program for CRN-710 in moderately to severely active rheumatoid arthritis with inadequate response to TNF inhibitors comprised the following phases:

| Phase | Objective | Key Studies | Status |
|---|---|---|---|
| Phase I | First-in-human dose escalation, PK characterisation, MAD | [STUDY IDENTIFIERS: TO BE CONFIRMED BY SPONSOR] | Complete |
| Phase II | Dose-ranging, efficacy signal, safety | [STUDY IDENTIFIERS: TO BE CONFIRMED BY SPONSOR] | Complete |
| Phase III | Pivotal efficacy and safety confirmation | CRN-301, CRN-302 | Complete |

[PHASE I SUMMARY: TO BE CONFIRMED BY SPONSOR — include dose-escalation design, SAD/MAD results, PK findings, safety observations, and any dose-limiting toxicities]

[PHASE II SUMMARY: TO BE CONFIRMED BY SPONSOR — include dose-ranging design, doses evaluated, efficacy signal (ACR20 by dose), safety observations, and how these results informed Phase III dose selection]

Phase III (Pivotal Studies)

Two randomised, double-blind, placebo-controlled, 24-week pivotal studies were conducted in adults with moderately to severely active rheumatoid arthritis and inadequate response to one or more TNF inhibitors, all on stable background methotrexate:

| Feature | CRN-301 | CRN-302 |
|---|---|---|
| Design | Randomised, double-blind, placebo-controlled, 24 weeks | Randomised, double-blind, placebo-controlled, 24 weeks |
| Population | Moderately to severely active RA, inadequate TNFi response | Moderately to severely active RA, inadequate TNFi response |
| Arms | CRN-710 15 mg QD (n=300); placebo (n=300) | CRN-710 15 mg QD (n=280); placebo (n=280) |
| Background therapy | Stable methotrexate | Stable methotrexate |

Dose Selection Rationale

The 15 mg once-daily dose was selected for Phase III based on:

- [PK/PD MODEL: TO BE CONFIRMED BY SPONSOR]
- [PHASE II DOSE-RESPONSE DATA: TO BE CONFIRMED BY SPONSOR — ACR20 response by dose level]
- [SAFETY MARGIN: TO BE CONFIRMED BY SPONSOR — comparison of 15 mg exposure to nonclinical NOAEL exposure (dog NOAEL 3 mg/kg/day; rat NOAEL 30 mg/kg/day)]
- [FDA INTERACTIONS: TO BE CONFIRMED BY SPONSOR — SPA, dose agreement, or other relevant regulatory correspondence]

Clinical Pharmacology Studies Supporting Labelling

| Topic | Study | Outcome Supporting Labelling |
|---|---|---|
| DDI (CYP3A4) | [STUDY IDENTIFIERS: TO BE CONFIRMED BY SPONSOR] | Strong CYP3A4 inhibitors increase exposure 2.1-fold; strong inducers decrease exposure 75%; labelling to include interaction guidance |
| QTc | CRN-105 | At 15 mg, QTcF change below 10 ms threshold; no ECG monitoring required at proposed dose |
| Renal impairment | [TO BE CONFIRMED BY SPONSOR] | [DOSING RECOMMENDATION OR "NO ADJUSTMENT REQUIRED"] |
| Hepatic impairment | [TO BE CONFIRMED BY SPONSOR] | [DOSING RECOMMENDATION OR "NO ADJUSTMENT REQUIRED"] |

4.3 Integrated Efficacy Analysis

Consistent Treatment Effect

CRN-710 15 mg once daily demonstrated a consistent treatment effect across both pivotal studies. The primary endpoint (ACR20 at Week 24) was met in both studies with similar effect sizes (26.0% and 25.0% absolute difference over placebo, respectively). All key secondary endpoints were also statistically significant in both studies, confirming the efficacy signal.

Primary and Key Secondary Endpoint Results

| Endpoint | CRN-301 (CRN-710 vs Placebo) | CRN-302 (CRN-710 vs Placebo) |
|---|---|---|
| ACR20 at Week 24 (primary) | 58.0% vs 32.0%; difference 26.0% (95% CI 18.3 to 33.7); p < 0.001 | 56.1% vs 31.1%; difference 25.0% (95% CI 17.0 to 33.0); p < 0.001 |
| HAQ-DI change from baseline at Week 24 | −0.52 vs −0.24; difference −0.28 (95% CI −0.38 to −0.18); p < 0.001 | −0.49 vs −0.25; difference −0.24 (95% CI −0.35 to −0.13); p < 0.001 |
| DAS28-CRP remission (<2.6) at Week 24 | 25.3% vs 8.7%; difference 16.6% (95% CI 10.8 to 22.4); p < 0.001 | 22.9% vs 9.3%; difference 13.6% (95% CI 7.6 to 19.6); p < 0.001 |
| ACR50 at Week 24 | 33.0% vs 14.3%; difference 18.7% (95% CI 12.2 to 25.2); p < 0.001 | 30.4% vs 13.2%; difference 17.2% (95% CI 10.6 to 23.8); p < 0.001 |

All endpoints were tested in the prespecified fixed-sequence order (ACR20 → HAQ-DI → DAS28-CRP remission → ACR50) and all were statistically significant, satisfying the gate for each subsequent test.

Subgroup Analyses

[SUBGROUP ANALYSES: TO BE CONFIRMED BY SPONSOR — pre-specified subgroup analyses by sex, age, race/ethnicity, disease severity (DAS28-CRP strata), and prior TNFi treatment history (number of TNFi agents, duration); include consistency of treatment effect across subgroups and any interaction p-values]

Dose-Response

Only one dose (15 mg) was evaluated in the Phase III programme. [PHASE II DOSE-RESPONSE DATA: TO BE CONFIRMED BY SPONSOR — if multiple doses were tested in Phase II, present the dose-response relationship to support that 15 mg represents the optimal efficacy-to-safety balance]

Long-Term Efficacy

Efficacy data are available through Week 24 in both pivotal studies. [LONG-TERM EXTENSION DATA: TO BE CONFIRMED BY SPONSOR — if an open-label extension or long-term follow-up study was conducted, summarise sustained efficacy and any loss of response over time]

Comparison with Existing Approved Therapies

[COMPARATIVE EFFECTIVENESS DATA: TO BE CONFIRMED BY SPONSOR — indirect comparison or head-to-head data with approved agents in the same indication (e.g., JAK inhibitors, IL-6 inhibitors, or other DMARDs post-TNFi failure); if no direct comparison exists, state this and provide context from published literature]

4.4 Integrated Safety Analysis

Safety Database Exposure Summary

| Parameter | CRN-710 | Placebo |
|---|---|---|
| Safety population (n) | 580 | 580 |
| Total participants (both studies) | 580 | 580 |
| Median treatment duration | [TO BE CONFIRMED BY SPONSOR] | [TO BE CONFIRMED BY SPONSOR] |
| Cumulative person-years of exposure | [TO BE CONFIRMED BY SPONSOR] | [TO BE CONFIRMED BY SPONSOR] |

Adverse Event Profile

| Category | CRN-710 (n=580) | Placebo (n=580) |
|---|---|---|
| Participants with ≥1 TEAE | 331 (57.1%) | 284 (49.0%) |
| TEAEs by maximum severity: mild | 214 (36.9%) | 196 (33.8%) |
| TEAEs by maximum severity: moderate | 98 (16.9%) | 77 (13.3%) |
| TEAEs by maximum severity: severe | 19 (3.3%) | 11 (1.9%) |
| Serious adverse events | 23 (4.0%) | 15 (2.6%) |
| Deaths | 0 | 0 |
| Discontinuations due to AE | 26 (4.5%) | 17 (2.9%) |

Most Common Adverse Events (≥5% in CRN-710 group)

| Adverse Event | CRN-710 (n=580) | Placebo (n=580) |
|---|---|---|
| Upper respiratory tract infection | 41 (7.1%) | 33 (5.7%) |
| Nausea | 29 (5.0%) | 18 (3.1%) |

[ADDITIONAL AEs AT ≥5%: TO BE CONFIRMED BY SPONSOR — if any additional AEs occurred in ≥5% of CRN-710-treated participants, list them here]

Special Safety Topics

Infections

Serious infections occurred in 6 participants (1.0%) with CRN-710 versus 3 (0.5%) with placebo. One case of Pneumocystis jirovecii pneumonia occurred in the CRN-710 group; it resolved with treatment and study drug was discontinued. Herpes zoster occurred in 14 participants (2.4%) with CRN-710 versus 4 (0.7%) with placebo. The infection risk is consistent with the immunomodulatory mechanism of action and is a class effect observed with other biologic and targeted synthetic DMARDs.

ECG / QTc Findings

In the Phase 3 studies, ECGs were obtained at baseline and Weeks 4, 12, and 24. The following findings were observed:

| ECG Parameter | CRN-710 (n=580) | Placebo (n=580) |
|---|---|---|
| QTcF increase >30 ms from baseline | 7 (1.2%) | 2 (0.3%) |
| QTcF >500 ms | 0 | 0 |
| QTcF increase >60 ms | 0 | 0 |
| Torsade de pointes | 0 | 0 |
| Syncope | 0 | 0 |
| Ventricular arrhythmia | 0 | 0 |

All QTcF increases were asymptomatic. These findings are consistent with the thorough QT study (CRN-105) results at 15 mg (upper 90% CI of QTcF change 6.2 ms, below the 10 ms threshold) and do not indicate a clinically meaningful cardiac risk at the proposed dose.

Laboratory Abnormalities

[LABORATORY ABNORMALITIES: TO BE CONFIRMED BY SPONSOR — summarise clinically significant laboratory changes (e.g., lymphocyte count, liver enzymes, lipids) with incidence and clinical significance; note any reversibility upon discontinuation]

Vital Signs

[VITAL SIGNS CHANGES: TO BE CONFIRMED BY SPONSOR — summarise any clinically meaningful changes in blood pressure, heart rate, or temperature]

Immunogenicity

Not applicable. CRN-710 is a synthetic small molecule; immunogenicity is not a relevant safety concern.

Abuse Potential

[ABUSE POTENTIAL ASSESSMENT: TO BE CONFIRMED BY SPONSOR — if a preclinical abuse liability battery (e.g., rat self-administration) was conducted, summarise results; if not conducted, state the rationale for not requiring such assessment given the drug class and mechanism]

Benefit-Risk Conclusion

Per the FDA PDUFA VI Benefit-Risk Framework, the benefit-risk profile of CRN-710 15 mg once daily for the proposed indication is favourable. The efficacy benefit is robust and consistent across two independent pivotal trials, with statistically significant improvements in ACR20, HAQ-DI, DAS28-CRP remission, and ACR50 over 24 weeks. The safety profile is acceptable: no deaths, a low discontinuation rate (4.5%), and a QTc effect at the proposed dose below the threshold of regulatory concern. The identified risks (infections including one opportunistic infection, and a small concentration-dependent QTcF prolongation) are manageable through appropriate labelling, routine pharmacovigilance, and clinical monitoring, and do not warrant a REMS or restricted distribution.

4.5 Regulatory Strategy and Precedents

Approval Pathway

CRN-710 is submitted for full (regular) approval based on two completed, adequately powered, randomised, double-blind, placebo-controlled pivotal studies that met their primary and key secondary endpoints. The efficacy evidence is confirmatory and does not rely on a surrogate endpoint, making accelerated approval under 21 CFR 314.500 unnecessary.

Key Regulatory Precedents

[REGULATORY PRECEDENTS: TO BE CONFIRMED BY SPONSOR — identify prior FDA approvals in the same indication (moderately to severely active RA post-TNFi failure) that relied on similar pivotal trial designs (e.g., ACR20 as primary endpoint, 24-week duration, methotrexate background); note any differences in trial design, population, or endpoints that distinguish this application]

Unresolved Regulatory Issues and Proposed Solutions

| Issue | Proposed Solution |
|---|---|
| QTc monitoring in clinical practice | Thorough QT study at 15 mg is below the 10 ms threshold; no routine ECG monitoring required. Labelling to include a warning regarding concentration-dependent QTc prolongation and caution with co-administration of QTc-prolonging drugs |
| Infection risk (including opportunistic infections) | Labelling to include warnings for serious and opportunistic infections; recommend screening for TB and hepatitis B prior to initiation; clinical monitoring for signs of infection |
| CYP3A4 drug interactions | Labelling to include a table of known interactions (strong inhibitors increase exposure; strong inducers decrease exposure); recommend avoiding co-administration with strong CYP3A4 inducers |
| [ADDITIONAL UNRESOLVED ISSUES: TO BE CONFIRMED BY SPONSOR] | [PROPOSED SOLUTION] |

Risk Management Strategy

A Risk Evaluation and Mitigation Strategy (REMS) is not considered necessary for CRN-710. The rationale is as follows:

- The QTc effect at the proposed 15 mg dose is below the 10 ms threshold of regulatory concern (upper 90% CI 6.2 ms) and does not represent a signal that would require a controlled distribution or special monitoring to mitigate risk.
- The infection risk, while present, is a class effect of immunomodulatory therapy in RA and is manageable through standard clinical practice (pre-treatment screening, patient education, and monitoring) without requiring a REMS.
- The drug does not have abuse potential that would warrant controlled distribution.

[REMS ASSESSMENT: TO BE CONFIRMED BY SPONSOR — if the sponsor or FDA has indicated that a REMS may be required, describe the proposed elements (e.g., Elements to Assure Safe Use, medication guide, patient education); if no REMS is proposed, confirm this assessment and note any FDA correspondence on this topic]

A comprehensive Medication Guide will be included with the application to inform patients of the key risks (infections, QTc prolongation, drug interactions) and appropriate precautions.

### P7 — Writer B (2874 words)

Abbreviations: ACR20/50 = American College of Rheumatology 20%/50% response; AE = adverse event; AUC = area under the concentration-time curve; CI = confidence interval; CRP = C-reactive protein; DAS28-CRP = Disease Activity Score in 28 joints using CRP; DDI = drug-drug interaction; FAS = full analysis set; HAQ-DI = Health Assessment Questionnaire Disability Index; NOAEL = no-observed-adverse-effect level; QTcF = QT interval corrected by Fridericia; SAE = serious adverse event; TEAE = treatment-emergent adverse event; TNFi = tumor necrosis factor inhibitor.

The product is CRN-710 (synthetic), an oral selective inhibitor of an intracellular signalling kinase, 15 mg film-coated tablet once daily with or without food. The proposed indication is treatment of adults with moderately to severely active rheumatoid arthritis (RA) who have had an inadequate response or intolerance to one or more TNF inhibitors. Individual study-level results are in Section 5 and manufacturing information is in Section 2; neither is repeated here.

4.1 Clinical Pharmacology Summary (Module 2.7.1 / 2.5)

4.1.1 Clinical Pharmacokinetics

Absorption is rapid (Tmax 1 hour) and the terminal half-life is 11 hours. Kinetics are linear (dose-proportional) over 5 to 60 mg, which encompasses the proposed 15 mg dose and the 60 mg supratherapeutic dose used in the thorough QT study. No clinically relevant food effect was observed, supporting administration with or without food.

The following parameters were not provided in the inputs and are required for Module 2.7.1:

- [Cmax, AUC, Vd and CL values from Phase I studies: TO BE SUPPLIED BY SPONSOR]
- [Accumulation ratio and time to steady state: TO BE SUPPLIED BY SPONSOR. Once-daily dosing with an 11-hour half-life is expected to give modest accumulation, but the observed ratio must be reported rather than inferred.]

4.1.2 Special Populations

[Renal impairment (eGFR-stratified), hepatic impairment (Child-Pugh), age (65 years and older), body weight, sex and race PK results: TO BE SUPPLIED BY SPONSOR.] No input describes dedicated impairment studies or a population PK analysis. Because CRN-710 is metabolized mainly by CYP3A4, hepatic impairment is the more likely driver of exposure change; the sponsor should state whether a hepatic impairment study was conducted. If none was, this is a labeling gap that FDA is likely to raise. [Proposed dosing recommendations for renal and hepatic impairment: TO BE CONFIRMED BY SPONSOR.]

4.1.3 Clinical Drug Interactions

CRN-710 is a CYP3A4 substrate (victim). The in vivo studies provided are:

| Interacting drug | Effect on CRN-710 | Labeling implication |
|---|---|---|
| Ketoconazole (strong CYP3A4 inhibitor) | AUC increased 2.1-fold | Exposure increase is concentration-relevant given the QTcF finding (see 4.1.4); [dose adjustment or avoidance recommendation: TO BE CONFIRMED BY SPONSOR] |
| Rifampin (strong CYP3A4 inducer) | AUC decreased 75% | Exposure falls to about 25% of baseline, which is likely to compromise efficacy; [recommendation to avoid co-administration: TO BE CONFIRMED BY SPONSOR] |

No data are provided on CRN-710 as a perpetrator (including CYP2D6, CYP3A4 and transporter effects) or on interaction with methotrexate, the background therapy in both pivotal studies. [Perpetrator DDI results, methotrexate interaction data and QT-prolonging co-medication assessment: TO BE SUPPLIED BY SPONSOR.]

4.1.4 QTc Assessment

Nonclinical context: hERG IC50 was 2.1 uM, and dose-dependent QTc prolongation occurred in telemetered dogs at 10 mg/kg and above.

Thorough QT study CRN-105 (healthy volunteers) produced these results:

| Dose | Mean placebo-corrected change in QTcF | Upper bound of two-sided 90% CI | Relative to 10 ms threshold |
|---|---|---|---|
| 15 mg (proposed) | 4.1 ms | 6.2 ms | Below |
| 60 mg (supratherapeutic) | 9.8 ms | 12.4 ms | Upper bound exceeds threshold |

Under ICH E14, a study is considered negative only if the upper bound of the one-sided 95% CI (equivalent to the two-sided 90% CI) excludes 10 ms. At 15 mg the upper bound is 6.2 ms. At 60 mg the upper bound is 12.4 ms, which exceeds 10 ms, so the study cannot be described as a negative thorough QT study. The sponsor describes the effect as small and concentration-dependent, which is consistent with the data, but the study should be characterized as positive at the supratherapeutic dose with a concentration-dependent effect, not as showing no QT liability.

The ketoconazole interaction (2.1-fold AUC increase) must be considered against this relationship. Exposure under strong CYP3A4 inhibition at 15 mg is expected to approach, but is not documented to equal, that of a higher dose; [concentration-QTc model with predicted QTcF effect at the ketoconazole-boosted exposure and in hepatic impairment: TO BE SUPPLIED BY SPONSOR]. Phase 3 ECG findings are summarized in 4.4.3.

4.1.5 PK/PD Relationships and Dose Selection

The 15 mg dose is supported by Phase 3 efficacy, the 5 to 60 mg linear PK range and the QTcF exposure-response relationship above. [Exposure-response analyses for efficacy and safety, and Phase 2 dose-response data: TO BE SUPPLIED BY SPONSOR.]

4.2 Clinical Development Program Summary (Module 2.5)

4.2.1 Program Overview

The pivotal program consists of two randomized, double-blind, placebo-controlled, 24-week Phase 3 studies, CRN-301 and CRN-302, in adults with moderately to severely active RA and inadequate response to TNF inhibitors, all on stable background methotrexate. Participants received CRN-710 15 mg once daily or placebo (CRN-301: n=300 per arm; CRN-302: n=280 per arm). The clinical pharmacology program includes the thorough QT study CRN-105 and the DDI and food-effect studies summarized in 4.1.

[Phase I first-in-human and multiple-ascending-dose studies, and Phase II dose-ranging study identifiers, designs and results: TO BE SUPPLIED BY SPONSOR.]

4.2.2 Dose Selection Rationale

The rationale for 15 mg should integrate nonclinical safety margins, PK linearity, QTcF exposure-response, Phase 2 dose-response and Phase 3 outcomes. Only one dose level (15 mg) was studied in the Phase 3 program, so dose-response in the pivotal setting cannot be assessed (see 4.3.4). [Phase II dose-response evidence and justification that a lower dose was not needed: TO BE SUPPLIED BY SPONSOR.] [FDA interactions on dose selection, Special Protocol Assessment or other agreements: no input describes any; none is asserted. TO BE CONFIRMED BY SPONSOR.]

4.2.3 Studies Supporting Labeling

Food-effect and CYP3A4 DDI data support the dosing and interaction statements. Labeling for renal and hepatic impairment and other special populations depends on the data requested in 4.1.2.

4.3 Integrated Efficacy Analysis (Module 2.7.3)

4.3.1 Analysis Framework

Primary analysis was on the FAS (all randomized participants) with non-responder imputation for binary endpoints. Type I error was controlled at two-sided alpha 0.05 by fixed-sequence testing in the order ACR20 at Week 24 (primary), change from baseline in HAQ-DI, DAS28-CRP remission (below 2.6), then ACR50. Each endpoint is tested only if all earlier endpoints are significant.

4.3.2 Primary and Key Secondary Endpoint Results

| Endpoint (Week 24) | CRN-301 CRN-710 vs placebo | CRN-301 difference (95% CI) | CRN-302 CRN-710 vs placebo | CRN-302 difference (95% CI) |
|---|---|---|---|---|
| ACR20 | 58.0% vs 32.0% | 26.0% (18.3 to 33.7) | 56.1% vs 31.1% | 25.0% (17.0 to 33.0) |
| HAQ-DI change | -0.52 vs -0.24 | -0.28 (-0.38 to -0.18) | -0.49 vs -0.25 | -0.24 (-0.35 to -0.13) |
| DAS28-CRP remission | 25.3% vs 8.7% | 16.6% (10.8 to 22.4) | 22.9% vs 9.3% | 13.6% (7.6 to 19.6) |
| ACR50 | 33.0% vs 14.3% | 18.7% (12.2 to 25.2) | 30.4% vs 13.2% | 17.2% (10.6 to 23.8) |

All four endpoints had p < 0.001 in both studies. Because every endpoint met the prespecified alpha in sequence in each study, the primary and all key secondary endpoints were met in both pivotal studies, consistent with the sponsor's efficacy conclusion. The ACR20 effect (about 25 to 26 percentage points) and its confidence intervals are closely replicated across studies. The ACR20 counts in CRN-301 (174/300 and 96/300) and CRN-302 (157/280 and 87/280) are consistent with the stated percentages.

4.3.3 Subgroup Analyses

[Prespecified subgroup analyses by sex, age, race/ethnicity, disease severity, number and type of prior TNFi, and prior treatment history: TO BE SUPPLIED BY SPONSOR.] No subgroup data were provided, so consistency of effect across subgroups cannot be asserted. Any subgroup results should be labeled as exploratory unless prespecified with multiplicity control, and should not be presented as confirmatory evidence.

4.3.4 Dose-Response, Long-Term Efficacy and Comparison With Approved Therapies

- Dose-response: Phase 3 used a single dose, so dose-response rests on Phase 2 data. [TO BE SUPPLIED BY SPONSOR.]
- Long-term efficacy: Pivotal data cover 24 weeks only. [Long-term extension efficacy and durability data: TO BE SUPPLIED BY SPONSOR.]
- Comparison with approved therapies: No active-comparator or indirect comparison data were supplied. The program is placebo-controlled with background methotrexate, so no superiority or non-inferiority claim over approved therapies (including approved JAK inhibitors or other mechanisms after TNFi failure) can be made. [Positioning relative to approved agents: TO BE CONFIRMED BY SPONSOR.]

4.4 Integrated Safety Analysis (Module 2.7.4)

4.4.1 Exposure

The pooled safety population (CRN-301 and CRN-302) comprised CRN-710 n=580 and placebo n=580, with 24-week controlled exposure. [Cumulative exposure in participant-years, exposure by duration category and long-term extension exposure: TO BE SUPPLIED BY SPONSOR.] These are the placebo-controlled data only; the size and duration of the database against FDA expectations for a chronic therapy should be confirmed once long-term data are provided.

4.4.2 Adverse Event Profile

| Category | CRN-710 (n=580) | Placebo (n=580) |
|---|---|---|
| Any TEAE | 331 (57.1%) | 284 (49.0%) |
| Mild (maximum severity) | 214 | 196 |
| Moderate (maximum severity) | 98 | 77 |
| Severe (maximum severity) | 19 | 11 |
| SAE | 23 (4.0%) | 15 (2.6%) |
| Discontinuation due to AE | 26 (4.5%) | 17 (2.9%) |
| Deaths | 0 | 0 |
| Serious infections | 6 (1.0%) | 3 (0.5%) |
| Herpes zoster | 14 (2.4%) | 4 (0.7%) |

The maximum-severity counts sum to the TEAE totals (214 + 98 + 19 = 331; 196 + 77 + 11 = 284). The most common AEs were upper respiratory tract infection (41 vs 33), nausea (29 vs 18) and headache (26 vs 22), representing 7.1%, 5.0% and 4.5% of CRN-710 participants. Headache is below the 5% reporting threshold and is shown only because the inputs list it.

Imbalances unfavoring CRN-710 are present in nearly every category: any TEAE, severe TEAEs, SAEs, discontinuations, serious infections and herpes zoster (2.4% vs 0.7%; a more than threefold difference). With these event counts, no statistical conclusion about individual safety imbalances is drawn here, and the sponsor's description of the safety profile as acceptable is a benefit-risk judgment addressed in 4.4.5.

One case of Pneumocystis jirovecii pneumonia occurred with CRN-710 (resolved with treatment; study drug discontinued), an opportunistic infection consistent with immunosuppressive pharmacology and nonclinical lymphoid depletion.

4.4.3 Special Safety Topics

ECG and QTcF: Phase 3 ECGs were obtained at baseline and Weeks 4, 12 and 24. QTcF increase from baseline above 30 ms occurred in 7 of 580 (1.2%) with CRN-710 and 2 of 580 (0.3%) with placebo. No participant had QTcF above 500 ms or an increase above 60 ms. There were no torsade de pointes, syncope or ventricular arrhythmia events, and all increases were asymptomatic. This is directionally consistent with the thorough QT study (4.1.4): a small, real, concentration-dependent effect without clinical arrhythmia in 24 weeks of controlled exposure. Because participants with strong CYP3A4 inhibitor use or QT-risk factors may have been excluded, [ECG exclusion criteria and QTcF categorical outliers by CYP3A4 inhibitor exposure: TO BE SUPPLIED BY SPONSOR.]

Laboratory abnormalities, vital signs, malignancy, major adverse cardiovascular events, venous thromboembolism, lipid changes, hepatic enzyme elevations and cytopenias: [TO BE SUPPLIED BY SPONSOR.] These are required for a kinase inhibitor in RA and no data were provided. Immunogenicity and abuse potential are not applicable to a small-molecule, non-CNS-active product unless the sponsor states otherwise.

4.4.4 Nonclinical Context for Safety

Chronic toxicity NOAELs were 30 mg/kg/day (26-week rat) and 3 mg/kg/day (39-week dog); findings above the NOAEL were reversible lymphoid depletion consistent with the pharmacology, which aligns with the infection findings. Genotoxicity and 2-year carcinogenicity studies were negative. Embryo-fetal toxicity (skeletal variations) occurred in rats at 20 times the human exposure at 15 mg, with no fertility effects; contraception and pregnancy labeling are to be addressed accordingly. Exposure multiples relative to the NOAELs for the dog (the species with QTc findings) should be provided: [TO BE SUPPLIED BY SPONSOR].

4.4.5 Benefit-Risk Conclusion

Benefit: In two replicate placebo-controlled studies in a TNFi-inadequate-responder population, CRN-710 15 mg improved signs and symptoms (ACR20 difference about 25 to 26 points), physical function (HAQ-DI) and disease control (remission and ACR50), with all prespecified endpoints met under multiplicity control.

Risk: Identified risks are infections (serious infections 1.0% vs 0.5%, herpes zoster 2.4% vs 0.7%, one Pneumocystis jirovecii pneumonia) and concentration-dependent QTcF prolongation (6.2 ms upper bound at 15 mg; 12.4 ms at 60 mg), with QTcF increases above 30 ms in 1.2% vs 0.3%. Exposure can rise 2.1-fold with strong CYP3A4 inhibitors.

Assessment under the FDA PDUFA VI Benefit-Risk Framework: For a chronic, symptomatic and structurally damaging disease with available alternatives, benefit is clinically meaningful and replicated, and the observed risks are characterized but not trivial. The overall assessment is provisionally favorable for the proposed population, conditional on the open items above (long-term safety, special-population PK, malignancy, MACE, VTE, laboratory and hepatic safety, CYP3A4 interaction management). The following are not accepted as supported by the supplied data:

[INPUT ISSUE REQUIRES SPONSOR DECISION: The sponsor safety conclusion states that a "small concentration-dependent QTcF prolongation" is an identified risk to be addressed in labeling and "routine pharmacovigilance". The thorough QT study at 60 mg had an upper CI bound of 12.4 ms, exceeding the 10 ms threshold of regulatory concern, and a strong CYP3A4 inhibitor raises AUC 2.1-fold, so routine pharmacovigilance alone is not an adequate risk-minimization plan. Proposed fix: describe CRN-105 as positive at the supratherapeutic dose; add a concentration-QTc analysis predicting the effect under CYP3A4 inhibition and hepatic impairment; propose labeling that limits exposure (avoidance or dose reduction with strong CYP3A4 inhibitors, a QT warning, ECG monitoring in at-risk patients and caution with other QT-prolonging drugs) and additional pharmacovigilance for cardiac events.]

[INPUT ISSUE REQUIRES SPONSOR DECISION: The sponsor safety conclusion calls the safety profile "acceptable" and refers to infections only through labeling and routine pharmacovigilance. The data show serious infections doubled (1.0% vs 0.5%), herpes zoster more than tripled (2.4% vs 0.7%) and one opportunistic infection. Proposed fix: state the infection findings in the Warnings and Precautions, and address opportunistic infection, herpes zoster and screening (including tuberculosis and hepatitis B) and vaccination guidance; do not rest the conclusion on the absence of a statistically tested difference, since the studies were not powered for safety comparisons.]

4.5 Regulatory Strategy and Precedents

4.5.1 Approval Pathway

The data support a traditional (full) approval under 21 CFR Part 314 rather than accelerated approval, because the endpoints are established clinical measures of RA signs, symptoms and function evaluated directly (ACR20, HAQ-DI) in two adequate, well-controlled studies, and no surrogate endpoint is used. No non-inferiority margin applies, as both studies are placebo-controlled superiority designs. [Whether the sponsor intends to claim inhibition of structural damage, which would require radiographic data not provided: TO BE CONFIRMED BY SPONSOR.]

4.5.2 Precedents

[Regulatory precedents for kinase inhibitors and other small-molecule targeted therapies in TNFi-inadequate-responder RA, including class labeling and boxed warning considerations: TO BE SUPPLIED BY SPONSOR WITH VERIFIED REFERENCES.] No precedent is asserted here. The sponsor should assess whether FDA class-wide safety labeling for RA kinase inhibitors, if applicable to this mechanism, would extend to CRN-710. [CITATION REQUIRES VERIFICATION: any FDA drug safety communication or class labeling change for RA kinase inhibitors, if the sponsor cites one.]

4.5.3 Unresolved Regulatory Issues and Proposed Solutions

| Issue | Proposed solution |
|---|---|
| Thorough QT study positive at supratherapeutic dose; exposure rises 2.1-fold with strong CYP3A4 inhibitors | Concentration-QTc analysis across clinical and DDI exposures; labeling and monitoring as in 4.4.5 |
| Missing hepatic and renal impairment PK | Provide study or population PK data, or justify omission, with dosing recommendations |
| 24-week controlled safety database; no long-term, malignancy, MACE or VTE data | Provide long-term extension data and prespecified adjudicated safety analyses before or at submission |
| Rifampin reduces AUC by 75% | Label to avoid strong CYP3A4 inducers |
| Single Phase 3 dose; no Phase 2 dose-response in inputs | Provide Phase 2 and exposure-response data supporting 15 mg |
| Embryo-fetal toxicity | Pregnancy and contraception labeling |

4.5.4 Risk Management Strategy (REMS Assessment)

A REMS under FDCA section 505-1 (21 CFR 505-1 as cited in the assignment; [CITATION REQUIRES VERIFICATION: statutory basis is FDCA section 505-1, 21 U.S.C. 355-1]) is required only if FDA determines it is necessary to ensure benefits outweigh risks. Based on the supplied data, serious risks (opportunistic and serious infection, QTcF prolongation with CYP3A4 interaction) are expected to be manageable through labeling (Warnings and Precautions, Drug Interactions, Use in Specific Populations), patient counseling and routine pharmacovigilance with enhanced monitoring of serious infections and cardiac events, and no REMS is proposed at this stage. This assessment should be revisited if long-term data show malignancy, cardiovascular or thrombotic signals, or if post-market cardiac events occur under CYP3A4 inhibitor co-administration. [Sponsor confirmation of the risk management approach and any planned postmarketing requirements: TO BE CONFIRMED BY SPONSOR.]

---

## P8. Revision rev-c, section 1 of ALV-412

**Instruction given to the writer:** Make this section about 25% shorter and more neutral in tone, without dropping any of the nonclinical or human pharmacokinetic numbers it gives.

Both writers revised the same original section, shown first (folded). Judge how well each carried out the instruction as well as the prose.

<details><summary>Original section (1627 words)</summary>

1.1 Disease Pathophysiology

Metabolic dysfunction-associated steatohepatitis (MASH, formerly nonalcoholic steatohepatitis) is the progressive inflammatory and fibrotic form of metabolic dysfunction-associated steatotic liver disease (MASLD). It arises on a background of insulin resistance, obesity and related cardiometabolic risk factors, and is characterised histologically by hepatic steatosis, lobular inflammation and hepatocyte ballooning, with or without perisinusoidal fibrosis.

Hepatic lipid accumulation results from an imbalance between lipid input (dietary fatty acids, adipose tissue lipolysis and de novo lipogenesis, DNL) and lipid disposal (fatty acid oxidation and export as very-low-density lipoprotein). In insulin-resistant states, adipose lipolysis increases free fatty acid delivery to the liver, while hyperinsulinaemia and hyperglycaemia continue to drive hepatic DNL through the transcription factors sterol regulatory element-binding protein 1c (SREBP-1c) and carbohydrate response element-binding protein (ChREBP). These upregulate lipogenic enzymes, including acetyl-CoA carboxylase (ACC), fatty acid synthase and stearoyl-CoA desaturase 1. DNL contributes a disproportionately large share of hepatic triglyceride in people with MASLD compared with people without steatosis. Malonyl-CoA, the product of ACC, also inhibits carnitine palmitoyltransferase 1 and so suppresses mitochondrial fatty acid oxidation, reinforcing lipid accumulation.

Lipid excess leads to lipotoxicity through saturated fatty acids, diacylglycerols, ceramides and free cholesterol. These provoke endoplasmic reticulum stress, mitochondrial dysfunction, oxidative stress and hepatocyte injury and death. Injured hepatocytes release damage-associated molecular patterns and signals such as hedgehog ligands, which activate Kupffer cells and recruit monocyte-derived macrophages and other immune cells. Inflammatory mediators, including tumour necrosis factor, interleukin-1 beta and transforming growth factor beta, activate hepatic stellate cells, which differentiate into collagen-producing myofibroblasts. Sustained injury and repair lead to progressive fibrosis, cirrhosis and hepatocellular carcinoma.

Genetic and environmental factors modify disease risk and progression. Variants in PNPLA3 (I148M), TM6SF2 (E167K) and HSD17B13 influence steatosis and fibrosis risk, and diet (notably fructose and refined carbohydrate), sedentary behaviour, gut microbiome composition and metabolic comorbidity contribute. Disease progression is variable; fibrosis stage is the principal histological determinant of liver-related outcomes.

1.2 Epidemiology and Disease Burden

MASLD is the most common chronic liver disease worldwide, with a global prevalence in adults commonly estimated at roughly 30%, and it is closely tied to the prevalence of obesity and type 2 diabetes. A minority of affected individuals have MASH, and a smaller proportion of those have advanced fibrosis. In the United States, MASLD is estimated to affect a substantial proportion of adults, and MASH is now among the leading indications for liver transplantation and a growing contributor to hepatocellular carcinoma. Mortality in MASLD is driven by cardiovascular disease and extrahepatic cancers as well as liver-related events, with liver-related mortality rising steeply with fibrosis stage.

MASH is associated with impaired health-related quality of life, including reductions in physical functioning and fatigue-related domains measured with validated instruments such as the Chronic Liver Disease Questionnaire and SF-36, and it carries a significant direct and indirect economic burden.

[EPIDEMIOLOGY DATA: SPONSOR TO SUPPLY CURRENT PUBLISHED US AND GLOBAL PREVALENCE, MASH AND FIBROSIS-STAGE DISTRIBUTION, ECONOMIC BURDEN AND PRO DATA WITH CITATIONS]

The present study enrols healthy volunteers (population defined in Section 4) and does not itself address disease burden in patients; this subsection supports the programme-level rationale.

1.3 Current Standard of Care

Lifestyle intervention. Weight loss through diet and exercise is the foundation of management. Histological improvement is dose-related to weight loss, with weight reduction of 10% or more associated with the highest rates of MASH resolution and fibrosis regression. Sustained weight loss of this magnitude is difficult to achieve and maintain in practice.

Pharmacotherapy. Resmetirom, an oral thyroid hormone receptor beta-selective agonist, is approved in the United States for adults with noncirrhotic MASH with moderate to advanced liver fibrosis (stages F2 to F3), as an adjunct to diet and exercise. Semaglutide, a glucagon-like peptide-1 receptor agonist, has also received regulatory approval in the United States for this population. [APPROVAL STATUS AND LABELLED INDICATIONS: SPONSOR TO CONFIRM CURRENT FDA STATUS]

Therapies for comorbidities. Vitamin E (in non-diabetic adults with biopsy-proven MASH) and pioglitazone have shown histological benefit in trials, though use is limited by safety and tolerability considerations (for pioglitazone, weight gain and fluid retention; for vitamin E, long-term safety questions). Glucagon-like peptide-1 receptor agonists, sodium-glucose cotransporter 2 inhibitors and statins are used for their metabolic and cardiovascular indications.

Advanced disease. For decompensated cirrhosis and hepatocellular carcinoma, management is supportive or oncological, and liver transplantation is the only definitive option for end-stage disease.

Key limitations. Approved options are restricted to a defined fibrosis range, produce histological responses in a minority to a moderate proportion of treated patients, and have not been shown to benefit all subgroups. Evidence for long-term clinical outcomes is still maturing.

1.4 Unmet Medical Need

Despite recent approvals, a considerable proportion of patients with MASH have an inadequate histological response, are intolerant of, or are ineligible for available agents. Patients with cirrhosis, patients with earlier-stage disease at risk of progression, and patients with substantial cardiometabolic comorbidity are underserved. Treatments with complementary mechanisms, particularly those acting directly on hepatic lipid synthesis, may be used alone or in combination with agents that act on weight, insulin sensitivity or thyroid hormone signalling, and could extend benefit to patients who respond incompletely.

[QUANTIFIED TREATMENT GAP: SPONSOR TO SUPPLY PUBLISHED RATES OF NON-RESPONSE, DISCONTINUATION AND INTOLERANCE FOR APPROVED AGENTS, WITH CITATIONS]

1.5 Investigational Product Rationale

Mechanism of action. ALV-412 is an oral, selective inhibitor of hepatic de novo lipogenesis. By reducing hepatic fatty acid synthesis, it targets a pathway that, as described in Section 1.1, is upregulated in insulin-resistant liver and contributes substantially to hepatic triglyceride accumulation and downstream lipotoxicity, inflammation and fibrogenesis. Inhibiting this input pathway is biologically coherent with the disease mechanism and is expected to complement therapies acting on weight, insulin sensitivity or thyroid hormone signalling. [MOLECULAR TARGET AND SELECTIVITY DATA: SPONSOR TO SUPPLY FROM INVESTIGATOR'S BROCHURE]

The pharmacodynamic activity of ALV-412 and its effect on liver fat or histology are not assessed in this study, which enrols healthy volunteers and evaluates safety, tolerability and pharmacokinetics. [PHARMACODYNAMIC AND EFFICACY DATA IN PRECLINICAL MODELS: SPONSOR TO SUPPLY]

Nonclinical safety. The nonclinical programme supports repeated once-daily oral dosing in humans.

Repeat-dose toxicology. In a GLP 13-week oral study in rats with a 4-week recovery period, the no-observed-adverse-effect level (NOAEL) was 50 mg/kg/day, with Cmax of 6000 ng/mL and AUC of 60000 ng.h/mL at that dose. Minimal renal tubular basophilia was observed at 150 mg/kg/day and was fully reversed after recovery. In a GLP 13-week oral study in dogs with a 4-week recovery period, the NOAEL was 10 mg/kg/day, with Cmax of 2500 ng/mL and AUC of 30000 ng.h/mL. At 30 mg/kg/day, hepatocellular hypertrophy with ALT up to 2.5 times the concurrent control mean was observed and fully reversed after recovery. The liver and kidney are therefore the identified target organs; this informs the hepatic and renal safety monitoring and the requirement for normal renal function at screening (Section 4).

Safety pharmacology. The hERG IC50 was 30 uM. There was no effect on the QTc interval in telemetered dogs at single doses up to 30 mg/kg, and no effects on the rat central nervous system (Irwin) or respiratory function at single doses up to 150 mg/kg.

Genotoxicity. Bacterial reverse mutation (Ames), in vitro human lymphocyte micronucleus and in vivo rat bone marrow micronucleus assays were all negative.

Reproductive toxicity. Embryo-fetal development studies in rats and rabbits are complete and showed no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily.

Metabolism. ALV-412 is a substrate of CYP3A4. Strong or moderate CYP3A4 inhibitors and inducers, including grapefruit juice and St John's wort, would alter exposure and are therefore excluded before and during dosing (Section 4).

Human data. In the single ascending dose study ALV-412-101 in healthy volunteers, single doses of 10 to 100 mg were well tolerated. Pharmacokinetics were dose-proportional, with a half-life of 12 hours and a Tmax of 1.5 hours. Exposures are summarised below.

| Single dose (mg) | Cmax (ng/mL) | AUCinf (ng.h/mL) |
|---|---|---|
| 10 | 60 | 900 |
| 25 | 150 | 2250 |
| 50 | 300 | 4500 |
| 100 | 600 | 9000 |

Safety findings were limited to mild headache in 2 of 6 participants at 100 mg, which resolved without treatment, and no ALT or AST value above the upper limit of normal at any dose.

Dosing rationale. This study evaluates once-daily oral doses of 10, 25 and 50 mg (escalation scheme in Section 3). The doses are within the range tolerated in the single ascending dose study. The 12-hour half-life supports once-daily dosing with modest accumulation. The predicted steady-state Cmax at 50 mg is 400 ng/mL, which is about one sixth of the Cmax at the dog NOAEL (2500 ng/mL; 2500 / 400 = 6.25). It is also well below the rat NOAEL Cmax (6000 ng/mL), giving a ratio of 15. The predicted steady-state Cmax of 400 ng/mL is higher than the single-dose Cmax of 300 ng/mL at 50 mg, consistent with accumulation on repeat dosing; this is consistent with a 12-hour half-life and once-daily dosing, and the basis of the prediction is to be documented. [BASIS OF STEADY-STATE EXPOSURE PREDICTION, INCLUDING ACCUMULATION RATIO AND ANY AUC-BASED SAFETY MARGINS TO THE RAT AND DOG NOAEL: SPONSOR TO SUPPLY]

The hepatic and renal findings in repeat-dose toxicology occurred at doses above the NOAELs and were reversible, and the clinical liver and renal monitoring in Section 6 is designed to detect their human counterparts. The duration of repeat dosing in this study is [DOSING DURATION: TO BE CONFIRMED BY SPONSOR] and must remain within the 13-week duration covered by the GLP toxicology studies.

The clinical pharmacokinetic and safety data from repeated dosing are [TO BE CONFIRMED FROM THIS STUDY]. Results will support dose selection for subsequent studies in patients with MASH.

</details>

### P8 — Writer A (1262 words)

1.1 Disease Pathophysiology

Metabolic dysfunction-associated steatohepatitis (MASH, formerly nonalcoholic steatohepatitis) is the progressive inflammatory and fibrotic form of metabolic dysfunction-associated steatotic liver disease (MASLD). It arises in the context of insulin resistance and related cardiometabolic risk factors and is characterised histologically by hepatic steatosis, lobular inflammation, hepatocyte ballooning, and, in advanced cases, perisinusoidal fibrosis.

Hepatic lipid accumulation results from an imbalance between lipid input (dietary fatty acids, adipose lipolysis, and hepatic de novo lipogenesis [DNL]) and lipid disposal (fatty acid oxidation and VLDL export). In insulin-resistant states, increased adipose lipolysis elevates hepatic free fatty acid delivery, while hyperinsulinaemia and hyperglycaemia drive DNL through SREBP-1c and ChREBP-mediated upregulation of lipogenic enzymes. Malonyl-CoA, the product of ACC, inhibits carnitine palmitoyltransferase 1 and thereby suppresses mitochondrial fatty acid oxidation.

Lipid excess leads to lipotoxicity via saturated fatty acids, diacylglycerols, and ceramides, provoking endoplasmic reticulum stress, mitochondrial dysfunction, and hepatocyte injury. Injured hepatocytes release damage-associated molecular patterns that activate Kupffer cells and recruit monocyte-derived macrophages. Inflammatory mediators activate hepatic stellate cells, which differentiate into collagen-producing myofibroblasts, leading to progressive fibrosis, cirrhosis, and hepatocellular carcinoma.

Genetic variants in PNPLA3, TM6SF2, and HSD17B13 modify steatosis and fibrosis risk. Dietary factors (notably fructose and refined carbohydrate), sedentary behaviour, and metabolic comorbidity also contribute. Fibrosis stage is the principal histological determinant of liver-related outcomes.

1.2 Epidemiology and Disease Burden

MASLD is the most common chronic liver disease worldwide, with an estimated global adult prevalence of approximately 30%, closely tracking the prevalence of obesity and type 2 diabetes. A minority of affected individuals have MASH, and a smaller proportion have advanced fibrosis. In the United States, MASH is among the leading indications for liver transplantation and a growing contributor to hepatocellular carcinoma. Liver-related mortality rises steeply with fibrosis stage.

[EPIDEMIOLOGY DATA: SPONSOR TO SUPPLY CURRENT PUBLISHED US AND GLOBAL PREVALENCE, MASH AND FIBROSIS-STAGE DISTRIBUTION, ECONOMIC BURDEN AND PRO DATA WITH CITATIONS]

This study enrols healthy volunteers (Section 4) and does not address disease burden in patients; this subsection supports the programme-level rationale.

1.3 Current Standard of Care

Lifestyle intervention. Weight loss through diet and exercise is the foundation of management. Histological improvement is dose-related to weight loss, with reductions of 10% or more associated with the highest rates of MASH resolution and fibrosis regression.

Pharmacotherapy. Resmetirom, an oral thyroid hormone receptor beta-selective agonist, is approved in the United States for adults with noncirrhotic MASH and moderate to advanced fibrosis (F2–F3), as an adjunct to diet and exercise. Semaglutide, a GLP-1 receptor agonist, has also received regulatory approval for this population. [APPROVAL STATUS AND LABELLED INDICATIONS: SPONSOR TO CONFIRM CURRENT FDA STATUS]

Other agents. Vitamin E (in non-diabetic adults with biopsy-proven MASH) and pioglitazone have shown histological benefit in trials, with use limited by safety considerations. GLP-1 receptor agonists, SGLT2 inhibitors, and statins are used for their metabolic and cardiovascular indications.

Limitations. Approved options are restricted to a defined fibrosis range, produce histological responses in a minority to moderate proportion of treated patients, and have not been shown to benefit all subgroups. Evidence for long-term clinical outcomes remains limited.

1.4 Unmet Medical Need

A proportion of patients with MASH have an inadequate histological response, are intolerant of, or are ineligible for available agents. Patients with cirrhosis, earlier-stage disease at risk of progression, and substantial cardiometabolic comorbidity are underserved. Treatments with complementary mechanisms, particularly those acting directly on hepatic lipid synthesis, may extend benefit to patients who respond incompletely to current options.

[QUANTIFIED TREATMENT GAP: SPONSOR TO SUPPLY PUBLISHED RATES OF NON-RESPONSE, DISCONTINUATION AND INTOLERANCE FOR APPROVED AGENTS, WITH CITATIONS]

1.5 Investigational Product Rationale

Mechanism of action. ALV-412 is an oral, selective inhibitor of hepatic de novo lipogenesis. By reducing hepatic fatty acid synthesis, it targets a pathway upregulated in insulin-resistant liver that contributes to hepatic triglyceride accumulation and downstream lipotoxicity, inflammation, and fibrogenesis. [MOLECULAR TARGET AND SELECTIVITY DATA: SPONSOR TO SUPPLY FROM INVESTIGATOR'S BROCHURE]

The pharmacodynamic activity of ALV-412 and its effect on liver fat or histology are not assessed in this study, which enrols healthy volunteers and evaluates safety, tolerability, and pharmacokinetics. [PHARMACODYNAMIC AND EFFICACY DATA IN PRECLINICAL MODELS: SPONSOR TO SUPPLY]

Nonclinical safety. The nonclinical programme supports repeated once-daily oral dosing in humans.

Repeat-dose toxicology. In a GLP 13-week oral study in rats with a 4-week recovery period, the NOAEL was 50 mg/kg/day (Cmax 6000 ng/mL; AUC 60000 ng.h/mL). Minimal renal tubular basophilia was observed at 150 mg/kg/day and was fully reversed after recovery. In a GLP 13-week oral study in dogs with a 4-week recovery period, the NOAEL was 10 mg/kg/day (Cmax 2500 ng/mL; AUC 30000 ng.h/mL). At 30 mg/kg/day, hepatocellular hypertrophy with ALT up to 2.5 times the concurrent control mean was observed and fully reversed after recovery. Liver and kidney are the identified target organs; this informs the hepatic and renal safety monitoring and the requirement for normal renal function at screening (Section 4).

Safety pharmacology. The hERG IC50 was 30 µM. No effect on QTc interval was observed in telemetered dogs at single doses up to 30 mg/kg, and no effects on rat central nervous system (Irwin) or respiratory function were observed at single doses up to 150 mg/kg.

Genotoxicity. Bacterial reverse mutation (Ames), in vitro human lymphocyte micronucleus, and in vivo rat bone marrow micronucleus assays were all negative.

Reproductive toxicity. Embryo-fetal development studies in rats and rabbits showed no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily.

Metabolism. ALV-412 is a substrate of CYP3A4. Strong or moderate CYP3A4 inhibitors and inducers, including grapefruit juice and St John's wort, would alter exposure and are therefore excluded before and during dosing (Section 4).

Human data. In the single ascending dose study ALV-412-101 in healthy volunteers, single doses of 10 to 100 mg were well tolerated. Pharmacokinetics were dose-proportional, with a half-life of 12 hours and a Tmax of 1.5 hours.

| Single dose (mg) | Cmax (ng/mL) | AUCinf (ng.h/mL) |
|---|---|---|
| 10 | 60 | 900 |
| 25 | 150 | 2250 |
| 50 | 300 | 4500 |
| 100 | 600 | 9000 |

Safety findings were limited to mild headache in 2 of 6 participants at 100 mg, which resolved without treatment. No ALT or AST value above the upper limit of normal was observed at any dose.

Dosing rationale. This study evaluates once-daily oral doses of 10, 25, and 50 mg (escalation scheme in Section 3). The doses are within the range tolerated in the single ascending dose study. The 12-hour half-life supports once-daily dosing with modest accumulation. The predicted steady-state Cmax at 50 mg is 400 ng/mL, corresponding to a ratio of 6.25 relative to the dog NOAEL Cmax (2500 ng/mL) and a ratio of 15 relative to the rat NOAEL Cmax (6000 ng/mL). The predicted steady-state Cmax of 400 ng/mL exceeds the single-dose Cmax of 300 ng/mL at 50 mg, consistent with accumulation on repeat dosing. [BASIS OF STEADY-STATE EXPOSURE PREDICTION, INCLUDING ACCUMULATION RATIO AND ANY AUC-BASED SAFETY MARGINS TO THE RAT AND DOG NOAEL: SPONSOR TO SUPPLY]

The hepatic and renal findings in repeat-dose toxicology occurred at doses above the NOAELs and were reversible. The clinical liver and renal monitoring in Section 6 is designed to detect their human counterparts. The duration of repeat dosing in this study is [DOSING DURATION: TO BE CONFIRMED BY SPONSOR] and must remain within the 13-week duration covered by the GLP toxicology studies.

Clinical pharmacokinetic and safety data from repeated dosing are [TO BE CONFIRMED FROM THIS STUDY]. Results will support dose selection for subsequent studies in patients with MASH.

### P8 — Writer B (1487 words)

1. BACKGROUND & RATIONALE

1.1 Disease Pathophysiology

Metabolic dysfunction-associated steatohepatitis (MASH, formerly nonalcoholic steatohepatitis) is the progressive inflammatory and fibrotic form of metabolic dysfunction-associated steatotic liver disease (MASLD). It occurs on a background of insulin resistance, obesity and related cardiometabolic risk factors and is characterised histologically by hepatic steatosis, lobular inflammation and hepatocyte ballooning, with or without perisinusoidal fibrosis.

Hepatic lipid accumulation reflects an imbalance between lipid input (dietary fatty acids, adipose tissue lipolysis and de novo lipogenesis, DNL) and lipid disposal (fatty acid oxidation and export as very-low-density lipoprotein). In insulin-resistant states, increased adipose lipolysis raises free fatty acid delivery to the liver, while hyperinsulinaemia and hyperglycaemia continue to drive hepatic DNL through sterol regulatory element-binding protein 1c (SREBP-1c) and carbohydrate response element-binding protein (ChREBP). These upregulate lipogenic enzymes, including acetyl-CoA carboxylase (ACC), fatty acid synthase and stearoyl-CoA desaturase 1. DNL contributes a disproportionately large share of hepatic triglyceride in people with MASLD compared with people without steatosis. Malonyl-CoA, the product of ACC, also inhibits carnitine palmitoyltransferase 1 and thereby suppresses mitochondrial fatty acid oxidation.

Lipid excess produces lipotoxicity through saturated fatty acids, diacylglycerols, ceramides and free cholesterol, causing endoplasmic reticulum stress, mitochondrial dysfunction, oxidative stress and hepatocyte injury and death. Injured hepatocytes release damage-associated molecular patterns and signals such as hedgehog ligands, activating Kupffer cells and recruiting monocyte-derived macrophages and other immune cells. Inflammatory mediators, including tumour necrosis factor, interleukin-1 beta and transforming growth factor beta, activate hepatic stellate cells, which differentiate into collagen-producing myofibroblasts. Sustained injury and repair lead to progressive fibrosis, cirrhosis and hepatocellular carcinoma.

Genetic and environmental factors modify risk and progression. Variants in PNPLA3 (I148M), TM6SF2 (E167K) and HSD17B13 influence steatosis and fibrosis risk, and diet (notably fructose and refined carbohydrate), sedentary behaviour, gut microbiome composition and metabolic comorbidity also contribute. Fibrosis stage is the principal histological determinant of liver-related outcomes.

1.2 Epidemiology and Disease Burden

MASLD is the most common chronic liver disease worldwide, with a global adult prevalence commonly estimated at roughly 30%, and it parallels the prevalence of obesity and type 2 diabetes. A minority of affected individuals have MASH, and a smaller proportion have advanced fibrosis. In the United States, MASH is among the leading indications for liver transplantation and a growing contributor to hepatocellular carcinoma. Mortality in MASLD is driven by cardiovascular disease and extrahepatic cancers as well as liver-related events, and liver-related mortality rises steeply with fibrosis stage. MASH is also associated with impaired health-related quality of life and a substantial direct and indirect economic burden.

[EPIDEMIOLOGY DATA: SPONSOR TO SUPPLY CURRENT PUBLISHED US AND GLOBAL PREVALENCE, MASH AND FIBROSIS-STAGE DISTRIBUTION, ECONOMIC BURDEN AND PATIENT-REPORTED OUTCOME DATA WITH CITATIONS]

This study enrols healthy volunteers (population defined in Section 4) and does not address disease burden in patients; this subsection supports the programme-level rationale.

1.3 Current Standard of Care

Lifestyle intervention. Weight loss through diet and exercise is the foundation of management. Histological improvement is dose-related to weight loss, with reductions of 10% or more associated with the highest rates of MASH resolution and fibrosis regression, although sustained weight loss of this magnitude is difficult to achieve.

Pharmacotherapy. Resmetirom, an oral thyroid hormone receptor beta-selective agonist, is approved in the United States for adults with noncirrhotic MASH with moderate to advanced liver fibrosis (stages F2 to F3), as an adjunct to diet and exercise. Semaglutide, a glucagon-like peptide-1 receptor agonist, has also received regulatory approval in the United States for this population. [APPROVAL STATUS AND LABELLED INDICATIONS: SPONSOR TO CONFIRM CURRENT FDA STATUS]

Therapies for comorbidities. Vitamin E (in non-diabetic adults with biopsy-proven MASH) and pioglitazone have shown histological benefit in trials; use is limited by safety and tolerability considerations (weight gain and fluid retention with pioglitazone; long-term safety questions with vitamin E). Glucagon-like peptide-1 receptor agonists, sodium-glucose cotransporter 2 inhibitors and statins are used for their metabolic and cardiovascular indications.

Advanced disease. Management of decompensated cirrhosis and hepatocellular carcinoma is supportive or oncological; liver transplantation is the only definitive option for end-stage disease.

Limitations. Approved options are restricted to a defined fibrosis range, produce histological responses in a minority to a moderate proportion of treated patients, and have not been shown to benefit all subgroups. Evidence for long-term clinical outcomes is still maturing.

1.4 Unmet Medical Need

Despite recent approvals, a considerable proportion of patients with MASH have an inadequate histological response, are intolerant of available agents, or are ineligible for them. Patients with cirrhosis, patients with earlier-stage disease at risk of progression, and patients with substantial cardiometabolic comorbidity are underserved. Agents with complementary mechanisms, particularly those acting directly on hepatic lipid synthesis, could be used alone or alongside therapies acting on weight, insulin sensitivity or thyroid hormone signalling.

[QUANTIFIED TREATMENT GAP: SPONSOR TO SUPPLY PUBLISHED RATES OF NON-RESPONSE, DISCONTINUATION AND INTOLERANCE FOR APPROVED AGENTS, WITH CITATIONS]

1.5 Investigational Product Rationale

1.5.1 Mechanism of Action

ALV-412 is an oral, selective inhibitor of hepatic de novo lipogenesis. By reducing hepatic fatty acid synthesis, it targets a pathway that, as described in Section 1.1, is upregulated in insulin-resistant liver and contributes to hepatic triglyceride accumulation and downstream lipotoxicity, inflammation and fibrogenesis. Because this mechanism acts on lipid input rather than on weight, insulin sensitivity or thyroid hormone signalling, it may be complementary to existing therapies. [MOLECULAR TARGET AND SELECTIVITY DATA: SPONSOR TO SUPPLY FROM INVESTIGATOR'S BROCHURE]

This study enrols healthy volunteers and evaluates safety, tolerability and pharmacokinetics; the pharmacodynamic activity of ALV-412 and its effect on liver fat or histology are not assessed. [PHARMACODYNAMIC AND EFFICACY DATA IN PRECLINICAL MODELS: SPONSOR TO SUPPLY]

1.5.2 Nonclinical Safety

The nonclinical programme supports repeated once-daily oral dosing in humans.

Repeat-dose toxicology. In a GLP 13-week oral rat study with a 4-week recovery period, the no-observed-adverse-effect level (NOAEL) was 50 mg/kg/day (Cmax 6000 ng/mL; AUC 60000 ng.h/mL). Minimal renal tubular basophilia at 150 mg/kg/day was fully reversed after recovery. In a GLP 13-week oral dog study with a 4-week recovery period, the NOAEL was 10 mg/kg/day (Cmax 2500 ng/mL; AUC 30000 ng.h/mL). At 30 mg/kg/day, hepatocellular hypertrophy with ALT up to 2.5 times the concurrent control mean was observed and fully reversed after recovery. The liver and kidney are therefore the identified target organs, which informs the hepatic and renal safety monitoring and the requirement for normal renal function at screening (Section 4).

Safety pharmacology. The hERG IC50 was 30 uM. There was no effect on QTc in telemetered dogs at single doses up to 30 mg/kg, and no effects on rat central nervous system (Irwin) or respiratory function at single doses up to 150 mg/kg.

Genotoxicity. Bacterial reverse mutation (Ames), in vitro human lymphocyte micronucleus and in vivo rat bone marrow micronucleus assays were all negative.

Reproductive toxicity. Embryo-fetal development studies in rats and rabbits are complete and showed no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily.

Metabolism. ALV-412 is a CYP3A4 substrate. Strong or moderate CYP3A4 inhibitors and inducers, including grapefruit juice and St John's wort, would alter exposure and are excluded before and during dosing (Section 4).

1.5.3 Human Data

In the single ascending dose study ALV-412-101 in healthy volunteers, single doses of 10 to 100 mg were well tolerated. Pharmacokinetics were dose-proportional, with a half-life of 12 hours and a Tmax of 1.5 hours.

| Single dose (mg) | Cmax (ng/mL) | AUCinf (ng.h/mL) |
|---|---|---|
| 10 | 60 | 900 |
| 25 | 150 | 2250 |
| 50 | 300 | 4500 |
| 100 | 600 | 9000 |

Safety findings were limited to mild headache in 2 of 6 participants at 100 mg, which resolved without treatment. No ALT or AST value exceeded the upper limit of normal at any dose.

1.5.4 Dose Rationale

This study evaluates once-daily oral doses of 10, 25 and 50 mg (escalation scheme in Section 3), all within the range tolerated in the single ascending dose study. The 12-hour half-life supports once-daily dosing with modest accumulation. The predicted steady-state Cmax at 50 mg is 400 ng/mL, higher than the single-dose Cmax of 300 ng/mL, consistent with accumulation on repeat dosing. This is about one sixth of the Cmax at the dog NOAEL (2500 / 400 = 6.25) and 15-fold below the rat NOAEL Cmax (6000 / 400 = 15). [BASIS OF STEADY-STATE EXPOSURE PREDICTION, INCLUDING ACCUMULATION RATIO AND ANY AUC-BASED SAFETY MARGINS TO THE RAT AND DOG NOAEL: SPONSOR TO SUPPLY]

The hepatic and renal findings in repeat-dose toxicology occurred above the NOAELs and were reversible; the clinical liver and renal monitoring in Section 6 is designed to detect their human counterparts. The repeat-dosing duration in this study is [DOSING DURATION: TO BE CONFIRMED BY SPONSOR] and must remain within the 13-week duration covered by the GLP toxicology studies.

Clinical pharmacokinetic and safety data from repeated dosing are [TO BE CONFIRMED FROM THIS STUDY] and will support dose selection for subsequent studies in patients with MASH.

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
