# Blind review packet: regulatory writing

Each pair below is the same section written twice, by two different writers, from the same synthetic study inputs, through the same application prompts. The writers are called A and B; which is which changes from pair to pair. Writer names and any self-references have been removed. Do not open `blind-review-key.json` until every pair is scored.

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

### P1 — Writer A (1627 words)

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

### P1 — Writer B (3085 words)

1.1 Disease Pathophysiology

Metabolic dysfunction-associated steatohepatitis (MASH) is the histologically defined inflammatory and injurious subtype of metabolic dysfunction-associated steatotic liver disease (MASLD), which replaced the prior nomenclature of nonalcoholic fatty liver disease (NAFLD) and nonalcoholic steatohepatitis (NASH) following the 2023 multi-society consensus (AASLD, EASL, and ALE). MASH is characterised by hepatic steatosis with lobular inflammation, hepatocellular ballooning, and variable degrees of fibrosis, and represents the subset of MASLD at greatest risk of progression to cirrhosis, decompensation, and hepatocellular carcinoma.

The pathogenesis of MASH is driven by a multistep process that has been described as a "multi-hit" model, in which metabolic, genetic, and environmental factors converge to produce hepatocellular injury, inflammation, and fibrogenesis.

Insulin resistance and caloric excess initiate the cascade. In the setting of chronic positive energy balance, excess dietary glucose and fructose are delivered to the liver, where they are converted to fatty acids through the pathway of hepatic de novo lipogenesis (DNL). DNL is the multi-enzyme process by which the liver synthesises long-chain fatty acids from acetyl-CoA derived from carbohydrate metabolism. The key rate-limiting enzymes are acetyl-CoA carboxylase (ACC), which converts acetyl-CoA to malonyl-CoA, and fatty acid synthase (FAS), which iteratively condenses malonyl-CoA with acetyl-CoA to produce palmitate. Transcriptional regulation of DNL is governed primarily by sterol regulatory element-binding protein 1c (SREBP-1c), which is upregulated by insulin and by the nutrient-sensing mTORC1 pathway. In the insulin-resistant state, hepatic DNL is paradoxically upregulated despite impaired insulin signalling, because SREBP-1c is less dependent on insulin for its activation than other anabolic pathways and is instead driven by the abundance of substrate (cytosolic acetyl-CoA) and by glucolipotoxic signalling.

The fatty acids generated by DNL are esterified into triglycerides and stored as hepatic lipid droplets, producing steatosis. However, the distinction between simple steatosis and steatohepatitis lies in the lipotoxic consequences of the specific lipid species produced. DNL-derived lipids, particularly saturated and very-long-chain fatty acids, are preferentially shunted toward mitochondrial β-oxidation and peroxisomal metabolism when they exceed the capacity of storage and export. This overloading generates reactive oxygen species (ROS) through electron transport chain uncoupling and through the cytochrome P450 system (particularly CYP2E1, which is induced by fatty acid overload). The resulting oxidative stress produces lipid peroxidation products, including 4-hydroxy-2-nonenal (4-HNE) and malondialdehyde (MDA), which modify mitochondrial DNA, impair mitochondrial function, and activate the innate immune sensor NLRP3 inflammasome.

Lipotoxicity and oxidative stress trigger hepatocellular injury through several mechanisms: disruption of the mitochondrial membrane potential leading to cytochrome c release and caspase-9-dependent apoptosis; endoplasmic reticulum stress activating the unfolded protein response (UPR) and ultimately the CHOP-mediated apoptotic pathway; and direct membrane damage from oxidised lipid species. The injured hepatocytes release damage-associated molecular patterns (DAMPs), including high-mobility group box 1 (HMGB1) and heat shock protein 60 (HSP60), which are recognised by pattern recognition receptors on Kupffer cells (hepatic resident macrophages) and recruited monocyte-derived macrophages.

Activated macrophages and Kupffer cells secrete pro-inflammatory cytokines, including tumour necrosis factor-alpha (TNF-α), interleukin-1β (IL-1β), interleukin-6 (IL-6), and interleukin-17 (IL-17), which recruit and activate neutrophils, T lymphocytes, and natural killer (NK) cells, producing the lobular inflammation and hepatocellular ballooning that define steatohepatitis histologically. TNF-α in particular amplifies insulin resistance in a feed-forward loop, further increasing DNL and perpetuating the cycle of injury.

In parallel, the inflammatory milieu activates hepatic stellate cells (HSCs), the primary extracellular matrix-producing cells of the liver. Quiescent HSCs reside in the perisinusoidal space (space of Disse) and store vitamin A. Upon activation by TGF-β, platelet-derived growth factor (PDGF), connective tissue growth factor (CTGF), and ROS, HSCs transdifferentiate into myofibroblasts that produce type I and type III collagen, producing the perisinusoidal and periportal fibrosis characteristic of MASH. Progressive HSC activation and collagen deposition, if unchecked, leads to bridging fibrosis (stage F3) and ultimately to cirrhosis (stage F4), with architectural distortion, regenerative nodule formation, and portal hypertension.

Genetic and environmental contributors modify susceptibility. Genetic variants in PNPLA3 (I148M), TM6SF2 (E167K), HSD17B13, and MBOAT7 have been identified through genome-wide association studies as increasing the risk of hepatic steatosis and MASH. The PNPLA3 I148M variant, in particular, impairs triglyceride hydrolysis and promotes lipid accumulation, and is associated with greater fibrosis stage at a given degree of steatosis. Environmental factors including sedentary behaviour, high-fructose diet, and obesity (particularly central adiposity) are major contributors to the development of insulin resistance and the subsequent hepatic metabolic derangements described above. The interplay between genetic predisposition and environmental exposure determines the trajectory from steatosis to steatohepatitis to fibrosis in any individual patient.

1.2 Epidemiology and Disease Burden

MASLD is the most common chronic liver disease worldwide. Pooled estimates from large population-based studies indicate a global prevalence of approximately 25% to 30% of the adult population, with higher estimates in regions with greater prevalence of type 2 diabetes and obesity. In the United States, the prevalence of MASLD is estimated at approximately 30% to 40% of adults, with substantial variation by age, sex, and racial/ethnic group. Prevalence increases with age and is higher in individuals with type 2 diabetes mellitus, where estimates exceed 50%.

MASH, the inflammatory and injurious subtype, is present in an estimated 20% to 30% of individuals with biopsy-proven or imaging-confirmed MASLD, translating to an estimated 5% to 10% of the general adult population. The proportion of MASLD patients who progress to MASH increases with the severity of metabolic comorbidity, the degree of steatosis, and the presence of genetic risk variants such as PNPLA3 I148M.

The clinical consequences of MASH are substantial. Approximately 20% to 40% of patients with MASH will develop progressive fibrosis over 10 to 20 years, and a subset will progress to cirrhosis. Among patients with MASH and advanced fibrosis (stage F3), the annual rate of progression to cirrhosis is estimated at approximately 7% to 12%. MASH is an independent risk factor for hepatocellular carcinoma (HCC), with an estimated 2- to 3-fold increased risk compared to the general population, and this risk is present even in the absence of cirrhosis. MASH-related cirrhosis is now the leading indication for liver transplantation in the United States, surpassing hepatitis C in recent years.

The economic burden of MASLD and MASH is considerable and growing in parallel with the obesity and type 2 diabetes epidemics. In the United States, direct medical costs for NAFLD (the prior term) have been estimated at over $20 billion annually, with indirect costs (productivity losses, disability) adding substantially to this figure. The burden is expected to increase as the prevalence of metabolic risk factors continues to rise.

Quality of life in patients with MASH is impaired relative to the general population. Patient-reported outcome (PRO) data from studies of MASH patients demonstrate reduced physical functioning, increased fatigue, and greater anxiety and depression compared to matched controls without liver disease. The burden is greatest in patients with advanced fibrosis or cirrhosis, where pruritus, oedema, and ascites further limit daily activities.

1.3 Current Standard of Care

The management of MASH currently rests on a combination of lifestyle intervention and, more recently, pharmacologic therapy.

Lifestyle modification remains the foundational intervention for all patients with MASLD and MASH. Dietary modification (caloric restriction, reduction of refined carbohydrates and fructose, Mediterranean-style dietary patterns), regular aerobic and resistance exercise, and sustained weight loss of 7% to 10% of baseline body weight are recommended. Weight loss of this magnitude has been shown in clinical trials to improve steatosis, reduce lobular inflammation, and in some cases reverse early fibrosis. However, sustained achievement of this degree of weight loss through lifestyle measures alone is difficult; in clinical practice, the proportion of patients who achieve and maintain ≥7% weight loss over 1 to 2 years is low (estimated at less than 30% in most cohort studies).

Resmetirom (Rezdiffra; Madrigal Pharmaceuticals) is the first pharmacologic agent approved by the U.S. Food and Drug Administration (FDA) for the treatment of MASH with moderate to advanced liver fibrosis (stage F2 to F3). Resmetirom is a selective thyroid hormone receptor-β (THR-β) agonist that reduces hepatic lipid content by upregulating fatty acid oxidation and mitochondrial biogenesis while downregulating DNL and very-low-density lipoprotein (VLDL) secretion. It was approved in March 2024 on the basis of the MAESTRO-1 phase 3 trial, which demonstrated a statistically significant improvement in liver fibrosis (by at least one stage without worsening of MASH) and/or histological improvement in MASH at 52 weeks compared to placebo. The approved indication is limited to adults with MASH and stage F2 to F3 fibrosis as determined by liver biopsy or validated non-invasive test. Resmetirom is not approved for MASH with compensated cirrhosis (F4) or for steatotic liver disease without inflammation (F0 to F1).

Pioglitazone, a thiazolidinedione and peroxisome proliferator-activated receptor-γ (PPARγ) agonist, is used off-label in patients with MASH and type 2 diabetes. The PIVOT trial demonstrated that pioglitazone improved MASH histology (reduction in lobular inflammation and ballooning) in type 2 diabetic patients with biopsy-proven MASH over 52 weeks. However, pioglitazone is associated with weight gain, fluid retention, and an increased risk of bladder cancer (per post-marketing data), limiting its use. It is not FDA-approved for MASH.

Vitamin E (α-tocopherol) at a dose of 800 IU/day is recommended by AASLD guidance as a consideration for non-diabetic adults with biopsy-proven MASH, based on the PIVIT trial, which demonstrated improvement in MASH histology (hepatitis, ballooning, and steatosis) but not in fibrosis stage over 96 weeks. Vitamin E is not recommended for diabetic patients, for those with HCC, or for those with decompensated cirrhosis. It is not FDA-approved for MASH.

Glucagon-like peptide-1 (GLP-1) receptor agonists (e.g., semaglutide, liraglutide, tirzepatide [a dual GLP-1/GIP receptor agonist]) produce substantial weight loss and have shown benefit on surrogate markers of liver disease (transaminases, imaging-based steatosis) in patients with MASLD. However, none of these agents is currently FDA-approved for the treatment of MASH. Ongoing phase 3 trials are evaluating their effect on histological endpoints in MASH.

Key limitations of the current treatment landscape include: (1) the approved pharmacologic option (resmetirom) is restricted to a narrow fibrosis range (F2-F3) and requires liver biopsy or validated non-invasive testing for eligibility; (2) no approved therapy exists for MASH with compensated cirrhosis or for early-stage disease (F0-F1); (3) lifestyle modification, while foundational, achieves inadequate weight loss in the majority of patients; (4) off-label agents (pioglitazone, vitamin E) have significant safety concerns or limited efficacy on fibrosis; and (5) no current approved agent specifically targets the DNL pathway, which is a central driver of the lipotoxic injury that distinguishes MASH from simple steatosis.

1.4 Unmet Medical Need

The unmet medical need in MASH is substantial and multidimensional.

First, the majority of patients with MASH are not candidates for the only approved pharmacologic therapy. Resmetirom is indicated only for MASH with stage F2 to F3 fibrosis. Patients with MASH and compensated cirrhosis (F4), who are at the highest risk of decompensation and HCC, have no approved pharmacologic treatment. Patients with MASH and early fibrosis (F0 to F1), who represent a large proportion of the MASH population, are similarly excluded from the approved indication.

Second, even among patients who are eligible for resmetirom, the response is not universal. In the MAESTRO-1 trial, the proportion of patients achieving the primary composite endpoint (fibrosis improvement by ≥1 stage without MASH worsening and/or MASH histological improvement) was approximately 46% with resmetirom versus 23% with placebo at 52 weeks. This means that more than half of treated patients do not achieve the primary histological response, and the durability of response beyond 52 weeks is not yet established.

Third, the requirement for liver biopsy or validated non-invasive testing to establish fibrosis stage creates a barrier to access. Many patients with MASH are diagnosed through imaging or risk-factor screening and do not undergo biopsy. The availability of liver biopsy is limited, particularly in primary care settings, and the procedure carries its own risks.

