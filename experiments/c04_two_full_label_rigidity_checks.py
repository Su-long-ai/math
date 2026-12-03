#!/usr/bin/env python3
"""Finite regression for C04 two-full-label rigidity.

Enumerates small physical cubic records and all primitive directions in a
small box. For every pair of distinct normalized full labels it verifies:
  * nonparallel directions;
  * exact recovery of (j,j',q,q') from the two labels;
  * at most four common physical records.

The proof is algebraic; this file is only a regression.
"""

from collections import defaultdict
from itertools import combinations, product
from math import gcd


def P(x):
    return x**3 + x


def secant(x, y):
    assert x != y
    return (P(x) - P(y)) // (x - y)


def normalize(k, m, U, V):
    # Projective sign normalization for primitive (k,m).
    if k < 0 or (k == 0 and m < 0):
        return (-k, -m, -U, -V)
    return (k, m, U, V)


def directions(B=4):
    out = []
    for k in range(-B, B + 1):
        for m in range(-B, B + 1):
            if k == 0 or m == 0:
                continue
            if gcd(abs(k), abs(m)) != 1:
                continue
            # keep one projective sign
            if k < 0:
                continue
            out.append((k, m))
    return out


def label_for(record, p, k, m):
    x, y, z, w = record
    j = x - y
    jp = z - w
    q = secant(x, y)
    qp = secant(z, w)
    A = k * j - m * jp
    B = k * qp - m * q
    if A % p or B % p:
        return None
    return normalize(k, m, A // p, B // p)


def recover(p, lam, lam2):
    k, m, U, V = lam
    r, s, Up, Vp = lam2
    D = k * s - r * m
    assert D != 0

    nums = (
        p * (s * U - m * Up),
        p * (r * U - k * Up),
        p * (r * V - k * Vp),
        p * (s * V - m * Vp),
    )
    assert all(n % D == 0 for n in nums)
    j, jp, q, qp = (n // D for n in nums)
    return j, jp, q, qp


def check_prime(p):
    records = [
        (x, y, z, w)
        for x, y, z, w in product(range(1, 9), repeat=4)
        if x != y and z != w
    ]
    dirs = directions()

    label_to_records = defaultdict(set)
    record_labels = defaultdict(set)

    for rec in records:
        for k, m in dirs:
            lam = label_for(rec, p, k, m)
            if lam is not None:
                label_to_records[lam].add(rec)
                record_labels[rec].add(lam)

    pair_to_records = defaultdict(set)
    for rec, labs in record_labels.items():
        for lam, lam2 in combinations(sorted(labs), 2):
            k, m, _, _ = lam
            r, s, _, _ = lam2
            # Same normalized primitive direction would force the same U,V.
            assert k * s - r * m != 0
            got = recover(p, lam, lam2)
            x, y, z, w = rec
            expected = (x - y, z - w, secant(x, y), secant(z, w))
            assert got == expected
            pair_to_records[(lam, lam2)].add(rec)

    max_common = max((len(v) for v in pair_to_records.values()), default=0)
    assert max_common <= 4

    # Independently verify every common-record fibre shares the recovered shape.
    for (lam, lam2), rs in pair_to_records.items():
        shape = recover(p, lam, lam2)
        for x, y, z, w in rs:
            assert (x - y, z - w, secant(x, y), secant(z, w)) == shape

    return len(records), len(label_to_records), len(pair_to_records), max_common


if __name__ == "__main__":
    for p in (5, 7, 11, 13):
        nr, nl, npairs, mx = check_prime(p)
        print(f"p={p}: records={nr}, labels={nl}, label_pairs={npairs}, max_common={mx}")
    print("C04 two-full-label rigidity regressions: PASS")
