// Runs the writing cases (evals/model-quality/writing-cases) through the
// application's own full-document, section and refinement jobs, as its
// worker would: the input validated as the API takes it, then the whole
// study definition put in place of its reference and the data gate opened.
// The failure-mode list is item W7 of scripts/model-eval-writing.test.mjs.
'use strict';

const fs = require('fs');
const path = require('path');
const { validateJobInput } = require('../../../services/generationJobSchemas');
const generation = require('../../../services/documentGeneration');
const revision = require('../../../services/documentRevision');
const { validateStudyDefinition, definitionHash } = require('../../../services/studyDefinitionSchema');
const { evaluateStudyRules } = require('../../../services/studyRules');
const { SAFETY_RULE_IDS } = require('../../../services/studySafetyRules');
const { projectDefinitionForSection } = require('../../../prompts/definitionProjections');
const templates = require('../../../prompts/templates');
const { withDataGate } = require('../../../services/modelProfiles');

const WRITING_CASES_DIR = path.join(__dirname, '..', 'writing-cases');
const DOCUMENT_JOB = 'document_generation.v1';
const { DOCUMENT_REFINEMENT_JOB_TYPE } = revision;
// The evaluation opens the gate for every setup: a self-hosted model would
// have to be cleared for sponsor-confidential data to be a candidate.
const OPEN_GATE = { sponsorConfidential: true };

const loadWritingCases = (dir = WRITING_CASES_DIR) => fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort()
  .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));

const revisionIdOf = (c) => `rev-${c.id}`.slice(0, 64);
const safetyFindings = (definition) => evaluateStudyRules(definition).findings.filter((f) => SAFETY_RULE_IDS.includes(f.ruleId));

/** The document job input as the worker hands it to the generator. */
const documentInputFor = (c) => {
  const raw = { docType: c.docType, diseaseName: c.diseaseName, parameters: c.parameters };
  if (c.definition) {
    const template = templates.templateFor(c.templateId);
    raw.protocol = { templateId: template.id, templateVersion: template.version, sources: [], assumptions: [], definitionRevisionId: revisionIdOf(c) };
    raw.definition = { revisionId: revisionIdOf(c) };
  }
  const { value, error } = validateJobInput(DOCUMENT_JOB, raw);
  if (error) throw new Error(`${c.id}: The application would refuse this document input (${error})`);
  const input = { ...value };
  if (c.definition) {
    const checked = validateStudyDefinition(c.definition);
    if (!checked.ok) throw new Error(`${c.id}: the study definition fails schema validation`);
    input.definition = checked.definition;
    input.definitionRef = { revisionId: revisionIdOf(c), contentHash: definitionHash(checked.definition) };
  }
  return withDataGate(input, OPEN_GATE);
};

/**
 * The single-section job input for section n, with the previous sections a
 * document run would give. The section job refuses a previous-section
 * summary over 500 characters, and the generator's own summary of IND
 * section 6 is 897 (found by this runner): a document run passes its
 * summaries without that check, so they are attached after validation, as a
 * document run attaches them.
 */
const sectionInputFor = (c, sectionNumber, previousSections) => {
  const raw = { docType: c.docType, diseaseName: c.diseaseName, parameters: c.parameters, sectionNumber };
  const { value, error } = validateJobInput(generation.SECTION_JOB_TYPE, raw);
  if (error) throw new Error(`${c.id}: The application would refuse section ${sectionNumber} (${error})`);
  return withDataGate({ ...value, ...(previousSections.length ? { previousSections } : {}) }, OPEN_GATE);
};

/** The refinement job input Studio sends: the section, the brief, the other sections' titles and summaries. */
const revisionInputFor = (revCase, rev, sections) => {
  const n = rev.sectionNumber;
  const raw = {
    docType: revCase.docType,
    sectionNumber: n,
    currentSection: { title: sections[n - 1].title, content: sections[n - 1].content },
    instruction: rev.instruction,
    diseaseName: revCase.diseaseName,
    parameters: revCase.parameters,
    previousSections: sections.filter((_, i) => i !== n - 1).map((s) => ({ title: s.title, summary: s.summary || '' })),
  };
  const { value, error } = validateJobInput(DOCUMENT_REFINEMENT_JOB_TYPE, raw);
  if (error) throw new Error(`${revCase.id}/${rev.id}: The application would refuse this refinement (${error})`);
  return value;
};

const validateWritingCase = (c) => {
  const errors = [];
  if (!c || typeof c !== 'object') return ['a case must be an object'];
  if (c.synthetic !== true) errors.push('a case must be marked synthetic: true; only synthetic data may be sent to a model router');
  if (!/^[a-z0-9][a-z0-9-]*$/.test(String(c.id || ''))) errors.push('id must be a lower-case slug');
  if (!['document', 'revision'].includes(c.kind)) errors.push('kind must be document or revision');
  if (errors.length) return errors;
  try {
    if (c.kind === 'document') {
      if (c.definition) {
        const checked = validateStudyDefinition(c.definition);
        if (!checked.ok) errors.push(`definition: ${checked.errors.slice(0, 5).map((e) => `${e.path} ${e.code}`).join('; ')}`);
      }
      if (!errors.length) documentInputFor(c);
      if (c.run?.mode === 'sections') for (const n of c.run.sections) sectionInputFor(c, n, []);
      if (!c.writing || !c.writing.drugCode) errors.push('writing.drugCode is required');
    } else {
      if (!Array.isArray(c.revisions) || !c.revisions.length) errors.push('a revision case needs revisions');
      const fake = Array.from({ length: 10 }, (_, i) => ({ title: `S${i + 1}`, content: 'x', summary: '' }));
      for (const rev of c.revisions || []) revisionInputFor(c, rev, fake);
    }
  } catch (e) { errors.push(e.message); }
  return errors;
};

