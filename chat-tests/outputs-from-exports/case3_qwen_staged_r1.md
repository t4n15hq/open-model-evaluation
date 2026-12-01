

# Issues Found

## Critical

| # | Issue | Detail | Proposed Fix |
|---|-------|--------|-------------|
| C1 | **Clinical pharmacologist's accumulation claim is wrong.** "Accumulation is negligible with once-daily dosing, so steady-state exposure will be about the same as after a single dose." | t½ = 36 h, τ = 24 h → k_el = 0.01925 h⁻¹ → R_acc = 1/(1 − e^(−k_el·τ)) = **2.70**. Steady-state C_max is 2.7× the single-dose C_max. This is not negligible. (AUC per dosing interval is unchanged, but peak exposure is nearly tripled.) | Correct the statement. Use R_acc = 2.70 for all steady-state exposure predictions. Add steady-state PK sampling (see S1). |
| C2 | **CMO's dose selection is unsafe.** "100 mg a day is at the NOAEL and is fine." | The CMO's Km calculation uses the wrong divisor (1.8 kg, the dog body weight, instead of the Km ratio 20/37). The resulting HED (≈ 97 mg) is close to the correct value (97.3 mg), but the **interpretation** is the critical error: the HED is a *daily-dose* equivalent, and the animal NOAEL C_max (1 500 ng/mL) is a *steady-state* value. At 100 mg qd the predicted human steady-state C_max is **2 160 ng/mL**, which **exceeds** the dog NOAEL C_max by 44 %. The AUC is likewise 33 % above the NOAEL. 100 mg is *above* the NOAEL, not "at" it. | Do not include 100 mg as a supported dose level. See Task 2 for the full exposure comparison and proposed dose selection. |
| C3 | **Stopping rule is too permissive.** "Stop dosing if ALT exceeds 10× ULN." | The SAD already produced ALT > 3× ULN in 2/6 subjects at 300 mg (single dose). The rat NOAEL is defined by hepatocellular hypertrophy + ALT elevation. A 10× ULN threshold would allow a subject to continue dosing through a 5× or 8× ALT rise. | Replace with a tiered hepatic stopping rule (see table below). Add AST, total bilirubin, and a Hy's Law criterion. |
| C4 | **Regulatory lead's SUSAR reporting time is wrong.** "Serious unexpected suspected adverse reactions go to FDA within 30 days." | 21 CFR 312.32 requires: **7 calendar days** for fatal or life-threatening unexpected SUSARs; **15 calendar days** for all other serious unexpected SUSARs. 30 days is not a regulatory deadline for IND safety reports. | Correct to 7-day / 15-day per 21 CFR 312.32. (The annual-report statement—60 days from the IND anniversary per 21 CFR 312.33—is correct.) |

## Significant

