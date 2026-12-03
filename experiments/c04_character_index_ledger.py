#!/usr/bin/env python3
"""C04 checkpoint 23: independent vs diagonal character orthogonality."""

import cmath
import math


def primitive_root(p):
    factors = []
    n = p - 1
    d = 2
    m = n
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
    raise AssertionError("no primitive root")


def log_table(p, g):
    out = {}
    x = 1
    for m in range(p - 1):
        out[x] = m
        x = x * g % p
    return out


def chi(a, x, p, logs):
    """a-th multiplicative character of F_p^*."""
    m = logs[x % p]
    return cmath.exp(2j * math.pi * a * m / (p - 1))


def avg_independent(Hl, Hm, p, logs):
    total = 0j
    for a in range(p - 1):
        for b in range(p - 1):
            total += chi(a, Hl, p, logs) * chi(b, Hm, p, logs)
    return total / ((p - 1) ** 2)


def avg_diagonal(Hl, Hm, p, logs):
    total = 0j
    inv_hm = pow(Hm, -1, p)
    ratio = Hl * inv_hm % p
    for a in range(p - 1):
        total += chi(a, ratio, p, logs)
    return total / (p - 1)


def main():
    for p in (11, 19, 23):
        g = primitive_root(p)
        logs = log_table(p, g)

        # Both holonomies are the same nontrivial group element.
        H = g
        ind = avg_independent(H, H, p, logs)
        diag = avg_diagonal(H, H, p, logs)

        assert abs(ind) < 1e-10
        assert abs(diag - 1) < 1e-10

        # Independent average survives only if each holonomy is one.
        assert abs(avg_independent(1, 1, p, logs) - 1) < 1e-10
        assert abs(avg_independent(H, 1, p, logs)) < 1e-10

        # Diagonal average survives exactly when the two holonomies agree.
        H2 = pow(g, 2, p)
        assert abs(avg_diagonal(H, H2, p, logs)) < 1e-10

        print("p=", p, "character-index ledger: PASS")

    print("C04 character-index ledger regression: PASS")


if __name__ == "__main__":
    main()
