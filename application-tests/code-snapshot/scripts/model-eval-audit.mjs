#!/usr/bin/env node
// Whole-document consistency audit: one call per complete document saved by
// model-eval-writing.mjs, to an auditor model on OpenRouter (lib/consistencyAudit.js).
//
//   node scripts/model-eval-audit.mjs --out dir --auditor model[@reasoning=low] [--setups a,b] [--cases id,id] [--parallel 3]
//
// Writes dir/audit/<setup>/<case>.json and dir/audit.json. A document already
// audited is not sent again.
process.env.JWT_SECRET ||= 'model-eval-local-secret-0123456789abcdef0123456789';
process.env.DATABASE_URL ||= 'postgresql://u:p@127.0.0.1:5432/model_eval';
import fs from 'node:fs';
import path from 'node:path';

const runner = (await import('../evals/model-quality/lib/writingRun.js')).default;
const runLib = (await import('../evals/model-quality/lib/run.js')).default;
const audit = (await import('../evals/model-quality/lib/consistencyAudit.js')).default;

const arg = (name, fallback) => { const i = process.argv.indexOf(name); return i >= 0 ? process.argv[i + 1] : fallback; };
const fail = (m) => { console.error(m); process.exit(2); };
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const write = (file, data) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, `${JSON.stringify(data, null, 1)}\n`); };
const out = path.resolve(arg('--out') || fail('--out is required'));
const spec = runLib.parseModelSpec(arg('--auditor') || fail('--auditor is required'));
if (spec.provider !== 'openrouter') fail('the auditor runs on OpenRouter');
const execute = runLib.openRouterExecute({ ...spec, apiKey: process.env.OPENROUTER_API_KEY || fail('OPENROUTER_API_KEY is required') });
const cases = Object.fromEntries(runner.loadWritingCases().map((c) => [c.id, c]));
const onlySetups = arg('--setups')?.split(',');
const onlyCases = arg('--cases')?.split(',');
// OpenRouter returns no cost for some models: then one is worked out from
// --price in,out (US dollars per million tokens) and marked as an estimate.
const price = (arg('--price') || '').split(',').filter(Boolean).map(Number);

// The inputs the writer was given: the study definition where there is one,
// and the document parameters.
const inputsFor = (c) => JSON.stringify({ diseaseName: c.diseaseName, parameters: c.parameters, ...(c.definition ? { studyDefinition: c.definition } : {}) }, null, 1);
const findingsFor = (c) => {
  if (!c.definition) return '';
  const f = runner.safetyFindings(c.definition);
  return f.length ? f.map((x) => `- ${x.ruleId} (${x.severity}): ${x.message}`).join('\n') : '';
};

const tasks = [];
const docsDir = path.join(out, 'docs');
for (const setup of fs.readdirSync(docsDir).sort()) {
  for (const f of fs.readdirSync(path.join(docsDir, setup)).sort()) {
    const doc = read(path.join(docsDir, setup, f));
    if (onlySetups && !onlySetups.includes(doc.setup)) continue;
    if (onlyCases && !onlyCases.includes(doc.caseId)) continue;
    const file = path.join(out, 'audit', setup, f);
    if (fs.existsSync(file)) continue;
    const c = cases[doc.caseId];
    tasks.push(async () => {
      const request = audit.buildAuditRequest({
        docType: c.docType, title: `${String(c.title || c.id).split(':')[0]} ${c.templateId || c.docType}`, inputs: inputsFor(c), findings: findingsFor(c),
        sections: doc.sections.map((s) => ({ number: s.number, title: s.title, content: s.content || '' })),
      });
      const started = Date.now();
      for (let attempt = 1; attempt <= 2; attempt += 1) {
        try {
          const generated = await execute(request);
          const text = String(generated.response?.choices?.[0]?.message?.content || '');
          const parsed = audit.parseAudit(text);
          const usage = generated.raw?.usage || {};
          const record = { setup: doc.setup, caseId: doc.caseId, auditor: spec.label, attempt, ms: Date.now() - started, costUsd: usage.cost || (price.length === 2 && usage.prompt_tokens != null ? Number(((usage.prompt_tokens * price[0] + usage.completion_tokens * price[1]) / 1e6).toFixed(4)) : null), ...(!usage.cost && price.length === 2 ? { costEstimated: true } : {}), promptTokens: usage.prompt_tokens ?? null, completionTokens: usage.completion_tokens ?? null, ...parsed, ...(parsed.ok ? { counts: audit.countByCategory(parsed.issues) } : { rawAnswer: text.slice(0, 20_000) }) };
          if (!parsed.ok && attempt < 2) { console.log(`${doc.setup}  ${doc.caseId}: unusable answer (${parsed.error}), asking again`); continue; }
          write(file, record);
          console.log(`${doc.setup}  ${doc.caseId}: ${parsed.ok ? `${parsed.issues.length} issues ${JSON.stringify(record.counts)}` : `UNUSABLE ${parsed.error}`} $${(record.costUsd || 0).toFixed(3)}`);
          return;
        } catch (error) {
          console.log(`${doc.setup}  ${doc.caseId}: ERROR ${String(error?.message || error).slice(0, 200)}`);
          if (attempt === 2) return;
        }
      }
    });
  }
}
let next = 0;
await Promise.all(Array.from({ length: Math.min(Number(arg('--parallel', '3')), tasks.length) }, async () => { for (let i = next; i < tasks.length; i = next) { next += 1; await tasks[i](); } }));

const all = [];
const auditDir = path.join(out, 'audit');
for (const setup of fs.existsSync(auditDir) ? fs.readdirSync(auditDir).sort() : []) for (const f of fs.readdirSync(path.join(auditDir, setup)).sort()) all.push(read(path.join(auditDir, setup, f)));
write(path.join(out, 'audit.json'), { auditor: spec.label, documents: all });
console.log(`${all.length} audits, $${all.reduce((a, x) => a + (x.costUsd || 0), 0).toFixed(3)} -> ${path.join(out, 'audit.json')}`);
