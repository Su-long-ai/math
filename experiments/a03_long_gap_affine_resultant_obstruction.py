#!/usr/bin/env python3
"""Finite checks for A03's long-gap affine resultant obstruction.

This verifies the exact cross-gap linear forms, the nonzero first derivative
coefficient of the resultant polynomial, and a finite greedy thinning for
large reduced ratio / cross-gap nondivisibility.
"""

from math import gcd, isqrt

A0 = (5661696, 10893168, 54336, 2808)
v = (289, 78, 2809, 2808)

# Cross gaps in the order x-y, x-z, w-y, w-z.
D = (
    A0[0]-A0[1],
    A0[0]-A0[2],
    A0[3]-A0[1],
    A0[3]-A0[2],
)
d = (
    v[0]-v[1],
    v[0]-v[2],
    v[3]-v[1],
    v[3]-v[2],
)

assert D == (-5231472, 5607360, -10890360, -51528)
assert d == (211, -2520, 2730, -1)


def resultant(p, r):
    z = 1
    for Di, di in zip(D, d):
        z *= p*Di + r*di
    return z


def gaps(p, r):
    return tuple(p*Di+r*di for Di, di in zip(D, d))


R1 = 0
for i in range(4):
    z = d[i]
    for j in range(4):
        if i != j:
            z *= D[j]
    R1 += z

assert R1 == 11868957186478563225600
assert R1 != 0


def run(p=1000003):
    N = isqrt(p)
    cand = list(range(1, N+1))

    # A modest finite threshold, much weaker than the asymptotic theorem but
    # enough to regression-test the conflict logic.
    K = int(p**0.60)

    chosen = []
    for r in cand:
        gr = gaps(p, r)
        Rr = resultant(p, r)
        assert min(abs(x) for x in gr) > N
        ok = True
        for s in chosen:
            gs = gaps(p, s)
            Rs = resultant(p, s)
            if Rr == Rs:
                ok = False
                break
            if min(abs(Rr), abs(Rs)) // gcd(abs(Rr), abs(Rs)) <= K:
                ok = False
                break
            if any(Rs % abs(x) == 0 for x in gr):
                ok = False
                break
            if any(Rr % abs(x) == 0 for x in gs):
                ok = False
                break
        if ok:
            chosen.append(r)

    assert len(chosen) > N // 20
    print({
        "p": p,
        "N": N,
        "chosen": len(chosen),
        "R1_nonzero": True,
        "long_gap": True,
        "pairwise_reduced_ratio_threshold": K,
        "cross_gap_nondivisibility": True,
    })
    print("A03 long-gap affine resultant obstruction: PASS")


if __name__ == "__main__":
    run()
