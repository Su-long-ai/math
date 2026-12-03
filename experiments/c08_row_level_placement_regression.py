#!/usr/bin/env python3
"""Finite regression for the row/exact-lift placement identities.

Checks:
1. exact A04 Parseval: within-row carry covariance equals cross-row
   quotient-lift transition energy;
2. (g,h) <-> (g,delta=g-h mod p) is one-to-one for fixed g;
3. the normalized row contraction S_g = N_g^{-1/2} sum_c is a contraction.

This regression is structural; it does not emulate the arithmetic
shared-character/voltage theorem, which is imported from main c594b06.
"""

import cmath
import math


def autocorr(row):
    out = {}
    for k1, z1 in row:
        for k2, z2 in row:
            K = k1 - k2
            out[K] = out.get(K, 0j) + z1 * z2.conjugate()
    return out


def crosscorr(row_g, row_h):
    out = {}
    for kg, zg in row_g:
        for kh, zh in row_h:
            m = kg - kh
            out[m] = out.get(m, 0j) + zg * zh.conjugate()
    return out


def check_parseval():
    row_g = [
        (-2, 1 + 2j),
        (1, -2 + 1j),
        (4, 3 - 1j),
    ]
    row_h = [
        (-1, 2 - 1j),
        (2, -1 - 2j),
        (5, 1 + 3j),
        (7, -2 + 0.5j),
    ]
    Cg = autocorr(row_g)
    Ch = autocorr(row_h)
    B = crosscorr(row_g, row_h)

    lhs = sum(Cg.get(K, 0j) * Ch.get(K, 0j).conjugate()
              for K in set(Cg) | set(Ch))
    rhs = sum(abs(v) ** 2 for v in B.values())
    assert abs(lhs.imag) < 1e-9
    assert abs(lhs.real - rhs) < 1e-9


def check_row_pair_blocking():
    p = 23
    rows = [1, 2, 4, 7, 11, 15, 19]
    seen = {}
    for g in rows:
        for h in rows:
            if g == h:
                continue
            delta = (g - h) % p
            key = (g, delta)
            assert key not in seen
            seen[key] = (g, h)
            assert (g - delta) % p == h % p


def check_row_contraction():
    vectors = [
        [1 + 2j, -1j, 2 - 0.5j],
        [-2 + 1j, 0.5 + 0.25j, 1 - 3j],
        [0.75j, -1 + 0.5j, 2 + 2j],
        [3 - 1j, -0.5j, -2 + 1j],
    ]
    N = len(vectors)
    summed = [sum(v[j] for v in vectors) / math.sqrt(N)
              for j in range(3)]
    lhs = sum(abs(x) ** 2 for x in summed)
    rhs = sum(sum(abs(x) ** 2 for x in v) for v in vectors)
    assert lhs <= rhs + 1e-9


if __name__ == "__main__":
    check_parseval()
    check_row_pair_blocking()
    check_row_contraction()
    print("PASS: exact carry Parseval, row-pair blocking, and row contraction.")
