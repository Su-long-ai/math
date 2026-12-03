#!/usr/bin/env python3
"""Exhaustive finite-field regression for the paired normalized-ratio fibre."""

from collections import Counter

def audit(p,kappa):
    def P(x):
        return (x*x*x+kappa*x)%p
    def inv(x):
        return pow(x%p,-1,p)

    counts=Counter()
    for x in range(p):
        for y in range(p):
            for u in range(p):
                for v in range(p):
                    if len({x,y,u,v})<4:
                        continue

                    gaps=[
                        (x-y)%p,
                        (u-v)%p,
                        (u-x)%p,
                        (v-y)%p,
                    ]
                    if 0 in gaps:
                        continue

                    scores=[
                        (P(x)-P(y))%p,
                        (P(u)-P(v))%p,
                        (P(u)-P(x))%p,
                        (P(v)-P(y))%p,
                    ]
                    if 0 in scores:
                        continue

                    ratios=tuple(
                        scores[i]*inv(gaps[i]*gaps[i])%p
                        for i in range(4)
                    )
                    counts[ratios]+=1

    worst=max(counts.values(), default=0)
    assert worst<=16, (p,kappa,worst)
    return worst,len(counts)

for p in (7,11,19,23,31):
    for kappa in (0,1,2):
        worst,ncells=audit(p,kappa)
        print(
            f"p={p} kappa={kappa} "
            f"max_fibre={worst} cells={ncells}"
        )

print("paired_normalized_ratio_fibre_le_16=PASS")
