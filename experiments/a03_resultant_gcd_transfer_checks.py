#!/usr/bin/env python3
"""Finite checks for the A03 resultant-gcd transfer.

This verifies only the exact combinatorial/valuation interface:
  gcd(prod a_i, prod b_j) <= product_{i,j} gcd(a_i,b_j),
and hence extraction of one cross-gap pair with gcd >= G^(1/16).

The analytic mixed-gcd saving is an existing theorem in the repository.
"""

from itertools import product
from math import gcd


def check_tuple(a, b):
    A = 1
    B = 1
    for x in a:
        A *= x
    for y in b:
        B *= y
    G = gcd(abs(A), abs(B))
    rhs = 1
    best = 1
    for x in a:
        for y in b:
            d = gcd(abs(x), abs(y))
            rhs *= d
            best = max(best, d)
    assert G <= rhs
    assert best**16 >= G
    return G, best


def cross_gaps(x, y, z, w):
    return (x-y, x-z, w-y, w-z)


def check_records(block1, block2):
    a = cross_gaps(*block1)
    b = cross_gaps(*block2)
    assert all(a) and all(b)
    G, best = check_tuple(a, b)
    R1 = 1
    R2 = 1
    for x in a:
        R1 *= x
    for y in b:
        R2 *= y
    assert G == gcd(abs(R1), abs(R2))
    return {
        "R1": R1,
        "R2": R2,
        "resultant_gcd": G,
        "best_cross_gap_gcd": best,
    }


def exhaustive_small():
    vals = (-4,-3,-2,-1,1,2,3,4)
    checked = 0
    # Exhaust all two-factor prefixes and repeat them to form four factors.
    # This is enough to stress the valuation inequality without a huge loop.
    for a0,a1,b0,b1 in product(vals, repeat=4):
        a = (a0,a1,a0*a1,a0-a1 or 1)
        b = (b0,b1,b0*b1,b0-b1 or 1)
        check_tuple(a,b)
        checked += 1
    return checked


if __name__ == "__main__":
    print("synthetic tuples checked:", exhaustive_small())
    fixtures = [
        ((15,2,6,33),(16,9,15,34)),
        ((4,11,8,18),(1,3,4,17)),
        ((7,41,5,42),(13,31,10,33)),
    ]
    for p in fixtures:
        print(check_records(*p))
    print("A03 resultant-gcd transfer finite checks: PASS")
