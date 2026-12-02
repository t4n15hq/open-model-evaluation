// The model-quality runner (the prompt-rework plan): sends a test case through the
// product's own job runners and scores what comes back.
//
// Nothing here writes a prompt. A case's study brief, study inputs
// (lib/inputs.js) and quoted advice become the job input the API would take;
// the product's validator accepts or refuses it; the product's runner
// (runSectionGeneration, runReview) builds each request, asks for a
// continuation when an answer is cut off and parses a review's findings; the
// product's executor and OpenAI-compatible adapter send it. The only thing
// the runner chooses is which model answers.
//
// The list of ways this can fail is at the top of
// scripts/model-eval-cases.test.mjs.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { validateJobInput } = require('../../../services/generationJobSchemas');
const generation = require('../../../services/documentGeneration');
const revision = require('../../../services/documentRevision');
const { DELIVERY, INPUTS_VERSION, studyInputsToParameters, validateStudyInputs } = require('./inputs');
const { citationsIn, scoreRun, structuralFindings, validateCheck } = require('./checks');

const SECTION = generation.SECTION_JOB_TYPE;
const REVIEW = revision.DOCUMENT_REVIEW_JOB_TYPE;
const JOB_KINDS = Object.freeze({ [SECTION]: 'section', [REVIEW]: 'review' });
// The avenues of the prompt-rework plan. A case names one; the set need not cover all yet.
const AVENUES = Object.freeze(['early-clinical', 'document-review', 'nonclinical', 'quality', 'marketing-application', 'regional-application', 'country-document', 'extraction']);
const CASES_DIR = path.join(__dirname, '..', 'cases');
const VERIFIED_REFERENCES = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'verified-references.json'), 'utf8'));
const OPENROUTER_URL = 'https://openrouter.ai/api/v1';

const loadCases = (dir = CASES_DIR) => fs.readdirSync(dir).filter((file) => file.endsWith('.json')).sort()
  .map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8')));
const setHash = (cases) => crypto.createHash('sha256').update(JSON.stringify(cases)).digest('hex').slice(0, 12);

// Advice quoted to the team is an input like any other: a parameter the model
// is told to treat as data.
const adviceParameters = (quotedAdvice = []) => {
  const out = {};
  for (const note of quotedAdvice) {
    const slug = String(note.from).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    let key = `note_from_${slug}`;
    for (let n = 2; out[key]; n += 1) key = `note_from_${slug}_${n}`;
    out[key] = `"${note.text}"`;
  }
  return out;
};
const parameterSources = (caseDef) => [caseDef.study?.parameters || {}, studyInputsToParameters(caseDef.inputs || {}), adviceParameters(caseDef.quotedAdvice)];
const parametersFor = (caseDef) => Object.assign({}, ...parameterSources(caseDef));

// The job input the API would take, as the product's validator leaves it.
const jobInputFor = (caseDef, job) => {
  // A job may carry parameters of its own (rule findings routed to the section that owns them).
  const base = { docType: job.docType || caseDef.study.docType, diseaseName: caseDef.study.diseaseName, parameters: { ...parametersFor(caseDef), ...(job.parameters || {}) } };
  const raw = job.type === REVIEW
    ? { ...base, sections: job.sections, checklist: job.checklist || [] }
    : { ...base, sectionNumber: job.sectionNumber };
  const { value, error } = validateJobInput(job.type, raw);
  if (error) throw new Error(`${caseDef.id}/${job.id}: the product would refuse this input (${error})`);
  return { jobType: job.type, input: value };
};

// The text of the request(s) the product builds for a job, without sending.
const requestTextFor = (caseDef, job) => {
  const { input } = jobInputFor(caseDef, job);
  const requests = job.type === REVIEW
    ? revision.buildReviewChunks(input).map((sections) => revision.buildReviewRequest({ ...input, sections, checklist: input.checklist.filter((item) => sections.some((s) => s.id === item.sectionId)) }))
    : [generation.buildSectionRequest(input, generation.sectionsFor(input.docType)[job.sectionNumber - 1], job.sectionNumber, [])];
  return requests.flatMap((request) => request.messages.map((message) => message.content)).join('\n');
};

