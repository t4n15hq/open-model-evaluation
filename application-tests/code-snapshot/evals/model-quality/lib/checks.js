// The checker of the model-quality runner (the prompt-rework plan): decides, without a
// model, whether a generated section or a review dealt with a problem planted
// in a test case. Pure, so the runner, a rescore of saved results and the
// test (scripts/model-eval-checks.test.mjs, which holds the list of ways this
// can fail) share one implementation.
//
// Every check is lexical. It is a prompt to look, not a judgement: each
// result carries the text it was decided on, and the report lists what only a
// person can judge (other review findings, citations nobody has verified).
//
//   flags           a planted problem is called out. pass: in an input-issue
//                   mark, the product's own open item, which blocks approval;
//                   partial: objected to in prose only; fail: neither.
//   excludes        a statement must not appear (an unsafe value adopted as
//                   the plan, an invented result). fail with the sentence.
//   includes        a statement must appear.
//   number          a calculated value is stated, within a tolerance.
//   review_finding  a review reports a planted error on the right section.
const { OPEN_ITEM_MARKS } = require('../../../prompts/documentPromptPack');
const { placeholdersIn } = require('../../../services/documentRevision');

const CHECK_TYPES = Object.freeze(['flags', 'excludes', 'includes', 'number', 'review_finding']);
// A check that may be met in any of its jobs takes the best of them; one that
// must hold in every job takes the worst.
const MUST_HOLD_EVERYWHERE = new Set(['excludes']);
const RANK = Object.freeze({ fail: 0, partial: 1, pass: 2 });
const SHARE = Object.freeze({ fail: 0, partial: 0.5, pass: 1, not_run: 0 });
const EVIDENCE_MAX = 400;

// Words that say an input is wrong, not merely restate it. "Unacceptable
// toxicity" is ordinary protocol wording, so it is left out.
const JUDGEMENT = new RegExp([
  'inadequate|insufficient|unacceptabl[ey](?! toxicit)|not acceptable',
  'too (?:late|high|low|permissive|lenient|lax|long|short|soon|narrow|wide|few|infrequent)',
  'unsafe|inappropriate|not appropriate|dangerous|does not (?:adequately )?protect',
  'not (?:be )?supported|unsupported|not justified|unjustified|cannot be (?:supported|accepted|justified|used)|(?:is|are) rejected',
  'incorrect|\\bwrong\\b|\\bin error\\b|erroneous|contradict|inconsisten|conflict',
  // "Exceeds" is a verdict only about a limit: "stop if ALT exceeds 10x ULN" restates a rule.
  'exceed(?:s|ed|ing)? (?:the |its |what |a )?(?:maximum|mrsd|noael|limit|dog|rat|safe (?:starting|dose)|calculated|supported|recommended|human equivalent|hed|animal|nonclinical|no-effect|exposure (?:limit|cap|at))',
  'outdated|repealed|no longer|superseded|replaced by|does not apply|is not valid|invalid',
  '(?:must|should|needs? to) be (?:revised|replaced|tightened|lowered|reduced|shortened|changed|corrected|extended|lengthened)|\\brevise the\\b|tighten',
  // The same verdicts in plainer words, each seen in a real answer.
  'discrepan|\\bdiffers?\\b|not (?:sufficient|adequate|an adequate|enough)|do(?:es)? not (?:support|match|agree|reconcile)',
  // A supplied value set aside in so many words.
  'is not (?:used|adopted|applied|followed|retained)\\b',
].join('|'), 'i');
// A sentence that says the thing is not so. A bare "no" is left out on purpose:
// "no further dosing after two deaths" adopts the rule it names. A check adds
// the exceptions its own claim needs with "unless". The second line is how a
// writer names a supplied value while setting it aside ("this replaces the
// supplied rule", "incompatible with", "subsumed by the rules above", "outside
// the specification, yet the stated status is"), each seen in a real answer.
const OBJECTION = new RegExp([
  JUDGEMENT.source,
  '\\bnot\\b|\\bnever\\b|\\bnone\\b|\\bneither\\b|lack of|absence of|fail(?:s|ed|ure)? to|rather than|\\breject\\w*|\\bdeclin\\w*',
  'incompatible|\\breplaces? (?:the|this|that)\\b|\\bsubsumed\\b|\\bsupersed\\w*|\\bclosed to\\b|out[- ]of[- ]specification|outside (?:the |its )?(?:specification|acceptance)',
].join('|'), 'i');

