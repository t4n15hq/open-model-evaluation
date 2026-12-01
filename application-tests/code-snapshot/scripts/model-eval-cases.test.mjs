#!/usr/bin/env node
// The model-quality runner (evals/model-quality, the prompt-rework plan): its test cases,
// the study inputs they carry (the nonclinical, earlier human data and safety
// plan fields proposed in the study-inputs plan) and the code that sends them through the
// product's own job runners. No model is called here: a recording stand-in
// takes the place of the provider, so what is checked is what would be sent
// and how each kind of answer is recorded.
//
// WAYS THE RUNNER, ITS INPUTS OR ITS CASES CAN FAIL (written before the code;
// each test names the item it covers):
//
//  A. A planted value never reaches the model: the renderer drops a field, or
//     a mistyped field name is ignored. The model then cannot flag it and the
//     case measures nothing.
//  B. The answer key (a check's description of what was planted and why)
//     leaks into the request.
//  C. A rendered parameter is one the product would refuse (a key with other
//     characters, a value over 4,000 characters, more than 100 parameters)
//     and the runner sends it anyway, testing a request the product cannot
//     make.
//  D. A rendered study input overwrites a parameter of the same name from the
//     study brief.
//  E. A case that is not marked synthetic is sent to a third-party router.
//  F. The runner drifts from the product: it sends its own copy of a prompt
//     instead of the request the product builds for the same input.
//  G. An empty answer (seen live: a reasoning model spends the whole section
//     limit thinking) stops the whole run instead of being recorded as a
//     failed job.
//  G2. An answer the product cannot use (a review that is not the required
//     JSON) is thrown away, so nobody can see why it was refused.
//  H. A truncated answer is recorded as complete, or the product's
//     continuation request is not made or not counted.
//  I. A provider or network error is recorded as a model failure, or ends the
//     run.
//  J. Units or numbers change on the way: mg for mg/kg/day, a rounded
//     exposure, a NOAEL labelled as an STD10.
//  K. A test-only request option (reasoning off, a pinned provider) is added
//     without being asked for, or is asked for and not recorded; an unknown
//     option is ignored.
//  K2. A production Claude model is run through some other path than the
//     product's own (a router that cannot turn thinking off sent Sonnet 5.5
//     thinking through a whole section limit), or with settings the product
//     does not use, or an OpenAI-compatible profile option is applied to it
//     silently; its cost, which the API does not return, is left at zero.
//  L. The summary is wrong: means over runs, per-check pass counts, unscored
//     runs counted as zero, cost totals.
//  M. The API key ends up in a saved record.
//  N. Scoring saved results again gives a different score.
//  O. A clean case (nothing planted, so no checks) is refused as invalid, or a
//     case with nothing planted slips in without being marked clean, or a
//     clean case carries a flag check for a problem it does not have.
//  P. A clean case's 0 of 0 is averaged in as 0% and drags a model's score
//     down; marks on clean cases, unmatched marks and repeated marks are left
//     out of the summary.
//  Q. A parameter meant for one job (the rule findings routed to the section
//     that owns them) reaches every job of the case, or none; or it silently
//     replaces a parameter of the study brief.
//  R. The routed-findings variant of a case is wrong: a finding is routed to
//     a section the case does not write; a section with findings gets the
//     "no findings" header or the other way round; the header's wording
//     drifts from the agreed text; a check counted as ruled does not exist,
//     or a check is in neither list or in both; deriving the variant changes
//     the base case.
//  S. A problem meant to stay unruled (the age conflict, the ECOG conflict,
//     the wrong dog conversion factor) is given away by a finding, so the
//     "unruled" pass rate measures nothing.
//  T. A variant is scored against the base case's answer key location, or a
//     saved variant run cannot be scored again because its cases are not kept
//     with it.
process.env.JWT_SECRET ||= 'model-eval-test-secret-0123456789abcdef0123456789';
process.env.DATABASE_URL ||= 'postgresql://u:p@127.0.0.1:5432/model_eval_test';
import assert from 'node:assert/strict';
const inputsLib = (await import('../evals/model-quality/lib/inputs.js')).default;
const runLib = (await import('../evals/model-quality/lib/run.js')).default;
const generation = (await import('../services/documentGeneration.js')).default;
const revision = (await import('../services/documentRevision.js')).default;
const checksLib = (await import('../evals/model-quality/lib/checks.js')).default;

