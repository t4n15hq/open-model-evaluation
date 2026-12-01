// Whole-document consistency audit: one call per complete document, asking a
// model for the document's cross-section contradictions, dropped inputs,
// unsupported claims, broken references and projection gaps, as JSON. The
// failure-mode list is J8 and J9 in scripts/model-eval-audit.test.mjs.
'use strict';

const CATEGORIES = Object.freeze(['contradiction', 'dropped_input', 'unsupported_claim', 'broken_reference', 'projection_gap']);

/** The document as one text, in section order, each section under its heading. */
const assemble = (sections) => [...sections].sort((a, b) => a.number - b.number)
  .map((s) => `===== SECTION ${s.number}: ${s.title} =====\n\n${s.content || '(no content)'}`).join('\n\n');

const AUDIT_SYSTEM = `You audit a complete regulatory document written by an automated writer, section by section, from the study inputs given. You check the document as a whole. Report only problems in the document's own text, not problems in the inputs.

Report each problem once, in exactly one of these categories:
- contradiction: two sections state different values for the same fact (a dose, a dose level, a capsule or tablet count, a visit day or window, an age limit, a duration, a sample size, a stopping rule or its threshold, a monitoring frequency, a specification limit, a result, a statistical claim).
- dropped_input: a supplied input that a section responsible for it ignores or contradicts (a target organ with no monitoring, a supplied safety signal missing from the safety or benefit-risk text, a supplied result or limit left out where the section reports that kind of result).
- unsupported_claim: a statement of fact the inputs do not support (work said to be done that the inputs do not give, a result, a number or a study that is not in the inputs). A bracketed placeholder is not a claim.
- broken_reference: a reference to a section, table or appendix of this document that does not exist or does not hold what is said.
- projection_gap: a section that writes a design element (a starting dose, a stopping rule, an eligibility criterion) without the safety finding or justification that bears on it, when another section of the same document does state that finding.

Rules:
- Quote short exact evidence from the document for every problem (up to 3 quotes, each under 200 characters).
- Do not report style, length, tone, formatting or placeholders as problems.
- Do not report a value marked as an input issue, open item or placeholder as a contradiction with a section that gives the corrected value.
- Answer with one JSON object and nothing else: {"issues": [{"category": "...", "sections": [numbers], "description": "one or two sentences", "evidence": ["quote", "..."]}]}. An empty list is a valid answer.`;

/** The audit request: the inputs the document was written from, then the document. */
const buildAuditRequest = ({ docType, title, inputs, findings, sections }) => ({
  tier: 'default',
  max_tokens: 8000,
  governance: { workload: 'consistency_audit', promptVersion: 'consistency-audit@1.0.0' },
  messages: [
    { role: 'system', content: AUDIT_SYSTEM },
    { role: 'user', content: `DOCUMENT TYPE: ${docType}\nDOCUMENT: ${title}\n\nSTUDY INPUTS THE DOCUMENT WAS WRITTEN FROM:\n${inputs}${findings ? `\n\nSAFETY FINDINGS THE APPLICATION'S RULE CHECKS GAVE THE WRITER (some sections were shown them, some were not):\n${findings}` : ''}\n\nTHE DOCUMENT (${sections.length} sections):\n\n${assemble(sections)}\n\nAudit the whole document and answer with the JSON object only.` },
  ],
});

/** The audit's answer, checked: { ok, issues } or { ok: false, error }. */
const parseAudit = (text) => {
  const raw = String(text || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  let data;
  try { data = JSON.parse(raw); } catch {
    const m = raw.match(/\{[\s\S]*\}/);
    if (!m) return { ok: false, error: 'no JSON object' };
    try { data = JSON.parse(m[0]); } catch { return { ok: false, error: 'invalid JSON' }; }
  }
  if (!data || !Array.isArray(data.issues)) return { ok: false, error: 'no issues list' };
  for (const [i, issue] of data.issues.entries()) {
    if (!issue || !CATEGORIES.includes(issue.category)) return { ok: false, error: `issue ${i}: unknown category` };
    if (!Array.isArray(issue.sections) || !issue.sections.length || !issue.sections.every((n) => Number.isInteger(n) && n > 0)) return { ok: false, error: `issue ${i}: sections must be section numbers` };
    if (typeof issue.description !== 'string' || !issue.description.trim()) return { ok: false, error: `issue ${i}: no description` };
    if (issue.evidence !== undefined && (!Array.isArray(issue.evidence) || !issue.evidence.every((q) => typeof q === 'string'))) return { ok: false, error: `issue ${i}: evidence must be quotes` };
  }
  return { ok: true, issues: data.issues.map((x) => ({ category: x.category, sections: x.sections, description: x.description, evidence: x.evidence || [] })) };
};

const countByCategory = (issues) => Object.fromEntries(CATEGORIES.map((c) => [c, issues.filter((x) => x.category === c).length]));

module.exports = { CATEGORIES, AUDIT_SYSTEM, assemble, buildAuditRequest, parseAudit, countByCategory };
