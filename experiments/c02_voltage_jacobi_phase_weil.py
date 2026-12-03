#!/usr/bin/env python3
"""Finite exact/numerical regression for C02 voltage/Jacobi bridge.

This checks:
- c = 1/(alpha-1);
- Lambda(c) = alpha-alpha^{-1};
- Lambda has fibres of size <= 2;
- every sampled nontrivial multiplicative character obeys the proved
  3*sqrt(p) mixed-kernel bound at nonzero additive frequencies;
- the principal-character exceptional mode has the exact formula.

The asymptotic theorem is in
checkpoints/c02-voltage-jacobi-phase-weil-bridge.md.
"""

import cmath
import math
from collections import Counter


def prime_factors(n):
    out = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            out.append(d)
            while n % d == 0:
                n //= d
        d += 1
    if n > 1:
        out.append(n)
    return out


def primitive_root(p):
    fs = prime_factors(p - 1)
    for g in range(2, p):
        if all(pow(g, (p - 1) // q, p) != 1 for q in fs):
            return g
    raise AssertionError(("no primitive root", p))


def log_table(p):
    g = primitive_root(p)
    logs = [None] * p
    x = 1
    for e in range(p - 1):
        logs[x] = e
        x = (x * g) % p
    assert all(logs[x] is not None for x in range(1, p))
    return logs


def Lambda(c, p):
    assert c % p not in (0, p - 1)
    return ((2 * c + 1) * pow(c * (c + 1) % p, -1, p)) % p


def check_exact_dictionary(p):
    fibres = Counter()
    for alpha in range(1, p):
        if alpha == 1:
            continue
        c = pow(alpha - 1, -1, p)
        assert c not in (0, p - 1)
        lhs = Lambda(c, p)
        rhs = (alpha - pow(alpha, -1, p)) % p
        assert lhs == rhs
        fibres[lhs] += 1
    assert max(fibres.values(), default=0) <= 2


def character_values(p, k, logs):
    vals = [0j] * p
    for x in range(1, p):
        vals[x] = cmath.exp(2j * math.pi * k * logs[x] / (p - 1))
    return vals


def kernel(p, chi, xi):
    total = 0j
    for c in range(p):
        if c in (0, p - 1):
            continue
        total += chi[Lambda(c, p)] * cmath.exp(2j * math.pi * xi * c / p)
    return total


def check_all_characters(p):
    logs = log_table(p)
    worst = 0.0

    # All nontrivial multiplicative characters.
    for k in range(1, p - 1):
        chi = character_values(p, k, logs)
        for xi in range(p):
            val = kernel(p, chi, xi)
            worst = max(worst, abs(val) / math.sqrt(p))
            # The theorem gives 3 sqrt(p) for xi != 0, and a fixed
            # O(sqrt(p)) Weil bound at xi=0.  The same slack covers
            # these finite samples.
            assert abs(val) <= 3.0 * math.sqrt(p) + 1e-7

    # Principal character extended by zero at zero.
    chi0 = [0j] + [1 + 0j] * (p - 1)
    assert abs(kernel(p, chi0, 0) - (p - 3)) < 1e-9

    inv2 = pow(2, -1, p)
    for xi in range(1, p):
        expected = -(
            1
            + cmath.exp(-2j * math.pi * xi / p)
            + cmath.exp(-2j * math.pi * xi * inv2 / p)
        )
        # c=-1/2 is represented by -inv2 modulo p.
        # e_p(xi*(-1/2)) = e_p(-xi*inv2).
        got = kernel(p, chi0, xi)
        assert abs(got - expected) < 1e-8

    return worst


def main():
    reports = []
    for p in (29, 43, 59, 83, 101):
        check_exact_dictionary(p)
        worst = check_all_characters(p)
        reports.append((p, worst))
    print("C02 voltage/Jacobi bridge regression: PASS")
    print("max |K|/sqrt(p) by prime:", reports)


if __name__ == "__main__":
    main()
