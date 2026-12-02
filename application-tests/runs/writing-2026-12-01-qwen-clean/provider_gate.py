"""Gate on a writing run: every call of the named setups must have a recorded
provider, none may be served by an excluded provider, and none may stop at
exactly the capped reasoning count. Prints the provider breakdown and the
reasoning-token spread; exits 1 if the gate fails.

    python3 provider_gate.py <run dir> <setup dir name> [...] [--exclude Reka] [--cap 255]
"""
import json, glob, os, sys, statistics, collections

args = sys.argv[1:]
def opt(name, default):
    if name in args:
        i = args.index(name); v = args[i + 1]; del args[i:i + 2]; return v
    return default
exclude = opt('--exclude', 'Reka'); cap = int(opt('--cap', '255'))
run, setups = args[0], args[1:]
ok = True
report = {}
for setup in setups:
    calls = []
    for kind in ('docs', 'revisions'):
        for f in sorted(glob.glob(os.path.join(run, kind, setup, '*.json'))):
            d = json.load(open(f))
            for c in d.get('calls', []):
                calls.append({'kind': kind, 'item': d.get('caseId') or d.get('revisionId'), **c})
    r = [c['reasoningTokens'] for c in calls if c.get('reasoningTokens') is not None]
    providers = collections.Counter(c.get('provider') for c in calls)
    capped = [(c['item'], c.get('sectionNumber')) for c in calls if c.get('reasoningTokens') == cap]
    bad_provider = [c for c in calls if c.get('provider') in (exclude, None)]
    docs = sum(1 for c in calls if c['kind'] == 'docs'); revs = sum(1 for c in calls if c['kind'] == 'revisions')
    print(f'{setup}: {docs} section calls + {revs} revision calls')
    print(f'  providers: {dict(providers)}')
    if r:
        print(f'  reasoning tokens: min {min(r)}, median {statistics.median(r)}, max {max(r)}; at exactly {cap}: {len(capped)}')
    if bad_provider:
        ok = False; print(f'  FAIL: {len(bad_provider)} calls served by {exclude} or with no provider recorded')
    if capped:
        ok = False; print(f'  FAIL: calls at exactly {cap}: {capped}')
    report[setup] = {'section_calls': docs, 'revision_calls': revs, 'providers': dict(providers), 'reasoning_min': min(r) if r else None, 'reasoning_median': statistics.median(r) if r else None, 'reasoning_max': max(r) if r else None, f'at_{cap}': len(capped), 'gate': not bad_provider and not capped}
json.dump(report, open(os.path.join(run, 'provider-gate.json'), 'w'), indent=1)
print('GATE PASSED' if ok else 'GATE FAILED')
sys.exit(0 if ok else 1)
