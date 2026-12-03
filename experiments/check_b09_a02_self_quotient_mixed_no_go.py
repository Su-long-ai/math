#!/usr/bin/env python3
"""Regression for the B09/A02 self-quotient mixed no-go.

Checks the exact complete-field norm of
  K(L,u,v) = conjugate(chi(L))*chi(u)*chi(v)*e_p(c*u*v/L)
for every nonprincipal multiplicative character on p=5,7.

The zero additive frequency must attain
  |G(chi)|*(p-1)^2 = sqrt(p)*(p-1)^2,
and no other additive Fourier mode may exceed it.

This is a finite-field normalization regression, not the proof.
"""

import cmath
import math
from itertools import product


def inv(a, p):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def primitive_root(p):
    factors = []
    m = p - 1
    n = m
    d = 2
    while d * d <= n:
        if n % d == 0:
            factors.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        factors.append(n)

    for g in range(2, p):
        if all(pow(g, m // q, p) != 1 for q in factors):
            return g
    raise RuntimeError("primitive root not found")


def character(p, k):
    g = primitive_root(p)
    logs = {}
    x = 1
    for j in range(p - 1):
        logs[x] = j
        x = x * g % p

    values = {0: 0j}
    for x, j in logs.items():
        values[x] = cmath.exp(2j * math.pi * k * j / (p - 1))
    return values


def ep(p, n):
    return cmath.exp(2j * math.pi * (n % p) / p)


def gauss_sum(p, chi):
    return sum(chi[x] * ep(p, x) for x in range(p))


def main():
    modes = 0
    zero_modes = 0

    for p in (5, 7):
        for k in range(1, p - 1):
            chi = character(p, k)
            G = gauss_sum(p, chi)
            assert abs(abs(G) - math.sqrt(p)) < 1e-8

            for c in range(1, p):
                expected_zero = G * chi[c].conjugate() * (p - 1) ** 2
                target_norm = math.sqrt(p) * (p - 1) ** 2

                for gamma, r, s in product(range(p), repeat=3):
                    value = 0j
                    for L in range(1, p):
                        iL = inv(L, p)
                        for u, v in product(range(p), repeat=2):
                            value += (
                                chi[L].conjugate()
                                * chi[u]
                                * chi[v]
                                * ep(
                                    p,
                                    c * u * v * iL
                                    + gamma * L
                                    + r * u
                                    + s * v,
                                )
                            )

                    assert abs(value) <= target_norm + 1e-7

                    if gamma == r == s == 0:
                        assert abs(value - expected_zero) < 1e-7
                        assert abs(abs(value) - target_norm) < 1e-7
                        zero_modes += 1

                    modes += 1

    print(
        "PASS self-quotient mixed no-go:",
        f"fourier_modes={modes}, "
        f"extremal_zero_modes={zero_modes}",
    )


if __name__ == "__main__":
    main()