/** The rendered blocks the server places in each protocol section, by section number. */
const fixedBlocksFor = (c) => {
  if (c.docType !== 'protocol' || !c.definition) return {};
  const out = {};
  generation.sectionsFor('protocol', c.templateId).forEach((section, i) => {
    const p = projectDefinitionForSection(c.definition, 'protocol', i + 1, c.templateId, section.title, OPEN_GATE);
    if (p?.rendered) {
      const kind = /^Inclusion criteria:/.test(p.rendered) ? 'eligibility' : /^Epochs:/.test(p.rendered) ? 'schedule' : 'objectives';
      out[i + 1] = { kind, text: p.rendered };
    }
  });
  return out;
};

// One call to the provider: tokens, time and cost, never the request headers.
const recorder = (execute) => {
  const calls = [];
  const requests = new Map();
  const wrapped = async (request, options) => {
    const started = Date.now();
    const generated = await execute(request, options);
    const usage = generated.response?.usage || {};
    calls.push({
      sectionNumber: request.sectionNumber ?? null,
      workload: request.governance?.workload || null,
      continuation: Boolean(request.governance?.continuation),
      finishReason: generated.response?.choices?.[0]?.finish_reason || null,
      latencyMs: generated.provenance?.latencyMs ?? (Date.now() - started),
      promptTokens: usage.prompt_tokens ?? null,
      completionTokens: usage.completion_tokens ?? null,
      reasoningTokens: generated.raw?.usage?.completion_tokens_details?.reasoning_tokens ?? null,
      costUsd: generated.raw?.usage?.cost ?? null,
      ...(generated.raw?.costIsEstimate ? { costEstimated: true } : {}),
      provider: generated.raw?.provider ?? null,
      servedModel: generated.provenance?.servedModel ?? null,
    });
    if (request.sectionNumber && !requests.has(request.sectionNumber)) requests.set(request.sectionNumber, request.messages.map((m) => m.content).join('\n'));
    return generated;
  };
  return { calls, requests, wrapped };
};
const quiet = { isCancelled: async () => false, onProgress: async () => {} };

/** One whole document: the full-document job, or (IND quality and nonclinical) its sections in order. */
const runWritingDocument = async (c, { execute }) => {
  const rec = recorder(execute);
  const started = Date.now();
  let sections;
  if (c.run?.mode === 'sections') {
    const outline = generation.sectionsFor(c.docType);
    sections = [];
    for (const n of c.run.sections) {
      const previous = sections.map((s) => ({ title: s.title, summary: s.summary }));
      const input = sectionInputFor(c, n, previous);
      try {
        const out = await generation.runSectionGeneration(input, { execute: rec.wrapped, ...quiet });
        sections.push({ number: n, title: out.section.title, content: out.section.content, summary: out.section.summary, truncated: Boolean(out.section.truncated), continuationUsed: Boolean(out.section.continuationUsed) });
      } catch (error) {
        sections.push({ number: n, title: outline[n - 1].title, content: '', summary: '', failed: true, failure: String(error?.code || error?.message || error).slice(0, 200) });
      }
    }
  } else {
    const artifact = await generation.runDocumentGeneration(documentInputFor(c), { execute: rec.wrapped, ...quiet });
    sections = artifact.sections.map((s, i) => ({ number: i + 1, title: s.title, content: s.content, summary: s.summary, failed: Boolean(s.failed), truncated: Boolean(s.truncated), continuationUsed: Boolean(s.continuationUsed) }));
  }
  return { sections, calls: rec.calls, wallMs: Date.now() - started, requestText: Object.fromEntries(rec.requests) };
};

/** One revision through the application's refinement job. */
const runRevision = async (revCase, rev, sections, { execute }) => {
  const rec = recorder(execute);
  const started = Date.now();
  const input = revisionInputFor(revCase, rev, sections);
  try {
    const out = await revision.runRefinement(input, { execute: rec.wrapped, ...quiet });
    return { content: out.data.content, truncated: Boolean(out.data.truncated), calls: rec.calls, wallMs: Date.now() - started };
  } catch (error) {
    return { content: '', failed: true, failure: String(error?.code || error?.message || error).slice(0, 200), calls: rec.calls, wallMs: Date.now() - started };
  }
};

module.exports = { WRITING_CASES_DIR, OPEN_GATE, loadWritingCases, validateWritingCase, safetyFindings, documentInputFor, sectionInputFor, revisionInputFor, fixedBlocksFor, runWritingDocument, runRevision };
