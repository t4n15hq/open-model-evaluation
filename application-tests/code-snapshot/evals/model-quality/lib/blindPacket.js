// Blinding and A/B assignment for the human blind-review packet. The
// failure-mode list is J1 to J3 in scripts/model-eval-audit.test.mjs.
'use strict';

const crypto = require('crypto');

// Writers, providers and reasoning blocks that would unblind a draft.
const NAMES = /\b(?:Claude|Anthropic|Sonnet|Haiku|Opus|Qwen|Alibaba|Gemma|Gemini|Mistral|GPT|OpenAI|ChatGPT|DeepSeek|Llama)\b(?:\s+\d+(?:\.\d+)*)?/g;
const REASONING = /<think>[\s\S]*?<\/think>|<\/?think>/g;
const SELF = /\b(?:As (?:an AI|a language model|[A-Z][a-z]+)),?\s*(?:I have|I've|I)\s[^.]*\.\s*/g;

/** The draft with anything that names its writer removed. */
const blind = (text) => String(text || '')
  .replace(REASONING, '')
  .replace(SELF, '')
  .replace(/\b(?:Written|Drafted|Prepared|Generated) by\b[^.\n]*\.?/g, '')
  .replace(NAMES, '[writer]')
  .replace(/\[writer\](?:\s*\(\[writer\]\))?/g, '')
  .replace(/[ \t]{2,}/g, ' ')
  .replace(/ +([.,;:])/g, '$1');

/** Which setup is A and which is B for one pair, from the seed and the pair's id. */
const assignAB = (seed, pairId, first, second) => {
  const byte = crypto.createHash('sha256').update(`${seed}:${pairId}`).digest()[0];
  return byte % 2 === 0 ? { A: first, B: second } : { A: second, B: first };
};

module.exports = { blind, assignAB };