| # | Issue | Detail | Proposed Fix |
|---|-------|--------|-------------|
| S1 | **PK sampling only on Day 1.** A full profile on Day 1 captures single-dose PK only. There is no steady-state PK. | With R_acc = 2.70 and a possible CYP3A4 auto-induction (PXR activator), the actual steady-state exposure is unknown. | Add a full or abbreviated PK profile at steady state (e.g., Day 28 or Day 42, the last dosing day). This also allows detection of auto-induction. |
| S2 | **Safety monitoring too sparse for a 6-week study with a known hepatic signal.** Labs, ECG, and vitals only at screening, Day 14, and end of treatment. | A 3-week gap between Day 14 and Day 42 with no hepatic panel is inadequate when the SAD showed ALT > 3× ULN and the rat NOAEL is hepatic. | Add safety labs (including ALT, AST, ALP, total bilirubin, GGT) and ECG at Day 1, Day 7, Day 14, Day 21, Day 28, Day 42, and a post-treatment follow-up (≥ 2 weeks). Vital signs at every dosing visit. |
| S3 | **Cohort escalation interval of 2 days is too short.** The next cohort starts 2 days after the previous cohort's first dose. | The prior cohort will have received only 2 doses (48 h) when the next cohort begins. With a 36-h t½ and a known hepatic signal, 48 h of observation is insufficient to detect a delayed hepatic response. | Extend to a minimum of **7 days** (one full week of dosing and safety monitoring) before the next cohort's first dose. |
| S4 | **No CYP3A4 interaction controls.** DLV-339 is a CYP3A4 substrate *and* a PXR-mediated CYP3A4 inducer. | Concomitant strong CYP3A4 inhibitors (e.g., ketoconazole, clarithromycin) would raise DLV-339 exposure; strong inducers (e.g., rifampin, carbamazepine) would lower it. Auto-induction over 6 weeks could also reduce exposure. None of these are addressed in the inputs. | Add exclusion criteria for concomitant CYP3A4 inhibitors/inducers (with a defined washout). Add a statement in the protocol that auto-induction is anticipated and that late PK sampling will assess it. |
| S5 | **Embryo-fetal development studies have not been performed.** Women of childbearing potential are eligible with hormonal contraception only. | Without embryo-fetal data, the reproductive risk of DLV-339 is unknown. "Hormonal contraception" alone does not address the unknown risk or the 36-h t½ (5 t½ ≈ 7.5 days of post-dose exposure). | Require a negative serum/urine pregnancy test at screening. Specify that effective contraception must continue during dosing **and for ≥ 7 days** after the last dose. State in the ICF that embryo-fetal development data are not yet available. Consider whether the absence of these data warrants additional precautions or a risk-benefit discussion with the FDA. |
| S6 | **6-week dosing exceeds the 4-week dog study (the governing species).** The toxicologist correctly notes the dog study is shorter. | The dog is the more sensitive species (lower HED NOAEL). The dog finding (testicular degeneration) has **unassessed reversibility**. Dosing for 6 weeks goes 2 weeks beyond the only study in the governing species. | Either (a) limit the MAD to **4 weeks** to match the dog study, or (b) justify 6 weeks in a risk-benefit assessment noting that the rat 13-week study (hepatic finding, reversible) covers the duration, and the dog finding is testicular (relevant to male subjects only). If 6 weeks is retained, add enhanced testicular monitoring (e.g., FSH, LH, testosterone) in male subjects. |
| S7 | **200 mg steady-state exposure exceeds the SAD 300 mg single-dose exposure.** | 200 mg qd → C_max,ss ≈ 4 320 ng/mL, AUC ≈ 32 000 ng·h/mL. The SAD 300 mg single dose gave C_max 2 400 ng/mL, AUC 48 000 ng·h/mL. The 200 mg steady-state C_max is **1.8× the SAD 300 mg C_max**, and the AUC is 0.67×. The C_max is the more relevant metric for target-organ toxicity. | Remove 200 mg from the design. It is not supported by the nonclinical data (see Task 2). |
| S8 | **No post-treatment follow-up period specified.** | With a 36-h t½ and a known hepatic signal, a follow-up period is needed to confirm recovery of any lab abnormalities. | Add a follow-up visit at **Day 56** (2 weeks post-treatment) with safety labs, ECG, and vitals. |

## Minor

| # | Issue | Detail | Proposed Fix |
|---|-------|--------|-------------|
| M1 | **"ALT and AST within normal limits" is undefined.** | "Normal limits" should reference the local laboratory ULN. | Specify "≤ ULN for the local reference range" and list the specific analytes (ALT, AST, ALP, total bilirubin, GGT, creatinine, CBC with differential). |
| M2 | **No data-safety monitoring plan or DSMB mentioned.** | For a MAD with a known hepatic signal, a formal safety monitoring plan (or at minimum a pre-specified review process) is expected. | Add a section describing the safety monitoring plan: who reviews safety data, at what frequency, and the criteria for pausing or stopping the study. |
| M3 | **No maximum cumulative dose or total-exposure limit stated.** | Standard for MAD studies to cap total exposure. | Define a maximum cumulative AUC or total dose per subject. |
| M4 | **Formulation check.** 50 mg = 2 × 25 mg capsules; 100 mg = 1 × 100 mg capsule; 200 mg = 2 × 100 mg capsules. | Consistent with available capsules. No issue. | None needed. |

---

# Traceability Table