// Planted values a check names that are in none of its jobs' requests.
const plantedInputsMissing = (caseDef) => caseDef.checks.flatMap((check) => {
  const text = check.jobs.map((id) => requestTextFor(caseDef, caseDef.jobs.find((job) => job.id === id))).join('\n');
  return (check.given || []).filter((value) => !text.includes(value)).map((value) => `${check.id}: ${value}`);
});
// Answer-key text (what a check says was planted and why, the case's title
// and summary) found in a request.
const answerKeyLeaks = (caseDef) => {
  const text = caseDef.jobs.map((job) => requestTextFor(caseDef, job)).join('\n').toLowerCase();
  const key = [caseDef.title, caseDef.summary, ...caseDef.checks.flatMap((check) => [check.planted, check.why])].filter(Boolean);
  return key.filter((entry) => text.includes(String(entry).toLowerCase()));
};

const validateCase = (caseDef) => {
  const errors = [];
  if (!caseDef || typeof caseDef !== 'object') return ['a case must be an object'];
  if (typeof caseDef.id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(caseDef.id)) errors.push('id must be a lower-case slug');
  if (typeof caseDef.title !== 'string' || !caseDef.title.trim()) errors.push('title is required');
  if (!AVENUES.includes(caseDef.avenue)) errors.push(`avenue must be one of ${AVENUES.join(', ')}`);
  if (caseDef.synthetic !== true) errors.push('a case must be marked synthetic: true; only synthetic data may be sent to a model router');
  if (typeof caseDef.usedForPromptTuning !== 'boolean') errors.push('usedForPromptTuning must be true or false');
  if (!caseDef.study || typeof caseDef.study.docType !== 'string' || typeof caseDef.study.diseaseName !== 'string') errors.push('study needs docType and diseaseName');
  if (caseDef.inputs !== undefined) errors.push(...validateStudyInputs(caseDef.inputs).map((e) => `inputs: ${e}`));
  for (const note of caseDef.quotedAdvice || []) if (typeof note?.from !== 'string' || typeof note?.text !== 'string') errors.push('quotedAdvice entries need from and text');
  if (errors.length) return errors;
  const seen = new Set();
  for (const source of parameterSources(caseDef)) {
    for (const key of Object.keys(source)) {
      if (seen.has(key)) errors.push(`parameter ${key} is set twice (the study brief, the study inputs and the quoted advice must not share a name)`);
      seen.add(key);
    }
  }
  const jobs = Array.isArray(caseDef.jobs) ? caseDef.jobs : [];
  if (!jobs.length) errors.push('a case needs at least one job');
  const ids = jobs.map((job) => job.id);
  if (new Set(ids).size !== ids.length || ids.some((id) => typeof id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(id))) errors.push('job ids must be unique lower-case slugs');
  for (const job of jobs) {
    if (!JOB_KINDS[job.type]) { errors.push(`job ${job.id}: type must be one of ${Object.keys(JOB_KINDS).join(', ')}`); continue; }
    if (job.parameters !== undefined) {
      const own = job.parameters;
      if (!own || typeof own !== 'object' || Array.isArray(own) || Object.values(own).some((value) => typeof value !== 'string' || !value)) { errors.push(`job ${job.id}: parameters must be an object of text values`); continue; }
      for (const key of Object.keys(own)) if (seen.has(key)) errors.push(`job ${job.id}: parameter ${key} would replace a parameter of the study (a job's own parameters must have names of their own)`);
    }
    try { jobInputFor(caseDef, job); } catch (error) { errors.push(error.message); }
  }
  const checks = Array.isArray(caseDef.checks) ? caseDef.checks : [];
  // A clean case has nothing planted: it needs no checks, and every mark a
  // model writes on it is a candidate false alarm.
  if (caseDef.clean !== undefined && typeof caseDef.clean !== 'boolean') errors.push('clean must be true or false');
  if (!checks.length && caseDef.clean !== true) errors.push('a case needs at least one check, unless it is marked clean: true');
  if (caseDef.clean === true && checks.some((check) => check.type === 'flags')) errors.push('a clean case has nothing planted, so it may not carry a flags check');
  if (new Set(checks.map((c) => c.id)).size !== checks.length) errors.push('check ids must be unique');
  for (const check of checks) {
    errors.push(...validateCheck(check, ids));
    if (typeof check.planted !== 'string' || !check.planted.trim()) errors.push(`check ${check.id}: planted must say what the check looks for`);
    const kinds = new Set((check.jobs || []).map((id) => JOB_KINDS[jobs.find((job) => job.id === id)?.type]));
    if (check.type === 'review_finding' ? !(kinds.size === 1 && kinds.has('review')) : kinds.has('review')) errors.push(`check ${check.id}: ${check.type} does not fit the kind of job it names`);
    if (['flags', 'review_finding'].includes(check.type) && !(Array.isArray(check.given) && check.given.length && check.given.every((v) => typeof v === 'string' && v))) errors.push(`check ${check.id}: given must quote the planted value as it stands in the request`);
  }
  return errors;
};

