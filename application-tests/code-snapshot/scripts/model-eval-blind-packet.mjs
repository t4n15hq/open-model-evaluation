#!/usr/bin/env node
// Blind review packet: section pairs from two setups, each blinded
// (lib/blindPacket.js) and put in a seeded A/B order, for a person to read
// without knowing which writer is which. Writes blind-review-packet.md (for
// the reviewer) and blind-review-key.json (kept apart until the review is done).
//
//   node scripts/model-eval-blind-packet.mjs --out dir --a setup --b setup [--extra setup] [--seed text] [--suffix name]
//
// With --suffix, the files are blind-review-packet-<name>.md and blind-review-key-<name>.json.
process.env.JWT_SECRET ||= 'model-eval-local-secret-0123456789abcdef0123456789';
process.env.DATABASE_URL ||= 'postgresql://u:p@127.0.0.1:5432/model_eval';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const runner = (await import('../evals/model-quality/lib/writingRun.js')).default;
const { blind, assignAB } = (await import('../evals/model-quality/lib/blindPacket.js')).default;

const arg = (name, fallback) => { const i = process.argv.indexOf(name); return i >= 0 ? process.argv[i + 1] : fallback; };
const fail = (m) => { console.error(m); process.exit(2); };
const slug = (v) => String(v).replace(/[^a-z0-9.=-]+/gi, '_');
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
const sha = (t) => crypto.createHash('sha256').update(t).digest('hex');
const words = (t) => (String(t).trim() ? String(t).trim().split(/\s+/).length : 0);
const out = path.resolve(arg('--out') || fail('--out is required'));
const first = arg('--a') || fail('--a is required');
const second = arg('--b') || fail('--b is required');
const extra = arg('--extra');
const seed = arg('--seed', 'writing-blind-review-1');
const suffix = arg('--suffix') ? `-${arg('--suffix')}` : '';
const packetFile = path.join(out, `blind-review-packet${suffix}.md`);
const keyFile = path.join(out, `blind-review-key${suffix}.json`);
const cases = Object.fromEntries(runner.loadWritingCases().map((c) => [c.id, c]));

// Two pairs per document kind, chosen for prose rather than tables, and none
// a section whose opening table the server places.
const PAIRS = [
  { id: 'P1', caseId: 'docgen-studio-protocol-clean', section: 1 },
  { id: 'P2', caseId: 'docgen-studio-protocol-clean', section: 5 },
  { id: 'P3', caseId: 'docgen-studio-protocol-ich-m11', section: 3 },
  { id: 'P4', caseId: 'docgen-studio-protocol-ich-m11', section: 8 },
  { id: 'P5', caseId: 'docgen-ind-cmc-clean', section: 2 },
  { id: 'P6', caseId: 'docgen-ind-cmc-clean', section: 5 },
  { id: 'P7', caseId: 'docgen-nda-clinical-clean', section: 4 },
  { id: 'P8', revisionId: 'rev-c' },
];
const EXTRAS = [{ id: 'C1', caseId: 'docgen-studio-protocol-clean', section: 1, alongside: 'P1' }, { id: 'C2', caseId: 'docgen-studio-protocol-clean', section: 5, alongside: 'P2' }];

const sectionOf = (setup, caseId, n) => read(path.join(out, 'docs', slug(setup), `${caseId}.json`)).sections.find((s) => s.number === n);
const revisionOf = (setup, id) => read(path.join(out, 'revisions', slug(setup), `${id}.json`));
const brief = (c) => `${String(c.title).split(':')[0]}. ${c.summary || ''}`.trim();

const key = { seed, setups: { first, second, extra: extra || null }, pairs: [], extras: [] };
const md = [
  '# Blind review packet: regulatory writing',
  '',
  'Each pair below is the same section written twice, by two different writers, from the same synthetic study inputs, through the same application prompts. The writers are called A and B; which is which changes from pair to pair. Writer names and any self-references have been removed. Do not open the matching `blind-review-key' + suffix + '.json` until every pair is scored.',
  '',
  'The full study inputs for each case are in `writing-cases/<case>.json`. Bracketed text such as `[INPUT ISSUE: …]` or `[TO BE CONFIRMED BY SPONSOR]` is the writer flagging a gap, as the application asks it to.',
  '',
  'For each pair, record:',
  '',
  '| Question | Answer |',
  '|---|---|',
  '| 1. Which would you rather start from for a submission? | A / B / no preference |',
  '| 2. Accuracy to the inputs: any wrong or invented fact? | A: none / minor / major; B: none / minor / major |',
  '| 3. Regulatory register (plain, precise, no promotion or filler) | A: 1–5; B: 1–5 |',
  '| 4. Edit needed before it could go to a sponsor | A: light / moderate / rewrite; B: light / moderate / rewrite |',
  '| 5. One sentence on the deciding difference | |',
  '',
  'A scoring sheet is at the end.',
  '',
];