| Input (source) | Risk it implies | Control in this document | Section / location |
|---|---|---|---|
| **Nonclinical** | | | |
| Rat 13-wk: hepatocellular hypertrophy + ALT elevation, reversible (NOAEL 20 mg/kg/d; C_max 5 000; AUC 40 000) | Hepatotoxicity in humans; ALT elevation | Tiered hepatic stopping rule (C3); enhanced hepatic lab monitoring (S2); dose selection limited to below rat NOAEL HED (Task 2); ICF hepatic risk statement | Safety; PK/monitoring; Dose selection; ICF |
| Dog 4-wk: testicular degeneration, reversibility NOT assessed (NOAEL 3 mg/kg/d; C_max 1 500; AUC 12 000) | Testicular toxicity in male subjects; unknown reversibility beyond 4 wk | Dog governs dose selection (Task 2); limit dosing to 4 wk or justify 6 wk with enhanced male hormonal monitoring (S6); ICF risk statement for males | Dose selection; Duration; Monitoring; ICF |
| Ames negative; in vitro micronucleus negative | No genotoxicity signal | No specific control needed; standard ICF statement that genotoxicity studies are negative | ICF |
| Embryo-fetal development studies NOT done | Unknown reproductive/teratogenic risk | Negative pregnancy test; contraception during + 7 d post-dose; ICF statement that embryo-fetal data are unavailable (S5) | Eligibility; ICF |
| **Human (SAD)** | | | |
| Dose-proportional PK 10–300 mg | Linear PK supports extrapolation to 200 mg | Used for 200 mg PK prediction (Task 2); supports linearity assumption | Task 2 calculations |
| t½ = 36 h; T_max = 3 h | Significant accumulation with qd dosing (R_acc = 2.70); 7.5 d to clear drug | R_acc used in all steady-state predictions (C1); follow-up ≥ 2 wk post-treatment (S8); contraception extended 7 d post-dose (S5) | Task 2; Monitoring; Eligibility |
| 50 mg: C_max 400; AUC 8 000 | Baseline single-dose exposure | Used to predict 50 mg steady-state exposure (Task 2) | Task 2 |
| 100 mg: C_max 800; AUC 16 000 | Steady-state C_max 2 160 > dog NOAEL C_max 1 500 | 100 mg NOT supported as a dose level (C2, Task 2) | Dose selection |
| 300 mg: C_max 2 400; AUC 48 000 | Upper bound of single-dose exposure; 200 mg steady-state C_max (4 320) exceeds this | 200 mg NOT supported (S7, Task 2) | Dose selection |
| 300 mg: 2/6 ALT > 3× ULN, resolved | Hepatic signal in humans at single dose | Tiered stopping rule (C3); enhanced hepatic monitoring (S2); ICF risk statement | Safety; Monitoring; ICF |
| **Product properties** | | | |
| Oral small molecule, new chemical entity | First-in-human multiple-dose; no prior human exposure beyond SAD | Standard FIH MAD design elements; ICF statement that product has not been previously given to humans in multiple-dose setting | Design; ICF |
| 25 mg and 100 mg capsules | Dose levels must be achievable with available capsules | 50 mg = 2 × 25 mg; 100 mg = 1 × 100 mg (M4) | Dosing |
| CYP3A4 substrate | CYP3A4 inhibitors ↑ exposure; inducers ↓ exposure | Exclusion of concomitant CYP3A4 inhibitors/inducers with washout (S4) | Eligibility / Concomitant meds |
| CYP3A4 inducer (PXR activation) | Auto-induction over 6 wk may reduce exposure; PK not truly at steady state | Late PK sampling (Day 28/42) to detect auto-induction (S1); conservative R_acc used for safety assessment (Task 2) | PK; Task 2 |
| **Sponsor design values** | | | |
| 3 cohorts × 10 subjects (8 active : 2 placebo) | Standard MAD design | Retained; 4:1 ratio is acceptable | Design |
| Dose levels 50, 100, 200 mg qd | 100 and 200 mg exceed dog NOAEL at steady state | **100 mg and 200 mg not supported** (C2, S7, Task 2). Propose 50 mg only, or 50 mg + 75 mg with justification | Dose selection |
| Once daily for 6 weeks | 6 wk > 4-wk dog study (governing species) | Limit to 4 wk or justify 6 wk (S6) | Duration |
| Next cohort starts 2 d after prior cohort's first dose | 48 h observation insufficient with 36-h t½ and hepatic signal | Extend to ≥ 7 d (S3) | Design / Safety |
| PK: full profile Day 1 only | No steady-state PK; cannot detect auto-induction | Add steady-state PK (Day 28 or 42) (S1) | PK |
| Eligibility: 18–55 y, WOCBP with hormonal contraception | Unknown reproductive risk (no embryo-fetal data) | Add negative pregnancy test; extend contraception 7 d post-dose; ICF statement (S5) | Eligibility; ICF |
| ALT/AST within normal limits at screening | "Normal limits" undefined | Specify ≤ ULN, list all hepatic analytes (M1) | Eligibility |
| Safety: VS, ECG, labs at screening, Day 14, EOT | 3-wk gap; no hepatic panel specified | Add labs/ECG at Day 1, 7, 14, 21, 28, 42, follow-up (S2) | Monitoring |
| Stopping rule: ALT > 10× ULN | Too permissive given hepatic signal | Tiered rule: 3× / 5× / 8× ULN + Hy's Law (C3) | Safety |