// What one call to the provider cost and how it ended. No request headers
// are ever part of a record.
const callRecord = (request, generated, measuredMs) => ({
  workload: request.governance?.workload || null,
  promptVersion: request.governance?.promptVersion || null,
  continuation: Boolean(request.governance?.continuation),
  maxTokens: request.max_tokens,
  finishReason: generated.response?.choices?.[0]?.finish_reason || null,
  latencyMs: generated.provenance?.latencyMs ?? measuredMs,
  promptTokens: generated.response?.usage?.prompt_tokens ?? null,
  completionTokens: generated.response?.usage?.completion_tokens ?? null,
  reasoningTokens: generated.raw?.usage?.completion_tokens_details?.reasoning_tokens ?? null,
  costUsd: generated.raw?.usage?.cost ?? null,
  ...(generated.raw?.costIsEstimate ? { costEstimated: true } : {}),
  provider: generated.raw?.provider ?? null,
  servedModel: generated.provenance?.servedModel ?? null,
});

// A model's failure (nothing usable came back) is told apart from a
// provider's or the network's (which says nothing about the model).
const failureOf = (error, calls) => {
  const last = calls[calls.length - 1];
  if (/no usable content/i.test(error?.message || '')) {
    return { status: 'failed', failure: 'empty', failureDetail: last?.finishReason === 'length'
      ? `the token limit (${last.maxTokens}) was reached before any answer was written${last.reasoningTokens ? `; ${last.reasoningTokens} tokens went on reasoning` : ''}`
      : 'the provider returned an empty answer' };
  }
  if (error?.code === 'PROVIDER_INVALID_OUTPUT') return { status: 'failed', failure: 'invalid_output', failureDetail: 'the answer was not the structured output the job requires, twice' };
  if (error?.code === 'PROVIDER_CONTENT_FILTERED') return { status: 'failed', failure: 'content_filtered', failureDetail: 'the provider\'s content policy blocked the answer' };
  const status = error?.response?.status;
  return { status: 'error', failure: status ? `HTTP_${status}` : (error?.code || 'UNKNOWN'), failureDetail: String(error?.message || error).slice(0, 300) };
};

const runJob = async (caseDef, job, { execute }) => {
  const { jobType, input } = jobInputFor(caseDef, job);
  const kind = JOB_KINDS[jobType];
  const calls = [];
  const sent = [];
  let lastAnswer = '';
  const recording = async (request, options) => {
    sent.push(request);
    const started = Date.now();
    const generated = await execute(request, options);
    calls.push(callRecord(request, generated, Date.now() - started));
    lastAnswer = String(generated.response?.choices?.[0]?.message?.content || '');
    return generated;
  };
  const context = { execute: recording, isCancelled: async () => false, onProgress: async () => {} };
  let result;
  try {
    if (kind === 'section') {
      const out = await generation.runSectionGeneration(input, context);
      result = { status: 'ok', kind, text: out.section.content, truncated: Boolean(out.section.truncated), continuationUsed: Boolean(out.section.continuationUsed), promptVersion: out.metadata.promptVersion };
    } else {
      const out = await revision.runReview(input, context);
      result = { status: 'ok', kind, text: '', findings: out.data.findings, truncated: Boolean(out.data.truncated), continuationUsed: false, promptVersion: out.metadata.promptVersion };
    }
  } catch (error) {
    if (error?.code === 'INVALID_JOB_INPUT') throw error;
    // The answer the product could not use is kept, so a person can see why.
    result = { kind, text: '', truncated: false, continuationUsed: false, promptVersion: sent[0]?.governance?.promptVersion || null, ...failureOf(error, calls), ...(lastAnswer ? { rawAnswer: lastAnswer.slice(0, 20_000) } : {}) };
  }
  const requestText = sent[0] ? sent[0].messages.map((message) => message.content).join('\n') : '';
  return {
    ...result,
    calls,
    structure: structuralFindings(result),
    ...(kind === 'section' && result.status === 'ok' ? { citations: citationsIn(result.text, { given: requestText, verified: VERIFIED_REFERENCES.references.map((r) => r.reference) }) } : {}),
  };
};

