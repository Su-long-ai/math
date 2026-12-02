#!/usr/bin/env python3
"""Finite regression for the exact cubic-to-line-slice normalization."""

import cmath
import math
import random


def e(t):
    return cmath.exp(2j * math.pi * t)


def run(trials=200, seed=20261202):
    rng = random.Random(seed)
    for _ in range(trials):
        a = rng.choice([v for v in range(-5, 6) if v])
        b, c, d = (rng.randint(-12, 12) for _ in range(3))
        lam = 9 * a * c - 3 * b * b
        mu = 2 * b**3 - 9 * a * b * c + 27 * a * a * d
        sigma = 1 if a > 0 else -1

        M = 80
        roots = [x for x in range(1, M + 1) if (3 * a * x + b) * a > 0]
        assert roots
        support = rng.sample(roots, min(len(roots), rng.randint(3, 16)))
        coeff = {}
        for x in support:
            radius = rng.random()
            angle = 2 * math.pi * rng.random()
            coeff[x] = radius * cmath.exp(1j * angle)

        for x in support:
            z = 3 * a * x + b
            assert 27 * a * a * (a * x**3 + b * x**2 + c * x + d) == (
                z**3 + lam * z + mu
            )

        for _ in range(4):
            alpha = rng.random()
            original = sum(
                coeff[x] * e(alpha * (a * x**3 + b * x**2 + c * x + d))
                for x in support
            )
            t = alpha / (27 * a * a)
            transformed = sum(
                coeff[x]
                * e(
                    sigma * t * abs(3 * a * x + b) ** 3
                    + sigma * lam * t * abs(3 * a * x + b)
                )
                for x in support
            )
            assert abs(original - e(mu * t) * transformed) < 1e-8

        N = max(abs(3 * a * x + b) for x in support)
        n = len(support)
        t = rng.random()
        beta_line = sigma * lam * t
        line_value = sum(
            coeff[x]
            * e(
                sigma * t * abs(3 * a * x + b) ** 3
                + beta_line * abs(3 * a * x + b)
            )
            for x in support
        )
        if abs(line_value) > 0.5:
            V = abs(line_value) / 1.5
            delta = V / (8 * math.pi * n * N)
            for h in (-delta, -delta / 2, 0, delta / 2, delta):
                shifted = sum(
                    coeff[x]
                    * e(
                        sigma * t * abs(3 * a * x + b) ** 3
                        + (beta_line + h) * abs(3 * a * x + b)
                    )
                    for x in support
                )
                assert abs(shifted - line_value) <= (
                    2 * math.pi * n * N * abs(h) + 1e-8
                )
                assert abs(shifted) >= abs(line_value) - V / 4 - 1e-8

    print("PASS: %d random cubic normalizations and beta-thickening tests" % trials)


if __name__ == "__main__":
    run()