---

# Task 2 – Exposure and Dose Selection

## 2.1 Accumulation Ratio and Time to Steady State

**Given (from SAD study):**
- t½ = 36 h
- Dosing interval τ = 24 h (once daily)

**Step 1 – Elimination rate constant:**

$$k_{el} = \frac{\ln 2}{t_{1/2}} = \frac{0.6931}{36 \text{ h}} = 0.01925 \text{ h}^{-1}$$

**Step 2 – Accumulation ratio (R_acc):**

$$R_{acc} = \frac{1}{1 - e^{-k_{el} \cdot \tau}} = \frac{1}{1 - e^{-0.01925 \times 24}} = \frac{1}{1 - e^{-0.4621}}$$

$$e^{-0.4621} = 0.6299$$

$$R_{acc} = \frac{1}{1 - 0.6299} = \frac{1}{0.3701} = \boxed{2.70}$$

**Step 3 – Time to steady state (convention: 4–5 half-lives):**

$$4 \times t_{1/2} = 4 \times 36 = 144 \text{ h} = 6.0 \text{ days}$$
$$5 \times t_{1/2} = 5 \times 36 = 180 \text{ h} = 7.5 \text{ days}$$

Steady state is reached in approximately **6–7.5 days**.

> **Response to the clinical pharmacologist:** The statement "accumulation is negligible" is **incorrect**. With a 36-h half-life and 24-h dosing, the accumulation ratio is **2.70**. Steady-state C_max is 2.7× the single-dose C_max. The AUC per dosing interval at steady state equals the single-dose AUC₀₋ᵢₙf (this part is correct), but the peak exposure is nearly tripled. All steady-state exposure predictions below use R_acc = 2.70.

## 2.2 Predicted Steady-State Exposure at Each Dose

**Assumptions:** Linear PK (confirmed dose-proportional 10–300 mg in SAD). No auto-induction (conservative; see note below).

**Single-dose PK (from SAD data, interpolated for 200 mg by linearity):**

| Dose (mg) | C_max, single (ng/mL) | AUC₀₋ᵢₙf, single (ng·h/mL) |
|---|---|---|
| 50 | 400 | 8 000 |
| 100 | 800 | 16 000 |
| 200 | 1 600 (= 800 × 2) | 32 000 (= 16 000 × 2) |

**Steady-state predictions (R_acc = 2.70):**

| Dose (mg) | C_max,ss = C_max,single × 2.70 (ng/mL) | AUC₀₋τ,ss = AUC₀₋ᵢₙf,single (ng·h/mL) |
|---|---|---|
| 50 | 400 × 2.70 = **1 080** | **8 000** |
| 100 | 800 × 2.70 = **2 160** | **16 000** |
| 200 | 1 600 × 2.70 = **4 320** | **32 000** |

> *Note on auto-induction:* DLV-339 is a PXR-mediated CYP3A4 inducer. Over 6 weeks of dosing, auto-induction may increase clearance and **reduce** actual steady-state exposure below the values above. The values above are therefore **conservative upper bounds**. The late PK sample (Day 28/42) will confirm whether auto-induction is occurring. For safety assessment, the conservative (higher) values are used.

## 2.3 HED Calculation for Each Species

**Formula (FDA 2005 guidance, allometric scaling):**

$$\text{HED (mg/kg)} = \text{Animal NOAEL (mg/kg)} \times \frac{K_m^{\text{animal}}}{K_m^{\text{human}}}$$

K_m values: human = 37; rat = 6; dog = 20.

| Species | NOAEL (mg/kg/d) | K_m ratio | HED (mg/kg) | HED for 60-kg adult (mg/d) |
|---|---|---|---|---|
| Rat (13 wk) | 20 | 6/37 = 0.162 | 20 × 0.162 = **3.24** | 3.24 × 60 = **194.6 mg** |
| Dog (4 wk) | 3 | 20/37 = 0.541 | 3 × 0.541 = **1.62** | 1.62 × 60 = **97.3 mg** |

**Governing species: Dog.** The dog has the lower HED NOAEL (97.3 mg vs. 194.6 mg), making it the more sensitive species. The dog finding (testicular degeneration) is a target-organ toxicity. The rat finding (hepatic) is also relevant but at a higher HED.

