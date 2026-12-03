#!/usr/bin/env python3
"""Finite-field regression for c02-native-b09-recoupling-residual-90-fibre.md.

For a valid fixed source conditional record q, enumerate all target
conditional records d over small good fields and count the fibres of

    (C_d, s1(d), L_q(d)),

where
    s1 = h / k1^2,
    L_q = W_square(q,d) * k1/k0.

The proof in the checkpoint is geometric and gives the uniform bound 90.
This regression only checks small finite fields and the exact formulas.
"""

from collections import defaultdict


def inv(a, p):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def P(x, p, kappa):
    return (x**3 + kappa * x) % p


def find_source(p, kappa):
    rows = defaultdict(list)
    for x in range(p):
        for y in range(p):
            if x == y:
                continue
            g = (P(x, p, kappa) - P(y, p, kappa)) % p
            if g:
                rows[g].append((x, y))

    for g, chords in rows.items():
        for i, c0 in enumerate(chords):
            for c1 in chords[i + 1:]:
                if len(set(c0 + c1)) == 4:
                    return g, c0, c1
    raise RuntimeError("no four-distinct source record found")


def source_potentials(source, p):
    _, (x, y), (xp, yp) = source
    A_q = (3 * x * x + 3 * yp * yp) % p
    B_q = (3 * y * y + 3 * xp * xp) % p
    return A_q, B_q


def enumerate_fibres(p, kappa):
    source = find_source(p, kappa)
    A_q, B_q = source_potentials(source, p)

    fibres = defaultdict(int)
    target_count = 0

    for u in range(p):
        for v in range(p):
            k0 = (u - v) % p
            if k0 == 0:
                continue

            h = (P(u, p, kappa) - P(v, p, kappa)) % p

            for up in range(p):
                for vp in range(p):
                    k1 = (up - vp) % p
                    if k1 == 0:
                        continue

                    hp = (P(up, p, kappa) - P(vp, p, kappa)) % p
                    if hp != h:
                        continue

                    C0 = (P(u, p, kappa) + P(vp, p, kappa)) % p
                    C1 = (P(v, p, kappa) + P(up, p, kappa)) % p
                    assert C0 == C1

                    sigma = h * inv(k1 * k1, p) % p

                    delta_A = (
                        3 * u * u + 3 * vp * vp - A_q
                    ) % p
                    delta_B = (
                        3 * v * v + 3 * up * up - B_q
                    ) % p
                    W = (-delta_A * delta_B) % p

                    L = W * k1 * inv(k0, p) % p
                    fibres[(C0, sigma, L)] += 1
                    target_count += 1

    return source, target_count, fibres


def main():
    cases = [
        (11, 1),
        (23, 1),
    ]

    for p, kappa in cases:
        source, total, fibres = enumerate_fibres(p, kappa)
        max_fibre = max(fibres.values(), default=0)

        assert max_fibre <= 90

        print(
            {
                "p": p,
                "kappa": kappa,
                "source": source,
                "targets": total,
                "cells": len(fibres),
                "max_fibre": max_fibre,
            }
        )

    print("C02 native/B09 recoupling 90-fibre regression: PASS")


if __name__ == "__main__":
    main()