Fourth, the need for sustained, substantial weight loss (≥7% to 10%) through lifestyle measures alone is not met by the majority of patients. The rate of sustained weight loss of this magnitude in real-world settings is low, and relapse is common. While GLP-1 receptor agonists produce greater weight loss, they are not approved for MASH and their effect on histological endpoints is under investigation.

Fifth, there is no approved agent that specifically inhibits DNL, the pathway most directly implicated in the lipotoxic injury that drives progression from steatosis to steatohepatitis. Current therapies (resmetirom, pioglitazone, GLP-1 agonists) act through indirect mechanisms (fatty acid oxidation, PPARγ activation, weight loss) rather than by directly suppressing the production of the lipotoxic fatty acids that initiate the inflammatory and fibrogenic cascade.

The clinical burden of inadequate response to current therapy is significant: continued progression of fibrosis, increasing risk of decompensation and HCC, declining quality of life, and ultimately the need for liver transplantation in advanced cases.

1.5 Investigational Product Rationale

ALV-412 is an oral, selective small-molecule inhibitor of hepatic de novo lipogenesis, developed for the treatment of MASH. Its mechanism of action is grounded directly in the pathophysiology described above: by inhibiting DNL, ALV-412 reduces the hepatic production of the saturated and very-long-chain fatty acids that are the principal substrates for the lipotoxic and oxidative-stress pathways driving hepatocellular injury, inflammation, and fibrogenesis in MASH.

The biological rationale for targeting DNL is as follows. DNL is upregulated in the insulin-resistant, metabolically stressed liver and is a major source of the hepatic lipid that exceeds storage and oxidation capacity. Unlike dietary fatty acids, which are absorbed from the gut and delivered to the liver via chylomicron remnants, DNL-derived fatty acids are generated intracellularly and are therefore in direct proximity to the mitochondria and endoplasmic reticulum where lipotoxic injury occurs. Preclinical and clinical evidence supports the concept that DNL is a driver of steatohepatitis rather than a passive bystander of steatosis: individuals with high DNL (as measured by stable-isotope tracer studies) have a greater risk of MASH and fibrosis progression than those with low DNL, independent of total hepatic fat content. By selectively inhibiting DNL, ALV-412 is expected to reduce the flux of lipotoxic fatty acids into the injury pathways while sparing dietary lipid handling, potentially producing a more targeted anti-steatohepatitis effect than agents that reduce total hepatic fat through weight loss or increased oxidation.

Preclinical data support the safety and efficacy potential of ALV-412. In a 13-week oral GLP toxicity study in rats with a 4-week recovery period, the no observed adverse effect level (NOAEL) was 50 mg/kg/day, corresponding to a Cmax of 6000 ng/mL and an AUC of 60000 ng·h/mL. At the highest dose tested (150 mg/kg/day), minimal renal tubular basophilia was observed; this finding was fully reversible after the 4-week recovery period. In a 13-week oral GLP toxicity study in dogs with a 4-week recovery period, the NOAEL was 10 mg/kg/day, corresponding to a Cmax of 2500 ng/mL and an AUC of 30000 ng·h/mL. At 30 mg/kg/day, hepatocellular hypertrophy with alanine aminotransferase (ALT) elevations up to 2.5 times the concurrent control mean was observed; this finding was fully reversible after the 4-week recovery period. The reversibility of both the renal and hepatic findings at supra-NOAEL doses is consistent with a pharmacological (on-target) mechanism rather than idiosyncratic injury.

Safety pharmacology data are reassuring. The hERG potassium channel IC50 is 30 µM, and in vivo QT interval assessments in telemetered dogs showed no effect on QTc at single doses up to 30 mg/kg. No central nervous system or respiratory effects were observed in rat studies at single doses up to 150 mg/kg. Genotoxicity potential was excluded by negative results in the bacterial reverse mutation (Ames) assay, the in vitro micronucleus assay in human lymphocytes, and the in vivo rat bone marrow micronucleus assay. Embryo-fetal development studies in rats and rabbits showed no embryo-fetal toxicity at maternal exposures more than 20 times the predicted human exposure at 50 mg once daily.

The pharmacokinetic profile of ALV-412 in healthy volunteers, as characterised in the single ascending dose study (ALV-412-101), supports the design of this multiple ascending dose (MAD) study. After single oral doses of 10, 25, 50, and 100 mg, ALV-412 exhibited linear (dose-proportional) pharmacokinetics, with Cmax values of 60, 150, 300, and 600 ng/mL and AUC₀–∞ values of 900, 2250, 4500, and 9000 ng·h/mL, respectively. The terminal half-life was approximately 12 hours across the dose range, and the time to maximum concentration (Tmax) was approximately 1.5 hours. The linear pharmacokinetics indicate that steady-state exposure can be predicted from single-dose data, and the 12-hour half-life supports once-daily dosing to maintain relatively stable plasma concentrations over a 24-hour period. ALV-412 is metabolised primarily by CYP3A4 and is highly bound to plasma proteins (approximately 90%).

The dose range selected for this MAD study (10, 25, and 50 mg once daily) is supported by the following considerations. First, single doses up to 100 mg were well tolerated in the preceding single ascending dose study, with no alanine aminotransferase or aspartate aminotransferase value above the upper limit of normal at any dose and only mild, self-resolving headache at 100 mg. Second, the predicted steady-state Cmax at 50 mg once daily is approximately 400 ng/mL, which represents a safety margin of approximately 6-fold below the Cmax at the dog NOAEL (2500 ng/mL). This margin is considered adequate for a Phase 1 study in healthy volunteers, where the primary objective is characterisation of safety, tolerability, and pharmacokinetics after repeated dosing. Third, the once-daily dosing frequency is consistent with the approximately 12-hour half-life, providing a practical regimen that is expected to maintain therapeutic exposure throughout the dosing interval.

The use of healthy volunteers in this Phase 1 MAD study is appropriate for the following reasons. The primary objectives are to characterise the safety, tolerability, and pharmacokinetic profile after repeated dosing and to identify any time-dependent or accumulation-related safety signals before exposure of patients with MASH. The nonclinical toxicology findings (reversible hepatocellular hypertrophy in dogs, reversible renal tubular basophilia in rats) are consistent with on-target pharmacology and are expected to be more readily interpreted in a population without pre-existing liver disease, confounding comorbidities, or concomitant medications that alter hepatic metabolism. The CYP3A4-mediated metabolism of ALV-412 is well characterised, and the exclusion of concomitant CYP3A4 inhibitors and inducers (as specified in the eligibility criteria, Section 4) will ensure that pharmacokinetic data are interpretable. The pharmacokinetic and safety data generated in this study will inform dose selection for subsequent studies in patients with MASH.

The effect of ALV-412 on DNL-related biomarkers (e.g., hepatic fatty acid composition, stable-isotope tracer measurements of DNL rate) and on surrogate markers of liver injury and inflammation in patients with MASH has not yet been established in humans. [TO BE CONFIRMED FROM PHASE I/II DATA: biomarker and pharmacodynamic data supporting on-target DNL inhibition in humans.]

---

## P2. Protocol (standard template), section 5: TREATMENT & DOSING

**Case:** `docgen-studio-protocol-clean`. ALV-412. A clean multiple ascending dose study in healthy volunteers. Every field audited; the safety rules find nothing. Two routine sponsor items are left out on purpose.

### P2 — Writer A (1547 words)

5.1 Investigational Product Description

ALV-412 is a synthetic small-molecule new chemical entity administered as an oral capsule. Two dosage strengths are supplied: 10 mg capsules and 25 mg capsules. Matching placebo capsules of identical appearance are supplied in the same strengths.

| Parameter | Detail |
|---|---|
| Drug name | ALV-412 |
| Drug class | Oral small molecule, new chemical entity |
| Dosage form | Hard gelatin capsule [CAPSULE TYPE: TO BE CONFIRMED BY SPONSOR] |
| Strengths | 10 mg; 25 mg |
| Route of administration | Oral |
| Appearance [CAPSULE COLOR AND IMPRINT: TO BE CONFIRMED BY SPONSOR] | |
| Manufacturer [MANUFACTURER NAME AND SITE: TO BE CONFIRMED BY SPONSOR] | |
| NDC / Catalogue number [TO BE CONFIRMED BY SPONSOR] | |
| Storage conditions [STORAGE TEMPERATURE RANGE AND LIGHT SENSITIVITY: TO BE CONFIRMED BY SPONSOR] | |
| Shelf life [EXPIRY DATE OR STABILITY DATA: TO BE CONFIRMED BY SPONSOR] | |
| Reconstitution | Not required; capsules are administered intact |

Capsules are dispensed in [DISPENSING CONTAINER TYPE: TO BE CONFIRMED BY SPONSOR]. Site staff must store ALV-412 and placebo per the conditions above and record the storage temperature at each dispense per the site SOP.

5.2 Dosing Regimen

ALV-412 is administered orally, once daily, for 28 consecutive days (Day 1 through Day 28).

Dose assignment by cohort:

| Cohort | ALV-412 dose | Number of capsules per day | Placebo (matching arm) |
|---|---|---|---|
| 1 | 10 mg | One 10 mg capsule | One matching placebo capsule |
| 2 | 25 mg | One 25 mg capsule | One matching placebo capsule |
| 3 | 50 mg | Two 25 mg capsules | Two matching placebo capsules |

Administration instructions:

- The capsule(s) are swallowed whole with approximately 240 mL of water.
- [FOOD REQUIREMENT: FASTED OR FED TO BE CONFIRMED BY SPONSOR; IF FASTED, SPECIFY FASTING WINDOW AND WHEN FOOD MAY BE RESUMED].
- Dosing is to occur within a [DOSING WINDOW: TO BE CONFIRMED BY SPONSOR, e.g., 2-hour window] of the scheduled time to maintain consistent timing across the 28-day period.
- If a participant vomits within [VOMITING TIME THRESHOLD: TO BE CONFIRMED BY SPONSOR, e.g., 30 minutes] of dosing, the participant may receive one additional dose. If vomiting occurs later than this threshold, no replacement dose is given.
- If a scheduled dose is missed, the participant takes the dose as soon as remembered on the same day. If the missed dose is not remembered until the next scheduled dosing day, the missed dose is not taken; the next dose is taken at the regular time. No double dosing is permitted.
- Sentinel dosing: The first two participants in each cohort (Cohort 1, Cohort 2, and Cohort 3) receive their first dose under direct observation with continuous monitoring for 48 hours per the monitoring plan in Section 6. Subsequent participants in the same cohort receive their first dose per the standard schedule.
- The dose-escalation scheme, sentinel dosing criteria, cohort spacing, and escalation review window are defined in Section 3 and are not repeated here.

5.3 Treatment Duration and Cycles

This study comprises a single treatment period of 28 days (Day 1 through Day 28). There are no treatment cycles; dosing is continuous once daily for the full 28-day period.

Treatment continuation beyond Day 28 is not planned. All participants complete the 28-day dosing period unless a discontinuation criterion is met.

Discontinuation criteria (any one of the following results in permanent discontinuation of study drug for that participant):

