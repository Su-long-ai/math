#!/usr/bin/env python3
"""Weighted active-state first-difference identity regression."""

from fractions import Fraction
from collections import defaultdict
import random

def decompose(states, weights, fixed_first=False):
    # aggregate identical full states
    full=defaultdict(Fraction)
    for s,w in zip(states,weights):
        full[tuple(s)] += w
    W=sum(weights,Fraction(0))
    diagonal=sum(v*v for v in full.values())
    d=len(states[0])

    total=Fraction(0)
    per=[Fraction(0) for _ in range(d)]
    for r in range(d):
        groups=defaultdict(lambda: defaultdict(Fraction))
        for s,w in full.items():
            prefix=s[:r]
            groups[prefix][s[r]] += w
        for kids in groups.values():
            node=sum(kids.values(),Fraction(0))
            p=node*node-sum(v*v for v in kids.values())
            per[r]+=p
            total+=p
    assert total == W*W-diagonal
    if fixed_first:
        assert per[0] == 0
        assert max(per[1:]) * 5 >= W*W-diagonal
    else:
        assert max(per) * d >= W*W-diagonal
    return per

def main():
    random.seed(0)
    for _ in range(100):
        states=[]
        weights=[]
        for _ in range(30):
            states.append(tuple(random.randrange(5) for _ in range(6)))
            weights.append(Fraction(random.randrange(1,8),7))
        decompose(states,weights)

        c0=random.randrange(5)
        states2=[(c0,)+tuple(random.randrange(5) for _ in range(5))
                 for _ in range(30)]
        weights2=[Fraction(random.randrange(1,8),7) for _ in range(30)]
        decompose(states2,weights2,fixed_first=True)
    print("PASS: weighted six-state identity and fixed-first 1/5 routing")

if __name__=="__main__":
    main()
