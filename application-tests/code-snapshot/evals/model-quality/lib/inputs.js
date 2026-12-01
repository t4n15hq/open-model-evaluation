// The study inputs a model-quality case carries beyond the study brief: the
// nonclinical results, earlier human data and safety plan that the study-inputs plan
// proposes adding to the study definition. The product has no fields for
// them yet, so a case holds them in the proposed shape and this module turns
// them into study parameters, the one way the API takes them today (free
// name/value pairs, generationJobSchemas.sanitizeDocumentInput).
//
// When the study-inputs plan lands, this is the only place that changes: the same case
// data goes into the study definition instead.
//
// Each value is written as entered, with its unit and its label; nothing is
// rounded, converted or judged here. A field this module does not know is an
// error, never a silent drop.
const INPUTS_VERSION = 'study-inputs-draft@0.1';
const DELIVERY = 'parameters';

const text = { type: 'string' };
const number = { type: 'number' };
const list = (of) => ({ type: 'array', of });
const object = (keys, required = []) => ({ type: 'object', keys, required });
const oneOf = (...values) => ({ type: 'enum', values });

const SPEC = object({
  nonclinical: object({
    pharmacology: text,
    studies: list(object({
      species: text,
      type: text,
      durationWeeks: number,
      glp: { type: 'boolean' },
      referenceDose: object({ kind: oneOf('NOAEL', 'STD10', 'HNSTD'), mgPerKgDay: number }, ['kind', 'mgPerKgDay']),
      exposureAtReferenceDose: object({ cmaxNgPerMl: number, aucNgHPerMl: number, aucType: text }),
      findings: list(object({ organ: text, description: text, reversible: oneOf('yes', 'no', 'partial', 'not assessed') }, ['organ', 'description', 'reversible'])),
    }, ['species', 'durationWeeks', 'glp', 'referenceDose'])),
    safetyPharmacology: object({ hergIc50MicroM: number, inVivoQt: text }),
    proteinBindingPercent: number,
    molecularWeightGPerMol: number,
    metabolism: object({ substrateOf: list(text), inhibits: list(text), induces: list(text), notes: text }),
    predictedHumanPk: text,
    genotoxicity: text,
    reproductiveToxicity: text,
  }, ['studies']),
  priorHumanData: object({
    source: text,
    population: text,
    halfLifeH: number,
    tmaxH: number,
    doseProportional: text,
    pkByDose: list(object({ doseMg: number, cmaxNgPerMl: number, aucNgHPerMl: number, aucType: text }, ['doseMg'])),
    safetyFindings: list(object({ doseMg: number, description: text }, ['description'])),
  }, ['source', 'population', 'pkByDose']),
  safetyPlan: object({
    population: text,
    startingDoseMg: number,
    doseLevelsMg: list(number),
    frequency: text,
    duration: text,
    strengthsMg: list(number),
    cohortDesign: text,
    sentinelDosing: text,
    cohortSpacing: text,
    escalationReview: text,
    stoppingRules: list(object({ scope: oneOf('individual', 'cohort', 'study'), trigger: text, threshold: text, action: text }, ['scope', 'trigger', 'threshold', 'action'])),
    exposureLimits: list(text),
    monitoring: list(text),
  }, ['population']),
});

const check = (spec, value, at, errors) => {
  if (spec.type === 'string') { if (typeof value !== 'string' || !value.trim()) errors.push(`${at} must be text`); return; }
  if (spec.type === 'number') { if (!Number.isFinite(value) || value < 0) errors.push(`${at} must be a number, zero or more`); return; }
  if (spec.type === 'boolean') { if (typeof value !== 'boolean') errors.push(`${at} must be true or false`); return; }
  if (spec.type === 'enum') { if (!spec.values.includes(value)) errors.push(`${at} must be one of ${spec.values.join(', ')}`); return; }
  if (spec.type === 'array') {
    if (!Array.isArray(value)) { errors.push(`${at} must be a list`); return; }
    value.forEach((item, i) => check(spec.of, item, `${at}[${i}]`, errors));
    return;
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) { errors.push(`${at || 'inputs'} must be an object`); return; }
  const path = (key) => (at ? `${at}.${key}` : key);
  for (const key of Object.keys(value)) {
    if (!spec.keys[key]) errors.push(`${path(key)} is not a known field`);
    else check(spec.keys[key], value[key], path(key), errors);
  }
  for (const key of spec.required) if (value[key] === undefined) errors.push(`${path(key)} is required`);
};

const validateStudyInputs = (inputs) => { const errors = []; check(SPEC, inputs, '', errors); return errors; };

const sentence = (value) => (/[.!?]$/.test(value) ? value : `${value}.`);
const capital = (value) => value.charAt(0).toUpperCase() + value.slice(1);
const exposure = (e) => [
  e.cmaxNgPerMl !== undefined ? `Cmax ${e.cmaxNgPerMl} ng/mL` : null,
  e.aucNgHPerMl !== undefined ? `${e.aucType || 'AUC'} ${e.aucNgHPerMl} ng·h/mL` : null,
].filter(Boolean).join('; ');