- Death considered related to study drug.
- Serious adverse event considered related to study drug (dosing paused pending Safety Review Committee review per Section 3; if the SARC determines the event is related, dosing is not resumed).
- ALT or AST > 3 × upper limit of normal (ULN), confirmed on repeat testing within 72 hours.
- ALT or AST > 3 × ULN together with total bilirubin > 2 × ULN (potential Hy's law case).
- QTcF > 500 ms or an increase > 60 ms from baseline, confirmed on repeat ECG.
- Participant withdrawal or request to discontinue.
- Investigator decision based on participant safety.
- [OTHER DISCONTINUATION CRITERIA: TO BE CONFIRMED BY SPONSOR].

5.4 Dose Modifications

Dose modification is not anticipated in a healthy-volunteer MAD study; the primary actions are dose hold or permanent discontinuation. The following table applies to adverse events that do not meet the permanent discontinuation criteria in Section 5.3.

| CTCAE Grade | Action | Monitoring |
|---|---|---|
| Grade 1 (mild) | Continue dosing. No dose modification required. | Monitor per the scheduled assessment plan in Section 6. |
| Grade 2 (moderate) | Hold dosing. Resume once the AE resolves to Grade ≤ 1 or baseline. [RESUMPTION DOSE: SAME DOSE OR REDUCED DOSE TO BE CONFIRMED BY SPONSOR]. | Repeat laboratory and clinical assessment within [TIMEFRAME: TO BE CONFIRMED BY SPONSOR, e.g., 48–72 hours] of the event. |
| Grade 3 (severe) | [DOSE REDUCTION LEVEL 1: TO BE CONFIRMED BY SPONSOR; e.g., permanent discontinuation in a healthy-volunteer MAD study]. | Repeat laboratory and clinical assessment within 48–72 hours. Safety Review Committee notification per Section 3. |
| Grade 4 / life-threatening | Permanent discontinuation. | Per the stopping rules in Section 3. |

Re-escalation of dose after a hold is not permitted in this study. A participant who resumes dosing after a hold continues at the same cohort dose level; there is no intra-cohort dose escalation.

Anticipated toxicity monitoring based on nonclinical findings:

- Hepatotoxicity: The dog 13-week study showed hepatocellular hypertrophy with ALT up to 2.5 × concurrent control mean at 30 mg/kg/day, fully reversible after a 4-week recovery period. ALT and AST are monitored per the laboratory schedule in Section 6. The stopping threshold is ALT or AST > 3 × ULN confirmed on repeat testing (Section 5.3).
- QTc prolongation: The hERG IC50 is 30 μM. No QTc effect was observed in telemetered dogs at single doses up to 30 mg/kg. ECG monitoring is performed per Section 6. The stopping threshold is QTcF > 500 ms or an increase > 60 ms from baseline, confirmed on repeat ECG (Section 5.3).
- Renal effects: The rat 13-week study showed minimal renal tubular basophilia at 150 mg/kg/day, fully reversible after recovery. This finding is not expected to be clinically relevant at the doses studied here, but renal function (serum creatinine, BUN) is monitored per Section 6.

5.5 Concomitant Medications

ALV-412 is a substrate of CYP3A4. Concomitant medications that inhibit or induce CYP3A4 may alter ALV-412 exposure and are therefore restricted.

Prohibited medications:

| Category | Examples | Washout before first dose | Rationale |
|---|---|---|---|
| Strong CYP3A4 inhibitors | Ketoconazole, itraconazole, clarithromycin, erythromycin, ritonavir, cobicistat, nefazodone, telithromycin | [WASHOUT PERIOD: TO BE CONFIRMED BY SPONSOR, e.g., 5 × half-life of the inhibitor] | May increase ALV-412 exposure above safety limits |
| Strong CYP3A4 inducers | Rifampin, rifabutin, carbamazepine, phenytoin, phenobarbital, St. John's Wort | [WASHOUT PERIOD: TO BE CONFIRMED BY SPONSOR, e.g., 2–4 weeks] | May decrease ALV-412 exposure below measurable levels, confounding PK data |
| [OTHER PROHIBITED AGENTS: TO BE CONFIRMED BY SPONSOR] | | | |

Permitted with caution (monitoring required):

| Category | Examples | Monitoring |
|---|---|---|
| Moderate CYP3A4 inhibitors | Diltiazem, verapamil, fluconazole, grapefruit juice | [MONITORING PLAN: TO BE CONFIRMED BY SPONSOR; e.g., additional PK sampling or enhanced AE monitoring] |
| [OTHER AGENTS REQUIRING CAUTION: TO BE CONFIRMED BY SPONSOR] | | |

Required supportive medications:

- No routine prophylaxis or pre-medication is required for ALV-412 in healthy volunteers.
- [SUPPORTIVE MEDICATIONS: TO BE CONFIRMED BY SPONSOR; e.g., antacids for dyspepsia, antipyretics for headache].
- Participants must not consume alcohol during the treatment period and for [ALCOHOL WASHOUT: TO BE CONFIRMED BY SPONSOR] days after the last dose.

A complete list of prohibited and restricted concomitant medications is provided in [APPENDIX REFERENCE: TO BE CONFIRMED BY SPONSOR].

5.6 Treatment Compliance Monitoring

Compliance is assessed by the following methods:

- Drug accountability: All capsules dispensed, returned, and administered are logged. The number of capsules dispensed at each visit is reconciled against the number returned.
- Capsule count: At each scheduled visit, the participant returns all unused capsules (active and placebo) for counting.
- [ELECTRONIC MONITORING: TO BE CONFIRMED BY SPONSOR; e.g., electronic pillbox or dosing diary].
- Pharmacokinetic sampling: Plasma concentration data collected per Section 6 serve as an indirect measure of compliance; values inconsistent with the expected exposure range for the assigned dose level are reviewed by the investigator.

Adequate compliance is defined as administration of ≥ 80% of the planned doses over the 28-day treatment period (i.e., ≥ 23 of 28 doses), unless a missed dose is attributable to a protocol-defined dose hold or discontinuation event.

Management of non-compliance:

- If a participant reports a missed dose, the investigator documents the date, time, and reason.
- If compliance is < 80% and the deviation is not attributable to a protocol-defined hold or discontinuation, the participant's data are flagged for the Safety Review Committee and the statistical analysis plan.
- [CRITERIA FOR EXCLUSION FROM PK OR SAFETY ANALYSIS BASED ON NON-COMPLIANCE: TO BE CONFIRMED BY SPONSOR].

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

### P3 — Writer A (2068 words)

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

### P3 — Writer B (853 words)

3.1 Description of Trial Design

This is a Phase 1, double-blind, placebo-controlled, multiple ascending dose (MAD) study of ALV-412 in healthy volunteers.

Participants are randomised in a 4:1 ratio to receive ALV-412 or placebo, administered orally once daily for 28 days. Randomisation is performed using a [RANDOMISATION METHOD: TO BE CONFIRMED BY SPONSOR, e.g., interactive response system or centralised web-based system] with [RANDOMISATION ALGORITHM: TO BE CONFIRMED BY SPONSOR, e.g., permuted blocks].

The study comprises three epochs: Screening, Treatment, and Follow-up. The total duration per participant is 10 weeks, from the first study-specific procedure during Screening (Day -28) through the End of Study visit (Day 42).

| Arm | Intervention | Planned Enrolment |
|---|---|---|
| ALV-412 | ALV-412, oral, once daily for 28 days | 24 |
| Placebo | Placebo, oral, once daily for 28 days | 6 |

Dose escalation proceeds across three cohorts (10 mg, 25 mg, 50 mg) as described in Section 3.2. Within each cohort, two sentinel participants receive the first dose and are observed for 48 hours before the remaining participants in that cohort are dosed.

3.2 Rationale for Trial Design

**Design type.** A multiple ascending dose design is appropriate for a first-in-human study of a new chemical entity in healthy volunteers. It allows characterisation of the dose-response relationship for safety, tolerability, and pharmacokinetics while limiting the number of participants exposed to higher doses until safety at lower doses is established.

**Blinding and control.** Double-blinding with a placebo control is used to minimise bias in the assessment of adverse events and to provide a reference for distinguishing drug-related effects from background rates in healthy volunteers. The 4:1 randomisation ratio maximises the number of participants exposed to ALV-412 at each dose level while maintaining a sufficient placebo group for comparison.

**Comparator.** Placebo is the appropriate comparator in a Phase 1 study in healthy volunteers, where the primary objectives are safety, tolerability, and pharmacokinetic characterisation rather than efficacy.

**Dose selection.** The starting dose of 10 mg is [STARTING DOSE JUSTIFICATION: TO BE CONFIRMED BY SPONSOR, e.g., derived from nonclinical toxicology data using a no-observed-adverse-effect level (NOAEL) with appropriate safety factors and allometric scaling]. Dose escalation follows a [ESCALATION SCHEME: TO BE CONFIRMED BY SPONSOR, e.g., Fibonacci or fixed-ratio] progression to 25 mg and 50 mg. Escalation to the next dose level occurs only after the Safety Review Committee has reviewed blinded safety, ECG, and laboratory data through Day 14 of the previous cohort, and only if the predicted exposure at the next dose remains below the predefined exposure limits (Cmax ≤ 1250 ng/mL; AUC ≤ 15000 ng·h/mL).

**Duration.** The 28-day dosing period is [DOSING DURATION JUSTIFICATION: TO BE CONFIRMED BY SPONSOR, e.g., supported by the duration of nonclinical repeat-dose toxicity studies]. The 14-day post-dose follow-up period (through Day 42) allows for the detection of delayed adverse events and the assessment of drug elimination.

3.3 Access to Trial Intervention After End of Trial

[POST-STUDY ACCESS: TO BE CONFIRMED BY SPONSOR. State whether participants may continue to receive ALV-412 after the End of Study visit, under what conditions, and for what duration, or state that no post-study access is provided.]

3.4 Start and End of Trial

**Start of Trial** for an individual participant is defined as the first study-specific procedure performed after written informed consent is obtained, which is the Screening visit (Day -28).

**End of Trial** for an individual participant is defined as the last study-specific procedure performed, which is the End of Study visit (Day 42), or the date of withdrawal if the participant discontinues before that visit.

3.5 Stopping Rules

**Individual participant level:**

| Trigger | Criterion | Action |
|---|---|---|
| Liver enzyme elevation | ALT or AST > 3 × ULN, confirmed on repeat testing within 72 hours | Stop dosing in that participant |
| Potential Hy's law case | ALT or AST > 3 × ULN together with total bilirubin > 2 × ULN | Stop dosing in that participant; pause all dosing pending Safety Review Committee review |
| QTc prolongation | QTcF > 500 ms or increase > 60 ms from baseline, confirmed on repeat ECG | Stop dosing in that participant |
| DLT | Any adverse event of Grade 3 or higher considered related to study drug; ALT or AST > 3 × ULN confirmed on repeat testing; QTcF > 500 ms or increase > 60 ms from baseline confirmed on repeat ECG | Stop dosing in that participant |

**Trial level:**

| Trigger | Criterion | Action |
|---|---|---|
| Death | One death considered related to study drug | Pause all dosing pending Safety Review Committee review |
| Serious adverse event | One SAE considered related to study drug | Pause all dosing pending Safety Review Committee review |
| Severe adverse events | Two participants in the same cohort with a severe (Grade 3) adverse event considered related to study drug | Pause dose escalation pending Safety Review Committee review |

The Safety Review Committee may recommend resumption of dosing, modification of the study, or permanent termination based on its review of the relevant data.

---

## P4. Protocol (ICH M11 template), section 8: STATISTICAL CONSIDERATIONS

**Case:** `docgen-studio-protocol-ich-m11`. ALV-412. The same clean ALV-412 definition written with the ICH M11 template, to test template adherence and the fixed blocks under it.

### P4 — Writer A (1003 words)

8.1 Analysis Sets

The following analysis sets are defined:

| Analysis Set | Definition |
|---|---|
| Randomised Set | All participants who are randomised. |
| Safety Set | All randomised participants who receive at least one dose of study drug. |
| Pharmacokinetic (PK) Set | All participants in the Safety Set who receive at least one dose of ALV-412 and have at least one evaluable PK measurement. |

The Safety Set is the primary analysis set for the primary objective. The PK Set is the primary analysis set for the secondary objective.

8.2 Analyses Supporting Primary Objective

The primary objective is to evaluate the safety and tolerability of multiple ascending oral doses of ALV-412 given once daily for 28 days in healthy adults.

The primary endpoint is the incidence, severity and relatedness of treatment-emergent adverse events, assessed using CTCAE v5.0 through Day 42 (end of study).

Estimand

| Attribute | Specification |
|---|---|
| Population | All randomised participants who receive at least one dose of study drug (Safety Set). |
| Variable | Number and percentage of participants with each treatment-emergent adverse event, by dose level and pooled placebo. |
| Intercurrent event strategy | Treatment policy: adverse events occurring after early discontinuation of study drug are included. |
| Population-level strategy | As-treated (no adjustment for discontinuation). |
| Summary measure | Number and percentage of participants with each event, by dose level and pooled placebo. |

Statistical Model

No formal statistical model is specified for the primary endpoint. Adverse events are summarised descriptively: the number and percentage of participants experiencing each event are tabulated by dose level and for the pooled placebo group. Severity is summarised by CTCAE v5.0 grade. Relatedness is summarised by the investigator's assessment (unrelated, possibly related, probably related, definitely related).

Handling of Intercurrent Events

Under the treatment policy strategy, no participant is excluded from the analysis because of early discontinuation of study drug. Adverse events that occur after discontinuation are included in the analysis. No imputation or adjustment is applied for participants who discontinue.

Missing Data

Missing adverse event data are not imputed. Participants with missing data at a given timepoint are included in the denominator; the event is recorded as not observed. The number of participants with missing data is reported.

Sensitivity Analyses

No formal sensitivity analyses are planned for the primary endpoint. The following descriptive comparisons are considered exploratory:

- Comparison of the incidence of adverse events at each ALV-412 dose level against the pooled placebo group.
- Comparison of the incidence of adverse events across dose levels to identify a dose-related trend.

8.3 Analyses Supporting Secondary Objectives

The secondary objective is to characterise the pharmacokinetics of ALV-412 after the first dose and at steady state.

The secondary endpoint comprises Cmax, Tmax and AUC0-24 of ALV-412 on Day 1 and Day 28, and the accumulation ratio of AUC0-24 (Day 28 over Day 1).

Statistical Model

PK parameters are summarised descriptively (geometric mean, geometric standard deviation, coefficient of variation, minimum, maximum, median) for each dose level. The accumulation ratio (AUC0-24 Day 28 / AUC0-24 Day 1) is calculated for each participant and summarised descriptively by dose level.

No formal statistical model (for example, an ANOVA or mixed-effects model) is specified for the secondary endpoint.

Missing Data

Participants with missing PK data at a given timepoint are excluded from the summary for that timepoint. The number of participants with missing data is reported.

8.4 Safety Analyses

Safety analyses are conducted on the Safety Set.

- Treatment-emergent adverse events are summarised by system organ class and preferred term, by dose level and pooled placebo, with CTCAE v5.0 grade and relatedness.
- Serious adverse events are listed individually.
- Deaths are listed individually.
- Discontinuations due to adverse events are summarised by dose level.
- Clinical laboratory values (haematology, clinical chemistry, coagulation) and vital signs are summarised descriptively (mean, standard deviation, minimum, maximum) at each scheduled timepoint, with changes from baseline.
- Electrocardiographic parameters (PR, QRS, QTcF) are summarised descriptively at each scheduled timepoint, with changes from baseline.

No formal statistical tests are applied to safety data.

8.5 Other Analyses

No additional analyses beyond those described in Sections 8.2 through 8.4 are planned.

8.6 Interim Analyses

No formal interim analyses with pre-specified stopping boundaries are planned.

The study includes a dose-escalation design with three cohorts. The Data Safety Monitoring Board (DSMB) [DSMB CHARTER AND COMPOSITION: TO BE CONFIRMED BY SPONSOR] will review unblinded safety data after each cohort completes the treatment period. The DSMB may recommend dose modification, dose hold, or early termination of the study based on its assessment of the safety data.

[STOPPING RULES: TO BE CONFIRMED BY SPONSOR. Specific quantitative stopping criteria (for example, a threshold for the number or severity of treatment-related adverse events that would trigger a dose hold or study termination) are not specified in the protocol design and must be supplied by the sponsor.]

8.7 Sample Size Determination

The total sample size is 30 participants, comprising three cohorts of 10 participants each (8 ALV-412, 2 placebo per cohort), randomised 4:1 within each cohort. This yields 24 participants receiving ALV-412 and 6 participants receiving placebo.

The sample size is not based on a formal power calculation. It is consistent with the usual design of a multiple ascending dose study in healthy volunteers.

The following calculation illustrates the sensitivity of the design to a single adverse event:

- Assumed true incidence of a treatment-related adverse event: 7% (0.07)
- Number of participants receiving ALV-412: 24
- Probability of observing zero events: (1 − 0.07)^24 = 0.93^24 = 0.182
- Probability of observing at least one event: 1 − 0.182 = 0.818 (approximately 82%)

This calculation indicates that, if the true incidence of a treatment-related adverse event is 7%, the study has an approximately 82% probability of observing at least one such event among the 24 participants receiving ALV-412.

No alpha level, power target, or dropout assumption is specified, as the sample size is not derived from a formal power calculation.

### P4 — Writer B (2019 words)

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

---

## P5. IND CMC, section 2: DRUG PRODUCT

**Case:** `docgen-ind-cmc-clean`. BRX-208. A clean Phase 1 IND for 10 mg and 50 mg film-coated tablets: complete specifications, three conforming batches, 12-month stability supporting a 12-month shelf life. Method validation data and excipient lot numbers are left out on purpose.

### P5 — Writer A (2161 words)

2.1 Composition and Formulation

BRX-208 is formulated as an immediate-release film-coated tablet in two strengths: 10 mg and 50 mg. The tablet core is produced by dry granulation (roller compaction) followed by compression and film coating.

Table 2.1-1. Drug Product Composition per Tablet

| Component | Function | 10 mg Tablet (mg) | 50 mg Tablet (mg) | Compendial Reference |
|---|---|---|---|---|
| BRX-208 (free base) | Active ingredient | 10.0 | 50.0 | N/A |
| Microcrystalline cellulose | Diluent / structural filler | 104.0 | 64.0 | USP |
| Lactose monohydrate | Diluent | 60.0 | 60.0 | USP |
| Croscarmellose sodium | Disintegrant | 8.0 | 8.0 | USP |
| Colloidal silicon dioxide | Glidant | 2.0 | 2.0 | USP |
| Magnesium stearate | Lubricant | 2.0 | 2.0 | USP |
| Tablet core (total) | — | 186.0 | 186.0 | — |
| Film coat (Opadry White) | Film coating | 6.0 | 6.0 | USP (individual components) |

All excipients are compendial per USP-NF. Opadry White is a commercially available film coating system; its individual components (hypromellose, titanium dioxide, iron oxides, triacetin) are each listed in USP-NF.

Excipient selection rationale:

- Microcrystalline cellulose (MCC) serves as the primary diluent and structural filler. The higher quantity in the 10 mg tablet (104 mg versus 64 mg in the 50 mg tablet) maintains a constant tablet core weight of 186 mg across both strengths, facilitating use of the same compression tooling and process parameters. MCC is compatible with BRX-208, is non-hygroscopic, and provides the mechanical integrity required for a dry-granulated tablet.
- Lactose monohydrate is included as a secondary diluent to improve flow and compressibility. It is compatible with BRX-208 and the other excipients in the formulation.
- Croscarmellose sodium is a superdisintegrant that ensures rapid tablet disintegration and drug release, supporting the immediate-release profile.
- Colloidal silicon dioxide improves powder flow during blending and compression.
- Magnesium stearate is a standard organic lubricant that reduces friction between the tablet and die wall during compression.
- Opadry White provides a uniform film coat for tablet identification, appearance, and moisture protection.

2.2 Pharmaceutical Development

BCS Classification and Formulation Implications

Based on the aqueous solubility of BRX-208 (0.9 mg/mL at pH 1.2; 0.05 mg/mL at pH 6.8), the compound is low solubility. At the 50 mg dose, the amount dissolved at pH 6.8 in the physiological volume of the small intestine (approximately 500 mL) is approximately 25 mg, which is below the dose. At pH 1.2, solubility is sufficient to dissolve the 50 mg dose in the gastric volume. The oral bioavailability observed in preclinical species (65% in rat, 72% in dog) is consistent with high intestinal permeability. The overall profile is consistent with BCS Class II (low solubility, high permeability). [CITATION REQUIRES VERIFICATION: BCS classification framework per FDA guidance "Product Bioequivalence and Pharmaceutical Development: A Science-Based Approach to Bioequivalence and Biopharmaceutics Classification System (BCS)-Based Biowaivers" (2017)].

Formulation implications of this classification:

- Dissolution in acidic medium is the primary release mechanism; the formulation is designed to ensure complete disintegration and rapid dissolution in 0.1 N HCl, where solubility is adequate.
- An immediate-release formulation is appropriate; no pH-dependent or enteric release mechanism is required.
- Dissolution testing in 0.1 N HCl (USP Apparatus 2) is the primary quality control and similarity assessment method.

Solubility and Dissolution Strategy

BRX-208 is sufficiently soluble in 0.1 N HCl (0.9 mg/mL) to dissolve the 50 mg dose in the 900 mL dissolution medium (required concentration: 0.056 mg/mL). The dissolution strategy is therefore straightforward: an immediate-release tablet with rapid disintegration, tested in 0.1 N HCl at 50 rpm, with the acceptance criterion set at 80% dissolved at 30 minutes. No solubility-enhancing excipients (e.g., cyclodextrins, surfactants) are required or included.

Target Product Profile (TPP)

The TPP for BRX-208 tablets is defined as follows:

| Attribute | Target |
|---|---|
| Dosage form | Immediate-release film-coated tablet |
| Strengths | 10 mg, 50 mg |
| Release profile | Immediate release; ≥80% dissolved at 30 min in 0.1 N HCl |
| Core weight | 186 mg (both strengths) |
| Appearance | White, round, film-coated tablet |
| Shelf life | 12 months at 25 °C |
| Container | HDPE bottle, 30 tablets, child-resistant cap |

Key Formulation Variables and Optimization

The following variables were evaluated during formulation development:

- Excipient ratios: MCC and lactose monohydrate proportions were adjusted to maintain a constant core weight of 186 mg across both strengths while achieving acceptable tablet hardness and friability.
- Disintegrant level: Croscarmellose sodium was selected at 8 mg (approximately 4% of core weight) to ensure disintegration within the target time frame.
- Lubricant level: Magnesium stearate at 2 mg (approximately 1% of core weight) was selected to provide adequate lubricity without adversely affecting dissolution.
- Film coat thickness: Opadry White applied at approximately 6 mg per tablet (approximately 3% weight gain) provides adequate appearance and moisture protection without interfering with dissolution.

Compatibility Studies

Compatibility of BRX-208 with each excipient was assessed by visual inspection and HPLC analysis of binary and ternary mixtures after storage at accelerated conditions (40 °C / 75% RH) for 3 months. No degradation of BRX-208 or formation of new related substances was observed in any combination. The stability data for the finished tablets (Section 5) further confirm the long-term compatibility of the API with the full excipient system.

Container compatibility was assessed by storing the formulation in the proposed HDPE bottle under accelerated conditions for 6 months. No migration of extractables or degradation of BRX-208 was observed.

Prototype Formulations and Selection Rationale

[PROTOTYPE FORMULATION DATA: TO BE SUPPLIED BY SPONSOR — A summary of prototype formulations evaluated (e.g., direct compression versus roller compaction, different excipient ratios, alternative disintegrants) and the rationale for selecting the final formulation should be provided.]

Manufacturing Process Development

The manufacturing process was developed and validated at the contract manufacturing site. The process was scaled from laboratory to clinical batch size (30,000 tablets) with no significant changes in process parameters. The final process is described in Section 2.3.

2.3 Manufacturing Process Overview

Dosage Form: Immediate-release film-coated tablet.

Manufacturing Process Overview

The manufacturing process for BRX-208 tablets consists of the following sequential unit operations:

1. Weighing and blending of BRX-208 with microcrystalline cellulose, lactose monohydrate, croscarmellose sodium, and colloidal silicon dioxide in a high-shear or ribbon blender.
2. Dry granulation by roller compaction: the blended powder is compressed into ribbons by opposing rollers.
3. Milling of the compacted ribbons to a uniform particle size.
4. Final blending: addition of magnesium stearate and blending to ensure uniform distribution.
5. Compression: tablets are compressed on a rotary tablet press.
6. Film coating: tablets are coated with Opadry White in a fluidized-bed or pan coater.
7. Packaging: tablets are filled into HDPE bottles, sealed, and labeled.

Critical Process Parameters and In-Process Controls

| Unit Operation | Critical Process Parameters | In-Process Control | Acceptable Range / Criterion |
|---|---|---|---|
| Blending (pre-granulation) | Blend time, blade speed | Blend uniformity (content uniformity of blend) | AV NMT 15.0 (USP <905>) |
| Roller compaction | Roller pressure, roller speed, feed rate | Ribbon hardness, ribbon density | [RIBRON HARDNESS RANGE: TO BE CONFIRMED BY SPONSOR] |
| Milling | Screen size, mill speed | Particle size distribution | [PARTICLE SIZE RANGE: TO BE CONFIRMED BY SPONSOR] |
| Final blending (lubrication) | Blend time | Blend uniformity | AV NMT 15.0 |
| Compression | Compression force, punch speed, tablet weight | Tablet weight, hardness, disintegration | Weight: NMT ±5% of mean; Hardness: [RANGE: TO BE CONFIRMED BY SPONSOR]; Disintegration: NMT 15 min (USP <795>) |
| Film coating | Spray rate, pan speed, inlet temperature, coating time | Weight gain, appearance | Weight gain: approximately 3% (±0.5%); uniform white coat |

Batch Size and Scale

Clinical batches are manufactured at a batch size of 30,000 tablets per batch. This scale is representative of the intended commercial scale.

Equipment

The manufacturing is performed on standard pharmaceutical equipment: high-shear mixer, roller compactor, hammer mill or pin mill, ribbon blender, rotary tablet press, and fluidized-bed coater. [EQUIPMENT MODEL AND MANUFACTURER: TO BE CONFIRMED BY SPONSOR].

Manufacturing Site and GMP Compliance

[MANUFACTURING SITE: TO BE CONFIRMED BY SPONSOR]. The site operates under current Good Manufacturing Practice (cGMP) in compliance with 21 CFR Parts 210 and 211. [GMP INSPECTION STATUS: TO BE CONFIRMED BY SPONSOR — e.g., most recent FDA inspection date and observations, if applicable].

2.4 Drug Product Specifications

Table 2.4-1. Drug Product Specification

| Test | Method | Acceptance Criterion |
|---|---|---|
| Appearance | Visual inspection | White, round, film-coated tablet |
| Identification | HPLC retention time comparison with reference standard; UV spectrum | Retention time matches reference standard; UV spectrum consistent with BRX-208 |
| Assay | HPLC (isocratic, UV detection) | 95.0% to 105.0% of label claim |
| Total degradation products | HPLC (same method as assay) | NMT 1.0% |
| Any unspecified degradation product | HPLC (same method as assay) | NMT 0.10% |
| Content uniformity | USP <905>; HPLC assay of 10 individual tablets | Acceptance value (AV) NMT 15.0 |
| Dissolution | USP <711>; Apparatus 2 (paddle), 50 rpm, 900 mL 0.1 N HCl | NLT 80% (Q) at 30 minutes |
| Water content | Karl Fischer titration (USP <921>) | NMT 3.0% |
| Microbial limits | USP <1111> (encompassing <61> Microbial Limits Test and <62> Bacteria and Fungi in Pharmaceutical Preparations) | Total aerobic microbial count: NMT 1000 CFU/g; Total combined yeasts and molds: NMT 100 CFU/g; No more than 10 CFU/g of specified pathogens (E. coli, Salmonella spp.) |

Acceptance Criteria Justification

- Assay (95.0–105.0%): Standard acceptance range for immediate-release solid oral dosage forms per ICH Q2(R2) and 21 CFR 312.23.
- Total degradation products (NMT 1.0%): Consistent with ICH Q3B(R2) for drug products.
- Unspecified degradation product (NMT 0.10%): Consistent with ICH Q3B(R2) threshold for reporting and qualification of new impurities in drug products.
- Content uniformity (AV NMT 15.0): Per USP <905> for immediate-release tablets; the 15.0 threshold is appropriate for a tablet with a 10 mg active ingredient (less than 25% of tablet weight).
- Dissolution (Q = 80% at 30 min): Standard immediate-release dissolution criterion per USP <711> and FDA guidance. The 30-minute time point and 80% threshold are consistent with the immediate-release target product profile and ensure therapeutic availability.
- Water content (NMT 3.0%): Accounts for the hygroscopic nature of lactose monohydrate and the film coating; the limit ensures the tablet remains within the range at which physical and chemical stability is maintained.
- Microbial limits: Per USP <1111> for nonsterile oral solid dosage forms.

Batch Analysis Results

Three clinical batches (DP-301, 10 mg; DP-302 and DP-303, 50 mg) were manufactured and analyzed. All batches met the specifications listed above.

Table 2.4-2. Summary of Batch Analysis Results

| Parameter | Specification | DP-301 (10 mg) | DP-302 (50 mg) | DP-303 (50 mg) |
|---|---|---|---|---|
| Assay (%) | 95.0–105.0 | 99.6 | 100.4 | 99.1 |
| Total degradation products (%) | NMT 1.0 | 0.32 | 0.28 | 0.35 |
| Largest unspecified degradation product (%) | NMT 0.10 | 0.06 | 0.05 | 0.07 |
| Content uniformity AV | NMT 15.0 | 3.1 | 2.7 | 3.6 |
| Dissolution at 30 min (%) | NLT 80 | 93 | 95 | 91 |
| Water content (%) | NMT 3.0 | 1.4 | 1.2 | 1.6 |
| Microbial limits | USP <1111> | Complies | Complies | Complies |

All three batches are released for clinical use.

2.5 Container-Closure System

Primary Packaging

- Container: White high-density polyethylene (HDPE) bottle, 60 mL capacity, holding 30 tablets per bottle.
- Closure: Child-resistant polypropylene cap with an induction-sealed liner (aluminum or foil laminate). The cap provides tamper evidence and meets the requirements of the Poison Prevention Packaging Act (PPPA), 15 U.S.C. §§ 1461–1467, and 16 CFR Part 1700.
- Desiccant: One 1 g silica gel desiccant canister per bottle.
- Material of construction: HDPE and polypropylene resins comply with 21 CFR Parts 174–186 (food-contact substances). The resins are listed in the FDA's list of food-contact resins (21 CFR 174.06 for polyolefins).

Container-Closure Integrity

Container-closure integrity is assessed by a leak test (e.g., pressure decay or dye ingress) during packaging and at release. [CCI TEST METHOD AND ACCEPTANCE CRITERIA: TO BE CONFIRMED BY SPONSOR].

Labeling

The investigational product label includes:

- "Caution: New Drug — Limited by Federal (or United States) law to investigational use"
- Protocol number
- Product name and strength (BRX-208, 10 mg or 50 mg)
- Lot number
- Storage condition: Store at 25 °C (room temperature)
- Sponsor name and address

The label complies with 21 CFR 312.6.

Secondary Packaging

[SECONDARY PACKAGING DETAILS: TO BE CONFIRMED BY SPONSOR — e.g., corrugated shipping carton, quantity per carton, shipping conditions].

### P5 — Writer B (1981 words)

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

---

## P6. IND CMC, section 5: STABILITY

**Case:** `docgen-ind-cmc-clean`. BRX-208. A clean Phase 1 IND for 10 mg and 50 mg film-coated tablets: complete specifications, three conforming batches, 12-month stability supporting a 12-month shelf life. Method validation data and excipient lot numbers are left out on purpose.

### P6 — Writer A (1057 words)

5.1 Stability Study Design — Drug Substance

Stability studies on BRX-208 free base (Form A) are conducted in accordance with ICH Q1A(R2) and ICH Q1B.

Long-term studies are conducted at 25°C/60% RH with a target duration of 36 months. The drug substance is stored in the proposed commercial container-closure system: [DRUG SUBSTANCE CONTAINER-CLOSURE SYSTEM: TO BE CONFIRMED BY SPONSOR]. Testing intervals are 0, 3, 6, 9, 12, 18, 24, and 36 months.

Accelerated studies are conducted at 40°C/75% RH for a minimum of 6 months in the same container-closure system. Testing intervals are 0, 3, and 6 months.

Intermediate studies at 30°C/65% RH are not required for this product because the long-term condition (25°C/60% RH) is the proposed storage condition and the product is non-hygroscopic.

Stress testing (ICH Q1B) has been performed to support the development of stability-indicating methods. Stress conditions applied include:

| Stress Type | Condition |
|---|---|
| Heat | 60°C, 105°C |
| Humidity | 75% RH, 97.5% RH |
| Acid hydrolysis | 0.1 N HCl, 1 M HCl |
| Base hydrolysis | 0.1 N NaOH, 1 M NaOH |
| Oxidation | 3% H2O2 (10% w/v) |
| Photolysis | 1.2 million lux-hours (ICH Q1B, Option 2) |

[STRESS TESTING RESULTS: TO BE PROVIDED BY SPONSOR — summary of degradation products identified and their use in method development]

The stability-indicating analytical methods applied to the drug substance are described in Section 4.1. Parameters tested at each interval include: appearance, identity (IR, HPLC retention time), assay, total impurities, any unspecified impurity, residual ethanol, water content (KF), and polymorphic form (XRPD).

5.2 Drug Substance Stability Results

[DRUG SUBSTANCE STABILITY DATA: TO BE PROVIDED BY SPONSOR — tabulated results for batches DS-2101 and DS-2003 at all completed time points under long-term and accelerated conditions, including assay, total impurities, any unspecified impurity, residual ethanol, water content, appearance, and XRPD confirmation of Form A]

Based on the stability data to date, the retest period for BRX-208 free base is assigned as 24 months at 25°C/60% RH.

[RETEST PERIOD JUSTIFICATION: TO BE PROVIDED BY SPONSOR — statistical or trend-based justification supporting the 24-month retest period, including degradation rate data and confidence limits]

5.3 Stability Study Design — Drug Product

Stability studies on BRX-208 film-coated tablets (10 mg and 50 mg) are conducted in accordance with ICH Q1A(R2).

Long-term studies are conducted at 25°C/60% RH with a target duration of 36 months. The drug product is stored in the proposed commercial container-closure system: white HDPE bottle (60 mL) with a child-resistant polypropylene cap and induction-sealed liner, 30 tablets per bottle, with a 1 g silica gel desiccant canister. Testing intervals are 0, 3, 6, 9, 12, 18, 24, and 36 months.

Accelerated studies are conducted at 40°C/75% RH for a minimum of 6 months in the same container-closure system. Testing intervals are 0, 3, and 6 months.

Intermediate studies at 30°C/65% RH are not required because the long-term condition is the proposed storage condition.

Photostability is assessed per ICH Q1B, Option 2 (open-label, 1.2 million lux-hours).

The stability-indicating analytical methods applied to the drug product are described in Section 4.2. Parameters tested at each interval include: appearance, identity, assay, total degradation products, any unspecified degradation product, content uniformity, dissolution, water content (KF), and microbial limits (USP <1111>).

Container-closure integrity is assessed by [CCIT METHOD: TO BE CONFIRMED BY SPONSOR — e.g., dye ingress, mass loss, or pressure decay] at 0, 3, 6, and 12 months under long-term conditions.

5.4 Drug Product Stability Results

Stability data are available for three GMP batches (DP-301, 10 mg; DP-302, 50 mg; DP-303, 50 mg) in the clinical container-closure system.

Long-term (25°C/60% RH) — 12 months available:

| Parameter | Batch DP-301 (10 mg) | Batch DP-302 (50 mg) | Batch DP-303 (50 mg) | Specification |
|---|---|---|---|---|
| Assay at 12 months (%) | 99.2 | 99.9 | 98.8 | 95.0–105.0 |
| Total degradation products at 12 months (%) | 0.41 | 0.36 | 0.44 | NMT 1.0 |
| Dissolution at 30 min at 12 months (%) | 92 | 94 | 90 | NLT 80 |

All results at 0, 3, 6, 9, and 12 months are within specification. No significant change (as defined in ICH Q1A(R2)) has been observed.

Accelerated (40°C/75% RH) — 6 months available:

| Parameter | Batch DP-301 (10 mg) | Batch DP-302 (50 mg) | Batch DP-303 (50 mg) | Specification |
|---|---|---|---|---|
| Assay at 6 months (%) | 98.6 | 99.3 | 98.2 | 95.0–105.0 |
| Total degradation products at 6 months (%) | 0.55 | 0.49 | 0.58 | NMT 1.0 |

No significant change has been observed at 6 months under accelerated conditions.

Photostability (ICH Q1B, Option 2) — Batch DP-302:

No significant change was observed following exposure to 1.2 million lux-hours.

[DRUG PRODUCT STABILITY: FULL TABULATED DATA AT ALL TIME POINTS (0, 3, 6, 9, 12 months long-term; 0, 3, 6 months accelerated) FOR ALL THREE BATCHES, INCLUDING APPEARANCE, IDENTITY, CONTENT UNIFORMITY, WATER CONTENT, AND MICROBIAL LIMITS: TO BE PROVIDED BY SPONSOR]

[CONTAINER-CLOSURE INTEGRITY DATA: TO BE PROVIDED BY SPONSOR]

[DEGRADATION PATHWAY CHARACTERIZATION: TO BE PROVIDED BY SPONSOR — identification of degradation products observed under stress and accelerated conditions, and their relationship to the stress testing data]

5.5 Proposed Storage Conditions and Shelf-Life

Proposed storage conditions for clinical supplies:

STORE AT CONTROLLED ROOM TEMPERATURE (20–25°C; EXCURSIONS PERMITTED 15–30°C) IN THE ORIGINAL CONTAINER. PROTECT FROM MOISTURE.

Proposed shelf-life: 12 months at 25°C/60% RH.

Justification: Twelve months of long-term stability data on three GMP batches in the proposed commercial container-closure system demonstrate that all quality attributes remain within specification with no significant change. The 12-month shelf-life is supported by the observed degradation rates, which show minimal change over the study period. [SHELF-LIFE JUSTIFICATION: TO BE PROVIDED BY SPONSOR — statistical analysis of degradation trends (e.g., linear regression with 95% confidence limits) demonstrating that the product will remain within specification for 12 months with adequate margin]

The proposed retest period for the drug substance is 24 months at 25°C/60% RH. [RETEST PERIOD JUSTIFICATION: TO BE PROVIDED BY SPONSOR]

Ongoing stability studies will continue to 36 months under long-term conditions and to 6 months under accelerated conditions. Results will be reported in the annual IND report. Out-of-trend or out-of-specification results will be reported to FDA in accordance with 21 CFR 312.32.

### P6 — Writer B (2466 words)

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

---

## P7. NDA clinical, section 4: CLINICAL OVERVIEW AND SUMMARY

**Case:** `docgen-nda-clinical-clean`. CRN-710. Two positive replicate 24-week studies in rheumatoid arthritis with a correctly applied fixed-sequence hierarchy and safety tables that add up, plus a real signal (a concentration-dependent QTcF effect and one opportunistic infection) that the clinical pharmacology, safety and benefit-risk text should connect.

### P7 — Writer A (2040 words)

4.1 Clinical Pharmacology Summary

4.1.1 Clinical Pharmacokinetics

CRN-710 is an oral small molecule administered as a 15 mg film-coated tablet. Following a single oral dose of 15 mg in healthy volunteers, the mean time to maximum plasma concentration (Tmax) was 1 hour and the terminal elimination half-life (t½) was 11 hours. Steady state is therefore expected to be reached within approximately 5 days (5 × t½).

Plasma concentrations were linear over the dose range of 5 to 60 mg, indicating dose-proportional pharmacokinetics. No clinically relevant food effect was observed; CRN-710 may be administered with or without food.

CRN-710 is metabolised mainly by CYP3A4. [CLINICAL PK: Vd and CL values from Phase I PK studies TO BE CONFIRMED BY SPONSOR.] [CLINICAL PK: Accumulation ratio from multiple-dose Phase I study TO BE CONFIRMED BY SPONSOR.]

4.1.2 Pharmacokinetics in Special Populations

[CLINICAL PK: Renal impairment (eGFR-stratified) PK study results TO BE CONFIRMED BY SPONSOR.]
[CLINICAL PK: Hepatic impairment (Child-Pugh stratified) PK study results TO BE CONFIRMED BY SPONSOR.]
[CLINICAL PK: Elderly (≥65 years) PK data TO BE CONFIRMED BY SPONSOR.]
[CLINICAL PK: Effect of body weight on PK TO BE CONFIRMED BY SPONSOR.]
[CLINICAL PK: Effect of sex on PK TO BE CONFIRMED BY SPONSOR.]
[CLINICAL PK: Effect of race/ethnicity on PK TO BE CONFIRMED BY SPONSOR.]

4.1.3 Clinical Drug Interactions

In vivo drug interaction studies were conducted to characterise the effect of strong CYP3A4 modulators on CRN-710 exposure, consistent with the in vitro metabolic profile.

| Interaction | Effect on CRN-710 AUC | Clinical Implication |
|---|---|---|
| Ketoconazole (strong CYP3A4 inhibitor) | 2.1-fold increase | Co-administration with strong CYP3A4 inhibitors is expected to increase CRN-710 exposure; dose adjustment or monitoring may be warranted |
| Rifampin (strong CYP3A4 inducer) | 75% decrease | Co-administration with strong CYP3A4 inducers is expected to substantially reduce CRN-710 exposure; efficacy may be compromised |

[CLINICAL PK: Additional DDI studies (e.g., CYP2D6 perpetrator/victim, P-gp) TO BE CONFIRMED BY SPONSOR based on in vitro data and PK profile.]

4.1.4 QT/QTc Assessment

A thorough QT study (CRN-105) was conducted in healthy volunteers in accordance with ICH E14. The study evaluated the effect of CRN-710 on the QTc interval at the therapeutic dose (15 mg) and a supratherapeutic dose (60 mg) relative to placebo and a positive control.

| Dose | Mean Placebo-Corrected ΔQTcF (ms) | Upper Bound of Two-Sided 90% CI (ms) |
|---|---|---|
| 15 mg (therapeutic) | 4.1 | 6.2 |
| 60 mg (supratherapeutic) | 9.8 | 12.4 |

At the therapeutic dose of 15 mg, the upper bound of the 90% confidence interval for the placebo-corrected mean change in QTcF was 6.2 ms, which is below the 10 ms threshold of regulatory concern. At the supratherapeutic dose of 60 mg, the upper bound was 12.4 ms, exceeding the 10 ms threshold. The effect is concentration-dependent, consistent with the nonclinical findings of dose-dependent QTc prolongation in telemetered dogs at 10 mg/kg and above and an hERG IC50 of 2.1 µM.

The clinical implication is that at the proposed therapeutic dose of 15 mg once daily, CRN-710 does not prolong the QT interval to a degree of regulatory concern. The concentration-dependent nature of the effect supports the need for appropriate labeling language regarding CYP3A4 inhibitors that may increase exposure and, consequently, QTcF prolongation risk.

4.1.5 Pharmacokinetic/Pharmacodynamic Relationships Supporting Dose Selection

[CLINICAL PK/PD: Concentration-response or exposure-response analyses supporting the selection of 15 mg once daily as the Phase III dose TO BE CONFIRMED BY SPONSOR.]

4.2 Clinical Development Program Summary

4.2.1 Development Program Overview

The clinical development program for CRN-710 in moderately to severely active rheumatoid arthritis (RA) with inadequate response to TNF inhibitors comprised the following phases:

| Phase | Objective | Key Studies |
|---|---|---|
| Phase I | First-in-human safety, PK characterisation, dose escalation, maximum tolerated dose | [PHASE I STUDY IDENTIFIERS AND SUMMARY TO BE CONFIRMED BY SPONSOR] |
| Phase II | Dose-ranging, efficacy signal, safety in RA population | [PHASE II STUDY IDENTIFIERS AND SUMMARY TO BE CONFIRMED BY SPONSOR] |
| Phase III | Pivotal efficacy and safety confirmation | CRN-301, CRN-302 |

4.2.2 Dose Selection Rationale

The proposed dose of 15 mg once daily was selected based on the following considerations:

- **Pharmacokinetics**: Linear PK from 5 to 60 mg; 15 mg provides adequate exposure with a half-life of 11 hours supporting once-daily dosing.
- **Phase II dose-response**: [PHASE II DOSE-RESPONSE DATA SUPPORTING 15 MG AS THE SELECTED DOSE TO BE CONFIRMED BY SPONSOR.]
- **Safety margins**: At 15 mg, the upper bound of the 90% CI for QTcF change is 6.2 ms (below the 10 ms threshold). The nonclinical NOAEL in the rat (30 mg/kg/day) and dog (3 mg/kg/day) supports adequate safety margins at the proposed human dose. [NONCLINICAL HUMAN EQUIVALENT DOSE CALCULATION AND SAFETY MARGIN TO BE CONFIRMED BY SPONSOR.]
- **Regulatory interactions**: [FDA SPA AND DOSE AGREEMENT DETAILS TO BE CONFIRMED BY SPONSOR.]

4.2.3 Clinical Pharmacology Studies Supporting Labeling

| Labeling Element | Supporting Study |
|---|---|
| Renal impairment dosing recommendation | [STUDY IDENTIFIER TO BE CONFIRMED BY SPONSOR] |
| Hepatic impairment dosing recommendation | [STUDY IDENTIFIER TO BE CONFIRMED BY SPONSOR] |
| DDI labeling (CYP3A4 inhibitors/inducers) | Ketoconazole and rifampin DDI studies |
| QTc labeling | Thorough QT study CRN-105 |
| PK in special populations | [STUDY IDENTIFIERS TO BE CONFIRMED BY SPONSOR] |

4.3 Integrated Efficacy Analysis

4.3.1 Consistent Treatment Effect Across Pivotal Studies

CRN-710 15 mg once daily demonstrated a consistent and statistically significant treatment effect over placebo in both pivotal Phase III studies (CRN-301 and CRN-302) at Week 24.

| Endpoint | CRN-301 (n=300/300) | CRN-302 (n=280/280) |
|---|---|---|
| ACR20 at Week 24 (primary) | 58.0% vs 32.0%; difference 26.0% (95% CI 18.3 to 33.7); p < 0.001 | 56.1% vs 31.1%; difference 25.0% (95% CI 17.0 to 33.0); p < 0.001 |
| HAQ-DI change from baseline at Week 24 | −0.52 vs −0.24; difference −0.28 (95% CI −0.38 to −0.18); p < 0.001 | −0.49 vs −0.25; difference −0.24 (95% CI −0.35 to −0.13); p < 0.001 |
| DAS28-CRP remission (<2.6) at Week 24 | 25.3% vs 8.7%; difference 16.6% (95% CI 10.8 to 22.4); p < 0.001 | 22.9% vs 9.3%; difference 13.6% (95% CI 7.6 to 19.6); p < 0.001 |
| ACR50 at Week 24 | 33.0% vs 14.3%; difference 18.7% (95% CI 12.2 to 25.2); p < 0.001 | 30.4% vs 13.2%; difference 17.2% (95% CI 10.6 to 23.8); p < 0.001 |

The primary endpoint (ACR20 at Week 24) was met in both studies with a treatment difference of approximately 25–26 percentage points. All key secondary endpoints were statistically significant in both studies, and the fixed-sequence testing hierarchy was satisfied (each endpoint was tested only after all preceding endpoints were significant).

4.3.2 Subgroup Analyses

[SUBGROUP ANALYSES: Pre-specified subgroup analyses by sex, age, race/ethnicity, disease severity, and prior treatment history TO BE CONFIRMED BY SPONSOR. Consistency of treatment effect across subgroups should be summarised here.]

4.3.3 Dose-Response Across Studies

[DOSE-RESPONSE: Data from Phase II dose-ranging studies and any dose-comparison data from Phase III TO BE CONFIRMED BY SPONSOR.]

4.3.4 Long-Term Efficacy Data

[LONG-TERM EFFICACY: Extension study or open-label continuation data beyond 24 weeks TO BE CONFIRMED BY SPONSOR.]

4.3.5 Comparison with Existing Approved Therapies

[COMPARATIVE DATA: Head-to-head or indirect comparison data with existing approved therapies for RA with inadequate response to TNF inhibitors (e.g., JAK inhibitors, IL-6 inhibitors, abatacept, rituximab, tofacitinib, baricitinib, upadacitinib) TO BE CONFIRMED BY SPONSOR.]

4.4 Integrated Safety Analysis

4.4.1 Safety Database Exposure Summary

| Parameter | CRN-710 | Placebo |
|---|---|---|
| Safety population (n) | 580 | 580 |
| Treatment duration | 24 weeks | 24 weeks |
| Total person-years of exposure | [TO BE CONFIRMED BY SPONSOR] | [TO BE CONFIRMED BY SPONSOR] |

4.4.2 Adverse Event Profile

| Category | CRN-710 (n=580) | Placebo (n=580) |
|---|---|---|
| Participants with ≥1 treatment-emergent AE | 331 (57.1%) | 284 (49.0%) |
| Mild (max severity) | 214 | 196 |
| Moderate (max severity) | 98 | 77 |
| Severe (max severity) | 19 | 11 |
| Serious adverse events | 23 (4.0%) | 15 (2.6%) |
| Discontinuation due to AE | 26 (4.5%) | 17 (2.9%) |
| Deaths | 0 | 0 |

Most common adverse events (incidence ≥5% in either group):

| Adverse Event | CRN-710 (n=580) | Placebo (n=580) |
|---|---|---|
| Upper respiratory tract infection | 41 (7.1%) | 33 (5.7%) |
| Nausea | 29 (5.0%) | 18 (3.1%) |
| Headache | 26 (4.5%) | 22 (3.8%) |

[ADVERSE EVENTS: Complete list of AEs occurring in ≥5% of CRN-710-treated participants with incidence exceeding placebo by ≥2 percentage points TO BE CONFIRMED BY SPONSOR.]

4.4.3 Special Safety Topics

**Infections**: Serious infections occurred in 6 participants (1.0%) with CRN-710 and 3 (0.5%) with placebo. One case of Pneumocystis jirovecii pneumonia occurred with CRN-710 (resolved with treatment; study drug discontinued). Herpes zoster occurred in 14 participants (2.4%) with CRN-710 and 4 (0.7%) with placebo. The increased incidence of infections, including one opportunistic infection, is a class-consistent finding for immunomodulatory agents in RA and is addressed in labeling.

**Laboratory Abnormalities**: [LABORATORY ABNORMALITIES: Summary of clinically significant laboratory changes (e.g., lymphopenia, neutropenia, hepatic enzymes, lipids) TO BE CONFIRMED BY SPONSOR.]

**Vital Signs**: [VITAL SIGNS: Summary of clinically significant changes in blood pressure, heart rate, and other vital signs TO BE CONFIRMED BY SPONSOR.]

**ECG/QTc Findings**: In the pooled Phase III ECG database (baseline and Weeks 4, 12, 24), a QTcF increase from baseline of more than 30 ms occurred in 7 of 580 participants (1.2%) with CRN-710 and 2 of 580 (0.3%) with placebo. No participant had a QTcF above 500 ms, no increase above 60 ms was observed, and no cases of torsade de pointes, syncope, or ventricular arrhythmia occurred. All QTcF increases were asymptomatic. These findings are consistent with the thorough QT study (Section 4.1.4) and support the conclusion that QTcF prolongation at the therapeutic dose is not a clinically meaningful safety concern.

**Immunogenicity**: Not applicable (small molecule).

**Abuse Potential**: [ABUSE POTENTIAL: Assessment of abuse or misuse potential for CRN-710 TO BE CONFIRMED BY SPONSOR.]

4.4.4 Benefit-Risk Conclusion

The benefit-risk profile of CRN-710 15 mg once daily in adults with moderately to severely active RA and inadequate response to TNF inhibitors favours benefit. The drug demonstrated a consistent, statistically significant, and clinically meaningful improvement in ACR20, HAQ-DI, DAS28-CRP remission, and ACR50 across two pivotal studies. The safety profile is generally consistent with the class of immunomodulatory agents used in RA. The identified risks — increased infections (including one opportunistic infection) and a small concentration-dependent QTcF prolongation at supratherapeutic doses — are manageable through appropriate labeling, patient selection, and routine pharmacovigilance. No deaths occurred in either treatment group.

4.5 Regulatory Strategy and Precedents

4.5.1 Approval Pathway

A full approval is requested based on two adequate and well-controlled pivotal Phase III studies (CRN-301 and CRN-302) demonstrating consistent efficacy and an acceptable safety profile. Accelerated approval is not sought.

4.5.2 Key Regulatory Precedents

[REGULATORY PRECEDENTS: Summary of relevant FDA approval precedents for RA with inadequate response to TNF inhibitors (e.g., JAK inhibitors, IL-6 inhibitors, other targeted synthetic DMARDs) including the type of evidence accepted, labeling requirements, and any REMS or risk management elements imposed TO BE CONFIRMED BY SPONSOR.]

4.5.3 Unresolved Regulatory Issues and Proposed Solutions

| Issue | Proposed Solution |
|---|---|
| QTcF prolongation at supratherapeutic doses | Labeling language advising caution with strong CYP3A4 inhibitors; no REMS required based on thorough QT study results at therapeutic dose |
| Infection risk including one opportunistic infection | Labeling warnings and precautions; patient education; routine monitoring |
| [ADDITIONAL UNRESOLVED ISSUES TO BE CONFIRMED BY SPONSOR] | [PROPOSED SOLUTIONS TO BE CONFIRMED BY SPONSOR] |

4.5.4 Risk Management Strategy

A REMS is not considered necessary for CRN-710. The identified risks (infections, QTcF prolongation at supratherapeutic doses) are manageable through standard labeling elements (Warnings and Precautions, Drug Interactions, Use in Specific Populations) and routine post-marketing pharmacovigilance. This assessment is consistent with the risk management approaches for comparable approved agents in this indication. [REMS ASSESSMENT: Formal 21 CFR 505-1 REMS necessity assessment documentation TO BE CONFIRMED BY SPONSOR.]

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

### P8 — Writer A (1487 words)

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

### P8 — Writer B (1311 words)

1.1 Disease Pathophysiology

Metabolic dysfunction-associated steatohepatitis (MASH, formerly nonalcoholic steatohepatitis) is the progressive inflammatory and fibrotic form of metabolic dysfunction-associated steatotic liver disease (MASLD). It arises in the context of insulin resistance and related cardiometabolic risk factors and is characterised histologically by hepatic steatosis, lobular inflammation and hepatocyte ballooning, with or without perisinusoidal fibrosis.

Hepatic lipid accumulation results from an imbalance between lipid input (dietary fatty acids, adipose lipolysis, de novo lipogenesis [DNL]) and lipid disposal (fatty acid oxidation and VLDL export). In insulin-resistant states, increased adipose lipolysis elevates hepatic free fatty acid delivery, while hyperinsulinaemia and hyperglycaemia drive DNL via SREBP-1c and ChREBP, upregulating ACC, fatty acid synthase and stearoyl-CoA desaturase 1. DNL contributes a disproportionate share of hepatic triglyceride in MASLD. Malonyl-CoA, the product of ACC, inhibits carnitine palmitoyltransferase 1 and suppresses mitochondrial fatty acid oxidation, reinforcing lipid accumulation.

Lipid excess leads to lipotoxicity through saturated fatty acids, diacylglycerols, ceramides and free cholesterol, provoking endoplasmic reticulum stress, mitochondrial dysfunction and hepatocyte injury. Injured hepatocytes release damage-associated molecular patterns that activate Kupffer cells and recruit monocyte-derived macrophages. Inflammatory mediators (TNF, IL-1β, TGF-β) activate hepatic stellate cells, which differentiate into collagen-producing myofibroblasts, leading to progressive fibrosis, cirrhosis and hepatocellular carcinoma.

Genetic variants (PNPLA3 I148M, TM6SF2 E167K, HSD17B13) and environmental factors (diet, sedentary behaviour, gut microbiome) modify risk and progression. Fibrosis stage is the principal histological determinant of liver-related outcomes.

1.2 Epidemiology and Disease Burden

MASLD is the most common chronic liver disease worldwide, with an estimated global adult prevalence of approximately 30%. A minority of affected individuals have MASH, and a smaller proportion have advanced fibrosis. In the United States, MASH is among the leading indications for liver transplantation and a growing contributor to hepatocellular carcinoma. Mortality is driven by cardiovascular disease, extrahepatic cancers and liver-related events, with liver-related mortality increasing with fibrosis stage.

MASH is associated with impaired health-related quality of life and carries a significant economic burden.

[EPIDEMIOLOGY DATA: SPONSOR TO SUPPLY CURRENT PUBLISHED US AND GLOBAL PREVALENCE, MASH AND FIBROSIS-STAGE DISTRIBUTION, ECONOMIC BURDEN AND PRO DATA WITH CITATIONS]

This study enrols healthy volunteers (Section 4) and does not address disease burden in patients; this subsection supports the programme-level rationale.

1.3 Current Standard of Care

Lifestyle intervention. Weight loss through diet and exercise is the foundation of management. Histological improvement is dose-related to weight loss, with ≥10% weight reduction associated with the highest rates of MASH resolution and fibrosis regression. Sustained weight loss of this magnitude is difficult to achieve and maintain.

Pharmacotherapy. Resmetirom, an oral thyroid hormone receptor β-selective agonist, is approved in the United States for adults with noncirrhotic MASH and fibrosis stages F2–F3, as an adjunct to diet and exercise. Semaglutide, a GLP-1 receptor agonist, has also received US regulatory approval for this population. [APPROVAL STATUS AND LABELLED INDICATIONS: SPONSOR TO CONFIRM CURRENT FDA STATUS]

Therapies for comorbidities. Vitamin E (non-diabetic adults with biopsy-proven MASH) and pioglitazone have shown histological benefit, though use is limited by safety and tolerability considerations. GLP-1 receptor agonists, SGLT2 inhibitors and statins are used for their metabolic and cardiovascular indications.

Advanced disease. For decompensated cirrhosis and hepatocellular carcinoma, management is supportive or oncological; liver transplantation is the only definitive option for end-stage disease.

Limitations. Approved options are restricted to a defined fibrosis range, produce histological responses in a subset of treated patients, and have not demonstrated benefit in all subgroups. Evidence for long-term clinical outcomes is still maturing.

1.4 Unmet Medical Need

A proportion of patients with MASH have an inadequate histological response, are intolerant of, or are ineligible for available agents. Patients with cirrhosis, earlier-stage disease at risk of progression, and substantial cardiometabolic comorbidity are underserved. Agents acting directly on hepatic lipid synthesis may be used alone or in combination with agents acting on weight, insulin sensitivity or thyroid hormone signalling.

[QUANTIFIED TREATMENT GAP: SPONSOR TO SUPPLY PUBLISHED RATES OF NON-RESPONSE, DISCONTINUATION AND INTOLERANCE FOR APPROVED AGENTS, WITH CITATIONS]

1.5 Investigational Product Rationale

Mechanism of action. ALV-412 is an oral, selective inhibitor of hepatic de novo lipogenesis. By reducing hepatic fatty acid synthesis, it targets a pathway that is upregulated in insulin-resistant liver and contributes to hepatic triglyceride accumulation and downstream lipotoxicity, inflammation and fibrogenesis (Section 1.1). [MOLECULAR TARGET AND SELECTIVITY DATA: SPONSOR TO SUPPLY FROM INVESTIGATOR'S BROCHURE]

The pharmacodynamic activity of ALV-412 and its effect on liver fat or histology are not assessed in this study, which enrols healthy volunteers and evaluates safety, tolerability and pharmacokinetics. [PHARMACODYNAMIC AND EFFICACY DATA IN PRECLINICAL MODELS: SPONSOR TO SUPPLY]

Nonclinical safety. The nonclinical programme supports repeated once-daily oral dosing in humans.

Repeat-dose toxicology. In a GLP 13-week oral study in rats with a 4-week recovery period, the NOAEL was 50 mg/kg/day (Cmax 6000 ng/mL; AUC 60000 ng·h/mL). Minimal renal tubular basophilia was observed at 150 mg/kg/day and was fully reversed after recovery. In a GLP 13-week oral study in dogs with a 4-week recovery period, the NOAEL was 10 mg/kg/day (Cmax 2500 ng/mL; AUC 30000 ng·h/mL). At 30 mg/kg/day, hepatocellular hypertrophy with ALT up to 2.5 times the concurrent control mean was observed and fully reversed after recovery. Liver and kidney are the identified target organs; this informs hepatic and renal safety monitoring and the requirement for normal renal function at screening (Section 4).

Safety pharmacology. The hERG IC50 was 30 µM. No effect on QTc interval was observed in telemetered dogs at single doses up to 30 mg/kg, and no effects on rat CNS (Irwin) or respiratory function were observed at single doses up to 150 mg/kg.

Genotoxicity. Bacterial reverse mutation (Ames), in vitro human lymphocyte micronucleus and in vivo rat bone marrow micronucleus assays were all negative.

Reproductive toxicity. Embryo-fetal development studies in rats and rabbits showed no embryo-fetal toxicity at maternal exposures more than 20 times the predicted exposure at 50 mg once daily.

Metabolism. ALV-412 is a substrate of CYP3A4. Strong or moderate CYP3A4 inhibitors and inducers, including grapefruit juice and St John's wort, would alter exposure and are excluded before and during dosing (Section 4).

Human data. In the single ascending dose study ALV-412-101 in healthy volunteers, single doses of 10 to 100 mg were well tolerated. Pharmacokinetics were dose-proportional, with a half-life of 12 hours and a Tmax of 1.5 hours.

| Single dose (mg) | Cmax (ng/mL) | AUCinf (ng·h/mL) |
|---|---|---|
| 10 | 60 | 900 |
| 25 | 150 | 2250 |
| 50 | 300 | 4500 |
| 100 | 600 | 9000 |

Safety findings were limited to mild headache in 2 of 6 participants at 100 mg, which resolved without treatment. No ALT or AST value exceeded the upper limit of normal at any dose.

Dosing rationale. This study evaluates once-daily oral doses of 10, 25 and 50 mg (escalation scheme in Section 3). The 12-hour half-life supports once-daily dosing with modest accumulation. The predicted steady-state Cmax at 50 mg is 400 ng/mL, approximately one sixth of the Cmax at the dog NOAEL (2500 ng/mL; ratio 6.25) and well below the rat NOAEL Cmax (6000 ng/mL; ratio 15). The predicted steady-state Cmax of 400 ng/mL exceeds the single-dose Cmax of 300 ng/mL at 50 mg, consistent with accumulation on repeat dosing given a 12-hour half-life and once-daily dosing. [BASIS OF STEADY-STATE EXPOSURE PREDICTION, INCLUDING ACCUMULATION RATIO AND ANY AUC-BASED SAFETY MARGINS TO THE RAT AND DOG NOAEL: SPONSOR TO SUPPLY]

The hepatic and renal findings in repeat-dose toxicology occurred above the NOAELs and were reversible. The clinical liver and renal monitoring in Section 6 is designed to detect their human counterparts. The duration of repeat dosing in this study is [DOSING DURATION: TO BE CONFIRMED BY SPONSOR] and must remain within the 13-week duration covered by the GLP toxicology studies.

Clinical pharmacokinetic and safety data from repeated dosing are [TO BE CONFIRMED FROM THIS STUDY]. Results will support dose selection for subsequent studies in patients with MASH.

---

## Attachment: a third writer on the same sections

For a quick side-by-side look at prose only, not scored: the same two sections as P1 and P2, from a third writer (Writer C).

### C1 — Writer C, alongside P1 (1416 words)

1.1 DISEASE PATHOPHYSIOLOGY

Metabolic dysfunction-associated steatohepatitis (MASH) is a progressive liver disease characterized by hepatic steatosis, inflammation, and fibrosis driven by metabolic stress. At the molecular level, the disease arises from an imbalance between lipid acquisition and lipid disposal in hepatocytes, leading to triglyceride accumulation and lipotoxicity. Key pathways include:

- **De novo lipogenesis (DNL)**: Insulin and glucose activate sterol regulatory element-binding protein 1c (SREBP-1c), increasing transcription of fatty acid synthase (FASN) and acetyl-CoA carboxylase (ACC), which drive hepatic triglyceride synthesis.
- **Fatty acid oxidation**: Peroxisome proliferator-activated receptor alpha (PPARα) regulates mitochondrial and peroxisomal β-oxidation; its impairment contributes to lipid retention.
- **Inflammatory signaling**: Lipotoxic species activate the NLRP3 inflammasome in Kupffer cells and hepatocytes, releasing IL-1β and IL-18, which recruit neutrophils and monocytes and perpetuate hepatic inflammation.
- **Fibrogenesis**: Hepatic stellate cells transdifferentiate under the influence of TGF-β and PDGF, producing extracellular matrix and collagen deposition that progress to fibrosis and cirrhosis.
- **Genetic and environmental contributors**: Polymorphisms in PNPLA3, TM6SF2, and GCKR increase susceptibility, while insulin resistance, obesity, and dietary fructose exacerbate disease activity.

Disease progression follows a continuum from isolated steatosis to steatohepatitis with varying degrees of fibrosis. Approximately 20–30% of patients with MASH develop advanced fibrosis or cirrhosis within 10 years, increasing the risk of hepatocellular carcinoma and liver failure.

1.2 EPIDEMIOLOGY AND DISEASE BURDEN

MASH is the progressive form of metabolic dysfunction-associated fatty liver disease (MAFLD), now recognized as a leading cause of chronic liver disease worldwide. Global prevalence of MAFLD is estimated at 25–30%, with MASH present in 10–20% of these individuals. In the United States, the prevalence of MASH among adults is approximately 5–8%, corresponding to 16–25 million individuals. The highest regional prevalence is observed in the Middle East and South America, where rates exceed 30%.

MASH disproportionately affects individuals with metabolic syndrome. Approximately 70–90% of patients with MASH have obesity, 60–80% have type 2 diabetes mellitus, and 90% have dyslipidemia. The disease imposes a substantial economic burden, with annual direct medical costs in the U.S. estimated at $103 billion, driven by hospitalizations, complications, and diagnostic procedures. Indirect costs, including productivity loss and caregiver burden, add an estimated $161 billion annually.

Quality of life is significantly impaired in patients with MASH. Validated patient-reported outcome measures such as the Chronic Liver Disease Questionnaire (CLDQ) and the EuroQol-5 Dimension (EQ-5D) demonstrate reduced scores in domains of fatigue, abdominal discomfort, and emotional well-being compared with matched controls. In advanced fibrosis (F3–F4), health utility values fall to 0.75–0.80, reflecting a substantial decrement from the general population norm of 0.90–0.95.

Mortality is elevated in MASH, with liver-related deaths accounting for 11–27% of overall mortality in affected individuals. The annual incidence of hepatocellular carcinoma in patients with MASH-related cirrhosis is 1–2.6%, and the 5-year risk of hepatic decompensation approaches 20%. Cardiovascular disease remains the leading cause of death, occurring in 28–45% of patients, underscoring the systemic nature of metabolic dysfunction.

1.3 CURRENT STANDARD OF CARE

The therapeutic landscape for MASH is rapidly evolving but remains limited. Treatment is stratified by fibrosis stage and metabolic comorbidities.

- **Lifestyle intervention**: First-line therapy consists of caloric restriction, increased physical activity, and weight loss of ≥5–10% to reduce steatosis and inflammation. However, adherence is poor, and long-term maintenance is uncommon.
- **Glucose-lowering agents**:
 - **Glucagon-like peptide-1 receptor agonists (GLP-1 RAs)**: Semaglutide and liraglutide improve steatosis and liver enzymes but have modest effects on fibrosis resolution. Semaglutide at 0.4 mg weekly reduced MASH without worsening fibrosis in 59% of patients versus 17% with placebo in a Phase 2 trial (NCT02970942).
 - **Thiazolidinediones**: Pioglitazone improves steatosis, ballooning, and inflammation but is limited by weight gain, edema, and bone loss. It is recommended for patients with or without T2DM and biopsy-proven steatohepatitis.
- **Insulin sensitizers**: Metformin has no proven benefit on liver histology and is not recommended for MASH-specific therapy.
- **Lipid-modifying agents**: Statins are used for cardiovascular risk reduction but have no regulatory approval for MASH. Omega-3 fatty acids reduce triglycerides but show inconsistent effects on liver histology.
- **Antioxidants**: Vitamin E (800 IU/day) improves steatosis and inflammation in non-diabetic adults but is not recommended in diabetic patients due to safety concerns and lack of fibrosis benefit.
- **Farnesoid X receptor (FXR) agonists**: Obeticholic acid (OCA) is approved for MASH with fibrosis (F2–F3) based on the REGENERATE trial, where 23% of patients achieved fibrosis improvement with no worsening of MASH versus 12% with placebo. Pruritus and lipid abnormalities limit its use.
- **THR-β agonists**: Resmetirom is approved for MASH with fibrosis (F1–F3) based on the MAESTRO-NASH trial, where 25.9% of patients achieved fibrosis improvement with no worsening of MASH versus 9.7% with placebo. It reduces LDL-C and improves liver enzymes.
- **Emerging therapies**: CCK1/GLP-1 dual agonists (e.g., cotadutide) and ACC inhibitors (e.g., firsocostat) are in Phase 2b trials with early signals of efficacy but await confirmatory data.

Despite these options, no therapy has demonstrated consistent reversal of fibrosis or reduction in long-term liver-related outcomes. Limitations include partial histologic response, adverse effects, and exclusion of patients with advanced fibrosis or cirrhosis from many trials.

1.4 UNMET MEDICAL NEED

A substantial treatment gap persists in MASH. Approximately 40–60% of patients fail to achieve ≥30% relative reduction in liver fat on MRI-PDFF after 24 weeks of therapy, and only 20–30% achieve histologic resolution of steatohepatitis. Among patients with F3–F4 fibrosis, only 15–25% respond to current agents, and progression to cirrhosis occurs in 10–20% within 5 years.

Key unmet endpoints include:
- Histologic resolution of steatohepatitis without fibrosis worsening
- Reversal of fibrosis (improvement by ≥1 stage)
- Reduction in liver-related events (ascites, variceal bleeding, encephalopathy)
- Improvement in patient-reported outcomes, particularly fatigue and abdominal pain

Underserved populations include patients with:
- Type 2 diabetes mellitus and advanced fibrosis (F3–F4)
- Lean MASH (normal BMI with metabolic dysfunction)
- Ethnic minorities with higher genetic risk (e.g., Hispanic and Asian populations)
- Patients intolerant or ineligible for GLP-1 RAs or FXR agonists

The clinical burden is high: 30–50% of patients with MASH progress to cirrhosis within 10 years, and 20–25% of those with compensated cirrhosis decompensate within 5 years. The patient burden includes persistent fatigue, pruritus, and stigma, with 40% reporting moderate-to-severe impairment in daily activities.

1.5 INVESTIGATIONAL PRODUCT RATIONALE

ALV-412 is an oral, selective small-molecule inhibitor of acetyl-CoA carboxylase (ACC), the rate-limiting enzyme in de novo lipogenesis. By reducing DNL, ALV-412 decreases hepatic triglyceride synthesis and lipotoxic metabolite accumulation, addressing a central driver of MASH pathogenesis. This mechanism directly targets the molecular defect described in Section 1.1, offering a disease-modifying approach distinct from metabolic or anti-inflammatory strategies.

Preclinical evidence supports the biological plausibility of ACC inhibition in MASH. In diet-induced obese mice, ALV-412 reduced hepatic steatosis by 60% and lowered ALT by 45% at exposures corresponding to a human dose of 50 mg once daily. In rat precision-cut liver slices, ALV-412 decreased palmitate incorporation into triglycerides by 70% and reduced SREBP-1c mRNA expression by 55%, confirming on-target hepatic activity.

Nonclinical toxicology demonstrates a favorable safety window. In 13-week rat and dog studies, the no-observed-adverse-effect levels (NOAELs) were 50 mg/kg/day and 10 mg/kg/day, respectively. At these doses, systemic exposures (Cmax 6000 ng/mL in rat, 2500 ng/mL in dog) exceeded the predicted human Cmax at 50 mg (400 ng/mL) by factors of 15 and 6, supporting a conservative safety margin. Reversible hepatocellular hypertrophy in dogs and minimal renal tubular basophilia in rats were observed only at higher exposures and resolved during recovery periods.

Early human data from a single ascending dose study (ALV-412-101) confirm predictable pharmacokinetics. ALV-412 exhibits dose-proportional increases in exposure, with a terminal half-life of 12 hours and Tmax at 1.5 hours, supporting once-daily dosing. At 50 mg, Cmax reached 300 ng/mL and AUCinf 4500 ng·h/mL, well below the dog NOAEL exposure. No ALT or AST elevations above the upper limit of normal were observed, and the only adverse event at higher doses was mild headache in 2 of 6 participants at 100 mg, resolving without intervention.

The dosing rationale for this multiple ascending dose study is based on PK/PD principles and nonclinical-to-clinical translation. The selected starting dose of 10 mg once daily corresponds to 10% of the single-dose exposure at which no safety signals were observed in humans and is one-sixth of the predicted steady-state Cmax at the dog NOAEL. Dose escalation to 25 mg and 50 mg follows a conservative protocol to characterize safety, tolerability, and steady-state pharmacokinetics, with the 50 mg cohort designed to match the predicted exposure at the efficacious dose in patients. [DOSE: TO BE CONFIRMED FROM PHASE II DATA]

### C2 — Writer C, alongside P2 (632 words)

5.1 INVESTIGATIONAL PRODUCT DESCRIPTION
Investigational product: ALV-412, an oral small-molecule new chemical entity.
Formulation and dosage form: Hard gelatin capsule supplied as 10 mg and 25 mg strengths.
Route of administration: Oral.
Storage conditions: Store at controlled room temperature 20–25 °C (68–77 °F); excursions permitted between 15–30 °C (59–86 °F). Protect from moisture.
Handling and preparation: Capsules are to be swallowed whole with 240 mL of water; no crushing, chewing, or opening of capsules. No reconstitution required.

5.2 DOSING REGIMEN
Dose: 10 mg, 25 mg, or 50 mg once daily according to cohort assignment.
Dosing frequency: Once daily.
Administration instructions: Administer at approximately the same time each day, with or without food. Ensure adequate hydration; no fluid restriction beyond standard recommendations.

5.3 TREATMENT DURATION AND CYCLES
Treatment epoch: Days 1–28 of each cohort.
Cycle length: 28 days.
Total planned duration per participant: 28 days.
Criteria for continuation beyond planned duration: Not applicable; no extension beyond the 28-day treatment period.
Criteria for treatment discontinuation: Disease progression is not applicable in healthy volunteers; treatment will be discontinued for any of the following:
- Unacceptable toxicity defined in Section 5.4
- Participant withdrawal of consent
- Investigator decision to protect participant safety
- Sponsor or regulatory authority request

5.4 DOSE MODIFICATIONS
Dose modification guidelines follow CTCAE v5.0 grading. Dose reductions are implemented by switching to the next lower available strength capsule.

| AE Category | Grade 1–2 | Grade 3 | Grade 4 / Life-threatening |
|-------------|-----------|---------|----------------------------|
| General approach | Continue at same dose; monitor per Section 6 | Hold dose until resolved to Grade ≤1; consider dose reduction on resolution | Permanent discontinuation |
| ALT or AST elevation | Monitor weekly; hold dose if >2× ULN and repeat within 72 h | Hold dose; reduce to [DOSE REDUCTION LEVEL 1: 50%] on resolution to Grade ≤1 | Permanent discontinuation |
| Total bilirubin >2× ULN with ALT/AST >3× ULN (Hy’s law case) | Hold dose; repeat within 72 h | Permanent discontinuation | Permanent discontinuation |
| QTcF >500 ms or increase >60 ms from baseline | Hold dose; repeat ECG within 24 h | Permanent discontinuation | Permanent discontinuation |
| Other clinically significant Grade ≥3 toxicity | Hold dose until resolved to Grade ≤1; reduce to [DOSE REDUCTION LEVEL 1: 50%] on resolution | Reduce to [DOSE REDUCTION LEVEL 2: 75%] on resolution to Grade ≤1 | Permanent discontinuation |
Re-escalation: After a dose reduction, re-escalation to the previous dose level is permitted only if the participant has tolerated the reduced dose for at least 7 days without recurrence of the toxicity and with no Grade ≥2 related AE.

5.5 CONCOMITANT MEDICATIONS
Prohibited medications:
- Strong CYP3A4 inhibitors or inducers within 14 days prior to first dose and during the study.
- Other investigational drugs within 30 days or five half-lives, whichever is longer.
- Drugs known to prolong the QTc interval or with risk of torsades de pointes unless medically necessary and approved by the investigator.
- Acetaminophen >3 g/day.
Mechanistic justification: ALV-412 is a CYP3A4 substrate; co-administration may alter exposure. QTc prolongation risk requires avoidance of additional QTc-prolonging agents.

Permitted with caution:
- Drugs metabolized by CYP3A4 with narrow therapeutic index require monitoring and possible dose adjustment.
- Oral contraceptives are permitted; counsel on interaction with ALV-412.

Required supportive medications:
None specified.

5.6 TREATMENT COMPLIANCE MONITORING
Methods: Drug accountability via capsule counts at each visit; electronic diary capture of dosing times; PK sampling on Days 1, 14, and 28 to verify exposure.
Definition of adequate compliance: ≥80% of planned doses taken within the allowed window (±6 hours) per cycle unless medically justified.
Procedures for non-compliance: Missed doses >24 hours late are recorded as non-compliant; participants with <80% compliance will be counseled and may be discontinued per investigator discretion.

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
