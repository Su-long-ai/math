#!/usr/bin/env python3
"""Finite regression for the row-conditioned matched-(tau,c) fibre.

The proof is projective/Bézout.  This script only checks small finite fields.
"""

from collections import defaultdict

def max_fibre(p, kappa=1):
    P=lambda x:(x**3+kappa*x)%p
    phi=lambda x:(3*x*x)%p

    codes=set()
    by_row_plane=defaultdict(list)

    # Build actual modular conditional states efficiently.
    roots_by_value=defaultdict(list)
    for x in range(p):
        roots_by_value[P(x)].append(x)

    for x in range(p):
        for y in range(p):
            h=(P(x)-P(y))%p
            if h==0:
                continue
            for w in range(p):
                for z in roots_by_value[(P(w)+h)%p]:
                    D=(P(x)+P(w))%p
                    A=(phi(x)+phi(w))%p
                    B=(phi(y)+phi(z))%p
                    codes.add((D,A,B))
                    by_row_plane[(h,D)].append((A,B))

    # Check valid source code centres only.
    best=0
    for (h,D), pts in by_row_plane.items():
        for C,A0,B0 in codes:
            if C==D:
                continue
            counts=defaultdict(int)
            for A,B in pts:
                da=(A-A0)%p
                db=(B-B0)%p
                if da and db:
                    counts[(da*db)%p]+=1
            if counts:
                best=max(best,max(counts.values()))
    return best

vals={p:max_fibre(p) for p in (7,11,13)}
assert all(v<=108 for v in vals.values())
print(vals)
print("row_conditioned_four_state_fibre=PASS")