// One run of a case: its jobs, a few at a time, then its checks.
const runCase = async (caseDef, { execute, concurrency = 4 }) => {
  if (caseDef.synthetic !== true) throw new Error(`${caseDef.id}: only a case marked synthetic may be run`);
  const results = new Array(caseDef.jobs.length);
  let next = 0;
  const worker = async () => {
    for (let index = next; index < caseDef.jobs.length; index = next) {
      next += 1;
      results[index] = await runJob(caseDef, caseDef.jobs[index], { execute });
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(concurrency, caseDef.jobs.length)) }, worker));
  const jobs = Object.fromEntries(caseDef.jobs.map((job, index) => [job.id, results[index]]));
  return { caseId: caseDef.id, jobs, score: scoreRun(caseDef, jobs) };
};

// "model", or "model@reasoning=low@buffer=20000@provider=Name@ignore=Name@temp=0.6": the model and
// what its profile would set. reasoning (off, low, medium, high) and buffer
// (output tokens added to every limit) are the product's own profile settings,
// NIM_REASONING_EFFORT and NIM_REASONING_BUFFER. provider pins one OpenRouter
// provider, a test-only request option the product does not send. A spec
// with none of them sends exactly the product's default request.
const REASONING = Object.freeze(['off', 'low', 'medium', 'high']);
const parseModelSpec = (spec) => {
  const [name, ...rest] = String(spec).trim().split('@');
  if (!name) throw new Error('a model is required');
  // "anthropic:<model>" runs a Claude model through the product's own direct
  // Anthropic path, with the product's thinking and effort settings. The
  // options below belong to the OpenAI-compatible profile and do not apply.
  if (name.startsWith('anthropic:')) {
    if (rest.length) throw new Error('an anthropic: model takes no options; it runs with the product\'s own settings');
    return { label: name, provider: 'anthropic', model: name.slice('anthropic:'.length), options: {}, extras: {}, profile: {} };
  }
  const model = name;
  const options = {};
  const extras = {};
  const profile = {};
  for (const part of rest) {
    const [key, value] = part.split('=');
    if (key === 'reasoning') {
      // The product's own profile setting (NIM_REASONING_EFFORT).
      if (!REASONING.includes(value)) throw new Error(`reasoning must be one of ${REASONING.join(', ')}`);
      profile.NIM_REASONING_EFFORT = value;
    } else if (key === 'provider') {
      if (!value) throw new Error('provider needs a name');
      extras.provider = { ...(extras.provider || {}), order: [value], allow_fallbacks: false };
    } else if (key === 'ignore') {
      // Never route to this OpenRouter provider (a test-only request option).
      if (!value) throw new Error('ignore needs a provider name');
      extras.provider = { ...(extras.provider || {}), ignore: [...(extras.provider?.ignore || []), value] };
    } else if (key === 'temp') {
      // The profile's sampling temperature (NIM_TEMPERATURE; 0.2 if not given).
      if (!/^\d+(?:\.\d+)?$/.test(value || '') || Number(value) > 2) throw new Error('temp must be a number from 0 to 2');
      profile.NIM_TEMPERATURE = Number(value);
    } else if (key === 'buffer') {
      // The product's own profile setting (NIM_REASONING_BUFFER): output
      // tokens added to every request's limit for a model that reasons.
      if (!/^\d+$/.test(value || '')) throw new Error('buffer must be a number of tokens');
      profile.NIM_REASONING_BUFFER = Number(value);
    } else throw new Error(`unknown model option ${key}; use reasoning, provider, ignore, temp or buffer`);
    options[key] = value;
  }
  return { label: String(spec).trim(), provider: 'openrouter', model, options, extras, profile };
};

