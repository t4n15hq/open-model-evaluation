#!/usr/bin/env node
// Writing evaluation: whole documents and section revisions written through
// the application's own jobs (evals/model-quality/lib/writingRun.js), then
// scored by the deterministic writing checks (lib/writingChecks.js).
//
//   node scripts/model-eval-writing.mjs generate --models a,b [--cases id,id] --out dir [--parallel 2]
//   node scripts/model-eval-writing.mjs revise   --models a,b --out dir      (needs the base document in dir)
//   node scripts/model-eval-writing.mjs check    --out dir                   (writes dir/checks.json)
//
// Each finished document is saved as it completes, and a document already
// saved is not written again, so an interrupted run resumes where it stopped.
// Only cases marked synthetic are sent.
process.env.JWT_SECRET ||= 'model-eval-local-secret-0123456789abcdef0123456789';
process.env.DATABASE_URL ||= 'postgresql://u:p@127.0.0.1:5432/model_eval';
import fs from 'node:fs';
import path from 'node:path';

const runner = (await import('../evals/model-quality/lib/writingRun.js')).default;
const runLib = (await import('../evals/model-quality/lib/run.js')).default;
const W = (await import('../evals/model-quality/lib/writingChecks.js')).default;
const generation = (await import('../services/documentGeneration.js')).default;
const revisionLib = (await import('../evals/model-quality/lib/revisionChecks.js')).default;

const [command] = process.argv.slice(2);
const arg = (name, fallback) => { const i = process.argv.indexOf(name); return i >= 0 ? process.argv[i + 1] : fallback; };
const fail = (m) => { console.error(m); process.exit(2); };
const slug = (v) => String(v).replace(/[^a-z0-9.=-]+/gi, '_');
const write = (file, data) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, `${JSON.stringify(data, null, 1)}\n`); };
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const out = path.resolve(arg('--out') || fail('--out is required'));
const cases = runner.loadWritingCases();
for (const c of cases) { const e = runner.validateWritingCase(c); if (e.length) fail(`${c.id}: ${e.join('; ')}`); }
const byId = Object.fromEntries(cases.map((c) => [c.id, c]));

const executorFor = (spec) => (spec.provider === 'anthropic'
  ? runLib.anthropicExecute({ ...spec, apiKey: process.env.ANTHROPIC_API_KEY || fail('ANTHROPIC_API_KEY is required for an anthropic: model') })
  : runLib.openRouterExecute({ ...spec, apiKey: process.env.OPENROUTER_API_KEY || fail('OPENROUTER_API_KEY is required') }));
const specs = () => (arg('--models') || fail('--models is required')).split(',').filter(Boolean).map(runLib.parseModelSpec);
const docFile = (setup, caseId) => path.join(out, 'docs', slug(setup), `${caseId}.json`);

const pool = async (tasks, n) => { let next = 0; await Promise.all(Array.from({ length: Math.min(n, tasks.length) }, async () => { for (let i = next; i < tasks.length; i = next) { next += 1; await tasks[i](); } })); };

