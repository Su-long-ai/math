#!/usr/bin/env python3
"""Finite regressions for the moving-denominator composition no-go."""

import cmath
import math


def fourier2_matrix(p):
    pts = [(a, b) for a in range(p) for b in range(p)]
    zeta = cmath.exp(2j * cmath.pi / p)
    return [
        [zeta ** ((x[0] * y[0] + x[1] * y[1]) % p) for y in pts]
        for x in pts
    ]


def check_fourier_hadamard(p=5):
    H = fourier2_matrix(p)
    n = p * p

    # Verify HH* = p^2 I directly.
    for i in range(n):
        for j in range(n):
            inner = sum(H[i][k] * H[j][k].conjugate() for k in range(n))
            target = n if i == j else 0
            assert abs(inner - target) < 1e-8

    # H and conjugate(H) therefore have operator norm sqrt(n)=p.
    op_h = math.sqrt(n)
    assert abs(op_h - p) < 1e-12

    # Entrywise H * conjugate(H) is the all-ones matrix J.
    # J has constant-row eigenvector with eigenvalue n=p^2.
    for i in range(n):
        for j in range(n):
            assert abs(H[i][j] * H[i][j].conjugate() - 1) < 1e-10
    op_joint = n

    assert op_joint == p * p
    assert op_joint / op_h == p
    print("fourier-hadamard-composition: PASS")


def check_gauss_l1_cost(p=7, char_index=1):
    # p=7, primitive root 3.
    primitive = 3
    dlog = {}
    x = 1
    for k in range(p - 1):
        dlog[x] = k
        x = (x * primitive) % p
    assert len(dlog) == p - 1

    def chi(z):
        if z % p == 0:
            return 0j
        return cmath.exp(
            2j * cmath.pi * char_index * dlog[z % p] / (p - 1)
        )

    hats = []
    for lam in range(1, p):
        # Convention is irrelevant for magnitude.
        g = sum(
            chi(z) * cmath.exp(-2j * cmath.pi * lam * z / p)
            for z in range(p)
        )
        hats.append(abs(g))

    for g in hats:
        assert abs(g - math.sqrt(p)) < 1e-8

    normalized_l1 = sum(hats) / p
    expected = (p - 1) * math.sqrt(p) / p
    assert abs(normalized_l1 - expected) < 1e-8
    assert normalized_l1 > 1
    print("additive-to-multiplicative-gauss-cost: PASS")


if __name__ == "__main__":
    check_fourier_hadamard()
    check_gauss_l1_cost()
