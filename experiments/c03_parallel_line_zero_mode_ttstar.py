#!/usr/bin/env python3
"""C03 checkpoint 98: exact parallel-line zero-mode TT* resonance.

Uses a prime and a nonquadratic multiplicative character represented through
discrete logs.  Checks that every nonzero parallel-line offset has zero
additive-frequency multiplier of magnitude sqrt(p), so cross-line TT*
saturates p.
"""

import cmath
from math import pi, sqrt


def primitive_root(p):
    factors = []
    n = p - 1
    q = 2
    m = n
    while q * q <= m:
        if m % q == 0:
            factors.append(q)
            while m % q == 0:
                m //= q
        q += 1
    if m > 1:
        factors.append(m)
    for g in range(2, p):
        if all(pow(g, n // q, p) != 1 for q in factors):
            return g
    raise RuntimeError


def main():
    # p=13 has characters of order 3; use one of them so chi^2 != 1.
    p = 13
    g = primitive_root(p)

    log = {}
    x = 1
    for e in range(p - 1):
        log[x] = e
        x = x * g % p

    order = 3

    def chi(x):
        x %= p
        if x == 0:
            return 0j
        return cmath.exp(2j * pi * (log[x] % order) / order)

    vals = {}
    for beta in range(1, p):
        lam = sum(chi(d * (d - beta)) for d in range(p))
        vals[beta] = lam
        assert abs(abs(lam) - sqrt(p)) < 1e-8

    for beta in range(1, p):
        for betap in range(1, p):
            cross_zero = vals[beta] * vals[betap].conjugate()
            assert abs(abs(cross_zero) - p) < 1e-7

    print("C03 parallel-line zero-mode TT* resonance: PASS")
    print("|lambda_beta| =", round(abs(vals[1]), 10))
    print("|cross zero-mode eigenvalue| =", round(abs(vals[1] * vals[2].conjugate()), 10))


if __name__ == "__main__":
    main()