if (command === 'generate') {
  const only = arg('--cases') ? arg('--cases').split(',') : cases.filter((c) => c.kind === 'document').map((c) => c.id);
  const tasks = [];
  for (const spec of specs()) {
    const execute = executorFor(spec);
    for (const id of only) {
      const file = docFile(spec.label, id);
      if (fs.existsSync(file)) { console.log(`${spec.label}  ${id}: already saved`); continue; }
      tasks.push(async () => {
        const started = new Date().toISOString();
        try {
          const doc = await runner.runWritingDocument(byId[id], { execute });
          write(file, { setup: spec.label, caseId: id, startedAt: started, ...doc });
          const cost = doc.calls.reduce((a, c) => a + (c.costUsd || 0), 0);
          console.log(`${spec.label}  ${id}: ${doc.sections.length} sections, ${doc.sections.filter((s) => s.failed).length} failed, ${Math.round(doc.wallMs / 1000)} s, $${cost.toFixed(3)}`);
        } catch (error) {
          console.log(`${spec.label}  ${id}: ERROR ${String(error?.message || error).slice(0, 200)}`);
        }
      });
    }
  }
  await pool(tasks, Number(arg('--parallel', '2')));
} else if (command === 'revise') {
  const suite = byId['docgen-revision-suite'];
  const base = read(docFile(suite.baseSetup, suite.baseCase));
  const tasks = [];
  for (const spec of specs()) {
    const execute = executorFor(spec);
    for (const rev of suite.revisions) {
      const file = path.join(out, 'revisions', slug(spec.label), `${rev.id}.json`);
      if (fs.existsSync(file)) continue;
      tasks.push(async () => {
        const result = await runner.runRevision(suite, rev, base, { execute }, byId[suite.baseCase]);
        write(file, { setup: spec.label, revisionId: rev.id, sectionNumber: rev.sectionNumber, instruction: rev.instruction, before: runner.sectionByNumber(runner.laidOut(base), rev.sectionNumber).content, ...result });
        console.log(`${spec.label}  ${rev.id}: ${result.failed ? `FAILED ${result.failure}` : `${result.content.split(/\s+/).length} words`}`);
      });
    }
  }
  await pool(tasks, Number(arg('--parallel', '4')));
} else if (command === 'check') {
  const verified = runLib.VERIFIED_REFERENCES.references.map((r) => r.reference);
  const report = { documents: [], revisions: [] };
  const docsDir = path.join(out, 'docs');
  for (const setup of fs.existsSync(docsDir) ? fs.readdirSync(docsDir).sort() : []) {
    for (const f of fs.readdirSync(path.join(docsDir, setup)).sort()) {
      const doc = read(path.join(docsDir, setup, f));
      const c = byId[doc.caseId];
      const w = c.writing;
      // Back matter is numbered on from the body (a protocol's References is Section 11).
      const sectionCount = generation.sectionsFor(c.docType, c.templateId).length + (doc.backMatter || []).length;
      const given = Object.values(doc.requestText || {}).join('\n') || JSON.stringify(c.parameters);
      const vocabulary = `${JSON.stringify(c.parameters)} ${JSON.stringify(c.definition || {})}`;
      const whole = documentChecks(doc, c, sectionCount, given, verified);
      const perSection = doc.sections.map((s) => ({
        section: s.number,
        failed: Boolean(s.failed),
        pastTense: W.pastTenseFabrication(s.content, { unsupplied: w.unsupplied || [] }).hits,
        bleed: W.domainBleed(s.content, w).hits,
        integrity: W.entityIntegrity(s.content, { drugCode: w.drugCode, allowedIds: w.allowedIds || [], vocabulary }).hits,
      }));
      const blocks = runner.fixedBlocksFor(c);
      const fixed = Object.entries(blocks).map(([n, b]) => ({ section: Number(n), kind: b.kind, ...W.fixedTableFidelity(runner.sectionByNumber(doc.sections, Number(n))?.content || '', b.text) }));
      const calls = doc.calls || [];
      report.documents.push({
        setup: doc.setup, caseId: doc.caseId, docType: c.docType, templateId: c.templateId || null,
        sections: doc.sections.length, frontMatter: (doc.frontMatter || []).map((x) => x.title), backMatter: (doc.backMatter || []).map((x) => x.title), failedSections: doc.sections.filter((s) => s.failed).length,
        wallSeconds: Math.round((doc.wallMs || 0) / 1000), sumCallSeconds: Math.round(calls.reduce((a, x) => a + (x.latencyMs || 0), 0) / 1000),
        costUsd: Number(calls.reduce((a, x) => a + (x.costUsd || 0), 0).toFixed(4)), costEstimated: calls.some((x) => x.costEstimated),
        completionTokens: calls.reduce((a, x) => a + (x.completionTokens || 0), 0), reasoningTokens: calls.reduce((a, x) => a + (x.reasoningTokens || 0), 0),
        continuations: calls.filter((x) => x.continuation).length,
        totals: whole.totals, brokenReferences: whole.brokenReferences, duplicates: whole.duplicates, fixed, perSection,
        counts: {
          pastTense: perSection.reduce((a, s) => a + s.pastTense.length, 0),
          bleed: perSection.reduce((a, s) => a + s.bleed.length, 0),
          codes: perSection.reduce((a, s) => a + s.integrity.filter((h) => h.kind === 'code').length, 0),
          garbled: perSection.reduce((a, s) => a + s.integrity.filter((h) => h.kind === 'garbled').length, 0),
          splices: perSection.reduce((a, s) => a + s.integrity.filter((h) => h.kind === 'splice').length, 0),
          brackets: perSection.reduce((a, s) => a + s.integrity.filter((h) => /bracket/.test(h.kind)).length, 0),
          brokenReferences: whole.brokenReferences.length, duplicates: whole.duplicates.length,
          inputIssues: whole.totals.inputIssues, unverifiedCitations: whole.totals.unverifiedCitations,
          fixedPass: fixed.filter((x) => x.outcome === 'pass').length, fixedMinor: fixed.filter((x) => x.outcome === 'minor').length, fixedFail: fixed.filter((x) => x.outcome === 'fail').length,
        },
      });
    }
  }
  const revDir = path.join(out, 'revisions');
  for (const setup of fs.existsSync(revDir) ? fs.readdirSync(revDir).sort() : []) {
    for (const f of fs.readdirSync(path.join(revDir, setup)).sort()) {
      const r = read(path.join(revDir, setup, f));
      report.revisions.push({ setup: r.setup, revisionId: r.revisionId, ...revisionChecks(r, byId) });
    }
  }
  write(path.join(out, 'checks.json'), report);
  console.log(`checked ${report.documents.length} documents and ${report.revisions.length} revisions -> ${path.join(out, 'checks.json')}`);
} else {
  fail('command must be generate, revise or check');
}

function documentChecks(doc, c, sectionCount, given, verified) {
  return W.documentChecks(doc.sections.map((s) => ({ number: s.number, title: s.title, content: s.content || '' })), { sectionCount, given, verified });
}

// What each revision was asked to do, checked against the text (lib/revisionChecks.js).
function revisionChecks(r, all) {
  return revisionLib.revisionChecks(r, all['docgen-revision-suite'], all[all['docgen-revision-suite'].baseCase]);
}
