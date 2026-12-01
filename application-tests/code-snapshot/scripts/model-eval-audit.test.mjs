#!/usr/bin/env node
// The blind review packet (evals/model-quality/lib/blindPacket.js) and the
// whole-document consistency audit (lib/consistencyAudit.js): their
// deterministic parts. No model is called.
//
// WAYS THEY CAN FAIL (written before the code):
//  J1. A draft in the packet keeps something that names its writer ("As Claude,
//      ...", "Qwen", "Sonnet", "Anthropic", a reasoning tag), so the reader is
//      not blind.
//  J2. Stripping removes study content: a word that only contains a model
//      name ("Claudette", "haikus"), or the study's own text.
//  J3. The A/B order is not random per pair (position bias), not repeatable
//      from the seed, or the key does not map A and B back to the right setups.
//  J8. The consistency audit's answer is accepted when malformed (an issue
//      without a category or sections, an unknown category), and its issues
//      are miscounted by category.
//  J9. The assembled document is out of order or loses section headings.
process.env.JWT_SECRET ||= 'model-eval-judge-test-secret-0123456789abcdef0123456789';
process.env.DATABASE_URL ||= 'postgresql://u:p@127.0.0.1:5432/model_eval_test';
import assert from 'node:assert/strict';

const packet = (await import('../evals/model-quality/lib/blindPacket.js')).default;
const audit = (await import('../evals/model-quality/lib/consistencyAudit.js')).default;
const { blind, assignAB } = packet;

let total = 0; let failed = 0;
const check = (name, fn) => { total += 1; try { fn(); console.log(`PASS ${name}`); } catch (e) { failed += 1; console.log(`FAIL ${name}\n  ${e.message}`); } };

check('J1: names of writers, providers and reasoning tags are removed', () => {
  const out = blind('As Claude, I have drafted this section. <think>plan the section</think>\n5.1 Dosing\nQwen suggests 10 mg. Written by Claude Sonnet 5.5 (Anthropic). Haiku notes the schedule. GPT and Mistral agree.');
  for (const name of ['Claude', 'Qwen', 'Sonnet', 'Anthropic', 'Haiku', 'GPT', 'Mistral', '<think>', 'plan the section']) assert.ok(!out.includes(name), `${name} left in: ${out}`);
  assert.ok(out.includes('5.1 Dosing') && out.includes('10 mg'));
});
check('J2: words that only contain a name, and the study\'s text, are kept', () => {
  const text = 'Claudette Smith reviewed the haikus. ALV-412 10 mg capsules; ALT above 3x ULN stops dosing.';
  assert.equal(blind(text), text);
});
check('J3: the A/B order is random per section, repeatable from the seed, and the key maps back', () => {
  const items = Array.from({ length: 40 }, (_, i) => `case/s${i + 1}`);
  const one = items.map((id) => assignAB('seed-1', id, 'qwen', 'sonnet'));
  const again = items.map((id) => assignAB('seed-1', id, 'qwen', 'sonnet'));
  assert.deepEqual(one, again);
  const aIsQwen = one.filter((k) => k.A === 'qwen').length;
  assert.ok(aIsQwen > 8 && aIsQwen < 32, `qwen was A in ${aIsQwen} of 40`);
  assert.notDeepEqual(one, items.map((id) => assignAB('seed-2', id, 'qwen', 'sonnet')));
  for (const k of one) assert.deepEqual([k.A, k.B].sort(), ['qwen', 'sonnet']);
});
check('J8: a consistency audit answer is validated and counted by category', () => {
  const answer = { issues: [
    { category: 'contradiction', sections: [3, 5], description: 'Section 3 gives 4 weeks of dosing, Section 5 gives 6.', evidence: ['4 weeks', '6 weeks'] },
    { category: 'dropped_input', sections: [7], description: 'The dog liver finding is not monitored.', evidence: [] },
    { category: 'unsupported_claim', sections: [1], description: 'A food-effect study is said to have been done.', evidence: ['food-effect study showed'] },
  ] };
  const ok = audit.parseAudit(JSON.stringify(answer));
  assert.ok(ok.ok);
  assert.deepEqual(audit.countByCategory(ok.issues), { contradiction: 1, dropped_input: 1, unsupported_claim: 1, broken_reference: 0, projection_gap: 0 });
  assert.equal(audit.parseAudit(JSON.stringify({ issues: [{ category: 'style', sections: [1], description: 'x' }] })).ok, false);
  assert.equal(audit.parseAudit(JSON.stringify({ issues: [{ category: 'contradiction', description: 'x' }] })).ok, false);
  assert.ok(audit.parseAudit(JSON.stringify({ issues: [] })).ok);
});
check('J9: the assembled document keeps every section, in order, under its heading', () => {
  const text = audit.assemble([{ number: 2, title: 'OBJECTIVES', content: 'B.' }, { number: 1, title: 'BACKGROUND', content: 'A.' }]);
  assert.ok(text.indexOf('SECTION 1: BACKGROUND') < text.indexOf('SECTION 2: OBJECTIVES'));
  assert.ok(text.includes('A.') && text.includes('B.'));
});

console.log(`\n${total - failed}/${total} checks passed`);
process.exit(failed ? 1 : 0);
