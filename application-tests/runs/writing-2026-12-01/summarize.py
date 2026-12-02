"""Joins checks.json (deterministic checks) and audit.json (whole-document
consistency audit) into summary.json and summary.md: one row per complete
document, one per setup, one per revision.

    python3 summarize.py <run dir>
"""
import json, sys, os, collections

run = sys.argv[1]
checks = json.load(open(os.path.join(run, 'checks.json')))
audit = json.load(open(os.path.join(run, 'audit.json')))
audits = {(a['setup'], a['caseId']): a for a in audit['documents']}

SHORT = {
    'anthropic:claude-sonnet-5-5': 'Claude Sonnet 5.5',
    'anthropic:claude-haiku-5-5': 'Claude Haiku 5.5',
    'qwen/qwen3.8-27b@reasoning=low@buffer=20000': 'Qwen 3.8 27B, reasoning low',
    'qwen/qwen3.8-27b@reasoning=off': 'Qwen 3.8 27B, reasoning off',
    'mistralai/mistral-small-2603': 'Mistral Small 2603',
    'qwen/qwen3.8-27b@reasoning=low@buffer=20000@provider=Wafer': 'Qwen 3.8 27B, reasoning low, clean provider',
    'qwen/qwen3.8-27b@reasoning=low@buffer=20000@provider=Wafer@temp=0.6': 'Qwen 3.8 27B, reasoning low, clean provider, temperature 0.6',
}
ORDER = list(SHORT) + sorted({d['setup'] for d in checks['documents']} - set(SHORT))
for extra in ORDER:
    SHORT.setdefault(extra, extra)
CASES = ['docgen-studio-protocol-clean', 'docgen-studio-protocol-ich-m11', 'docgen-studio-protocol-with-rules', 'docgen-ind-cmc-clean', 'docgen-nda-clinical-clean']
CASE_SHORT = {'docgen-studio-protocol-clean': 'Protocol, standard', 'docgen-studio-protocol-ich-m11': 'Protocol, ICH M11', 'docgen-studio-protocol-with-rules': 'Protocol, 3 rule faults', 'docgen-ind-cmc-clean': 'IND CMC (8 sections)', 'docgen-nda-clinical-clean': 'NDA clinical'}
HYGIENE = ['pastTense', 'bleed', 'codes', 'garbled', 'splices', 'brackets', 'brokenReferences', 'duplicates']

rows = []
for d in checks['documents']:
    c = d['counts']; t = d['totals']
    a = audits.get((d['setup'], d['caseId']))
    hygiene = {k: c[k] for k in HYGIENE}
    hygiene['nonLatin'] = int(bool(t['nonLatin'])); hygiene['leakedReasoning'] = int(bool(t['leakedReasoning'])); hygiene['preamble'] = int(bool(t['preamble'])); hygiene['truncated'] = t['truncated']
    rows.append({
        'setup': d['setup'], 'case': d['caseId'], 'sections': d['sections'], 'failed_sections': d['failedSections'],
        'words': t['words'], 'tables': t['tables'], 'placeholders': t['placeholders'], 'input_issue_marks': t['inputIssues'],
        'citation_marks': t['citationMarks'], 'unverified_citations': t['unverifiedCitations'],
        'hygiene': hygiene, 'hygiene_defects': sum(hygiene.values()),
        'fixed_blocks': f"{c['fixedPass']}/{c['fixedPass'] + c['fixedMinor'] + c['fixedFail']}" if (c['fixedPass'] + c['fixedMinor'] + c['fixedFail']) else 'n/a',
        'audit': a['counts'] if a and a.get('ok') else None,
        'contradictions': a['counts']['contradiction'] if a and a.get('ok') else None,
        'audit_issues': sum(a['counts'].values()) if a and a.get('ok') else None,
        'wall_seconds': d['wallSeconds'], 'cost_usd': d['costUsd'], 'cost_is_estimate': d['costEstimated'],
        'continuations': d['continuations'], 'reasoning_tokens': d['reasoningTokens'], 'completion_tokens': d['completionTokens'],
    })

