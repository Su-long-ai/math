#!/usr/bin/env python3
"""Finite regressions for A05 selector bookkeeping.

These checks are not proofs.  They verify:
  * the record classification used in the repeated-root split;
  * the four-distinct rooted completion table on small cubic examples;
  * the low-height four-sum range obstruction.
"""

from collections import defaultdict
from itertools import product


def P(x: int) -> int:
    return x**3 + 2*x**2 - x + 1


def classify(q):
    a,b,c,d = q
    cross = (a == c or a == d or b == c or b == d)
    same = (a == b or c == d)
    distinct = len({a,b,c,d}) == 4
    assert distinct or cross or same
    if not cross and not distinct:
        assert same


def rooted_completion_table(U):
    recs = defaultdict(list)
    for q in product(U, repeat=4):
        if len(set(q)) != 4:
            continue
        t = P(q[0]) + P(q[1]) - P(q[2]) - P(q[3])
        recs[t].append(q)

    B4 = max((len(v) for v in recs.values()), default=0)
    B3 = B2 = B1 = 0
    for t, qs in recs.items():
        for slot in range(4):
            by1 = defaultdict(int)
            for q in qs:
                by1[q[slot]] += 1
            B3 = max(B3, max(by1.values(), default=0))
        for s1 in range(4):
            for s2 in range(s1+1,4):
                by2 = defaultdict(int)
                for q in qs:
                    by2[(q[s1],q[s2])] += 1
                B2 = max(B2, max(by2.values(), default=0))
        for fixed in range(3):
            pass
        # fixing any three slots leaves at most deg(P) choices
        for free in range(4):
            slots = tuple(i for i in range(4) if i != free)
            by3 = defaultdict(int)
            for q in qs:
                by3[tuple(q[i] for i in slots)] += 1
            B1 = max(B1, max(by3.values(), default=0))
    return B1,B2,B3,B4


def low_height_range(N):
    vals = {a**3+b**3+c**3+d**3 for a,b,c,d in product(range(1,N+1), repeat=4)}
    assert len(vals) <= 4*N**3
    return len(vals)


if __name__ == "__main__":
    U = list(range(3, 11))
    for q in product(U, repeat=4):
        classify(q)
    print("B1,B2,B3,B4 =", rooted_completion_table(U))
    for N in range(2, 9):
        print("N", N, "|4 cubes|", low_height_range(N), "range cap", 4*N**3)