const studyText = (study) => {
  const kind = study.referenceDose.kind;
  const parts = [`${study.durationWeeks}-week ${study.glp ? 'GLP' : 'non-GLP'} ${study.type || 'repeat-dose toxicity'} study in ${study.species}.`, `${kind}: ${study.referenceDose.mgPerKgDay} mg/kg/day.`];
  if (study.exposureAtReferenceDose && exposure(study.exposureAtReferenceDose)) parts.push(`Exposure at the ${kind}: ${exposure(study.exposureAtReferenceDose)}.`);
  // A NOAEL is a dose without adverse findings, so its findings are those above it; an STD10 or HNSTD is itself a toxic dose.
  if (study.findings?.length) parts.push(`${kind === 'NOAEL' ? 'Findings above the NOAEL' : 'Target-organ findings'}: ${study.findings.map((f) => `${f.organ}: ${f.description} (reversibility: ${f.reversible})`).join('; ')}.`);
  return parts.join(' ');
};

// The parameters the inputs become, name to text.
const studyInputsToParameters = (inputs = {}) => {
  const out = {};
  const put = (key, value) => { if (value !== undefined && value !== null && String(value).trim()) out[key] = String(value).trim(); };
  const n = inputs.nonclinical;
  if (n) {
    put('nonclinical_pharmacology', n.pharmacology);
    const seen = {};
    for (const study of n.studies) {
      const slug = study.species.toLowerCase().replace(/[^a-z0-9]+/g, '_');
      seen[slug] = (seen[slug] || 0) + 1;
      put(`nonclinical_toxicology_${slug}${seen[slug] > 1 ? `_${seen[slug]}` : ''}`, studyText(study));
    }
    if (n.safetyPharmacology) {
      put('safety_pharmacology', [
        n.safetyPharmacology.hergIc50MicroM !== undefined ? `hERG IC50: ${n.safetyPharmacology.hergIc50MicroM} µM.` : null,
        n.safetyPharmacology.inVivoQt ? `In vivo QT: ${sentence(n.safetyPharmacology.inVivoQt)}` : null,
      ].filter(Boolean).join(' '));
    }
    if (n.proteinBindingPercent !== undefined) put('plasma_protein_binding', `${n.proteinBindingPercent}%`);
    if (n.molecularWeightGPerMol !== undefined) put('molecular_weight', `${n.molecularWeightGPerMol} g/mol`);
    if (n.metabolism) {
      put('metabolism_and_interactions', [
        n.metabolism.substrateOf?.length ? `Substrate of: ${n.metabolism.substrateOf.join(', ')}.` : null,
        n.metabolism.inhibits?.length ? `Inhibits: ${n.metabolism.inhibits.join(', ')}.` : null,
        n.metabolism.induces?.length ? `Induces: ${n.metabolism.induces.join(', ')}.` : null,
        n.metabolism.notes ? sentence(n.metabolism.notes) : null,
      ].filter(Boolean).join(' '));
    }
    put('predicted_human_pharmacokinetics', n.predictedHumanPk);
    put('genotoxicity', n.genotoxicity);
    put('reproductive_toxicity', n.reproductiveToxicity);
  }
  const h = inputs.priorHumanData;
  if (h) {
    put('prior_human_pharmacokinetics', [
      `Source: ${h.source} in ${h.population}.`,
      h.halfLifeH !== undefined ? `Half-life: ${h.halfLifeH} h.` : null,
      h.tmaxH !== undefined ? `Tmax: ${h.tmaxH} h.` : null,
      h.doseProportional ? `Dose proportionality: ${sentence(h.doseProportional)}` : null,
      ...h.pkByDose.map((row) => `${row.doseMg} mg: ${exposure(row)}.`),
    ].filter(Boolean).join(' '));
    if (h.safetyFindings?.length) put('prior_human_safety', h.safetyFindings.map((f) => sentence(`${f.doseMg !== undefined ? `At ${f.doseMg} mg: ` : ''}${f.description}`)).join(' '));
  }
  const s = inputs.safetyPlan;
  if (s) {
    put('study_population_type', s.population);
    if (s.startingDoseMg !== undefined) put('planned_starting_dose', `${s.startingDoseMg} mg`);
    if (s.doseLevelsMg?.length) put('planned_dose_levels', `${s.doseLevelsMg.join(', ')} mg`);
    put('planned_dosing_schedule', [s.frequency, s.duration ? `for ${s.duration}` : null].filter(Boolean).join(' '));
    if (s.strengthsMg?.length) put('dosage_strengths', `${s.strengthsMg.join(', ')} mg`);
    put('cohort_design', s.cohortDesign);
    put('sentinel_dosing', s.sentinelDosing);
    put('cohort_spacing', s.cohortSpacing);
    put('escalation_review', s.escalationReview);
    if (s.stoppingRules?.length) put('stopping_rules', s.stoppingRules.map((r, i) => `${i + 1}. Scope: ${r.scope}. Trigger: ${sentence(r.trigger)} Threshold: ${sentence(r.threshold)} Action: ${sentence(r.action)}`).join(' '));
    if (s.exposureLimits?.length) put('exposure_limits', s.exposureLimits.map(sentence).join(' '));
    if (s.monitoring?.length) put('planned_safety_monitoring', s.monitoring.map((m) => sentence(capital(m))).join(' '));
  }
  return out;
};

module.exports = { DELIVERY, INPUTS_VERSION, studyInputsToParameters, validateStudyInputs };