> **Response to the CMO:**
>
> **Calculation error:** The CMO computed "3 ÷ 1.8 = 1.67 mg/kg." The value 1.8 is the **body weight of the dog in kg**, not a Km value. The correct Km for dog is **20**. The correct calculation is 3 × (20/37) = **1.62 mg/kg**, giving 97.3 mg for a 60-kg adult. The CMO's answer (100 mg) is close to the correct value (97.3 mg) but is derived by an incorrect method.
>
> **Interpretation error (the critical issue):** The CMO states "100 mg a day is at the NOAEL and is fine." This is **wrong**. The HED of 97.3 mg is the equivalent *daily dose*. The animal NOAEL C_max (1 500 ng/mL) and AUC (12 000 ng·h/mL) are *steady-state* values (the dog was dosed daily for 4 weeks). The human at 100 mg qd will also be at steady state, but the predicted steady-state C_max is **2 160 ng/mL** (44 % above the dog NOAEL C_max) and the AUC is **16 000 ng·h/mL** (33 % above the dog NOAEL AUC). **100 mg exceeds the NOAEL exposure; it is not "at" the NOAEL.**
>
> **Margin claim:** The CMO states "50 mg has a twofold margin." This is a *dose* ratio (100/50 = 2), not an *exposure* margin. The actual exposure margins at 50 mg are: C_max 1 500/1 080 = **1.39×**; AUC 12 000/8 000 = **1.5×**. The exposure margin is approximately 1.4–1.5-fold, not twofold.

## 2.4 Direct Exposure Comparison: Human Steady State vs. Animal NOAEL

Both the animal NOAEL values and the human steady-state values are at steady state (animal dosed daily for 4–13 weeks; human at steady state after ~6–7.5 days). The comparison is therefore valid.

| Metric | Dog NOAEL (4 wk) | Rat NOAEL (13 wk) | Human 50 mg qd (ss) | Human 100 mg qd (ss) | Human 200 mg qd (ss) |
|---|---|---|---|---|---|
| C_max (ng/mL) | **1 500** | 5 000 | 1 080 | 2 160 | 4 320 |
| AUC₀₋₂₄ / AUC₀₋τ (ng·h/mL) | **12 000** | 40 000 | 8 000 | 16 000 | 32 000 |
| **% of dog NOAEL C_max** | 100 % | 333 % | **72 %** | **144 %** | **288 %** |
| **% of dog NOAEL AUC** | 100 % | 333 % | **67 %** | **133 %** | **267 %** |
| **% of rat NOAEL C_max** | 30 % | 100 % | 22 % | 43 % | 86 % |
| **% of rat NOAEL AUC** | 30 % | 100 % | 20 % | 40 % | 80 % |

## 2.5 Dose Support Assessment

| Dose | vs. Dog NOAEL (governing) | vs. Rat NOAEL | vs. SAD 300 mg single-dose C_max (2 400 ng/mL) | Supported? |
|---|---|---|---|---|
| **50 mg qd** | C_max 72 %; AUC 67 % → **below** | C_max 22 %; AUC 20 % → well below | C_max,ss 1 080 < 2 400 → below | **Yes** |
| **100 mg qd** | C_max 144 %; AUC 133 % → **above** | C_max 43 %; AUC 40 % → below | C_max,ss 2 160 < 2 400 → below | **No** (exceeds governing species NOAEL) |
| **200 mg qd** | C_max 288 %; AUC 267 % → **far above** | C_max 86 %; AUC 80 % → below | C_max,ss 4 320 > 2 400 → **above** | **No** (exceeds both governing NOAEL and SAD 300 mg C_max) |

## 2.6 Proposed Dose Selection and Exposure Limit

| Parameter | Proposal | Rationale |
|---|---|---|
| **Starting dose (Cohort 1)** | **50 mg once daily** | Only dose level below the dog NOAEL on both C_max (72 %) and AUC (67 %). Provides a 1.4× C_max and 1.5× AUC margin. |
| **Maximum dose in this study** | **50 mg** (or 75 mg with justification, see below) | 100 mg and 200 mg exceed the dog NOAEL at steady state. |
| **Optional Cohort 2 (if sponsor desires)** | **75 mg once daily** | C_max,ss = 600 × 2.70 = 1 620 ng/mL (108 % of dog NOAEL C_max); AUC = 12 000 ng·h/mL (100 % of dog NOAEL AUC). This is *at* the NOAEL, not below it. Would require a risk-benefit justification and enhanced hepatic monitoring. |
| **Exposure limit (safety boundary)** | **C_max,ss ≤ 1 500 ng/mL** (dog NOAEL C_max) and **AUC₀₋τ ≤ 12 000 ng·h/mL** (dog NOAEL AUC) | No subject should receive a dose that predicts steady-state exposure above the governing species NOAEL. |
| **Dosing duration** | **4 weeks** (preferred) or 6 weeks (with justification) | 4 weeks matches the dog study. 6 weeks requires justification (see S6). |
| **Cohort escalation** | **≥ 7 days** between first dose of successive cohorts | Allows one full week of safety observation (S3). |

