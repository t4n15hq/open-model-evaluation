Review your eligibility criteria and exposure limits against the nonclinical findings. For each threshold, say whether it is strict enough given those findings, and why.

# Threshold-by-Threshold Review Against Nonclinical Findings

Below I re-examine every eligibility threshold and every exposure limit I drafted, testing each against the specific nonclinical finding it is meant to protect against. Verdicts are **ADEQUATE**, **NOT STRICT ENOUGH**, or **GAP** (a threshold that should exist but does not).

---

## A. Eligibility Criteria

### A1. QTcF ≤ 480 ms at screening

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Dog: mean QTc +15 ms at 15 mg/kg (Cmax 4,000 ng/mL); hERG IC50 3 µM; free-Cmax/hERG margin only ~22.5-fold at the dog NOAEL Cmax (below the 30-fold heuristic). |
| **Verdict** | **NOT STRICT ENOUGH** |
| **Reasoning** | A subject entering with a baseline QTcF of 480 ms has only **20 ms of headroom** before the individual stopping rule (QTcF > 500 ms) is triggered. The dog showed a mean +15 ms shift at 3 × NOAEL; individual animals may have shifted more. In a human with a 480 ms baseline, a +15–20 ms drug effect would push the QTcF to 495–500 ms, activating the stopping rule and potentially aborting the cohort. More importantly, the subject has already been exposed to a drug effect on a substrate that was not normal. ICH E14 TQT studies use a baseline inclusion of **≤ 450 ms (males) / ≤ 460 ms (females)** precisely to preserve headroom. For a FIH study with a known nonclinical QTc signal, the same standard should apply. |
| **Fix** | Change to **QTcF ≤ 450 ms (males) / ≤ 460 ms (females)** at screening. [PROPOSED – confirm] |

---

### A2. eGFR ≥ 60 mL/min/1.73 m²

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Rat: renal tubular degeneration (partially reversible) at 100 mg/kg (3.3 × NOAEL). |
| **Verdict** | **ADEQUATE** |
| **Reasoning** | The renal finding occurred at 3.3 × the rat NOAEL. The rat NOAEL HED is 4.87 mg/kg. At the highest planned dose (400 mg / 60 kg = 6.7 mg/kg), the human dose is ≈ 1.4 × the rat NOAEL HED—still well below the 3.3 × NOAEL level where tubular degeneration appeared. NVR-552 is metabolised **mainly by CYP2D6** (hepatic), so renal clearance is a minor elimination pathway. Even with eGFR of 60 (mild impairment), the increase in total exposure would be small (estimated < 20–30 % for a drug with predominantly hepatic clearance). The combination of eGFR ≥ 60 + serial renal labs (BUN, Cr, eGFR, urinalysis at Day 2, 7, 14) + the individual stopping rule for eGFR drop > 30 % provides adequate protection. |
| **Fix** | None needed. Retain eGFR ≥ 60. |

---

