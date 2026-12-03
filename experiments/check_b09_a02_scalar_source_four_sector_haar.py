#!/usr/bin/env python3
"""Finite-Haar regression for the exact scalar-source four-sector ledger.

Checks random positive physical cell masses on several small primes:
  * full additive x multiplicative Parseval;
  * joint trivial / pure additive / pure Mellin / mixed decomposition;
  * exact formulas in Q, S_h, S_q, C;
  * pure-axis sharp models.

This validates only the finite Fourier normalization algebra.
"""

import cmath
import math
import random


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
    for g in range(2, p):
        if all(pow(g, (p - 1) // q, p) != 1 for q in prime_factors(p - 1)):
            return g
    raise RuntimeError("no primitive root")


def character_table(p):
    g = primitive_root(p)
    logs = {}
    x = 1
    for j in range(p - 1):
        logs[x] = j
        x = x * g % p

    table = []
    for k in range(p - 1):
        chi = {}
        for x, j in logs.items():
            chi[x] = cmath.exp(2j * math.pi * k * j / (p - 1))
        table.append(chi)
    return table


def ep(p, n):
    return cmath.exp(2j * math.pi * (n % p) / p)


def close(a, b, tol=1e-8):
    return abs(a - b) <= tol * max(1.0, abs(a), abs(b))


def spectrum(A, B, p, chars):
    vals = {}
    for xi in range(p):
        for k, chi in enumerate(chars):
            total = 0.0
            for b in range(B):
                z = 0j
                for h in range(p):
                    for q in range(1, p):
                        z += A[b, h, q] * ep(p, xi * h) * chi[q]
                total += abs(z) ** 2
            vals[xi, k] = total
    return vals


def ledger(A, B, p):
    Q = sum(v * v for v in A.values())
    Sh = sum(
        sum(A[b, h, q] for q in range(1, p)) ** 2
        for b in range(B)
        for h in range(p)
    )
    Sq = sum(
        sum(A[b, h, q] for h in range(p)) ** 2
        for b in range(B)
        for q in range(1, p)
    )
    C = sum(
        sum(A[b, h, q] for h in range(p) for q in range(1, p)) ** 2
        for b in range(B)
    )
    return Q, Sh, Sq, C


def check_random():
    rng = random.Random(20261204)
    checked = 0

    for p in (5, 7, 11):
        chars = character_table(p)
        for _ in range(60):
            B = 3
            A = {
                (b, h, q): rng.randrange(0, 31) / 17.0
                for b in range(B)
                for h in range(p)
                for q in range(1, p)
            }

            Q, Sh, Sq, C = ledger(A, B, p)
            vals = spectrum(A, B, p, chars)

            Vall = sum(vals.values()) / (p * (p - 1))
            V00 = vals[0, 0] / (p * (p - 1))
            Vadd = sum(vals[xi, 0] for xi in range(1, p)) / (p * (p - 1))
            Vmell = sum(vals[0, k] for k in range(1, p - 1)) / (p * (p - 1))
            Vmix = sum(
                vals[xi, k]
                for xi in range(1, p)
                for k in range(1, p - 1)
            ) / (p * (p - 1))

            assert close(Vall, Q)
            assert close(V00, C / (p * (p - 1)))
            assert close(Vadd, Sh / (p - 1) - C / (p * (p - 1)))
            assert close(Vmell, Sq / p - C / (p * (p - 1)))
            assert close(
                Vmix,
                Q - Sh / (p - 1) - Sq / p + C / (p * (p - 1)),
            )
            assert close(V00 + Vadd + Vmell + Vmix, Q)

            checked += 1

    return checked


def check_pure_mellin_axis():
    checked = 0
    for p in (5, 7, 11, 13):
        chars = character_table(p)
        B = 1
        q0 = 2
        A = {
            (0, h, q): (1.0 / p if q == q0 else 0.0)
            for h in range(p)
            for q in range(1, p)
        }
        vals = spectrum(A, B, p, chars)

        assert all(abs(vals[xi, k]) < 1e-8 for xi in range(1, p) for k in range(p - 1))
        assert any(vals[0, k] > 1e-8 for k in range(1, p - 1))
        checked += 1
    return checked


def check_pure_additive_axis():
    checked = 0
    for p in (5, 7, 11, 13):
        chars = character_table(p)
        B = 1
        profile = [1.0 + (h == 0) for h in range(p)]
        A = {
            (0, h, q): profile[h] / (p - 1)
            for h in range(p)
            for q in range(1, p)
        }
        vals = spectrum(A, B, p, chars)

        assert all(
            abs(vals[xi, k]) < 1e-8
            for xi in range(p)
            for k in range(1, p - 1)
        )
        assert any(vals[xi, 0] > 1e-8 for xi in range(1, p))
        checked += 1
    return checked


def main():
    random_cases = check_random()
    mellin_models = check_pure_mellin_axis()
    additive_models = check_pure_additive_axis()

    print(
        "PASS scalar-source four-sector Haar ledger:",
        f"random_cases={random_cases}, "
        f"pure_mellin_models={mellin_models}, "
        f"pure_additive_models={additive_models}",
    )


if __name__ == "__main__":
    main()