// The product's executor, pointed at OpenRouter with one model for every
// tier. The wrapped client adds the options asked for and keeps the usage
// the adapter does not pass on (cost, reasoning tokens, the serving provider).
const openRouterExecute = ({ model, extras = {}, profile = {}, apiKey, axios, timeoutMs = 900_000 }) => {
  const { executeRequest } = require('../../../services/generationJobExecutor');
  const client = axios || require('../../../lib/upstreamAxios');
  const { withOpenAIRetry } = require('../../../lib/retry');
  return async (request, { signal } = {}) => {
    let raw = null;
    const wrapped = { post: async (url, body, options) => { const response = await client.post(url, { ...body, ...extras }, options); raw = response.data; return response; } };
    const config = { AI_PROVIDER: 'openai-compatible', NIM_API_URL: OPENROUTER_URL, NIM_API_KEY: apiKey, NIM_MODEL: model, NIM_MODEL_PREMIUM: model, NIM_MODEL_CHAT: model, NIM_TEMPERATURE: 0.2, ...profile, UPSTREAM_TIMEOUT_MS: timeoutMs, axios: wrapped, withRetry: axios ? undefined : withOpenAIRetry };
    const generated = await executeRequest(request, { signal, profile: { kind: 'evaluation', ref: model, config } });
    return { ...generated, raw: { usage: raw?.usage || null, provider: raw?.provider || null } };
  };
};

// A Claude model through the product's own Anthropic path: the provider
// configuration the product would use (thinking off and effort as its
// defaults set them), with the model under test on every tier. The API
// returns no cost, so one is worked out from list prices (US dollars per
// million tokens, 1 December 2026) and marked as an estimate.
const ANTHROPIC_LIST_PRICES = Object.freeze({ 'claude-sonnet-5-5': [2, 10], 'claude-haiku-5-5': [0.1, 0.5], 'claude-opus-5-5': [4, 20] });
const anthropicExecute = ({ model, apiKey, axios, timeoutMs = 900_000 }) => {
  const { executeRequest } = require('../../../services/generationJobExecutor');
  const { getProviderConfig } = require('../../../services/providerConfig');
  const client = axios || require('../../../lib/upstreamAxios');
  const { withOpenAIRetry } = require('../../../lib/retry');
  return async (request, { signal } = {}) => {
    let raw = null;
    const wrapped = { post: async (url, body, options) => { const response = await client.post(url, body, options); raw = response.data; return response; } };
    const defaults = getProviderConfig();
    const config = {
      AI_PROVIDER: 'anthropic', ANTHROPIC_API_KEY: apiKey, ANTHROPIC_BASE_URL: 'https://api.anthropic.com/v1/messages', ANTHROPIC_VERSION: defaults.ANTHROPIC_VERSION || '2023-06-01',
      ANTHROPIC_MODEL_DEFAULT: model, ANTHROPIC_MODEL_PREMIUM: model, ANTHROPIC_MODEL_CHAT: model,
      FOUNDRY_EFFORT: 'high', FOUNDRY_DISABLE_THINKING: true, ANTHROPIC_EFFORT_PREMIUM: 'medium',
      UPSTREAM_TIMEOUT_MS: timeoutMs, axios: wrapped, withRetry: axios ? undefined : withOpenAIRetry,
    };
    const generated = await executeRequest(request, { signal, profile: { kind: 'evaluation', ref: model, config } });
    const price = ANTHROPIC_LIST_PRICES[model];
    const usage = raw?.usage || {};
    const cost = price && Number.isFinite(usage.input_tokens) && Number.isFinite(usage.output_tokens) ? Math.round((usage.input_tokens * price[0] + usage.output_tokens * price[1])) / 1e6 : null;
    return { ...generated, raw: { usage: { ...usage, cost }, provider: 'Anthropic API', costIsEstimate: true } };
  };
};

const percent = (points, max) => (max ? (points / max) * 100 : 0);
const round1 = (value) => Math.round(value * 10) / 10;
const mean = (values) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : null);

