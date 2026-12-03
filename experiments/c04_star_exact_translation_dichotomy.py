#!/usr/bin/env python3
"""Combinatorial regression for C04 checkpoint 74.

Checks the fixed-shift exact-translation partition and extraction of a
constant-fraction vertex-disjoint matching.
"""

from collections import Counter

def max_matching_cycle_path(edges):
    # Greedy is enough for degree <=2: returns a maximal matching, which has
    # at least a constant fraction of edges.
    used=set()
    out=[]
    for u,v in edges:
        if u in used or v in used:
            continue
        used.add(u); used.add(v); out.append((u,v))
    return out

for q in (17,29,41):
    tau=3
    edges=[(j,(j+tau)%q) for j in range(q)]
    # synthetic exact translations with few classes
    T={e: (e[0] % 4) for e in edges}
    cnt=Counter(T.values())
    Tstar,n=max(cnt.items(), key=lambda kv:kv[1])
    sub=[e for e in edges if T[e]==Tstar]
    mm=max_matching_cycle_path(sub)
    assert len(mm) >= max(1, len(sub)//3)

print("PASS: fixed-shift translation partition and disjoint-edge extraction")
