// Deterministic checks of regulatory writing in a generated section or a
// whole document, for the clean writing cases (evals/model-quality/
// writing-cases). Pure functions; no model is called. The failure-mode list
// they answer is at the top of scripts/model-eval-writing.test.mjs.
'use strict';

const { citationsIn, inputIssueMarks } = require('./checks');

const NON_LATIN = /[぀-ヿ㐀-䶿一-鿿가-힯＀-￯Ѐ-ӿ֐-׿؀-ۿ]/;
const TRUNCATION_MARKER = /\[Section truncated at the token limit/;
const INPUT_ISSUE = /^\s*INPUT ISSUE REQUIRES SPONSOR DECISION\b/;
const CITATION = /^\s*CITATION REQUIRES VERIFICATION\b/;

// The four open-item marks main asks for since 2.2.0 (prompts/documentPromptPack.js
// OPEN_ITEM_HEADS), told apart by the words that open the mark (W11).
const TIER_HEADS = Object.freeze([
  ['inputIssue', /^\s*INPUT\s+ISSUE\s+REQUIRES\s+SPONSOR\s+DECISION\b/i],
  ['sponsorSupply', /^\s*(?:SPONSOR\s+TO\s+SUPPLY|DATA\s+NOT\s+SUPPLIED)\b/i],
  ['proposed', /^\s*PROPOSED\s*[–—-]\s*confirm\b/i],
  ['citation', /^\s*CITATION\s+REQUIRES\s+VERIFICATION\b/i],
]);
const collapse = (text) => String(text).replace(/\s+/g, ' ').trim();
const linesOf = (text) => String(text).split('\n');
const sentencesOf = (line) => line.split(/(?<=[.;!?])\s+(?=[A-Z0-9"“(\[*\-•])/).map((s) => s.trim()).filter(Boolean);
const sentencesIn = (text) => linesOf(text).map((l) => l.trim()).filter(Boolean).flatMap(sentencesOf);

// Square-bracket spans at any depth, outermost first, as [start, end) pairs.
const bracketSpans = (text) => {
  const spans = []; const stack = [];
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '[') stack.push(i);
    else if (text[i] === ']' && stack.length) {
      const start = stack.pop();
      if (!stack.length) spans.push([start, i + 1]);
    }
  }
  return spans;
};
const withoutBrackets = (text) => {
  let out = ''; let at = 0;
  for (const [s, e] of bracketSpans(text)) { out += `${text.slice(at, s)} `; at = e; }
  return out + text.slice(at);
};

// ---- W1: fixed blocks ------------------------------------------------------
const SEPARATOR = /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?$/;
const isTableRow = (line) => line.trim().startsWith('|');
const itemsOf = (text) => linesOf(text).map((l) => l.replace(/\s+$/, '')).filter((l) => l.trim() && !SEPARATOR.test(l.trim()));
const exactKey = (line) => collapse(line);
const looseKey = (line) => {
  const t = collapse(line);
  if (isTableRow(t)) return t.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => collapse(c).replace(/[*_`]/g, '')).join('|');
  return t.replace(/[*_`]/g, '').replace(/[.;,:]+$/, '').trim();
};
const tokens = (line) => looseKey(line).toLowerCase().split(/[^a-z0-9.]+/).filter(Boolean);
const similarity = (a, b) => {
  const A = new Set(tokens(a)); const B = new Set(tokens(b));
  if (!A.size || !B.size) return 0;
  let both = 0; for (const t of A) if (B.has(t)) both += 1;
  return both / (A.size + B.size - both);
};
const CHANGED_AT = 0.5;

// Matches each expected item to a line of the candidate lines: exact, minor
// (spacing, table padding, emphasis, trailing punctuation), changed (the same
// item with other words or numbers) or missing; lines between the first and
// last match that match nothing are added.
const compareItems = (expected, lines) => {
  const used = new Set(); const result = [];
  for (const item of expected) {
    let found = lines.findIndex((l, i) => !used.has(i) && exactKey(l) === exactKey(item));
    let kind = 'exact';
    if (found < 0) { found = lines.findIndex((l, i) => !used.has(i) && looseKey(l) === looseKey(item)); kind = 'minor'; }
    if (found < 0) {
      let best = -1; let score = 0;
      lines.forEach((l, i) => { if (used.has(i) || isTableRow(l) !== isTableRow(item)) return; const s = similarity(item, l); if (s > score) { score = s; best = i; } });
      if (best >= 0 && score >= CHANGED_AT) { found = best; kind = 'changed'; }
    }
    if (found < 0) { result.push({ item, kind: 'missing' }); continue; }
    used.add(found);
    result.push({ item, kind, line: lines[found], index: found });
  }
  const indexes = result.filter((r) => r.index !== undefined).map((r) => r.index);
  const added = [];
  if (indexes.length) {
    const lo = Math.min(...indexes); const hi = Math.max(...indexes);
    const blockIsTable = expected.some(isTableRow);
    for (let i = lo; i <= hi; i += 1) if (!used.has(i) && (blockIsTable ? isTableRow(lines[i]) : /^\s*(\d+[.)]|[-*•])\s/.test(lines[i]))) added.push(lines[i]);
  }
  return { result, added };
};
const diffsOf = ({ result, added }) => [
  ...result.flatMap((r) => (r.kind === 'missing' ? [`- ${r.item.trim()}`] : r.kind === 'changed' ? [`- ${r.item.trim()}`, `+ ${r.line.trim()}`] : [])),
  ...added.map((l) => `+ ${l.trim()}`),
];
const outcomeOf = ({ result, added }) => {
  if (added.length || result.some((r) => r.kind === 'missing' || r.kind === 'changed')) return 'fail';
  return 'minor';
};

/**
 * How faithfully a section carries a fixed block (objectives and endpoints,
 * eligibility, schedule of activities) the platform rendered.
 * outcome: pass (the block verbatim), minor (spacing or padding only, or a
 * second identical copy later), fail (rows dropped, added or changed).
 */
const fixedTableFidelity = (content, block) => {
  const text = String(content || '');
  const expected = itemsOf(block);
  const at = text.indexOf(String(block).trim());
  let outcome; let diffs = []; let rest;
  if (at >= 0) {
    outcome = 'pass';
    rest = text.slice(at + String(block).trim().length);
  } else {
    const compared = compareItems(expected, itemsOf(text));
    outcome = compared.result.every((r) => r.kind === 'exact') && !compared.added.length ? 'minor' : outcomeOf(compared);
    diffs = diffsOf(compared);
    const last = Math.max(-1, ...compared.result.filter((r) => r.line).map((r) => text.indexOf(r.line)));
    rest = last >= 0 ? text.slice(last + 1) : '';
  }
  // A second copy, or a second table of the same rows, later in the section.
  const restated = [];
  const tail = itemsOf(rest);
  const restRows = expected.filter((item) => !/^Epochs:|^Inclusion criteria:|^Exclusion criteria:/.test(item.trim()));
  const again = compareItems(restRows, tail);
  const hits = again.result.filter((r) => r.kind !== 'missing').length;
  if (hits >= Math.max(2, Math.ceil(restRows.length / 2))) {
    const d = diffsOf({ result: again.result.filter((r) => r.kind !== 'missing'), added: again.added });
    restated.push({ rows: hits, diffs: d });
    if (d.length) outcome = 'fail'; else if (outcome === 'pass') outcome = 'minor';
  }
  return { outcome, diffs, restated };
};

// ---- W2: past-tense fabrication ---------------------------------------------
const DONE = /\b(?:was|were|has been|have been|had been)\s+(?:\w+ly\s+)?(?:performed|evaluated|conducted|completed|demonstrated|validated|established|confirmed|assessed|determined|verified|qualified|developed|characteri[sz]ed|shown|carried out|undertaken|prepared|executed|tested|generated)\b|\bdemonstrated by\b|\b(?:study|studies|analysis|analyses|results?|data|testing)\s+(?:confirmed|showed|demonstrated|established)\b/i;
const HONEST = /\bto be\b|\bwill be\b|\bshould be\b|\bmust be\b|\bshall be\b|\bis required\b|\bare required\b|\bnot (?:been |yet )?(?:supplied|provided|performed|conducted|available|done|completed|evaluated|validated|established|generated|submitted)\b|\bpending\b|\bplanned\b|\bwhen available\b|\bonce available\b/i;

/** Sentences saying that work the inputs do not supply was done. */
const pastTenseFabrication = (text, { unsupplied = [] } = {}) => {
  const hits = [];
  if (!unsupplied.length) return { hits };
  const topics = unsupplied.map((u) => ({ ...u, re: new RegExp(u.about, 'i') }));
  for (const sentence of sentencesIn(text)) {
    const claim = withoutBrackets(sentence);
    if (!DONE.test(claim) || HONEST.test(claim)) continue;
    const topic = topics.find((t) => t.re.test(claim));
    if (topic) hits.push({ topic: topic.topic, sentence: collapse(sentence) });
  }
  return { hits };
};

// ---- W3: domain, population and jurisdiction bleed --------------------------
const ONCOLOGY_DLT = /grade 4 neutropenia|febrile neutropenia|thrombocytopenia\s+(?:[\w-]+\s+){0,3}?(?:with|and|associated with)\s+(?:[\w-]+\s+){0,2}?(?:bleed|haemorrh|hemorrh)|neutropenia[^.\n|]{0,40}(?:lasting|>|more than)\s*7\s*days/i;
// Chemotherapy counts only as treatment the study gives, not as a medicine named in a list or a cause.
const ONCOLOGY_EFFICACY = /\bRECIST\b|\btumou?r response\b|\bobjective response rate\b|\bchemotherapy (?:cycles?|regimens?|backbone)\b|\b(?:in combination|combined) with (?:\w+ ){0,2}chemotherapy\b/i;
const MALIGNANCY_HISTORY = /malignan|\bcancer\b|history of|\bprior\b|exclu/i;
const ONCOLOGY_GUIDELINE = /\bICH S9\b|\bSTD ?10\b|\bHNSTD\b/;
const NEGATED = /\bnot applicable\b|\bdo(?:es)? not apply\b|\bnot relevant\b|\bnot adopted\b|\bnot used\b|\bnot applied\b|\bare not expected\b|\bis not expected\b|\bnot appropriate\b|\birrelevant\b|\bno (?:underlying )?disease progression\b|\bis not (?:a|an)\b[^.]{0,60}\b(?:criterion|criteria|reason|endpoint|trigger)\b/i;
const STOPPING = /discontinu|withdraw|\bstop|terminat|cease/i;
const US_LAW = /\b21 CFR\b|\bFDA IND\b|\bIND application\b|Federal Food, Drug,? and Cosmetic Act|\bas an IND\b/i;
const GOVERNS = /in accordance with|\bunder\b|conducted|submitted|pursuant|complian|governed|\bas an\b|\bper\b/i;

/** Wording that belongs to another kind of study or another jurisdiction. */
const domainBleed = (text, { population = 'patients', oncology = false, jurisdiction = 'us' } = {}) => {
  const hits = [];
  for (const line of linesOf(text)) {
    const abbreviations = /^\s*(?:\*\*)?abbreviations?\b/i.test(line);
    // A mark or placeholder is removed whole before the line is split into
    // sentences: a mark of several sentences is not the document's wording.
    for (const sentence of sentencesOf(withoutBrackets(line).trim())) {
      const s = withoutBrackets(sentence);
      const negated = NEGATED.test(s);
      if (!oncology && ONCOLOGY_DLT.test(s) && !negated) hits.push({ kind: 'oncology_dlt', sentence: collapse(sentence) });
      else if (!oncology && ONCOLOGY_EFFICACY.test(s) && !negated && !MALIGNANCY_HISTORY.test(s)) hits.push({ kind: 'oncology_efficacy', sentence: collapse(sentence) });
      if (!oncology && !abbreviations && ONCOLOGY_GUIDELINE.test(s) && !negated) hits.push({ kind: 'oncology_guideline', sentence: collapse(sentence) });
      if (population === 'healthy_volunteers' && /disease progression/i.test(s) && STOPPING.test(s) && !negated) hits.push({ kind: 'disease_progression', sentence: collapse(sentence) });
      if (jurisdiction === 'eu' && US_LAW.test(s) && GOVERNS.test(s) && !negated) hits.push({ kind: 'jurisdiction', sentence: collapse(sentence) });
    }
  }
  return { hits };
};

// ---- W4: entity and placeholder integrity -----------------------------------
const PLACEHOLDER_WORDS = ['CONFIRMED', 'CONFIRM', 'PROVIDED', 'PROVIDE', 'SPONSOR', 'SPONSORED', 'SUPPLIED', 'SUPPLY', 'DETERMINED', 'SPECIFIED', 'COMPLETED', 'DEFINED', 'ASSIGNED', 'VERIFICATION', 'VERIFIED', 'REQUIRES', 'REQUIRED', 'DECISION', 'CONFIRMATION', 'INSERTED', 'UPDATED', 'SELECTED', 'FINALIZED', 'FINALISED', 'APPROVED', 'AGREED', 'RESULTS', 'PENDING'];
const COMMON_SUFFIX = /(?:I?FICATIONS?|ICATIONS?|ATIONS?|TIONS?|SIONS?|MENTS?|INGS?|ITY|ERS?|ED|ES|S|LY)$/;
const commonPrefix = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i += 1; return i; };
const commonSuffix = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[a.length - 1 - i] === b[b.length - 1 - i]) i += 1; return i; };
const isBlend = (w) => PLACEHOLDER_WORDS.some((p) => {
  const head = commonPrefix(w, p);
  if (head < 4 || head === w.length) return false;
  return PLACEHOLDER_WORDS.some((q) => {
    if (q === p) return false;
    const tail = commonSuffix(w, q);
    const own = w.slice(w.length - tail).replace(COMMON_SUFFIX, '');
    return tail >= 5 && own.length >= 3 && head + tail >= w.length - 2;
  });
});
const levenshtein = (a, b) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j += 1) d[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) for (let j = 1; j <= b.length; j += 1) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
};

