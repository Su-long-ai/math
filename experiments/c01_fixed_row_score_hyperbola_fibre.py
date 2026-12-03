#!/usr/bin/env python3
"""Exact finite-field regression for the fixed-row-score matched hyperbola fibre."""

from collections import defaultdict

def run(p, kappa=1):
    P = lambda x: (x**3 + kappa*x) % p
    Q = lambda a,b: (a*a+b*b) % p

    max_nonzero = 0
    witness = None

    for h in range(1,p):
        by_score = defaultdict(list)

        for x in range(p):
            for y in range(p):
                if (P(x)-P(y)) % p != h:
                    continue
                for z in range(p):
                    for w in range(p):
                        if (P(z)-P(w)) % p != h:
                            continue
                        D = (P(x)+P(w)) % p
                        if (P(y)+P(z)) % p != D:
                            continue
                        by_score[D].append(
                            (x,y,z,w,Q(x,w),Q(y,z))
                        )

        for D, states in by_score.items():
            if not states:
                continue

            # Test arbitrary potential centres, not only physical source states.
            for A0 in range(p):
                for B0 in range(p):
                    counts = defaultdict(int)
                    for _,_,_,_,A,B in states:
                        c = ((A-A0)*(B-B0)) % p
                        if c != 0:
                            counts[c] += 1
                    if counts:
                        c,m = max(counts.items(), key=lambda kv: kv[1])
                        if m > max_nonzero:
                            max_nonzero = m
                            witness = (h,D,len(states),A0,B0,c)

    assert max_nonzero <= 108
    return max_nonzero, witness

for p in (7,11,13):
    m,w = run(p)
    print("p=",p,"max_nonzero_fibre=",m,"witness=",w)

print("matched_row_score_hyperbola_fibre_le_108=PASS")
