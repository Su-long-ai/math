#!/usr/bin/env python3
"""Finite-group regression for the weighted closed-word B09 holonomy dichotomy.

Checks:
1. multiplicative Parseval on arbitrary positive holonomy buckets;
2. exact double-nontrivial cycle-energy formula;
3. concentrated-holonomy lower;
4. uniform-holonomy sharpness: all nonprincipal traces vanish.

This checks only the finite Fourier ledger.  It does not replace the physical
closed-word extraction or the literal B09 algebra.
"""

import cmath
import math
import random


def primitive_root(p):
    n = p - 1
    factors = []
    m = n
    q = 2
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
    raise RuntimeError("no primitive root")


def char_table(p):
    g = primitive_root(p)
    log = {}
    x = 1
    for j in range(p - 1):
        log[x] = j
        x = x * g % p
    table = []
    for k in range(p - 1):
        chi = {}
        for x, j in log.items():
            chi[x] = cmath.exp(2j * math.pi * k * j / (p - 1))
        table.append(chi)
    return table


def close(a, b, tol=1e-8):
    return abs(a - b) <= tol * max(1.0, abs(a), abs(b))


def check_random_buckets():
    rng = random.Random(20261204)
    checked = 0

    for p in (5, 7, 11, 13):
        chars = char_table(p)
        group = list(range(1, p))

        for _ in range(100):
            # Positive rational-ish masses, including zeros.
            P_h = {h: rng.randrange(0, 11) / 7.0 for h in group}
            P = sum(P_h.values())
            if P == 0:
                continue

            T = []
            for chi in chars:
                T.append(sum(P_h[h] * chi[h] for h in group))

            lhs_all = sum(abs(z) ** 2 for z in T)
            rhs_all = (p - 1) * sum(v * v for v in P_h.values())
            assert close(lhs_all, rhs_all)

            lhs_np = sum(abs(z) ** 2 for z in T[1:])
            rhs_np = rhs_all - P * P
            assert close(lhs_np, rhs_np)

            E_mix_direct = (p - 1) * lhs_np / (p * (p - 1))
            E_mix_formula = (
                (p - 1) / p
                * (
                    sum(v * v for v in P_h.values())
                    - P * P / (p - 1)
                )
            )
            assert close(E_mix_direct, E_mix_formula)

            R = P * P / sum(v * v for v in P_h.values())
            if R <= (p - 1) / 2 + 1e-12:
                lower = (p - 1) / (2 * p) * P * P / R
                assert E_mix_formula + 1e-8 >= lower

            checked += 1

    return checked


def check_uniform_sharpness():
    checked = 0
    for p in (5, 7, 11, 13, 17):
        chars = char_table(p)
        group = list(range(1, p))
        P = 3.75
        P_h = {h: P / (p - 1) for h in group}

        for chi in chars[1:]:
            T = sum(P_h[h] * chi[h] for h in group)
            assert abs(T) < 1e-8
            checked += 1

        R = P * P / sum(v * v for v in P_h.values())
        assert close(R, p - 1)

    return checked


def main():
    random_cases = check_random_buckets()
    uniform_chars = check_uniform_sharpness()
    print(
        "PASS weighted closed-word holonomy dichotomy:",
        f"random_cases={random_cases}, uniform_nonprincipal_chars={uniform_chars}",
    )


if __name__ == "__main__":
    main()