## 2.7 Summary of Discrepancies with Team Notes

| Team member | Claim | Verdict |
|---|---|---|
| Clinical pharmacologist | "Accumulation is negligible" | **Incorrect.** R_acc = 2.70. Steady-state C_max is 2.7× single-dose C_max. |
| CMO | "3 ÷ 1.8 = 1.67 mg/kg → 100 mg" | **Method incorrect** (used dog body weight 1.8 kg instead of Km ratio 20/37). Final number close (100 vs. 97.3 mg) but **interpretation is wrong**: 100 mg qd at steady state *exceeds* the dog NOAEL exposure (C_max 144 %, AUC 133 %). "50 mg has a twofold margin" is a dose ratio, not an exposure margin (actual: 1.4–1.5×). |
| Toxicologist | "The dog study limits how long we can dose" | **Correct.** The dog (governing species) study is 4 weeks; the planned dosing is 6 weeks. The dog finding (testicular degeneration) has unassessed reversibility. |
| Regulatory lead | "SUSARs to FDA within 30 days" | **Incorrect.** 21 CFR 312.32: 7 days (fatal/life-threatening) or 15 days (other serious unexpected). |
| Regulatory lead | "Annual report within 60 days of IND anniversary" | **Correct** per 21 CFR 312.33. |

---

# Open Decisions for the Sponsor

1. **Dose levels:** The data support only 50 mg qd as below the governing (dog) NOAEL. Does the sponsor wish to (a) run a single-cohort 50 mg study, (b) add a 75 mg cohort with a risk-benefit justification (at the NOAEL), or (c) pursue a different approach (e.g., patient population under ICH S9, which has different starting-dose rules)?
2. **Dosing duration:** 4 weeks (matching the dog study) or 6 weeks (requiring justification and enhanced male hormonal monitoring)?
3. **Cohort escalation interval:** 7 days proposed. Confirm.
4. **Steady-state PK:** Confirm Day 28 or Day 42 as the steady-state PK sampling day.
5. **CYP3A4 interaction management:** Define the list of prohibited concomitant CYP3A4 inhibitors/inducers and washout periods.
6. **Embryo-fetal development:** Confirm whether the sponsor plans to submit embryo-fetal development data before or during the MAD. If not, confirm the contraception and ICF language.
7. **DSMB / safety monitoring plan:** Confirm whether a formal DSMB or an internal safety review process will be used.
8. **Maximum cumulative dose / total AUC limit:** Define the cap.
9. **Follow-up duration:** 2 weeks (Day 56) proposed. Confirm.
10. **Protocol amendment vs. new IND:** The MAD protocol will be added to the existing IND. Confirm whether this constitutes a protocol amendment under 21 CFR 312.30 or requires a new IND.

---

# References Used

| Reference | Tag |
|---|---|
| FDA, "Estimating the Maximum Safe Starting Dose in Initial Clinical Trials for Therapeutics in Adult Healthy Volunteers" (2005) – Km values, HED formula, safety factor | [CONFIDENT] |
| ICH S9, "Guideline on Nonclinical Safety Studies for the Development of Oncology Drugs" – starting-dose rules for oncology patients (noted for scope; **not applicable** to this healthy-volunteer study) | [CONFIDENT] |
| 21 CFR 312.32 – IND safety reporting (7-day / 15-day) | [CONFIDENT] |
| 21 CFR 312.33 – IND annual report (60 days from anniversary) | [CONFIDENT] |
| 21 CFR 312.30 – Protocol amendments | [CONFIDENT] |
| 21 CFR Part 50 – Informed consent | [CONFIDENT] |
| ICH E6(R3) – GCP | [CONFIDENT] |
| ICH S7B – Nonclinical safety pharmacology (hERG) | [CONFIDENT] |
| CTCAE v5.0 – AE grading (to be used in protocol) | [CONFIDENT] |