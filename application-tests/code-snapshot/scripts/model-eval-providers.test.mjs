#!/usr/bin/env node
// Provider routing and sampling options for an evaluation run, and what a
// writing run records about who served each call. No model is called: the
// OpenRouter path runs against a stand-in HTTP client.
//
// WAYS THIS CAN FAIL (written before the code; each test names the items it
// covers). It matters because one OpenRouter provider capped Qwen's reasoning
// at exactly 255 tokens on about a third of the calls of a run, and nothing in
// the saved run said which provider had served which call.
//
//  P1. "@ignore=<Provider>" in a model spec.
//      a. it is parsed but never reaches the request OpenRouter receives;
//      b. combined with "@provider=<Name>", one replaces the other instead of
//         both being sent (the pin's order and no-fallback must survive);
//      c. two "@ignore=" options keep only the last;
//      d. an empty value is accepted and sends an empty provider name.
//  P2. "@temp=<number>" in a model spec.
//      a. it is parsed but the request is still sent at the default 0.2;
//      b. a value that is not a number, or is outside 0 to 2, is accepted and
//         sent as NaN or an invalid temperature;
//      c. a spec without it no longer sends 0.2.
//  P3. What a writing run records per call.
//      a. the serving provider and the served model are not recorded, so a
//         provider fault cannot be found from the saved run;
//      b. a call whose result carries no provider (the Claude path) throws or
//         records something other than null.
process.env.JWT_SECRET ||= 'model-eval-local-secret-0123456789abcdef0123456789';
process.env.DATABASE_URL ||= 'postgresql://u:p@127.0.0.1:5432/model_eval';
import assert from 'node:assert/strict';

const runLib = (await import('../evals/model-quality/lib/run.js')).default;
const runner = (await import('../evals/model-quality/lib/writingRun.js')).default;

let total = 0; let failed = 0;
const record = (name, error) => { total += 1; if (error) { failed += 1; console.log(`FAIL ${name}\n  ${error.message}`); } else console.log(`PASS ${name}`); };
const check = (name, fn) => { try { fn(); record(name); } catch (e) { record(name, e); } };
const checkAsync = async (name, fn) => { try { await fn(); record(name); } catch (e) { record(name, e); } };

// A stand-in OpenRouter: keeps every body it is sent, answers with a short completion.
const fakeOpenRouter = () => {
  const bodies = [];
  return {
    bodies,
    post: async (url, body) => {
      bodies.push(body);
      return { status: 200, headers: {}, data: { id: 'x', model: body.model, provider: 'StandIn', choices: [{ index: 0, message: { role: 'assistant', content: 'Text.' }, finish_reason: 'stop' }], usage: { prompt_tokens: 5, completion_tokens: 2, cost: 0.0001 } } };
    },
  };
};
const request = { tier: 'default', max_tokens: 100, governance: { workload: 'document_generation' }, messages: [{ role: 'system', content: 'S' }, { role: 'user', content: 'U' }] };
const sendWith = async (spec) => {
  const s = runLib.parseModelSpec(spec);
  const fake = fakeOpenRouter();
  await runLib.openRouterExecute({ ...s, apiKey: 'sk-test', axios: fake })(request);
  return fake.bodies[0];
};

await checkAsync('P1a: @ignore reaches the request as provider.ignore', async () => {
  const body = await sendWith('qwen/qwen3.8-27b@reasoning=low@ignore=Reka');
  assert.deepEqual(body.provider, { ignore: ['Reka'] });
});

await checkAsync('P1b, P1c: @ignore keeps a @provider pin, and two @ignore keep both', async () => {
  const body = await sendWith('qwen/qwen3.8-27b@provider=Wafer@ignore=Reka@ignore=Other');
  assert.deepEqual(body.provider, { order: ['Wafer'], allow_fallbacks: false, ignore: ['Reka', 'Other'] });
  const reversed = await sendWith('qwen/qwen3.8-27b@ignore=Reka@provider=Wafer');
  assert.deepEqual(reversed.provider, { order: ['Wafer'], allow_fallbacks: false, ignore: ['Reka'] });
});

check('P1d: an empty @ignore is refused', () => {
  assert.throws(() => runLib.parseModelSpec('qwen/qwen3.8-27b@ignore='), /ignore needs a provider name/);
});

await checkAsync('P2a, P2c: @temp sets the temperature sent; without it 0.2 is sent', async () => {
  assert.equal((await sendWith('qwen/qwen3.8-27b@reasoning=low@temp=0.6')).temperature, 0.6);
  assert.equal((await sendWith('qwen/qwen3.8-27b@reasoning=low')).temperature, 0.2);
  assert.equal(runLib.parseModelSpec('qwen/qwen3.8-27b@temp=0.6').profile.NIM_TEMPERATURE, 0.6);
});

check('P2b: a temperature that is not a number from 0 to 2 is refused', () => {
  for (const bad of ['abc', '', '-0.1', '2.5', '0.6x']) assert.throws(() => runLib.parseModelSpec(`qwen/qwen3.8-27b@temp=${bad}`), /temp must be a number from 0 to 2/, bad);
});

await checkAsync('P3a, P3b: a writing run records the serving provider and model, and null where there is none', async () => {
  const cases = Object.fromEntries(runner.loadWritingCases().map((c) => [c.id, c]));
  let n = 0;
  const execute = async () => {
    n += 1;
    const served = n % 2 === 1;
    return {
      response: { choices: [{ message: { content: `Prose ${n}.` }, finish_reason: 'stop' }], usage: { prompt_tokens: 10, completion_tokens: 5 } },
      provenance: { latencyMs: 1, ...(served ? { servedModel: 'qwen/qwen3.8-27b-served' } : {}) },
      ...(served ? { raw: { usage: { completion_tokens_details: { reasoning_tokens: 300 } }, provider: 'Wafer' } } : {}),
    };
  };
  const doc = await runner.runWritingDocument(cases['docgen-nda-clinical-clean'], { execute });
  assert.ok(doc.calls.length >= 5);
  for (const c of doc.calls) {
    assert.ok('provider' in c && 'servedModel' in c, 'provider and servedModel are recorded');
    if (c.provider !== null) assert.deepEqual([c.provider, c.servedModel], ['Wafer', 'qwen/qwen3.8-27b-served']);
    else assert.equal(c.servedModel, null);
  }
  assert.ok(doc.calls.some((c) => c.provider === 'Wafer') && doc.calls.some((c) => c.provider === null));
});

console.log(`\n${total - failed}/${total} checks passed`);
process.exit(failed ? 1 : 0);
