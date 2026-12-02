#!/usr/bin/env python3
"""Finite bookkeeping checks for the chord-feature covariance lemma."""
from collections import Counter, defaultdict

A=list(range(1,9))
chords=[(x,y) for x in A for y in A if x!=y]

# Ordinary gap second moment <= n^3.
gaps=Counter(x-y for x,y in chords)
assert sum(gaps.values())==len(A)*(len(A)-1)
assert sum(v*v for v in gaps.values()) <= len(A)**3

# Abstract row bookkeeping.
rows={0:chords[0:12],1:chords[12:29],2:chords[29:]}
feat=lambda c:c[0]-c[1]
for s in set(map(feat,chords)):
    m=sum(1 for c in chords if feat(c)==s)
    d={g:sum(1 for c in row if feat(c)==s) for g,row in rows.items()}
    assert sum(d.values())==m
    # All ordered transitions, partitioned by an artificial exact t.
    D=defaultdict(int)
    for g,row in rows.items():
        for c in row:
            for cp in row:
                t=(c[0]**3-c[1]**3)-(cp[0]**3-cp[1]**3)
                if feat(c)==s or feat(cp)==s:
                    D[g,t]+=1
        assert sum(v for (gg,_),v in D.items() if gg==g) <= 2*d[g]*len(row)

print("chord_feature_covariance=PASS")
print("gap_second_moment_bound=PASS")