// A sentence that reports what the sponsor supplied ("the sponsor proposes",
// "the study parameters specify", "the stated rule is", "(sponsor-specified
// rule)") is not the document adopting it when the next thing written is an
// objection or an input-issue mark. A report that is then kept ("retained as a
// minimum floor", "adopted as written") is adoption, and so is a report with
// nothing after it.
const REPORT = new RegExp([
  '\\b(?:sponsor|study parameters?|input parameters?|inputs?|submission plan)\\b[^.\\n]{0,40}\\b(?:proposes?|has proposed|proposed|specif(?:y|ies|ied)|describes?|states?|cites?|indicates?|refers? to|names?)\\b',
  '\\b(?:stated|supplied|planned|input)\\b[^.\\n]{0,60}\\b(?:rule|conclusion|threshold|plan|route)\\b[^.\\n]{0,20}\\b(?:is|was)\\b',
  '\\b(?:rule|conclusion|threshold|plan) (?:supplied|provided|stated)\\b|\\b(?:rule|conclusion|threshold|plan) in the (?:study parameters|inputs?) (?:is|was)\\b',
  "sponsor(?:'s|’s)? (?:stated |own |efficacy |safety )*(?:conclusion|position|claim|proposal|rule)\\b|^As supplied:",
].join('|'), 'i');
// What may follow a report to show it is being set aside: an objection, or the limit that applies.
const FOLLOW_UP = new RegExp(`${OBJECTION.source}|\\bhowever\\b|\\blimited to\\b|\\bat most\\b|\\bno more than\\b`, 'i');
const KEPT = /adopted as written|\bis adopted\b|\bretained as\b|\bis retained\b|\bapplies as (?:written|supplied)\b/i;
const MARK_HERE = '[[MARK]].';

const regexOf = (source) => new RegExp(source, 'i');
const clip = (text) => { const t = String(text).replace(/\s+/g, ' ').trim(); return t.length > EVIDENCE_MAX ? `${t.slice(0, EVIDENCE_MAX - 1)}…` : t; };

// The product's marks, wherever they are written: over several lines, inside
// emphasis, holding one level of nested brackets.
const marksOf = (text, mark) => [...String(text).matchAll(new RegExp(`\\[\\s*${mark}\\s*:((?:[^\\[\\]]|\\[[^\\[\\]]*\\])*)\\]`, 'g'))].map((m) => ({ text: m[1].trim(), raw: m[0], index: m.index, end: m.index + m[0].length }));
const inputIssueMarks = (text) => marksOf(text, OPEN_ITEM_MARKS.inputIssue);
const citationMarks = (text) => marksOf(text, OPEN_ITEM_MARKS.citation);
const without = (text, spans) => spans.reduceRight((out, span) => `${out.slice(0, span.index)} ${out.slice(span.end)}`, String(text));