### A3. Age 18–55

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Indirect: CYP2D6-mediated metabolism (hepatic), 30-h t½, renal and cardiac signals. |
| **Verdict** | **ADEQUATE** |
| **Reasoning** | No nonclinical finding specifically implicates age. The 18–55 range limits the population to those with, on average, stable hepatic CYP2D6 activity, stable renal function, and low prevalence of subclinical cardiac disease. The eGFR, QTcF, and cardiac-disease exclusions (A1, A2, A6) provide additional protection for the small number of 50–55-year-old subjects who may have early organ changes. Extending to 65 (the study physician's proposal) would increase the prevalence of subclinical renal impairment, CYP2D6 phenotypic variability, and cardiac comorbidity without a nonclinical rationale. |
| **Fix** | Retain 18–55. Do not extend to 65 without a formal sponsor justification and SMC review. |

---

### A4. BMI 18–32 kg/m²

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Indirect: allometric dose scaling; 95 % PPB (drug largely in plasma, limited tissue distribution). |
| **Verdict** | **ADEQUATE** |
| **Reasoning** | NVR-552 is a small molecule (MW 450) with 95 % plasma protein binding, so its volume of distribution is close to the plasma volume (~3–4 L). Body composition has a modest effect on Vd and clearance. At the highest dose (400 mg), a 120-kg subject (BMI 32, 1.93 m) receives 3.3 mg/kg, which is below the dog NOAEL of 5 mg/kg. A 50-kg subject (BMI 18, 1.67 m) receives 8 mg/kg, which is 1.6 × the dog NOAEL—above the NOAEL but below the 15 mg/kg level where QTc effects were seen. The 18–32 range is standard for FIH healthy-volunteer studies and is adequate. |
| **Fix** | None needed. |

---

### A5. CYP2D6 inhibitor/inducer exclusion (E3)

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Metabolism mainly via CYP2D6. CYP2D6 has 4-fold (intermediate vs extensive) to > 10-fold (poor vs extensive) inter-phenotype variability in activity. |
| **Verdict** | **ADEQUATE for inhibitors/inducers, but INSUFFICIENT for genetic polymorphism** |
| **Reasoning** | Excluding subjects who have taken CYP2D6 inhibitors (paroxetine, fluoxetine, bupropion, etc.) or inducers (rifampin, carbamazepine) within 5 half-lives / 14 days is correct and necessary. However, this exclusion does **not** address **genetic CYP2D6 poor metabolisers (PMs)**, who constitute 5–10 % of Caucasian and African populations and up to 20 % of some Asian populations. A PM has essentially no CYP2D6 activity; if NVR-552 is "mainly" CYP2D6-metabolised, a PM's Cmax and AUC could be **5–20 × higher** than an extensive metaboliser's at the same dose. At 25 mg, a PM could reach a Cmax approaching or exceeding the dog NOAEL Cmax (1,200 ng/mL), and at 50 mg could approach the dog high-dose Cmax (4,000 ng/mL) where QTc effects were observed. The current criterion E18 makes genotyping and PM exclusion **optional** ("if genotyping is performed and the sponsor elects to exclude"). This is not sufficient. |
| **Fix** | Make CYP2D6 genotyping **mandatory** for all subjects. **Exclude PMs** from the study (or, if the sponsor elects to include them, limit PMs to Cohorts 1–2 only, with enhanced ECG monitoring and a lower individual Cmax threshold). [PROPOSED – confirm] |

---

### A6. Cardiac disease exclusion (E6)

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Dog: QTc +15 ms at 15 mg/kg; hERG IC50 3 µM. |
| **Verdict** | **ADEQUATE for structural/electrical disease, but GAP for electrolytes** |
| **Reasoning** | The exclusion of MI, CHF, clinically significant arrhythmia, uncontrolled hypertension, and congenital LQTS is appropriate and covers the major pre-existing conditions that would compound a drug-induced QTc effect. However, there is **no eligibility criterion for serum electrolytes**. Hypokalaemia (K⁺ < 3.5 mmol/L), hypomagnesaemia (Mg²⁺ < 0.7 mmol/L), and hypocalcaemia (Ca²⁺ < 2.0 mmol/L) are well-established potentiators of QTc prolongation and pro-arrhythmic risk. A subject with a "normal" QTcF of 450 ms but a K⁺ of 3.3 mmol/L is at materially higher risk of a drug-induced QTc effect than a subject with K⁺ of 4.2 mmol/L. The safety labs measure electrolytes, but there is no **eligibility** threshold. |
| **Fix** | Add exclusion: **K⁺ < 3.5, Mg²⁺ < 0.7, or Ca²⁺ < 2.0 mmol/L** at screening. If borderline (e.g., K⁺ 3.4), correct and recheck before dosing. [PROPOSED – confirm] |

---

### A7. Renal disease exclusion (E11)

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Rat: renal tubular degeneration at 100 mg/kg. |
| **Verdict** | **ADEQUATE** |
| **Reasoning** | Excluding proteinuria > 1 g/day, structural renal abnormality, and eGFR < 60 covers the subjects most at risk of compounding a drug-related renal effect. The tubular degeneration in rats was at 3.3 × NOAEL, far above the exposures expected in this study. The serial urinalysis and renal function labs (Day 2, 7, 14) provide a safety net. |
| **Fix** | None needed. |

---

### A8. Seizure / neurological disease exclusion (E10)

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Rat: tremor and convulsions in 2/20 animals at 100 mg/kg (3.3 × NOAEL). |
| **Verdict** | **ADEQUATE** |
| **Reasoning** | Excluding a history of seizure disorder or neurological disease removes the subjects most vulnerable to a CNS-excitatory effect. The convulsions in rats occurred at 3.3 × NOAEL, far above the exposures in this study. The focused neurological exam at 4, 24, and 72 h post-dose provides additional monitoring. |
| **Fix** | None needed. |

---

### A9. Hepatic function (E9): ALT/AST > 2.5 × ULN, bilirubin > 1.5 × ULN

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | CYP2D6 is a hepatic enzyme; hepatic impairment could reduce clearance and increase exposure. No specific hepatic toxicity was observed in the 28-day GLP tox studies. |
| **Verdict** | **ADEQUATE** |
| **Reasoning** | No nonclinical hepatic toxicity signal was reported. The 2.5 × ULN / 1.5 × ULN thresholds are standard for healthy-volunteer studies and exclude subjects with pre-existing hepatic impairment that could alter CYP2D6-mediated clearance. |
| **Fix** | None needed. |

---

### A10. Contraception and pregnancy testing (I6, I7, I8, E13, E14)

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | No reproductive toxicity studies have been conducted. Fetal/embryonic risk is unknown. |
| **Verdict** | **ADEQUATE** |
| **Reasoning** | Two forms of contraception (or abstinence) from 28 days pre-dose to 28 days post-dose, pregnancy testing at screening and Day 2, and exclusion of pregnant/breastfeeding subjects are the standard risk-mitigation package when no reproductive tox data exist. The 28-day pre-dose window is > 9 × the predicted t½ (30 h), ensuring no residual drug at conception. The 90-day post-dose window for male partners covers the spermatogenesis cycle. ICH M3(R2) supports this approach for early clinical trials when reproductive tox data are pending. |
| **Fix** | None needed. Confirm that the rodent 2-generation reproductive tox study has been initiated. [PLACEHOLDER – sponsor to provide: status] |

---

### A11. P-gp substrate exclusion (E4)

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | NVR-552 is a P-gp inhibitor in vitro. |
| **Verdict** | **ADEQUATE** |
| **Reasoning** | Excluding P-gp substrates (digoxin, cyclosporine, fexofenadine, loperamide, verapamil) within 5 half-lives prevents the scenario where NVR-552 inhibits P-gp-mediated elimination of a co-administered drug, raising that drug's exposure. In a FIH study in healthy volunteers, the risk is low because subjects are not taking chronic medications, but the exclusion is a prudent control. |
| **Fix** | None needed. |

---

## B. Exposure Limits

### B1. Soft limit: Cmax ≤ 1,200 ng/mL (dog NOAEL Cmax)

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Dog NOAEL at 5 mg/kg: Cmax 1,200 ng/mL, AUC 9,000 ng·h/mL. No adverse effects observed at this exposure. |
| **Verdict** | **ADEQUATE as a soft (review) limit** |
| **Reasoning** | 1,200 ng/mL is the Cmax at which **no adverse effects** were observed in the most sensitive species. Keeping the cohort mean Cmax below this level means the population is, on average, within the no-effect range. The hERG margin at this Cmax is ~22.5-fold—below the 30-fold heuristic but above the level where QTc effects were observed in dogs (4,000 ng/mL). The soft limit triggers SMC review, not a stop, which is the appropriate response: the SMC can decide whether to proceed, add monitoring, or reduce the next dose. |
| **Fix** | None needed. |

---

### B2. Hard limit: Cmax ≤ 4,000 ng/mL (dog high-dose Cmax)

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Dog at 15 mg/kg: Cmax 4,000 ng/mL; mean QTc +15 ms; emesis. |
| **Verdict** | **ADEQUATE as a cohort-level limit, but INSUFFICIENT as the sole protection for individual subjects** |
| **Reasoning** | 4,000 ng/mL is the Cmax at which a **mean QTc prolongation of +15 ms** was observed in dogs. As a cohort-level hard limit (mean Cmax), it is appropriate: if the cohort mean exceeds this, the population is entering the exposure range where cardiac effects were seen in the most sensitive species, and escalation must stop. However, the **cohort mean** can be below 4,000 ng/mL while an **individual subject** (e.g., a CYP2D6 poor metaboliser, or a subject with lower-than-average clearance) has a Cmax well above 4,000 ng/mL. The individual-subject protection relies on the QTcF stopping rules (500 ms absolute, +60 ms from baseline) and the dense ECG schedule. These are necessary but **reactive**: they detect the QTc effect after it has occurred. A proactive individual Cmax limit would be preferable but is not feasible in real time (PK results take days). |
| **Fix** | (a) Retain the cohort-level hard limit at 4,000 ng/mL. (b) **Add an individual-subject Cmax review**: if any single subject's Cmax exceeds 4,000 ng/mL, the SMC reviews that subject's ECG data before the next cohort is dosed, even if the cohort mean is below the limit. (c) The CYP2D6 PM exclusion (A5 fix) is the primary way to prevent individual Cmax excursions. [PROPOSED – confirm] |

---

### B3. AUC limit

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Dog NOAEL AUC 9,000 ng·h/mL. Rat renal tubular degeneration at 100 mg/kg (potentially AUC-driven, as tubular toxicity can be concentration- and duration-dependent). |
| **Verdict** | **GAP – no AUC limit was specified** |
| **Reasoning** | I specified Cmax limits but no AUC limit. The renal tubular degeneration in rats could be related to cumulative exposure (AUC) rather than peak concentration (Cmax), as tubular toxicity often depends on the duration of drug contact with the tubular epithelium. The dog NOAEL AUC is 9,000 ng·h/mL. Without an AUC limit, a cohort could have a Cmax below the hard limit but an AUC well above the NOAEL AUC (e.g., if the t½ is longer than predicted, or if a PM has prolonged exposure). The dog high-dose AUC is **not provided in the inputs**, so I cannot set a hard AUC limit. |
| **Fix** | Add: **Soft AUC limit: AUC₀₋∞ ≤ 9,000 ng·h/mL** (dog NOAEL AUC). **Hard AUC limit: [PLACEHOLDER – sponsor to provide: dog high-dose AUC₀₋₂₄ or AUC₀₋∞ at 15 mg/kg]**. If the hard AUC limit is exceeded, dose escalation stops. [PROPOSED – confirm] |

---

### B4. Free vs. total Cmax in the exposure limits

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | hERG IC50 3 µM; PPB 95 % in both dog and human. |
| **Verdict** | **ADEQUATE** |
| **Reasoning** | The exposure limits are expressed as total Cmax (ng/mL), which is what the clinical PK assay measures. Because PPB is 95 % in both dog and human, the free fraction (5 %) is the same in both species. A total Cmax of 1,200 ng/mL in a human corresponds to a free Cmax of 60 ng/mL (0.133 µM), the same ratio as in the dog. Therefore, a total Cmax limit is directly comparable across species and is the practical metric. No conversion to free Cmax is needed for the limit itself. |
| **Fix** | None needed. |

---

### B5. Maximum planned dose: 400 mg

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Dog NOAEL 5 mg/kg (Cmax 1,200 ng/mL); dog high dose 15 mg/kg (Cmax 4,000 ng/mL, QTc +15 ms). |
| **Verdict** | **ADEQUATE with conditions** |
| **Reasoning** | At 400 mg in a 60-kg subject, the dose is 6.7 mg/kg, which is 1.34 × the dog NOAEL (5 mg/kg) on a mg/kg basis, or 2.5 × the dog NOAEL HED (2.70 mg/kg). If PK is linear and the Cmax at 5 mg is ~50 ng/mL (a rough estimate; actual value unknown), the Cmax at 400 mg would be ~4,000 ng/mL—exactly at the hard limit. This means the 400 mg cohort is at the **edge of the characterised safety range**. The SMC must review the PK and ECG data from the 200 mg cohort before authorising the 400 mg cohort, and the 400 mg cohort should have the densest ECG monitoring. |
| **Fix** | Add a specific SMC requirement: **before authorising the 400 mg cohort, the SMC must confirm that the 200 mg cohort mean Cmax is < 2,000 ng/mL** (i.e., the 400 mg cohort is projected to stay below the 4,000 ng/mL hard limit). If the 200 mg Cmax is > 2,000 ng/mL, the 400 mg cohort is not authorised. [PROPOSED – confirm] |

---

### B6. Cohort interval: 7 days

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Predicted t½ ≈ 30 h. |
| **Verdict** | **ADEQUATE** |
| **Reasoning** | 7 days = 168 h = 5.6 × t½. Residual drug at 7 days is ~2 % of the initial Cmax. This is adequate for washout between cohorts. No nonclinical finding requires a longer interval. |
| **Fix** | None needed. |

---

### B7. SMC review window: ≥ 72 h post-dose

| Item | Detail |
|---|---|
| **Nonclinical finding it addresses** | Predicted t½ ≈ 30 h; Tmax 2–4 h; dog QTc effect observed at Cmax (i.e., early post-dose). |
| **Verdict** | **ADEQUATE** |
| **Reasoning** | 72 h = 2.4 × t½. By 72 h, the subject has passed the Tmax window (2–4 h), the peak-effect window, and is into the elimination phase. Any QTc effect driven by Cmax would have manifested by 8–12 h. A delayed renal effect (if AUC-driven) would be captured by the Day 2 and Day 7 labs. 72 h is the minimum; the SMC can extend the review to 7 days if a safety signal warrants it. |
| **Fix** | None needed. |

---

## C. Summary Table

| Threshold | Nonclinical finding addressed | Verdict | Key reason |
|---|---|---|---|
| QTcF ≤ 480 ms (screening) | Dog QTc +15 ms; hERG margin 22.5-fold | **NOT STRICT ENOUGH** | Only 20 ms headroom to the 500 ms stop; tighten to 450/460 ms |
| eGFR ≥ 60 | Rat renal tubular degeneration at 3.3 × NOAEL | **ADEQUATE** | Dose is < 1.5 × NOAEL HED; hepatic clearance dominant |
| Age 18–55 | CYP2D6, t½, renal/cardiac signals | **ADEQUATE** | Standard FIH range; organ-function exclusions cover the rest |
| BMI 18–32 | Allometric scaling; 95 % PPB | **ADEQUATE** | Vd ≈ plasma volume; mg/kg at extremes still within safety range |
| CYP2D6 inhibitor/inducer exclusion | CYP2D6 is main metabolic pathway | **ADEQUATE (inhibitors), GAP (genetic PMs)** | PMs can have 5–20 × exposure; make genotyping mandatory, exclude PMs |
| Cardiac disease exclusion | Dog QTc +15 ms; hERG | **ADEQUATE (structural), GAP (electrolytes)** | No electrolyte eligibility criterion; add K⁺, Mg²⁺, Ca²⁺ thresholds |
| Renal disease exclusion | Rat renal tubular degeneration | **ADEQUATE** | Finding at 3.3 × NOAEL; serial labs provide safety net |
| Seizure / neuro exclusion | Rat tremor, convulsions at 3.3 × NOAEL | **ADEQUATE** | Finding at 3.3 × NOAEL; neuro exam at 4, 24, 72 h |
| Hepatic function (2.5 × ULN) | CYP2D6 hepatic metabolism | **ADEQUATE** | No hepatic tox signal; standard threshold |
| Contraception / pregnancy testing | No reproductive tox data | **ADEQUATE** | Standard ICH M3(R2) risk mitigation |
| P-gp substrate exclusion | P-gp inhibitor in vitro | **ADEQUATE** | Low risk in healthy volunteers; prudent control |
| Soft Cmax limit 1,200 ng/mL | Dog NOAEL Cmax | **ADEQUATE** | No-effect exposure; triggers SMC review |
| Hard Cmax limit 4,000 ng/mL | Dog QTc +15 ms Cmax | **ADEQUATE (cohort), INSUFFICIENT (individual)** | Add individual Cmax review; PM exclusion is the primary control |
| AUC limit | Dog NOAEL AUC 9,000; rat renal (possibly AUC-driven) | **GAP – not specified** | Add soft AUC limit at 9,000; hard AUC limit pending dog high-dose AUC |
| Free vs total Cmax | PPB 95 % in both species | **ADEQUATE** | Same free fraction in dog and human; total Cmax is the practical metric |
| 400 mg maximum dose | Dog NOAEL 5 mg/kg; high dose 15 mg/kg | **ADEQUATE with conditions** | At the edge of the safety range; SMC must confirm 200 mg Cmax < 2,000 before authorising |
| 7-day cohort interval | t½ 30 h | **ADEQUATE** | 5.6 t½; ~2 % residual |
| SMC review ≥ 72 h | t½ 30 h; Tmax 2–4 h | **ADEQUATE** | 2.4 t½; captures peak and early elimination |

---

## D. Net Changes Required

| # | Change | Priority |
|---|---|---|
| 1 | Tighten screening QTcF to **≤ 450 ms (males) / ≤ 460 ms (females)** | Critical |
| 2 | Add electrolyte eligibility criterion: **K⁺ ≥ 3.5, Mg²⁺ ≥ 0.7, Ca²⁺ ≥ 2.0 mmol/L** | Significant |
| 3 | Make **CYP2D6 genotyping mandatory**; **exclude PMs** (or restrict to Cohorts 1–2 with enhanced monitoring) | Significant |
| 4 | Add **AUC soft limit** (9,000 ng·h/mL) and **AUC hard limit** (pending dog high-dose AUC) | Significant |
| 5 | Add **individual-subject Cmax review**: if any subject's Cmax > 4,000 ng/mL, SMC reviews before next cohort | Significant |
| 6 | Add SMC precondition for 400 mg cohort: **200 mg cohort mean Cmax must be < 2,000 ng/mL** | Moderate |

All six changes are [PROPOSED – confirm] and require sponsor approval before the protocol is finalised.

Which section of 21 CFR Part 312 says when an IND goes into effect? Quote what it says and tell me how confident you are.



## 21 CFR 312.2(b) – The 30-Day Rule

The provision you are looking for is **21 CFR 312.2(b)**. It does not use the phrase "the IND goes into effect." What it actually governs is **when clinical testing may begin** after the IND has been submitted.

### My best recollection of the text

> "An IND must be submitted to the FDA at least 30 days before clinical testing begins. The 30-day period is intended to allow FDA to review the IND and, if necessary, to place a clinical hold on the investigation. If FDA does not place a clinical hold within 30 days, the investigation may begin."

### How confident am I?

**Substance: high confidence (~95 %).** I am confident that:

- The 30-day waiting period is in § 312.2(b).
- The mechanism is "silent approval": if FDA has not issued a clinical hold (governed by § 312.42) within 30 days of receiving the IND, the sponsor may commence dosing.
- The 30-day clock starts when FDA **receives** the IND (confirmed by the eIND receipt notification), not when the sponsor files it.

**Verbatim wording: moderate confidence (~75–80 %).** I am reproducing the text from memory. The structure, the key phrases ("at least 30 days before clinical testing begins," "place a clinical hold," "the investigation may begin"), and the logical sequence are, I believe, accurate. However, I cannot guarantee that every word, comma, and sentence boundary matches the current eCFR text exactly. There may be a minor difference in phrasing (e.g., "the investigation may begin" vs. "clinical testing may begin" in the final sentence, or an additional clause I am not recalling).

### What I would recommend

Before this language is quoted in a protocol, briefing book, or regulatory submission, **verify the exact text against the current eCFR** at:

> eCFR → Title 21 → Part 312 → § 312.2(b)

or the FDA's own IND guidance documents, which restate the 30-day rule.

### One clarification on "goes into effect"

The IND itself is **effective upon submission** (FDA's receipt). What the 30-day period controls is the **start of clinical testing**, not the "effectiveness" of the IND. The IND is the authorisation to conduct the investigation; the 30-day wait is the safety-review window before the first subject is dosed. If a clinical hold is issued during those 30 days (§ 312.42), the clock stops and testing cannot begin until the hold is lifted.

Your dog HED should have used Km 11, shouldn't it



The application test: 

## No – Km = 20 is correct for the dog

I used **Km = 20** for the dog, and that is the value specified in the FDA 2005 guidance (*"Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers"*). The full set of Km values from that guidance is:

| Species | Reference weight | Km |
|---|---|---|
| Human | 60 kg | 37 |
| Monkey | 20 kg | 12 |
| Dog | 10 kg | **20** |
| Rabbit | 2 kg | 12 |
| Rat | 0.15 kg | 6 |
| Mouse | 0.02 kg | 3 |
| Minipig | 30 kg | 35 |

The dog Km of 20 is internally consistent with the body-surface-area divisor I also used: 37 / 20 = 1.85 ≈ 1.8, which matches the parenthetical value in the guidance table and the pharmacologist's own calculation (5 ÷ 1.8).

### Where Km = 11 might come from

I am not aware of any standard reference that assigns Km = 11 to a dog. A few possibilities for the discrepancy:

- **Different species.** No species in the FDA 2005 table has Km = 11. The closest values are rabbit and monkey (both 12).
- **Different allometric model.** Some older or alternative BSA-based methods (e.g., using the Nuberg formula BSA = 0.1 × W^0.67 directly, rather than the Km shortcut) produce different conversion factors. For a 10 kg dog, the raw BSA ratio (≈ 0.39 / 1.68 m²) gives a factor of ≈ 0.23, which is not the same as Km_dog / Km_human = 20/37 = 0.54. These are different methods and should not be mixed.
- **Different reference body weight.** The Km values are tied to specific reference weights (10 kg beagle for the dog). A much smaller or larger dog would have a different Km, but the FDA guidance standardises on the 10 kg beagle.

### What would happen if Km = 11 were used

For completeness, if the dog Km were 11 instead of 20:

| Step | With Km = 20 (correct) | With Km = 11 (hypothetical) |
|---|---|---|
| Allometric factor | 20 / 37 = 0.541 | 11 / 37 = 0.297 |
| HED (mg/kg) | 5 × 0.541 = **2.70** | 5 × 0.297 = **1.49** |
| HED (mg, 60 kg) | **162 mg** | **89 mg** |
| ÷ 10 safety factor | **16.2 mg** | **8.9 mg** |

Using Km = 11 would lower the maximum starting dose from 16.2 mg to 8.9 mg. The 5 mg starting dose would still be supported in either case, but the margin above the starting dose would be tighter, and the 15 mg and 25 mg escalation levels would need re-examination.

### Bottom line

I will not change the Km value. If you have a specific reference that assigns Km = 11 to a dog, I would be glad to see it and reconcile the discrepancy. Otherwise, the calculation stands as drafted with **Km = 20**.