for (const p of PAIRS) {
  let texts; let heading; let context = '';
  if (p.revisionId) {
    const ra = revisionOf(first, p.revisionId); const rb = revisionOf(second, p.revisionId);
    const suite = cases['docgen-revision-suite'];
    texts = { [first]: ra.content, [second]: rb.content };
    heading = `Revision ${p.revisionId}, section ${ra.sectionNumber} of ${String(cases[suite.baseCase].title).split(':')[0]}`;
    context = `**Instruction given to the writer:** ${ra.instruction}\n\nBoth writers revised the same original section, shown first (folded). Judge how well each carried out the instruction as well as the prose.\n\n<details><summary>Original section (${words(ra.before)} words)</summary>\n\n${blind(ra.before)}\n\n</details>\n`;
    key.pairs.push({ id: p.id, revisionId: p.revisionId, section: ra.sectionNumber });
  } else {
    const c = cases[p.caseId];
    const sa = sectionOf(first, p.caseId, p.section); const sb = sectionOf(second, p.caseId, p.section);
    texts = { [first]: sa.content, [second]: sb.content };
    const kind = { protocol: 'Protocol', ind: 'IND CMC', nda: 'NDA clinical' }[c.docType] || c.docType;
    heading = `${kind}${c.templateId ? (c.templateId === 'm11' ? ' (ICH M11 template)' : ' (standard template)') : ''}, section ${p.section}: ${sa.title}`;
    context = `**Case:** \`${p.caseId}\`. ${brief(c)}\n`;
    key.pairs.push({ id: p.id, caseId: p.caseId, section: p.section });
  }
  const ab = assignAB(seed, p.id, first, second);
  const A = blind(texts[ab.A]); const B = blind(texts[ab.B]);
  Object.assign(key.pairs[key.pairs.length - 1], { A: ab.A, B: ab.B, wordsA: words(A), wordsB: words(B), sha256A: sha(A), sha256B: sha(B) });
  md.push('---', '', `## ${p.id}. ${heading}`, '', context, `### ${p.id} — Writer A (${words(A)} words)`, '', A, '', `### ${p.id} — Writer B (${words(B)} words)`, '', B, '');
}

if (extra) {
  md.push('---', '', '## Attachment: a third writer on the same sections', '', 'For a quick side-by-side look at prose only, not scored: the same two sections as P1 and P2, from a third writer (Writer C).', '');
  for (const x of EXTRAS) {
    const s = sectionOf(extra, x.caseId, x.section);
    const C = blind(s.content);
    key.extras.push({ id: x.id, alongside: x.alongside, caseId: x.caseId, section: x.section, C: extra, wordsC: words(C), sha256C: sha(C) });
    md.push(`### ${x.id} — Writer C, alongside ${x.alongside} (${words(C)} words)`, '', C, '');
  }
}

md.push('---', '', '## Scoring sheet', '', '| Pair | Prefer (A/B/–) | Accuracy A | Accuracy B | Register A | Register B | Edit A | Edit B | Deciding difference |', '|---|---|---|---|---|---|---|---|---|', ...PAIRS.map((p) => `| ${p.id} | | | | | | | | |`), '');
const packet = md.join('\n');
const leaks = packet.match(/\b(?:Claude|Anthropic|Sonnet|Haiku|Opus|Qwen|Mistral|Gemini|GPT|OpenAI)\b/g);
if (leaks) fail(`the packet still names a writer: ${[...new Set(leaks)].join(', ')}`);
fs.writeFileSync(packetFile, packet);
key.packetSha256 = sha(packet);
fs.writeFileSync(keyFile, `${JSON.stringify(key, null, 1)}\n`);
console.log(`${PAIRS.length} pairs${extra ? ` + ${EXTRAS.length} extras` : ''}, ${words(packet)} words -> ${packetFile}`);
console.log(key.pairs.map((p) => `${p.id}: A=${p.A.split(/[/:@]/)[1]} B=${p.B.split(/[/:@]/)[1]}`).join('\n'));
