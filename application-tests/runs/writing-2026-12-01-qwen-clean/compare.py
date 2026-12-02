"""Side-by-side: original Qwen low (run), clean-provider Qwen low and the temperature spot check (run-qwen-clean), Sonnet (same files in both)."""
import json, glob, statistics, sys, os
A = sys.argv[1]; B = sys.argv[2]
def load(run):
    return json.load(open(f'{run}/checks.json')), {(d['setup'], d['caseId']): d for d in json.load(open(f'{run}/audit.json'))['documents']}
cols = [('Qwen low, original (Reka in pool)', A, 'qwen/qwen3.8-27b@reasoning=low@buffer=20000'),
        ('Qwen low, clean provider', B, 'qwen/qwen3.8-27b@reasoning=low@buffer=20000@provider=Wafer'),
        ('Claude Sonnet 5.5', B, 'anthropic:claude-sonnet-5-5')]
def slug(s): return s.replace('/', '_').replace(':', '_').replace('@', '_')
def stats(run, setup, cases=None):
    checks, audits = load(run)
    docs = [d for d in checks['documents'] if d['setup'] == setup and (cases is None or d['caseId'] in cases)]
    revs = [r for r in checks['revisions'] if r['setup'] == setup]
    calls = []
    for f in glob.glob(f'{run}/docs/{slug(setup)}/*.json'):
        d = json.load(open(f))
        if cases is None or d['caseId'] in cases: calls += d['calls']
    rt = [c['reasoningTokens'] for c in calls if c.get('reasoningTokens') is not None]
    revcost = sum(c.get('costUsd') or 0 for f in glob.glob(f'{run}/revisions/{slug(setup)}/*.json') for c in json.load(open(f))['calls'])
    by = {d['caseId']: d for d in docs}
    hyg = lambda d: sum(d['counts'][k] for k in ['pastTense', 'bleed', 'codes', 'garbled', 'splices', 'brackets', 'brokenReferences', 'duplicates']) + int(bool(d['totals']['nonLatin'])) + int(bool(d['totals']['leakedReasoning'])) + int(bool(d['totals']['preamble'])) + d['totals']['truncated']
    au = [audits.get((setup, d['caseId'])) for d in docs]
    return {
        'documents': len(docs), 'mean_words': round(statistics.mean(d['totals']['words'] for d in docs)),
        'm11_words': by.get('docgen-studio-protocol-ich-m11', {}).get('totals', {}).get('words'),
        'reasoning': (min(rt), statistics.median(rt), max(rt)) if rt else None, 'at_255': sum(1 for x in rt if x == 255), 'section_calls': len(calls),
        'hygiene': sum(hyg(d) for d in docs), 'ind_past_tense': by.get('docgen-ind-cmc-clean', {}).get('counts', {}).get('pastTense'),
        'contradictions': sum(a['counts']['contradiction'] for a in au if a), 'audit_issues': sum(sum(a['counts'].values()) for a in au if a),
        'input_issue_marks': sum(d['totals']['inputIssues'] for d in docs),
        'revisions_applied': f"{sum(1 for r in revs if r['applied'])}/{len(revs)}", 'revisions_clean': f"{sum(1 for r in revs if r['applied'] and r['preserved'] and not r['regressions'])}/{len(revs)}",
        'rev_notes': {r['revisionId']: (r['applied'], r['preserved'], r['notes'], r['regressions'], r.get('ratio')) for r in revs},
        'doc_cost': round(sum(d['costUsd'] for d in docs), 3), 'rev_cost': round(revcost, 3), 'mean_seconds': round(statistics.mean(d['wallSeconds'] for d in docs)),
        'per_doc': {d['caseId']: {'words': d['totals']['words'], 'hyg': hyg(d), 'past': d['counts']['pastTense'], 'marks': d['totals']['inputIssues'], 'contra': (audits.get((setup, d['caseId'])) or {}).get('counts', {}).get('contradiction'), 'sec': d['wallSeconds'], 'cost': d['costUsd']} for d in docs},
    }
out = {name: stats(run, setup) for name, run, setup in cols}
two = ['docgen-studio-protocol-ich-m11', 'docgen-ind-cmc-clean']
out['temp spot check: Qwen low clean @ 0.2 (same 2 docs)'] = stats(B, 'qwen/qwen3.8-27b@reasoning=low@buffer=20000@provider=Wafer', two)
out['temp spot check: Qwen low clean @ 0.6'] = stats(B, 'qwen/qwen3.8-27b@reasoning=low@buffer=20000@provider=Wafer@temp=0.6', two)
json.dump(out, open(f'{B}/comparison.json', 'w'), indent=1)
for k, v in out.items():
    print('==', k); print({x: y for x, y in v.items() if x not in ('per_doc',)}); print('  ', v['per_doc'])