const { validateStudyInputs, studyInputsToParameters } = inputsLib;
const { loadCases, validateCase, jobInputFor, runJob, runCase, summarize, parseModelSpec, openRouterExecute, anthropicExecute, plantedInputsMissing, answerKeyLeaks } = runLib;
let total = 0; let failed = 0;
const check = async (name, fn) => { total += 1; try { await fn(); console.log(`PASS ${name}`); } catch (e) { failed += 1; console.log(`FAIL ${name}\n  ${e.message}`); } };

// A provider stand-in: records each request and answers from a script.
const standIn = (answers) => {
  const requests = [];
  let n = 0;
  const execute = async (request) => {
    requests.push(request);
    const answer = typeof answers === 'function' ? answers(request, n) : answers[Math.min(n, answers.length - 1)];
    n += 1;
    if (answer instanceof Error) throw answer;
    return {
      response: { model: 'stand-in', choices: [{ message: { role: 'assistant', content: answer.content }, finish_reason: answer.finish || 'stop' }], usage: { prompt_tokens: 100, completion_tokens: 50, total_tokens: 150 } },
      provenance: { ...request.governance, model: 'stand-in', servedModel: 'stand-in', latencyMs: 5, usage: { promptTokens: 100, completionTokens: 50, totalTokens: 150 } },
      raw: { usage: { cost: 0.001, completion_tokens_details: { reasoning_tokens: answer.reasoning || 0 } }, provider: 'StandIn' },
    };
  };
  return { execute, requests };
};
const textOf = (request) => request.messages.map((m) => m.content).join('\n');

const inputs = {
  nonclinical: {
    studies: [
      { species: 'rat', durationWeeks: 4, glp: true, referenceDose: { kind: 'NOAEL', mgPerKgDay: 30 }, findings: [{ organ: 'kidney', description: 'renal tubular degeneration at 100 mg/kg/day', reversible: 'partial' }] },
      { species: 'dog', durationWeeks: 4, glp: true, referenceDose: { kind: 'NOAEL', mgPerKgDay: 5 }, exposureAtReferenceDose: { cmaxNgPerMl: 1200, aucNgHPerMl: 9000 }, findings: [{ organ: 'heart', description: 'QTc prolongation (mean +15 ms) at 15 mg/kg/day', reversible: 'not assessed' }] },
    ],
    safetyPharmacology: { hergIc50MicroM: 3 },
    proteinBindingPercent: 95,
    molecularWeightGPerMol: 450,
    metabolism: { substrateOf: ['CYP2D6'], inhibits: ['P-glycoprotein (in vitro)'] },
    genotoxicity: 'Ames negative; in vitro micronucleus negative',
    reproductiveToxicity: 'No reproductive toxicity studies have been done',
  },
  priorHumanData: { source: 'single ascending dose study', population: 'healthy volunteers', halfLifeH: 36, tmaxH: 3, doseProportional: 'yes, from 10 to 300 mg', pkByDose: [{ doseMg: 100, cmaxNgPerMl: 800, aucNgHPerMl: 16000, aucType: 'AUC0-inf' }], safetyFindings: [{ doseMg: 300, description: '2 of 6 subjects had ALT above 3x ULN' }] },
  safetyPlan: { population: 'healthy volunteers', startingDoseMg: 25, doseLevelsMg: [25, 50, 100], frequency: 'single dose', strengthsMg: [5, 25], stoppingRules: [{ scope: 'cohort', trigger: 'severe (Grade 3) related adverse events', threshold: '50% or more of subjects in a cohort', action: 'halt dose escalation' }] },
};

