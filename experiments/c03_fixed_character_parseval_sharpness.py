#!/usr/bin/env python3
"""C03 checkpoint 99: sharpness of character-averaged cofactor Parseval.

Constructs coefficients bounded by equal positive phase-cell masses for which
one prescribed character is fully coherent while the full-character L2
average equals the small diagonal mass.
"""

import cmath
from math import pi


def primitive_root(p):
    factors = []
    n = p - 1
    m = n
    q = 2
    while q*q <= m:
        if m % q == 0:
            factors.append(q)
            while m % q == 0:
                m //= q
        q += 1
    if m > 1:
        factors.append(m)
    for g in range(2, p):
        if all(pow(g, n//q, p) != 1 for q in factors):
            return g
    raise RuntimeError


def main():
    p = 101
    g = primitive_root(p)

    log = {}
    x = 1
    for e in range(p-1):
        log[x] = e
        x = x*g % p

    kstar = 7

    def chi(k, x):
        if x % p == 0:
            return 0j
        return cmath.exp(2j*pi*k*log[x % p]/(p-1))

    # Take M distinct phase values.
    M = 40
    phases = [pow(g, j, p) for j in range(M)]
    mu = 1.0 / M
    coeff = {
        lam: mu * chi(kstar, lam).conjugate()
        for lam in phases
    }

    fixed = sum(coeff[lam] * chi(kstar, lam) for lam in phases)
    assert abs(fixed - 1) < 1e-10

    avg = 0.0
    for k in range(p-1):
        z = sum(coeff[lam] * chi(k, lam) for lam in phases)
        avg += abs(z)**2
    avg /= (p-1)

    diagonal = M * mu * mu
    assert abs(avg - diagonal) < 1e-10
    assert abs(diagonal - 1/M) < 1e-12

    print("C03 fixed-character vs averaged Parseval sharpness: PASS")
    print("fixed character amplitude =", round(abs(fixed), 10))
    print("full-character mean square =", round(avg, 10))
    print("phase-cell cap =", mu)


if __name__ == "__main__":
    main()
