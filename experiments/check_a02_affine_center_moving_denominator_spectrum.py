#!/usr/bin/env python3
"""Regression for the A02 affine-center moving-denominator spectral audit.

Checks:
1. additive quotient kernel e_p(c*u*v/L) has exact spectrum
   p(p-1) on gamma=r*s/c and -p off the cone;
2. every nonprincipal Mellin quotient kernel
   conjugate(chi(L))*chi(u)*chi(v) has norm p^(3/2);
3. at one genuine depressed-cubic scalar level, the physical
   (Sigma,A,B) residue state has fibre at most 12.

Finite-field regression only; the proof is in the accompanying note.
"""

import cmath
import math
from collections import defaultdict
from itertools import product


def inv(a, p):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def primitive_root(p):
    factors = []
    n = p - 1
    m = n
    d = 2
    while d * d <= m:
        if m % d == 0:
            factors.append(d)
            while m % d == 0:
                m //= d
        d += 1
    if m > 1:
        factors.append(m)

    for g in range(2, p):
        if all(pow(g, n // q, p) != 1 for q in factors):
            return g
    raise RuntimeError("no primitive root")


def multiplicative_character(p, k):
    g = primitive_root(p)
    log = {}
    x = 1
    for j in range(p - 1):
        log[x] = j
        x = x * g % p

    out = {0: 0j}
    for x, j in log.items():
        out[x] = cmath.exp(2j * math.pi * k * j / (p - 1))
    return out


def additive_character(p, exponent):
    return cmath.exp(2j * math.pi * (exponent % p) / p)


def check_additive_cone():
    checked = 0
    for p in (5, 7):
        for c in range(1, p):
            ic = inv(c, p)
            for gamma, r, s in product(range(p), repeat=3):
                value = 0j
                for L in range(1, p):
                    iL = inv(L, p)
                    for u, v in product(range(p), repeat=2):
                        value += additive_character(
                            p,
                            c * u * v * iL + gamma * L + r * u + s * v,
                        )

                expected = (
                    p * (p - 1)
                    if (gamma - r * s * ic) % p == 0
                    else -p
                )
                assert abs(value - expected) < 1e-7
                checked += 1
    return checked


def check_mellin_norm():
    checked = 0
    for p in (5, 7):
        for k in range(1, p - 1):
            chi = multiplicative_character(p, k)
            for gamma, r, s in product(range(p), repeat=3):
                value = 0j
                for L in range(1, p):
                    for u, v in product(range(p), repeat=2):
                        value += (
                            chi[L].conjugate()
                            * chi[u]
                            * chi[v]
                            * additive_character(
                                p, gamma * L + r * u + s * v
                            )
                        )

                expected_abs = p ** 1.5 if gamma * r * s % p != 0 else 0.0
                assert abs(abs(value) - expected_abs) < 1e-7
                checked += 1
    return checked


def P(x, kappa, p):
    return (x**3 + kappa * x) % p


def check_physical_state_fibre():
    checked_buckets = 0
    global_max = 0

    for p in (5, 7):
        for kappa in (0, 1, 3):
            buckets = defaultdict(int)
            for x, w, y, z in product(range(p), repeat=4):
                Sigma = (x + w + y + z) % p
                A = 3 * (x * x + w * w) % p
                B = 3 * (y * y + z * z) % p
                t = (
                    P(x, kappa, p)
                    + P(w, kappa, p)
                    - P(y, kappa, p)
                    - P(z, kappa, p)
                ) % p
                buckets[(t, Sigma, A, B)] += 1

            local_max = max(buckets.values())
            assert local_max <= 12
            global_max = max(global_max, local_max)
            checked_buckets += len(buckets)

    return checked_buckets, global_max


def main():
    additive = check_additive_cone()
    mellin = check_mellin_norm()
    fibres, max_fibre = check_physical_state_fibre()
    print(
        "PASS affine-center moving-denominator spectrum:",
        f"additive_modes={additive}, "
        f"mellin_modes={mellin}, "
        f"state_buckets={fibres}, "
        f"max_state_fibre={max_fibre}",
    )


if __name__ == "__main__":
    main()