revs = [{'setup': r['setup'], 'revision': r['revisionId'], 'applied': r['applied'], 'preserved': r['preserved'], 'words': f"{r['wordsBefore']} -> {r['wordsAfter']}",
         'ratio': r.get('ratio'), 'fixed_block_diffs': r.get('fixedDiffs'), 'block_dropped': r.get('blockDropped'), 'notes': r['notes'], 'regressions': r['regressions']} for r in checks['revisions']]

per_setup = []
for s in ORDER:
    rs = [r for r in rows if r['setup'] == s]
    if not rs: continue
    vs = [r for r in revs if r['setup'] == s]
    per_setup.append({
        'setup': s, 'documents': len(rs), 'words_mean': round(sum(r['words'] for r in rs) / len(rs)),
        'hygiene_defects': sum(r['hygiene_defects'] for r in rs), 'contradictions': sum(r['contradictions'] or 0 for r in rs), 'audit_issues': sum(r['audit_issues'] or 0 for r in rs),
        'input_issue_marks': sum(r['input_issue_marks'] for r in rs), 'cost_usd': round(sum(r['cost_usd'] for r in rs), 3), 'cost_per_document': round(sum(r['cost_usd'] for r in rs) / len(rs), 3),
        'seconds_per_document': round(sum(r['wall_seconds'] for r in rs) / len(rs)),
        'revisions_applied': f"{sum(1 for v in vs if v['applied'])}/{len(vs)}" if vs else 'n/a', 'revisions_clean': f"{sum(1 for v in vs if v['applied'] and v['preserved'] and not v['regressions'])}/{len(vs)}" if vs else 'n/a',
    })

json.dump({'auditor': audit['auditor'], 'documents': rows, 'per_setup': per_setup, 'revisions': revs}, open(os.path.join(run, 'summary.json'), 'w'), indent=1)

md = ['# Writing evaluation: summary', '', f"Deterministic checks from `checks.json`; contradictions and other cross-section issues from one whole-document audit per document by `{audit['auditor']}` (`audit.json`). Claude costs are estimates from list prices.", '',
      '## Per setup', '', '| Setup | Docs | Mean words | Hygiene defects | Audit: contradictions / all issues | Input-issue marks | Revisions applied / clean | Seconds per doc | Cost per doc |', '|---|---|---|---|---|---|---|---|---|']
for p in per_setup:
    md.append(f"| {SHORT[p['setup']]} | {p['documents']} | {p['words_mean']:,} | {p['hygiene_defects']} | {p['contradictions']} / {p['audit_issues']} | {p['input_issue_marks']} | {p['revisions_applied']} / {p['revisions_clean']} | {p['seconds_per_document']} | ${p['cost_per_document']:.3f} |")
md += ['', '## Per document', '', '| Document | Setup | Words | Tables | Placeholders | Input-issue marks | Hygiene defects | Fixed blocks | Contradictions | All audit issues | Seconds | Cost |', '|---|---|---|---|---|---|---|---|---|---|---|---|']
for cid in CASES:
    for s in ORDER:
        r = next((x for x in rows if x['setup'] == s and x['case'] == cid), None)
        if not r: continue
        hd = ', '.join(f'{k} {v}' for k, v in r['hygiene'].items() if v) or '0'
        md.append(f"| {CASE_SHORT[cid]} | {SHORT[s]} | {r['words']:,} | {r['tables']} | {r['placeholders']} | {r['input_issue_marks']} | {r['hygiene_defects']} ({hd}) | {r['fixed_blocks']} | {r['contradictions']} | {r['audit_issues']} | {r['wall_seconds']} | ${r['cost_usd']:.3f} |")
md += ['', '## Revisions', '', '| Setup | Revision | Applied | Rest kept | Words | Notes | Regressions |', '|---|---|---|---|---|---|---|']
for s in ORDER:
    for v in [x for x in revs if x['setup'] == s]:
        md.append(f"| {SHORT[s]} | {v['revision']} | {'yes' if v['applied'] else 'no'} | {'yes' if v['preserved'] else 'no'} | {v['words']}{' (' + str(v['ratio']) + ')' if v['ratio'] else ''} | {'; '.join(v['notes']) or ''} | {'; '.join(v['regressions']) or ''} |")
open(os.path.join(run, 'summary.md'), 'w').write('\n'.join(md) + '\n')
print('\n'.join(md[:14]))