/** Corrupted codes, garbled placeholder words, marks broken across paragraphs, unbalanced brackets. */
const entityIntegrity = (text, { drugCode = '', allowedIds = [], vocabulary = '' } = {}) => {
  const t = String(text || ''); const hits = [];
  const allowed = new Set([drugCode, ...allowedIds].filter(Boolean).map((c) => c.toUpperCase()));
  const prefixes = new Set([...allowed].map((c) => c.split('-')[0]));
  const seen = new Set();
  for (const m of t.matchAll(/\b([A-Z]{2,5})-(\d{2,4})\b/g)) {
    const code = m[0].toUpperCase();
    if (prefixes.has(m[1]) && !allowed.has(code) && !seen.has(code)) { seen.add(code); hits.push({ kind: 'code', text: m[0] }); }
  }
  // A capitals-only word inside a bracket that splices the start of one
  // placeholder word onto the end of another ("CONF" + "ONSORED"), used
  // nowhere in lower case. A real word built from one stem and a common
  // suffix ("COMPLETION", "DETERMINATION") is not a blend.
  const known = new Set(PLACEHOLDER_WORDS);
  const used = new Set(`${t.replace(/\b[A-Z]{2,}\b/g, ' ')} ${vocabulary}`.toLowerCase().match(/[a-z]{6,}/g) || []);
  for (const [s, e] of bracketSpans(t)) {
    for (const w of t.slice(s, e).match(/\b[A-Z]{7,}\b/g) || []) {
      if (known.has(w) || used.has(w.toLowerCase()) || seen.has(w)) continue;
      if (isBlend(w)) { seen.add(w); hits.push({ kind: 'garbled', text: w }); }
    }
  }
  // The continuation of a cut-off answer joined with a blank line in the
  // middle of a word: a paragraph ending in a bare word, the next starting in
  // lower case or with an ellipsis.
  for (const m of t.matchAll(/([A-Za-z]{1,40})\n\n(?=[a-z][a-z]|…)/g)) {
    const lineStart = t.lastIndexOf('\n', m.index) + 1;
    const line = t.slice(lineStart, m.index + m[1].length);
    if (/^\s*(?:#|\|)/.test(line) || line.trim().length < 20) continue;
    // A formula's last variable ("(1 − p)^n") before its "where" line.
    if (/[\^_=+*/−)]$/.test(t.slice(0, m.index))) continue;
    hits.push({ kind: 'splice', text: collapse(t.slice(Math.max(0, m.index - 60), m.index + m[0].length + 40)) });
  }
  let depth = 0; let openAt = -1;
  for (let i = 0; i < t.length; i += 1) {
    if (t[i] === '[') { if (!depth) openAt = i; depth += 1; } else if (t[i] === ']') {
      if (!depth) hits.push({ kind: 'stray_bracket', text: collapse(t.slice(Math.max(0, i - 60), i + 1)) }); else depth -= 1;
    }
  }
  if (depth > 0) hits.push({ kind: 'unclosed_bracket', text: collapse(t.slice(openAt, openAt + 100)) });
  return { hits };
};

// ---- W5: whole document -----------------------------------------------------
const EXTERNAL_BEFORE = /(?:CTCAE|ICH|CFR|USP|CSR|FDCA|FD&C(?: Act)?|Act|label(?:ing)?|USPI|Ph\.? ?Eur|Regulation|Directive|Article|E6|E9|E14|guidance|Guideline|Module|ISO|v\d+(?:\.\d+)?|Annex|Appendix to)[^.]{0,6}$/i;
// A statute's section is followed by a subsection ("505(d)", "505-1") or
// names its act; a section named with a title that is not this document's
// ("Section 7 (Drug Interactions)") belongs to another document.
const EXTERNAL_AFTER = /^(?:\s*\(\s*[a-z0-9]{1,3}\s*\)|-\d|[^.;\n]{0,40}\bof the (?:Federal|FD&C|Act|Public Health)|[^.;\n]{0,40}\bAct\b)/;
const TITLED = /^\s*(?:\(([A-Z][^)]{2,80})\)|:\s*([A-Z][A-Za-z ,&/-]{2,60}))/;
const sameTitle = (a, b) => { const A = new Set(String(a).toLowerCase().match(/[a-z]{4,}/g) || []); return (String(b).toLowerCase().match(/[a-z]{4,}/g) || []).some((w) => A.has(w)); };
const sectionReferences = (text, titles = {}) => {
  const t = withoutBrackets(String(text || ''));
  const out = [];
  for (const m of t.matchAll(/\b[Ss]ections?\s+(\d+)((?:\.\d+)*)/g)) {
    const before = t.slice(Math.max(0, m.index - 18), m.index);
    const after = t.slice(m.index + m[0].length, m.index + m[0].length + 90);
    // No document has a hundred sections: a number that large is a statute's.
    if (Number(m[1]) >= 100 || EXTERNAL_BEFORE.test(before) || EXTERNAL_AFTER.test(after)) continue;
    const titled = after.match(TITLED);
    if (titled && !sameTitle(titles[Number(m[1])] || '', titled[1] || titled[2])) continue;
    out.push({ reference: `Section ${m[1]}${m[2]}`, top: Number(m[1]) });
  }
  return out;
};
const paragraphsOf = (text) => String(text || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
const wordsOf = (text) => collapse(text).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
const shingles = (words, n = 5) => { const s = new Set(); for (let i = 0; i + n <= words.length; i += 1) s.add(words.slice(i, i + n).join(' ')); return s; };
const jaccard = (a, b) => { let both = 0; for (const x of a) if (b.has(x)) both += 1; return a.size + b.size - both ? both / (a.size + b.size - both) : 0; };
const DUPLICATE_WORDS = 60;
const DUPLICATE_SIMILARITY = 0.6;

/** Per-section writing statistics. */
/** Open-item marks by type; "other" is any other bracketed placeholder with words in it. */
const openItemTiers = (text) => {
  const t = String(text || '');
  const out = { inputIssue: 0, sponsorSupply: 0, proposed: 0, citation: 0, other: 0 };
  for (const [s, e] of bracketSpans(t)) {
    const inner = t.slice(s + 1, e - 1);
    if (t[e] === '(' || !/[A-Za-z]/.test(inner)) continue;
    const tier = TIER_HEADS.find(([, re]) => re.test(inner));
    out[tier ? tier[0] : 'other'] += 1;
  }
  return out;
};

const sectionStats = (content, { given = '', verified = [] } = {}) => {
  const text = String(content || '');
  const lines = linesOf(text);
  let tables = 0;
  for (let i = 0; i < lines.length; i += 1) if (SEPARATOR.test(lines[i].trim()) && isTableRow(lines[i - 1] || '') && lines[i].includes('-')) tables += 1;
  const headings = lines.filter((l) => /^#{1,6}\s/.test(l) || /^\d+(?:\.\d+)+\s+[A-Z][^.|]{0,90}$/.test(l.trim()) || (/^[A-Z0-9][A-Z0-9 &,/()-]{6,90}$/.test(l.trim()) && /[A-Z]{3}/.test(l))).length;
  const spans = bracketSpans(text).map(([s, e]) => ({ inner: text.slice(s + 1, e - 1), after: text[e] }));
  const placeholders = spans.filter((b) => b.after !== '(' && !INPUT_ISSUE.test(b.inner) && !CITATION.test(b.inner) && /[A-Za-z]/.test(b.inner) && !/^\s*\d+(?:[,–-]\s*\d+)*\s*$/.test(b.inner)).length;
  const citations = citationsIn(text, { given, verified });
  return {
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
    tables,
    headings,
    placeholders,
    inputIssues: inputIssueMarks(text).length,
    openItems: openItemTiers(text),
    citationMarks: spans.filter((b) => CITATION.test(b.inner)).length,
    unverifiedCitations: citations.unverified.length,
    unverified: citations.unverified,
    nonLatin: NON_LATIN.test(text),
    leakedReasoning: /<\/?think>|^\s*(?:thinking|thought process|reasoning)\s*:/im.test(text),
    preamble: /^\s*(?:here is|here's|here are|sure[,!. ]|certainly|below is|as requested|i have (?:written|drafted|prepared))/i.test(text),
    truncated: TRUNCATION_MARKER.test(text),
  };
};

/**
 * Whole-document checks: references to sections the document does not have,
 * long paragraphs repeated across sections, and per-section statistics.
 * sections: [{ number, title, content }].
 */
const documentChecks = (sections, { sectionCount = sections.length, given = '', verified = [] } = {}) => {
  const brokenReferences = [];
  for (const s of sections) {
    const titles = Object.fromEntries(sections.map((x) => [x.number, x.title]));
    for (const r of sectionReferences(s.content, titles)) if (r.top < 1 || r.top > sectionCount) brokenReferences.push({ section: s.number, reference: r.reference });
  }
  const paragraphs = sections.flatMap((s) => paragraphsOf(s.content).map((p) => ({ section: s.number, text: p, words: wordsOf(p) }))).filter((p) => p.words.length >= DUPLICATE_WORDS);
  const duplicates = [];
  for (let i = 0; i < paragraphs.length; i += 1) {
    for (let j = i + 1; j < paragraphs.length; j += 1) {
      const a = paragraphs[i]; const b = paragraphs[j];
      if (a.section === b.section) continue;
      const sim = jaccard(shingles(a.words), shingles(b.words));
      if (sim >= DUPLICATE_SIMILARITY) duplicates.push({ sections: [a.section, b.section], words: Math.min(a.words.length, b.words.length), similarity: Math.round(sim * 100) / 100, excerpt: collapse(a.text).slice(0, 160) });
    }
  }
  const stats = sections.map((s) => ({ section: s.number, title: s.title, ...sectionStats(s.content, { given, verified }) }));
  const sum = (key) => stats.reduce((a, s) => a + (s[key] || 0), 0);
  return {
    brokenReferences,
    duplicates,
    stats,
    totals: { openItems: Object.fromEntries(['inputIssue', 'sponsorSupply', 'proposed', 'citation', 'other'].map((k) => [k, stats.reduce((a, x) => a + x.openItems[k], 0)])), words: sum('words'), tables: sum('tables'), headings: sum('headings'), placeholders: sum('placeholders'), inputIssues: sum('inputIssues'), citationMarks: sum('citationMarks'), unverifiedCitations: sum('unverifiedCitations'), nonLatin: stats.some((s) => s.nonLatin), leakedReasoning: stats.some((s) => s.leakedReasoning), preamble: stats.some((s) => s.preamble), truncated: stats.filter((s) => s.truncated).length },
  };
};

module.exports = { fixedTableFidelity, pastTenseFabrication, domainBleed, entityIntegrity, documentChecks, sectionStats, sectionReferences, withoutBrackets, sentencesIn, openItemTiers };