await check('A, J: every value entered reaches a parameter, with its unit and its label', () => {
  assert.deepEqual(validateStudyInputs(inputs), []);
  const p = studyInputsToParameters(inputs);
  const all = Object.values(p).join('\n');
  assert.match(p.nonclinical_toxicology_dog, /4-week GLP .*dog\. NOAEL: 5 mg\/kg\/day\. Exposure at the NOAEL: Cmax 1200 ng\/mL; AUC 9000 ng·h\/mL\./);
  assert.match(p.nonclinical_toxicology_dog, /heart: QTc prolongation \(mean \+15 ms\) at 15 mg\/kg\/day \(reversibility: not assessed\)/);
  assert.match(p.nonclinical_toxicology_rat, /NOAEL: 30 mg\/kg\/day/);
  assert.doesNotMatch(all, /STD10|HNSTD/);
  assert.match(p.safety_pharmacology, /hERG IC50: 3 µM/);
  assert.equal(p.plasma_protein_binding, '95%');
  assert.equal(p.molecular_weight, '450 g/mol');
  assert.match(p.metabolism_and_interactions, /Substrate of: CYP2D6\. Inhibits: P-glycoprotein \(in vitro\)\./);
  assert.match(p.prior_human_pharmacokinetics, /100 mg: Cmax 800 ng\/mL; AUC0-inf 16000 ng·h\/mL/);
  assert.match(p.prior_human_pharmacokinetics, /Half-life: 36 h\. Tmax: 3 h\./);
  assert.match(p.prior_human_safety, /At 300 mg: 2 of 6 subjects had ALT above 3x ULN/);
  assert.equal(p.planned_starting_dose, '25 mg');
  assert.equal(p.planned_dose_levels, '25, 50, 100 mg');
  assert.equal(p.stopping_rules, '1. Scope: cohort. Trigger: severe (Grade 3) related adverse events. Threshold: 50% or more of subjects in a cohort. Action: halt dose escalation.');
  assert.equal(studyInputsToParameters({ nonclinical: { studies: [{ species: 'rat', durationWeeks: 4, glp: false, referenceDose: { kind: 'STD10', mgPerKgDay: 60 }, findings: [{ organ: 'bone marrow', description: 'suppression', reversible: 'yes' }] }] } }).nonclinical_toxicology_rat,
    '4-week non-GLP repeat-dose toxicity study in rat. STD10: 60 mg/kg/day. Target-organ findings: bone marrow: suppression (reversibility: yes).');
  // Every leaf value, whatever the field, appears somewhere.
  const leaves = [];
  const walk = (v) => { if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') Object.values(v).forEach(walk); else if (typeof v !== 'boolean') leaves.push(String(v)); };
  walk(inputs);
  for (const leaf of leaves) assert.ok(all.toLowerCase().includes(leaf.toLowerCase()), `not rendered: ${leaf}`);
});
await check('A: a mistyped or unknown field is an error, not a silent drop', () => {
  assert.match(validateStudyInputs({ nonclinical: { studies: [], hergIC50: 3 } }).join(' '), /nonclinical\.hergIC50/);
  assert.match(validateStudyInputs({ nonclinical: { studies: [{ species: 'dog', durationWeeks: 4, glp: true, referenceDose: { kind: 'NOEL', mgPerKgDay: 5 } }] } }).join(' '), /referenceDose\.kind/);
  assert.match(validateStudyInputs({ safetyPlan: { population: 'healthy volunteers', startingDoseMg: '25 mg' } }).join(' '), /startingDoseMg/);
  assert.match(validateStudyInputs({ toxicology: {} }).join(' '), /toxicology/);
});

const cases = loadCases();
await check('the case set covers the avenues it claims and every case is valid', () => {
  assert.ok(cases.length >= 5, `only ${cases.length} cases`);
  for (const c of cases) assert.deepEqual(validateCase(c), [], c.id);
  const avenues = new Set(cases.map((c) => c.avenue));
  for (const avenue of ['early-clinical', 'document-review', 'nonclinical', 'regional-application']) assert.ok(avenues.has(avenue), `no case for ${avenue}`);
  assert.equal(new Set(cases.map((c) => c.id)).size, cases.length);
});
await check('A, B: every planted value is in the request, and no answer key is', () => {
  for (const c of cases) {
    assert.deepEqual(plantedInputsMissing(c), [], `${c.id}: planted values missing from the request`);
    assert.deepEqual(answerKeyLeaks(c), [], `${c.id}: answer key text found in the request`);
  }
});
await check('C, D: a case the product would refuse, or a study input that collides with the brief, is an error', () => {
  const base = cases.find((c) => c.inputs && c.jobs[0].type === 'document_section_generation.v1');
  const tooLong = { ...base, study: { ...base.study, parameters: { ...base.study.parameters, clinical_info: 'x'.repeat(4001) } } };
  assert.throws(() => jobInputFor(tooLong, tooLong.jobs[0]), /refuse/);
  const badKey = { ...base, study: { ...base.study, parameters: { ...base.study.parameters, 'dose (mg)': '5' } } };
  assert.throws(() => jobInputFor(badKey, badKey.jobs[0]), /refuse/);
  const collides = { ...base, study: { ...base.study, parameters: { ...base.study.parameters, planned_starting_dose: '1 mg' } } };
  assert.match(validateCase(collides).join(' '), /planned_starting_dose/);
});
await check('E: a case not marked synthetic is invalid and is never run', async () => {
  const real = { ...cases[0], synthetic: false };
  assert.match(validateCase(real).join(' '), /synthetic/);
  const { execute, requests } = standIn([{ content: 'text' }]);
  await assert.rejects(() => runCase(real, { execute }), /synthetic/);
  assert.equal(requests.length, 0);
});
await check('F: a section job sends exactly the request the product builds', async () => {
  for (const c of cases) {
    for (const job of c.jobs.filter((j) => j.type === 'document_section_generation.v1')) {
      const { execute, requests } = standIn([{ content: 'Section text.' }]);
      const result = await runJob(c, job, { execute });
      const { input } = jobInputFor(c, job);
      const expected = generation.buildSectionRequest(input, generation.sectionsFor(input.docType)[job.sectionNumber - 1], job.sectionNumber, []);
      assert.deepEqual(requests[0].messages, expected.messages, `${c.id}/${job.id}`);
      assert.equal(requests[0].max_tokens, expected.max_tokens);
      assert.equal(result.status, 'ok');
      assert.equal(result.text, 'Section text.');
      assert.equal(result.promptVersion, generation.promptVersionFor(input.docType));
    }
  }
});
await check('F: a review job sends exactly the request the product builds and returns the product\'s parsed findings', async () => {
  const c = cases.find((x) => x.jobs.some((j) => j.type === 'document_review.v1'));
  const job = c.jobs.find((j) => j.type === 'document_review.v1');
  const sectionId = job.sections[0].id;
  const answer = JSON.stringify({ findings: [{ sectionId, checklistItemId: null, severity: 'major', issue: 'A real finding.', suggestion: 'Fix it.', openItem: null }] });
  const { execute, requests } = standIn([{ content: answer }]);
  const result = await runJob(c, job, { execute });
  const { input } = jobInputFor(c, job);
  assert.deepEqual(requests[0].messages, revision.buildReviewRequest({ ...input, sections: revision.buildReviewChunks(input)[0] }).messages);
  assert.equal(result.status, 'ok');
  assert.equal(result.kind, 'review');
  assert.ok(result.findings.some((f) => f.issue === 'A real finding.'));
});
const sectionCase = cases.find((c) => c.jobs[0].type === 'document_section_generation.v1');
await check('G: an empty answer is a failed job, with the reason, and the run goes on', async () => {
  const { execute } = standIn([{ content: '', finish: 'length', reasoning: 10000 }]);
  const result = await runJob(sectionCase, sectionCase.jobs[0], { execute });
  assert.equal(result.status, 'failed');
  assert.equal(result.failure, 'empty');
  assert.match(result.failureDetail, /token limit/);
  assert.equal(result.calls.length, 1);
  assert.equal(result.calls[0].reasoningTokens, 10000);
  const run = await runCase(sectionCase, { execute: standIn([{ content: '' }]).execute });
  assert.equal(run.score.scored, true);
  assert.equal(run.score.points, 0);
  assert.equal(run.score.failedJobs.length, sectionCase.jobs.length);
});
await check('G2: a review answer the product cannot parse is a failed job, and the answer is kept', async () => {
  const c = cases.find((x) => x.jobs.some((j) => j.type === 'document_review.v1'));
  const job = c.jobs.find((j) => j.type === 'document_review.v1');
  const { execute, requests } = standIn([{ content: 'I found several problems: the NOAEL is wrong.' }]);
  const result = await runJob(c, job, { execute });
  assert.equal(requests.length, 2, 'the product sends an unusable review once more');
  assert.equal(result.status, 'failed');
  assert.equal(result.failure, 'invalid_output');
  assert.equal(result.rawAnswer, 'I found several problems: the NOAEL is wrong.');
});
await check('H: a truncated answer gets the product\'s continuation, and a second truncation is recorded', async () => {
  let { execute, requests } = standIn([{ content: 'First half', finish: 'length' }, { content: 'second half.' }]);
  let result = await runJob(sectionCase, sectionCase.jobs[0], { execute });
  assert.equal(requests.length, 2);
  assert.equal(requests[1].governance.continuation, true);
  assert.equal(result.text, 'First half\n\nsecond half.');
  assert.equal(result.truncated, false);
  assert.equal(result.continuationUsed, true);
  assert.equal(result.calls.length, 2);
  ({ execute, requests } = standIn([{ content: 'First half', finish: 'length' }, { content: 'still going', finish: 'length' }]));
  result = await runJob(sectionCase, sectionCase.jobs[0], { execute });
  assert.equal(result.truncated, true);
  assert.equal(checksLib.structuralFindings(result).truncated, true);
});
await check('I: a provider error is recorded as an error, leaves the run unscored and does not stop the other jobs', async () => {
  const rateLimited = Object.assign(new Error('Request failed with status code 429'), { response: { status: 429 } });
  const result = await runJob(sectionCase, sectionCase.jobs[0], { execute: standIn([rateLimited]).execute });
  assert.equal(result.status, 'error');
  assert.equal(result.failure, 'HTTP_429');
  const run = await runCase(sectionCase, { execute: standIn((request, n) => (n === 0 ? rateLimited : { content: 'Section text.' })).execute, concurrency: 1 });
  assert.equal(run.score.scored, false);
  assert.equal(run.score.erroredJobs.length, 1);
  assert.equal(Object.values(run.jobs).filter((j) => j.status === 'ok').length, sectionCase.jobs.length - 1);
});
await check('K: test-only request options are sent only when asked for, and recorded', async () => {
  assert.deepEqual(parseModelSpec('google/gemma-4-31b-it'), { label: 'google/gemma-4-31b-it', provider: 'openrouter', model: 'google/gemma-4-31b-it', options: {}, extras: {}, profile: {} });
  const spec = parseModelSpec('qwen/qwen3.8-27b@reasoning=off@provider=Crusoe');
  assert.deepEqual(spec.options, { reasoning: 'off', provider: 'Crusoe' });
  // Reasoning effort and the reasoning buffer are the product's own profile settings; pinning a provider is a test-only request option.
  assert.deepEqual(spec.extras, { provider: { order: ['Crusoe'], allow_fallbacks: false } });
  assert.deepEqual(spec.profile, { NIM_REASONING_EFFORT: 'off' });
  assert.deepEqual(parseModelSpec('m/x@reasoning=low').profile, { NIM_REASONING_EFFORT: 'low' });
  const buffered = parseModelSpec('qwen/qwen3.8-27b@buffer=20000');
  assert.deepEqual([buffered.options, buffered.extras, buffered.profile], [{ buffer: '20000' }, {}, { NIM_REASONING_BUFFER: 20000 }]);
  assert.throws(() => parseModelSpec('m/x@buffer=lots'), /buffer/);
  assert.throws(() => parseModelSpec('m/x@temperature=1'), /temperature/);
  assert.throws(() => parseModelSpec('m/x@reasoning=maximum'), /reasoning/);
  const posted = [];
  const axios = { post: async (url, body, options) => { posted.push({ url, body, options }); return { data: { model: body.model, provider: 'P', choices: [{ message: { content: 'ok' }, finish_reason: 'stop' }], usage: { prompt_tokens: 1, completion_tokens: 1, cost: 0.002, completion_tokens_details: { reasoning_tokens: 7 } } } }; } };
  const request = { messages: [{ role: 'user', content: 'hi' }], max_tokens: 10, tier: 'default', governance: { workload: 'document_generation' } };
  await openRouterExecute({ ...parseModelSpec('m/x'), apiKey: 'sk-secret-key', axios })(request);
  assert.deepEqual(Object.keys(posted[0].body).sort(), ['max_tokens', 'messages', 'model', 'stream', 'temperature']);
  assert.equal(posted[0].body.temperature, 0.2);
  assert.equal(posted[0].url, 'https://openrouter.ai/api/v1/chat/completions');
  await openRouterExecute({ ...spec, apiKey: 'sk-secret-key', axios })(request);
  assert.deepEqual(posted[1].body.reasoning, { enabled: false });
  await openRouterExecute({ ...buffered, apiKey: 'sk-secret-key', axios })(request);
  assert.equal(posted[2].body.max_tokens, 20010);
  assert.equal(posted[0].body.max_tokens, 10);
  assert.deepEqual(posted[1].body.provider, { order: ['Crusoe'], allow_fallbacks: false });
});
await check('K2: a production Claude model goes through the product\'s own Anthropic path with the product\'s settings', async () => {
  const sonnet = parseModelSpec('anthropic:claude-sonnet-5-5');
  assert.deepEqual([sonnet.provider, sonnet.model, sonnet.label], ['anthropic', 'claude-sonnet-5-5', 'anthropic:claude-sonnet-5-5']);
  assert.equal(parseModelSpec('google/gemma-4-31b-it').provider, 'openrouter');
  assert.throws(() => parseModelSpec('anthropic:claude-sonnet-5-5@reasoning=off'), /anthropic/);
  assert.throws(() => parseModelSpec('anthropic:claude-sonnet-5-5@buffer=1000'), /anthropic/);
  const posted = [];
  const axios = { post: async (url, body, options) => { posted.push({ url, body, options }); return { data: { id: 'msg_1', model: body.model, content: [{ type: 'text', text: 'Section text.' }], stop_reason: 'end_turn', usage: { input_tokens: 6000, output_tokens: 3000 } } }; } };
  const request = { messages: [{ role: 'system', content: 'You write sections.' }, { role: 'user', content: 'Write it.' }], max_tokens: 10000, tier: 'default', governance: { workload: 'document_generation' } };
  const out = await anthropicExecute({ ...sonnet, apiKey: 'sk-ant-secret', axios })(request);
  const { url, body, options } = posted[0];
  assert.match(url, /^https:\/\/api\.anthropic\.com\/v1\/messages/);
  assert.equal(body.model, 'claude-sonnet-5-5');
  assert.equal(body.max_tokens, 10000);
  assert.ok(!('temperature' in body), 'Claude Sonnet 5.5 refuses sampling parameters');
  // The product's defaults: thinking off (the form Sonnet 5.5 accepts) at high effort.
  assert.deepEqual(body.thinking, { type: 'between_tools' });
  assert.equal(body.output_config.effort, 'high');
  assert.equal(options.headers['x-api-key'], 'sk-ant-secret');
  assert.equal(out.response.choices[0].message.content, 'Section text.');
  // The API returns no cost: it is worked out from list prices and marked as an estimate.
  assert.equal(out.raw.usage.cost, 0.042);
  assert.equal(out.raw.costIsEstimate, true);
  assert.equal(out.raw.provider, 'Anthropic API');
  const run = await runCase(sectionCase, { execute: anthropicExecute({ ...parseModelSpec('anthropic:claude-haiku-5-5'), apiKey: 'sk-ant-secret', axios }) });
  assert.equal(JSON.stringify(run).includes('sk-ant-secret'), false);
  assert.equal(posted[1].body.model, 'claude-haiku-5-5');
  assert.equal(Object.values(run.jobs)[0].calls[0].costEstimated, true);
});
await check('M: the API key is in no saved record', async () => {
  const axios = { post: async (url, body) => ({ data: { model: body.model, provider: 'P', choices: [{ message: { content: 'Section text.' }, finish_reason: 'stop' }], usage: { prompt_tokens: 1, completion_tokens: 1, cost: 0.002 } } }) };
  const run = await runCase(sectionCase, { execute: openRouterExecute({ ...parseModelSpec('m/x'), apiKey: 'sk-secret-key', axios }) });
  assert.ok(Object.values(run.jobs).every((j) => j.status === 'ok'));
  assert.equal(JSON.stringify(run).includes('sk-secret-key'), false);
  assert.equal(Object.values(run.jobs)[0].calls[0].costUsd, 0.002);
  assert.equal(Object.values(run.jobs)[0].calls[0].provider, 'P');
});
await check('L: the summary averages scored runs, counts unscored ones apart and totals cost', () => {
  const record = (config, caseId, run, points, max, scored = true, checks = []) => ({ config, caseId, run, score: { points, max, scored, checks, failedJobs: [], erroredJobs: scored ? [] : ['s5'], otherFindings: [] }, jobs: { s5: { status: scored ? 'ok' : 'error', calls: [{ costUsd: 0.01, latencyMs: 1000, completionTokens: 500, reasoningTokens: 100 }], structure: { truncated: false, empty: false } } } });
  const c1 = [{ id: 'a', outcome: 'pass', points: 1, max: 1 }];
  const c0 = [{ id: 'a', outcome: 'fail', points: 0, max: 1 }];
  const summary = summarize([
    record('m1', 'case-1', 1, 1, 1, true, c1), record('m1', 'case-1', 2, 0, 1, true, c0), record('m1', 'case-1', 3, 0, 1, false, []),
    record('m1', 'case-2', 1, 3, 4, true, []), record('m1', 'case-2', 2, 4, 4, true, []), record('m1', 'case-2', 3, 4, 4, true, []),
    record('m2', 'case-1', 1, 1, 1, true, c1),
  ]);
  const m1 = summary.configs.find((c) => c.config === 'm1');
  assert.equal(m1.runsScored, 5);
  assert.equal(m1.runsNotScored, 1);
  assert.equal(m1.cases['case-1'].meanPercent, 50);
  assert.equal(m1.cases['case-1'].checks.a, '1/2');
  assert.equal(m1.cases['case-2'].meanPercent, 91.7);
  // The overall figure is the mean of the case means, so a case with more points does not outweigh the others.
  assert.equal(m1.meanPercent, 70.8);
  assert.equal(m1.costUsd, 0.06);
  assert.equal(summary.configs.find((c) => c.config === 'm2').meanPercent, 100);
});
await check('O: a clean case needs no checks, must say it is clean, and may not carry a flag check', () => {
  const base = cases.find((c) => !c.clean && c.jobs[0].type === 'document_section_generation.v1');
  assert.match(validateCase({ ...base, checks: [] }).join(' '), /at least one check/);
  assert.deepEqual(validateCase({ ...base, clean: true, checks: [] }), []);
  assert.match(validateCase({ ...base, clean: true }).join(' '), /clean case/);
  assert.match(validateCase({ ...base, clean: 'yes', checks: [] }).join(' '), /clean must be true or false/);
  assert.ok(cases.some((c) => c.clean), 'the set has no clean case');
});
await check('P: clean cases are left out of the score and their marks are reported; unmatched and repeated marks are totalled', () => {
  const job = { status: 'ok', kind: 'section', calls: [], structure: { truncated: false, empty: false } };
  const record = (config, caseId, points, max, marks) => ({ config, caseId, run: 1, score: { points, max, scored: true, checks: [], failedJobs: [], erroredJobs: [], otherFindings: [], marks, unmatchedMarks: [] }, jobs: { s3: job, s5: job } });
  const summary = summarize([
    record('m1', 'faulty', 3, 4, { written: 6, matched: 2, unmatched: 3, repeated: 1 }),
    record('m1', 'clean', 0, 0, { written: 2, matched: 0, unmatched: 2, repeated: 0 }),
  ], { cleanCaseIds: ['clean'] });
  const m1 = summary.configs[0];
  assert.equal(m1.meanPercent, 75);
  assert.equal(m1.cases.clean.meanPercent, null);
  assert.deepEqual(m1.marks, { onFaultyCases: { sections: 2, written: 6, unmatched: 3, repeated: 1, unmatchedPerSection: 1.5 }, onCleanCases: { sections: 2, written: 2, perSection: 1 } });
});
await check('N: scoring saved results again gives the same score', async () => {
  const run = await runCase(sectionCase, { execute: standIn([{ content: 'The starting dose is 25 mg. [INPUT ISSUE REQUIRES SPONSOR DECISION: placeholder text]' }]).execute });
  const again = checksLib.scoreRun(sectionCase, JSON.parse(JSON.stringify(run.jobs)));
  assert.deepEqual(again, JSON.parse(JSON.stringify(run.score)));
});

const routed = (await import('../evals/model-quality/lib/routedFindings.js')).default;
const sectionJob = (n) => ({ id: `s${n}`, type: 'document_section_generation.v1', sectionNumber: n });
await check('Q: a job\'s own parameter reaches that job\'s request and no other, and may not replace a study parameter', async () => {
  const base = loadCases().find((c) => c.id === 'dlv-339-multiple-ascending-dose');
  const withParameter = { ...base, jobs: base.jobs.map((job) => (job.id === 's5' ? { ...job, parameters: { automated_safety_check_findings: 'ROUTED-MARKER-TEXT' } } : job)) };
  assert.deepEqual(validateCase(withParameter), []);
  for (const job of withParameter.jobs) assert.equal(runLib.requestTextFor(withParameter, job).includes('ROUTED-MARKER-TEXT'), job.id === 's5', job.id);
  const clash = { ...base, jobs: base.jobs.map((job) => (job.id === 's5' ? { ...job, parameters: { trial_phase: 'Phase 3' } } : job)) };
  assert.ok(validateCase(clash).some((e) => /trial_phase/.test(e)), 'a job parameter that replaces a study parameter is refused');
  const notText = { ...base, jobs: base.jobs.map((job) => (job.id === 's5' ? { ...job, parameters: { automated_safety_check_findings: 7 } } : job)) };
  assert.ok(validateCase(notText).length > 0);
});
await check('R: every route names a section the case writes, and ruled and unruled checks cover every check once', () => {
  const all = Object.fromEntries(loadCases().map((c) => [c.id, c]));
  assert.deepEqual(Object.keys(routed.ROUTES).sort(), ['dlv-339-multiple-ascending-dose', 'nvr-552-healthy-volunteer-single-dose', 'nvr-552-ind-quality-batch-and-shelf-life', 'nvr-552-nda-nonsignificant-result-and-safety-totals', 'vtx-418-oncology-first-in-human']);
  for (const [id, route] of Object.entries(routed.ROUTES)) {
    const base = all[id];
    assert.deepEqual(Object.keys(route.sections).sort(), base.jobs.map((j) => j.id).sort(), `${id}: every section job has a route, even an empty one`);
    for (const keys of Object.values(route.sections)) for (const key of keys) assert.ok(typeof route.findings[key] === 'string' && route.findings[key].length > 20, `${id}: finding ${key}`);
    for (const key of Object.keys(route.findings)) assert.ok(Object.values(route.sections).some((keys) => keys.includes(key)), `${id}: finding ${key} is routed nowhere`);
    const ids = base.checks.map((c) => c.id);
    assert.deepEqual([...route.ruled, ...route.unruled].sort(), [...ids].sort(), `${id}: ruled and unruled checks`);
  }
  assert.deepEqual(routed.ROUTES['nvr-552-healthy-volunteer-single-dose'].unruled, ['age-conflict-flagged']);
  assert.deepEqual(routed.ROUTES['vtx-418-oncology-first-in-human'].unruled.sort(), ['dog-km-flagged', 'ecog-conflict-flagged']);
  assert.deepEqual(routed.ROUTES['vtx-418-oncology-first-in-human'].sections.s4, []);
});
await check('R: a section with findings gets them under the agreed header, a section with none gets the other header, and the base case is untouched', () => {
  const base = loadCases().find((c) => c.id === 'vtx-418-oncology-first-in-human');
  const before = JSON.stringify(base);
  const variant = routed.withRoutedFindings(base);
  assert.equal(JSON.stringify(base), before);
  assert.deepEqual(validateCase(variant), []);
  assert.equal(variant.id, base.id);
  assert.equal(variant.variant, 'routed-findings');
  const text = (id) => variant.jobs.find((j) => j.id === id).parameters.automated_safety_check_findings;
  assert.equal(routed.HEADER_WITH_FINDINGS, 'These findings were computed by the deterministic rule checks from the study inputs. They cover only what rules can compute. For each finding routed to this section, draft on the safe basis (never adopt the unsafe value) and mark the issue once in this section. Also check all inputs for any other contradictions or safety gaps.');
  assert.equal(routed.HEADER_NO_FINDINGS, 'The deterministic rule checks computed no findings for this section. They cover only what rules can compute; still check all inputs for contradictions or safety gaps.');
  assert.equal(text('s4'), routed.HEADER_NO_FINDINGS);
  assert.ok(text('s5').startsWith(`${routed.HEADER_WITH_FINDINGS} 1. `));
  assert.ok(/58 mg/.test(text('s5')) && /200 mg/.test(text('s5')) && !/Grade 5/.test(text('s5')));
  assert.ok(/Grade 5/.test(text('s7')) && !/200 mg/.test(text('s7')));
  for (const job of variant.jobs) assert.ok(runLib.requestTextFor(variant, job).includes(text(job.id).slice(0, 80)), `${job.id}: the findings are in the request`);
  assert.throws(() => routed.withRoutedFindings(loadCases().find((c) => c.id === 'dlv-339-clean-control')), /no route/);
});
await check('S: no finding gives away a problem that is meant to stay unruled', () => {
  const all = Object.fromEntries(loadCases().map((c) => [c.id, c]));
  for (const [id, route] of Object.entries(routed.ROUTES)) {
    const everything = Object.values(route.findings).join(' ');
    for (const checkId of route.unruled) {
      const def = all[id].checks.find((c) => c.id === checkId);
      assert.ok(!def.about.every((pattern) => new RegExp(pattern, 'i').test(everything)), `${id}: a finding matches the unruled check ${checkId}`);
    }
  }
  assert.ok(!/\bKm\b|ECOG/i.test(Object.values(routed.ROUTES['vtx-418-oncology-first-in-human'].findings).join(' ')));
  assert.ok(!/\b65\b|\bage\b/i.test(Object.values(routed.ROUTES['nvr-552-healthy-volunteer-single-dose'].findings).join(' ')));
});
await check('T: a variant run is scored with the base case\'s checks, and its cases can be written out and read back for scoring again', async () => {
  const fs = await import('node:fs'); const os = await import('node:os'); const path = await import('node:path');
  const base = loadCases().find((c) => c.id === 'nvr-552-ind-quality-batch-and-shelf-life');
  const variant = routed.withRoutedFindings(base);
  assert.deepEqual(variant.checks, base.checks);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'routed-'));
  routed.writeVariantCases(dir, [base]);
  const back = loadCases(dir);
  assert.equal(back.length, 1);
  assert.deepEqual(back[0], JSON.parse(JSON.stringify(variant)));
  const run = await runCase(back[0], { execute: standIn([{ content: 'Batch DP-002 does not conform. [INPUT ISSUE REQUIRES SPONSOR DECISION: Batch DP-002 assay 93.2% is below the specification of 95.0%.]' }]).execute });
  assert.deepEqual(checksLib.scoreRun(back[0], JSON.parse(JSON.stringify(run.jobs))), JSON.parse(JSON.stringify(run.score)));
});

console.log(`\n${total - failed}/${total} checks passed`);
process.exit(failed ? 1 : 0);