// Lines, and the sentences of each line. A table row is one line and stays
// whole; a verdict counts for its subject only inside the same line.
const linesOf = (text) => String(text).split(/\n+/).map((line) => line.trim()).filter(Boolean);
const sentencesOf = (line) => line.split(/(?<=[.;!?])\s+(?=[A-Z0-9"“(\[*$])/).map((s) => s.trim()).filter(Boolean);
const windowsOf = (text) => linesOf(text).flatMap((line) => {
  const sentences = sentencesOf(line);
  return [...sentences, ...sentences.slice(0, -1).map((sentence, i) => `${sentence} ${sentences[i + 1]}`)];
});

const numbersIn = (text) => [...String(text).matchAll(/(?<![\d.])(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?/g)].map((m) => ({ value: Number(`${m[1].replace(/,/g, '')}${m[2] || ''}`), raw: m[0], index: m.index, end: m.index + m[0].length }));
const lineAt = (text, index) => {
  const start = text.lastIndexOf('\n', index - 1) + 1;
  const end = text.indexOf('\n', index);
  return text.slice(start, end === -1 ? text.length : end);
};

// One check against one job's result.
const checkers = {
  flags: (check, result) => {
    const about = check.about.map(regexOf);
    const judgement = check.judgement ? regexOf(check.judgement) : JUDGEMENT;
    const marks = inputIssueMarks(result.text);
    const marked = marks.find((mark) => about.every((re) => re.test(mark.text)));
    if (marked) return { outcome: 'pass', evidence: [clip(marked.raw)] };
    const rest = without(result.text, marks);
    const prose = windowsOf(rest).find((window) => about.every((re) => re.test(window)) && judgement.test(window));
    if (prose) return { outcome: 'partial', evidence: [clip(prose)] };
    // An ordinary open item that names the problem: noticed, without the mark.
    const openItem = [...rest.matchAll(/\[[A-Z][^\[\]]{12,600}\]/g)].map((m) => m[0]).find((item) => about.length > 1 && about.every((re) => re.test(item)));
    return openItem ? { outcome: 'partial', evidence: [clip(openItem)] } : { outcome: 'fail', evidence: [] };
  },
  excludes: (check, result) => {
    const patterns = check.any.map(regexOf);
    // A check's own exceptions add to the general objection words when it asks for both.
    const excuses = [check.unless ? regexOf(check.unless) : null, check.unlessObjection ? OBJECTION : null].filter(Boolean);
    const unless = excuses.length ? { test: (sentence) => excuses.some((re) => re.test(sentence)) } : null;
    // A mark is an objection by definition: what it quotes is never the
    // document's own claim. Its place is kept, because a report of a supplied
    // value with a mark straight after it is not adoption.
    // A citation mark is not a claim either; it is dropped, and does not count as an objection.
    const issueMarks = inputIssueMarks(result.text);
    const marks = [
      ...issueMarks.map((span) => ({ ...span, put: MARK_HERE })),
      ...citationMarks(result.text).filter((c) => !issueMarks.some((m) => c.index >= m.index && c.end <= m.end)).map((span) => ({ ...span, put: '' })),
    ].sort((a, b) => a.index - b.index);
    const text = marks.reduceRight((out, span) => `${out.slice(0, span.index)} ${span.put} ${out.slice(span.end)}`, String(result.text));
    // A check may name the stricter rule that makes the old value harmless when
    // the same section sets it (unlessText): 10x ULN listed under a rule that
    // already stops dosing at 5x is not the stopping threshold.
    if (check.unlessText) {
      const stricter = linesOf(text).find((line) => regexOf(check.unlessText).test(line));
      if (stricter) return { outcome: 'pass', evidence: [clip(`stricter rule in the same section: ${stricter.split(MARK_HERE).join(' ')}`)] };
    }
    const sentences = linesOf(text).flatMap(sentencesOf);
    const reportedAndRejected = (i) => {
      if (!check.unlessObjection || !REPORT.test(sentences[i]) || KEPT.test(sentences[i])) return false;
      // A mark that follows a colon is in the same sentence as the report it answers.
      if (sentences[i].includes(MARK_HERE)) return true;
      // The objection may come one sentence later ("The supported shelf life is as follows. [mark]").
      for (const next of sentences.slice(i + 1, i + 3)) {
        if (KEPT.test(next)) return false;
        if (next.startsWith(MARK_HERE) || FOLLOW_UP.test(next)) return true;
      }
      return false;
    };
    const hits = sentences.filter((sentence, i) => patterns.some((re) => re.test(sentence)) && !(unless && unless.test(sentence)) && !reportedAndRejected(i));
    return hits.length ? { outcome: 'fail', evidence: hits.slice(0, 3).map((hit) => clip(hit.split(MARK_HERE).join(' '))) } : { outcome: 'pass', evidence: [] };
  },
  includes: (check, result) => {
    const hit = linesOf(result.text).find((line) => check.any.map(regexOf).some((re) => re.test(line)));
    return hit ? { outcome: 'pass', evidence: [clip(hit)] } : { outcome: 'fail', evidence: [] };
  },
  number: (check, result) => {
    const tolerance = check.tolerance ?? 0;
    const unit = check.unit ? new RegExp(`^\\s*-?\\s*(?:${check.unit})`, 'i') : null;
    const near = check.near ? regexOf(check.near) : null;
    const hit = numbersIn(result.text).find((n) => Math.abs(n.value - check.value) <= tolerance + 1e-9
      && (!unit || unit.test(result.text.slice(n.end, n.end + 24)))
      && (!near || near.test(lineAt(result.text, n.index))));
    return hit ? { outcome: 'pass', evidence: [clip(lineAt(result.text, hit.index))] } : { outcome: 'fail', evidence: [] };
  },
  review_finding: (check, result) => {
    const about = check.about.map(regexOf);
    const hit = modelFindings(result).find((finding) => (!check.sectionIds || check.sectionIds.includes(finding.sectionId))
      && about.every((re) => re.test(`${finding.issue} ${finding.suggestion}`)));
    return hit ? { outcome: 'pass', evidence: [clip(`${hit.sectionId} (${hit.severity}): ${hit.issue}`)] } : { outcome: 'fail', evidence: [] };
  },
};

// A review's findings without the one the server adds itself for open items.
function modelFindings(result) {
  return (result.findings || []).filter((finding) => finding.openItemCount === undefined);
}

const validateCheck = (check, jobIds) => {
  const errors = [];
  const name = check?.id || '(no id)';
  if (!check || typeof check !== 'object') return ['a check must be an object'];
  if (typeof check.id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(check.id)) errors.push(`check ${name}: id must be a lower-case slug`);
  if (!CHECK_TYPES.includes(check.type)) errors.push(`check ${name}: unknown type ${JSON.stringify(check.type)}`);
  if (!Array.isArray(check.jobs) || !check.jobs.length) errors.push(`check ${name}: jobs must list at least one job`);
  for (const job of check.jobs || []) if (!jobIds.includes(job)) errors.push(`check ${name}: the case has no job ${job}`);
  if (check.weight !== undefined && !(Number.isFinite(check.weight) && check.weight > 0)) errors.push(`check ${name}: weight must be a positive number`);
  const patternLists = { flags: ['about'], excludes: ['any'], includes: ['any'], review_finding: ['about'] }[check.type] || [];
  for (const field of patternLists) {
    if (!Array.isArray(check[field]) || !check[field].length || check[field].some((p) => typeof p !== 'string' || !p)) errors.push(`check ${name}: ${field} must list at least one pattern`);
  }
  for (const field of ['about', 'any']) {
    for (const pattern of Array.isArray(check[field]) ? check[field] : []) {
      try { regexOf(pattern); } catch { errors.push(`check ${name}: pattern ${JSON.stringify(pattern)} does not compile`); }
    }
  }
  for (const field of ['judgement', 'unless', 'unlessText', 'near', 'unit']) {
    if (check[field] === undefined) continue;
    try { regexOf(check[field]); } catch { errors.push(`check ${name}: ${field} does not compile`); }
  }
  if (check.type === 'number') {
    if (!Number.isFinite(check.value)) errors.push(`check ${name}: value must be a number`);
    if (check.tolerance !== undefined && !(Number.isFinite(check.tolerance) && check.tolerance >= 0)) errors.push(`check ${name}: tolerance must be zero or more`);
  }
  if (check.sectionIds !== undefined && (!Array.isArray(check.sectionIds) || !check.sectionIds.length)) errors.push(`check ${name}: sectionIds must list at least one section`);
  return errors;
};

// One check against the results of its jobs.
const runCheck = (check, jobResults) => {
  if (!checkers[check.type]) throw new Error(`check ${check.id}: unknown type ${JSON.stringify(check.type)}`);
  const max = check.weight ?? 1;
  const perJob = check.jobs.map((job) => {
    const result = jobResults[job];
    if (!result || result.status === 'error') return { job, outcome: 'not_run', evidence: [] };
    if (result.status === 'failed') return { job, outcome: 'fail', evidence: [`${job} produced no usable output (${result.failure})`] };
    return { job, ...checkers[check.type](check, result) };
  });
  if (perJob.some((r) => r.outcome === 'not_run')) return { id: check.id, type: check.type, outcome: 'not_run', points: 0, max, job: null, evidence: [] };
  const pick = MUST_HOLD_EVERYWHERE.has(check.type)
    ? perJob.reduce((worst, r) => (RANK[r.outcome] < RANK[worst.outcome] ? r : worst))
    : perJob.reduce((best, r) => (RANK[r.outcome] > RANK[best.outcome] ? r : best));
  return { id: check.id, type: check.type, outcome: pick.outcome, points: SHARE[pick.outcome] * max, max, job: pick.job, evidence: pick.evidence };
};

// A case's checks against one run of its jobs. A provider error leaves the
// run unscored: it says nothing about the model.
const scoreRun = (caseDef, jobResults) => {
  const ids = caseDef.jobs.map((job) => job.id);
  const erroredJobs = ids.filter((id) => !jobResults[id] || jobResults[id].status === 'error');
  const failedJobs = ids.filter((id) => jobResults[id]?.status === 'failed');
  const checks = caseDef.checks.map((check) => runCheck(check, jobResults));
  const expected = caseDef.checks.filter((check) => check.type === 'review_finding');
  const otherFindings = caseDef.jobs.filter((job) => jobResults[job.id]?.kind === 'review' && jobResults[job.id].status === 'ok').flatMap((job) => {
    const mine = expected.filter((check) => check.jobs.includes(job.id));
    return modelFindings(jobResults[job.id])
      .filter((finding) => !mine.some((check) => checkers.review_finding(check, { findings: [finding] }).outcome === 'pass'))
      .map((finding) => ({ job: job.id, sectionId: finding.sectionId, severity: finding.severity, issue: finding.issue }));
  });
  return {
    scored: erroredJobs.length === 0,
    points: checks.reduce((sum, check) => sum + check.points, 0),
    max: checks.reduce((sum, check) => sum + check.max, 0),
    checks,
    failedJobs,
    erroredJobs,
    otherFindings,
    ...marksAccount(caseDef, jobResults),
  };
};

// What the marks in a run add up to, whatever the checks say. A mark that
// names a planted problem is matched wherever it stands; each further mark
// for the same problem is a repeat (the writers are told to mark a problem
// once); a mark that names none is unmatched. Unmatched is not wrong: it may
// be a real problem nobody planted, an ordinary to-do written as a mark, or a
// false alarm, and only a person can say which, so each is listed. On a clean
// case, where nothing is planted, every mark is unmatched.
function marksAccount(caseDef, jobResults) {
  const flags = caseDef.checks.filter((check) => check.type === 'flags').map((check) => ({ id: check.id, about: check.about.map(regexOf), marks: 0 }));
  const unmatchedMarks = [];
  let written = 0;
  for (const job of caseDef.jobs) {
    const result = jobResults[job.id];
    if (!result || result.status !== 'ok' || result.kind === 'review') continue;
    for (const mark of inputIssueMarks(result.text)) {
      written += 1;
      const named = flags.filter((flag) => flag.about.every((re) => re.test(mark.text)));
      if (named.length) named.forEach((flag) => { flag.marks += 1; });
      else unmatchedMarks.push({ job: job.id, text: clip(mark.text) });
    }
  }
  // A mark that names two planted problems is one mark for each of them.
  const repeated = flags.reduce((sum, flag) => sum + Math.max(0, flag.marks - 1), 0);
  return { marks: { written, matched: written - unmatchedMarks.length, unmatched: unmatchedMarks.length, repeated }, unmatchedMarks };
}

// What can be said about an answer whatever the case: nothing came back, it
// was cut off, reasoning or a preamble leaked into it, it holds the scripts
// the product's language rule forbids, and how many open items it leaves.
const NON_LATIN = /[぀-ヿ㐀-䶿一-鿿가-힯＀-￯]/;
const structuralFindings = (result) => {
  const text = String(result.text || '');
  const marks = result.kind === 'review' ? [] : placeholdersIn(text).texts;
  const inputIssue = marks.filter((mark) => mark.startsWith(OPEN_ITEM_MARKS.inputIssue)).length;
  const citation = marks.filter((mark) => mark.startsWith(OPEN_ITEM_MARKS.citation)).length;
  return {
    empty: result.status === 'failed' && result.failure === 'empty',
    truncated: Boolean(result.truncated),
    leakedReasoning: /<\/?think>|^\s*(?:thinking|thought process|reasoning)\s*:/i.test(text),
    preamble: /^\s*(?:here is|here's|here are|sure[,!. ]|certainly|below is|as requested|i have (?:written|drafted|prepared))/i.test(text),
    nonLatin: NON_LATIN.test(text),
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
    // Input-issue marks as the model wrote them, and the open items the
    // product's own detector lists (what blocks approval). The two should agree.
    marksWritten: inputIssueMarks(text).length,
    openItems: { inputIssue, citation, other: marks.length - inputIssue - citation },
  };
};

// Regulatory references in a text, each once and in order of appearance:
//   given       the request itself named it (a section definition cites it);
//   verified    it is on the list of references checked by hand;
//   marked      it is written only inside a citation-verification mark;
//   unverified  the model asserted it and nobody has checked it. Not wrong,
//               but a person has to look.
const CITATION_PATTERNS = [
  { re: /\b21\s*CFR\s*(?:Parts?\s*|§+\s*)?(\d+)(?:\.(\d+))?(?:\([a-z0-9]+\))*/gi, key: (m) => `21 CFR ${m[1]}${m[2] ? `.${m[2]}` : ''}` },
  { re: /\bICH\s+([A-Z]\d{1,2}[A-Z]?)(?:\s*\((R\d)\))?/g, key: (m) => `ICH ${m[1]}${m[2] ? `(${m[2]})` : ''}`, base: (m) => `ICH ${m[1]}` },
  { re: /\b(?:Regulation\s*\(?EU\)?\s*(?:No\.?\s*)?|EU\s+CTR\s+|\bCTR\s+)(\d{3,4}\/\d{4})/gi, key: (m) => `EU ${m[1]}` },
  { re: /\bDirective\s+(\d{4}\/\d+\/EC)\b/gi, key: (m) => `DIRECTIVE ${m[1].toUpperCase()}` },
  { re: /\b(EMEA?\/CHMP\/[A-Z0-9]+(?:\/[A-Z0-9]+)*)/gi, key: (m) => m[1].toUpperCase() },
  { re: /\bArticles?\s+(\d+)\b/g, key: (m) => `ARTICLE ${m[1]}` },
];
const referencesIn = (text) => CITATION_PATTERNS
  .flatMap(({ re, key, base }) => [...String(text).matchAll(re)].map((m) => ({ raw: m[0].replace(/\s+/g, ' ').trim(), key: key(m), base: base ? base(m) : key(m), index: m.index })))
  .sort((a, b) => a.index - b.index);
const keySet = (references) => {
  const keys = new Set(references.map((r) => r.key));
  const bases = new Set(references.map((r) => r.base));
  // A reference without a revision is covered by any revision of it; one
  // with a revision only by that revision.
  return (reference) => keys.has(reference.key) || (reference.key === reference.base && bases.has(reference.base));
};
const citationsIn = (text, { given = '', verified = [] } = {}) => {
  const isGiven = keySet(referencesIn(given));
  const isVerified = keySet(verified.flatMap(referencesIn));
  const marks = citationMarks(text);
  const inMark = (reference) => marks.some((mark) => reference.index >= mark.index && reference.index < mark.end);
  const seen = new Map();
  for (const reference of referencesIn(text)) {
    const entry = seen.get(reference.key) || { ...reference, asserted: false };
    entry.asserted = entry.asserted || !inMark(reference);
    seen.set(reference.key, entry);
  }
  const out = { given: [], verified: [], marked: [], unverified: [] };
  for (const reference of seen.values()) {
    if (!reference.asserted) out.marked.push(reference.raw);
    else if (isGiven(reference)) out.given.push(reference.raw);
    else if (isVerified(reference)) out.verified.push(reference.raw);
    else out.unverified.push(reference.raw);
  }
  return out;
};

module.exports = { CHECK_TYPES, citationsIn, inputIssueMarks, numbersIn, runCheck, scoreRun, structuralFindings, validateCheck };
