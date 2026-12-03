#!/usr/bin/env python3
"""Exact finite regression for C04 checkpoint 80."""

from collections import Counter

def energy(vals):
    r=Counter()
    for a in vals:
        for b in vals:
            r[b-a]+=1
    return sum(v*v for v in r.values())

for q in (7,11,17):
    S=[-13,2,9,25,41,58]
    G=[(s%q,s) for s in S]

    diffs_S={b-a for a in S for b in S}
    diffs_G={((b[0]-a[0])%q,b[1]-a[1]) for a in G for b in G}

    assert len(diffs_S)==len(diffs_G)
    assert {((t%q),t) for t in diffs_S}==diffs_G

    rG=Counter()
    for a in G:
        for b in G:
            rG[((b[0]-a[0])%q,b[1]-a[1])]+=1
    assert sum(v*v for v in rG.values())==energy(S)

print("PASS: joint residue/integer graph is additively isomorphic to Z")