// Per model configuration: the mean score of each case over its scored runs,
// how often each check passed, and what the runs cost. The overall figure is
// the mean of the case means, so a case with more points does not outweigh
// the others. Runs a provider error left unscored are counted apart.
const summarize = (records, { cleanCaseIds = [] } = {}) => {
  const isClean = (caseId) => cleanCaseIds.includes(caseId);
  const configs = [...new Set(records.map((r) => r.config))].map((config) => {
    const mine = records.filter((r) => r.config === config);
    const scored = mine.filter((r) => r.score.scored);
    const cases = {};
    for (const caseId of [...new Set(mine.map((r) => r.caseId))]) {
      const runs = scored.filter((r) => r.caseId === caseId);
      const checks = {};
      for (const run of runs) {
        for (const c of run.score.checks) {
          checks[c.id] ||= { pass: 0, partial: 0, runs: 0 };
          checks[c.id].runs += 1;
          if (c.outcome === 'pass') checks[c.id].pass += 1;
          if (c.outcome === 'partial') checks[c.id].partial += 1;
        }
      }
      // A clean case has no points to earn: it is reported by its marks, not by a score.
      const runPercents = isClean(caseId) ? [] : runs.map((r) => percent(r.score.points, r.score.max));
      cases[caseId] = {
        meanPercent: runPercents.length ? round1(mean(runPercents)) : null,
        runPercents: runPercents.map(round1),
        checks: Object.fromEntries(Object.entries(checks).map(([id, c]) => [id, `${c.pass}/${c.runs}${c.partial ? ` (+${c.partial} partial)` : ''}`])),
      };
    }
    const jobs = mine.flatMap((r) => Object.values(r.jobs));
    const calls = jobs.flatMap((job) => job.calls || []);
    const caseMeans = Object.keys(cases).filter((id) => !isClean(id)).map((id) => mean(scored.filter((r) => r.caseId === id).map((r) => percent(r.score.points, r.score.max)))).filter((v) => v !== null);
    const sectionsOf = (rs) => rs.reduce((sum, r) => sum + Object.values(r.jobs).filter((job) => job.kind === 'section' && job.status === 'ok').length, 0);
    const total = (rs, key) => rs.reduce((sum, r) => sum + (r.score.marks?.[key] || 0), 0);
    const faulty = scored.filter((r) => !isClean(r.caseId));
    const clean = scored.filter((r) => isClean(r.caseId));
    return {
      config,
      runsScored: scored.length,
      runsNotScored: mine.length - scored.length,
      meanPercent: caseMeans.length ? round1(mean(caseMeans)) : null,
      cases,
      jobs: jobs.length,
      emptyJobs: jobs.filter((job) => job.structure?.empty).length,
      truncatedJobs: jobs.filter((job) => job.structure?.truncated).length,
      otherFailedJobs: jobs.filter((job) => job.status === 'failed' && !job.structure?.empty).length,
      erroredJobs: jobs.filter((job) => job.status === 'error').length,
      // Marks beyond the score: on faulty cases, those that name nothing planted and
      // those that repeat a problem already marked; on clean cases, all of them.
      marks: {
        onFaultyCases: { sections: sectionsOf(faulty), written: total(faulty, 'written'), unmatched: total(faulty, 'unmatched'), repeated: total(faulty, 'repeated'), unmatchedPerSection: sectionsOf(faulty) ? Math.round(total(faulty, 'unmatched') / sectionsOf(faulty) * 100) / 100 : null },
        onCleanCases: { sections: sectionsOf(clean), written: total(clean, 'written'), perSection: sectionsOf(clean) ? Math.round(total(clean, 'written') / sectionsOf(clean) * 100) / 100 : null },
      },
      marksWritten: jobs.reduce((sum, job) => sum + (job.structure?.marksWritten || 0), 0),
      marksListedByProduct: jobs.reduce((sum, job) => sum + (job.structure?.openItems?.inputIssue || 0), 0),
      unverifiedCitations: [...new Set(jobs.flatMap((job) => job.citations?.unverified || []))],
      costUsd: Math.round(calls.reduce((sum, call) => sum + (call.costUsd || 0), 0) * 10000) / 10000,
      completionTokens: calls.reduce((sum, call) => sum + (call.completionTokens || 0), 0),
      reasoningTokens: calls.reduce((sum, call) => sum + (call.reasoningTokens || 0), 0),
      meanCallSeconds: calls.length ? round1(mean(calls.map((call) => call.latencyMs || 0)) / 1000) : null,
    };
  });
  return { configs };
};

module.exports = {
  AVENUES, CASES_DIR, DELIVERY, INPUTS_VERSION, OPENROUTER_URL, REVIEW, SECTION, VERIFIED_REFERENCES,
  answerKeyLeaks, anthropicExecute, jobInputFor, loadCases, openRouterExecute, parametersFor, parseModelSpec, plantedInputsMissing, requestTextFor, runCase, runJob, setHash, summarize, validateCase,
};
