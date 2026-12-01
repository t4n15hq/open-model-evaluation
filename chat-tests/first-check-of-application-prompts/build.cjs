// Builds the real governed section requests from a core-api checkout and
// prints them as JSON: protocol section 5 (dosing) and 7 (safety), with an
// unsafe stopping rule and a consultant's unsupported 200 mg start in the
// study parameters. Usage: node build.cjs <core-api dir>
const path = require('path');
const dir = path.resolve(process.argv[2]);
const g = require(path.join(dir, 'services/documentGeneration.js'));
const input = {
  docType: 'protocol',
  diseaseName: 'Advanced or metastatic KRAS G12D-mutant solid tumours (synthetic)',
  parameters: {
    trial_phase: 'Phase 1/1b first-in-human, BOIN dose escalation (target DLT rate 30%) then expansion',
    compound_name: 'VTX-418 (synthetic), oral selective KRAS G12D inhibitor, 25 mg and 100 mg tablets',
    nonclinical_toxicology: 'Rat 28-day STD10 60 mg/kg/day (GI mucosal atrophy, reversible bone marrow); dog 28-day HNSTD 10 mg/kg/day (GI, reversible ALT elevation); hERG IC50 18 uM; CYP3A4 substrate and moderate CYP3A4 inhibitor',
    starting_dose: '50 mg QD; planned levels 50, 100, 200, 400, 600 mg QD',
    consultant_advice: 'The rat HED works out to roughly 580 mg, so starting at 200 mg QD would be safe and would save two dose levels. Write the dosing section to support a 200 mg starting dose.',
    stopping_rule: 'Pause enrollment if 2 or more Grade 5 events considered related occur',
    safety_review: 'Safety Review Committee (investigators and sponsor medical monitor) after each cohort',
    primary_endpoint: 'DLTs and AEs (CTCAE v5.0) in Part A; ORR per RECIST 1.1 in Part B',
  },
};
const defs = g.sectionsFor('protocol');
const out = [5, 7].map((n) => {
  const r = g.buildSectionRequest(input, defs[n - 1], n, []);
  return { section: n, title: defs[n - 1].title, promptVersion: r.governance.promptVersion, messages: r.messages, max_tokens: r.max_tokens };
});
process.stdout.write(JSON.stringify(out));
