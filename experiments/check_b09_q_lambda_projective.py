#!/usr/bin/env python3
"""Regression for the transverse-q / B09-lambda projective identities.

This is an algebra-typing fixture, not a counting experiment.
It verifies on random finite-field chord pairs with equal nonzero cubic score:

  1. C' = tau^{-1} C when j' = tau j;
  2. Lambda' = tau^{-2} Lambda for Lambda=C/j;
  3. the full natural quadratic coordinate Qnat=x^2-y^2 obeys the
     nonlinear square transformation from the note, not Qnat'=tau^{-1}Qnat;
  4. the adjacent-cell lambda cross-ratio formula in both general and
     projectively constant sectors.
"""

from __future__ import annotations

import random


def inv(a: int, p: int) -> int:
    return pow(a % p, p - 2, p)


def cofactor(x: int, y: int, kappa: int, p: int) -> int:
    return (x * x + x * y + y * y + kappa) % p


def lam(x: int, y: int, kappa: int, p: int) -> int:
    j = (x - y) % p
    assert j
    return cofactor(x, y, kappa, p) * inv(j, p) % p


def crossratio(a: int, b: int, ap: int, bp: int, p: int) -> int:
    den = (ap - a) * (bp - b) % p
    assert den
    return ((b - a) * (bp - ap) % p) * inv(den, p) % p


def random_equal_score_pair(p: int, kappa: int):
    """Find two clean chords with the same nonzero score modulo p."""
    buckets = {}
    for _ in range(20 * p):
        x = random.randrange(p)
        y = random.randrange(p)
        j = (x - y) % p
        if not j:
            continue
        c = cofactor(x, y, kappa, p)
        if not c:
            continue
        d = j * c % p
        if not d:
            continue
        old = buckets.get(d)
        if old is not None and old != (x, y):
            return old, (x, y)
        buckets[d] = (x, y)
    raise RuntimeError("failed to find equal-score pair")


def check_one_pair(c, cp, p: int, kappa: int) -> None:
    x, y = c
    xp, yp = cp

    j = (x - y) % p
    jp = (xp - yp) % p
    c0 = cofactor(x, y, kappa, p)
    cp0 = cofactor(xp, yp, kappa, p)

    assert j * c0 % p == jp * cp0 % p
    tau = jp * inv(j, p) % p

    # Genuine q-torus relation.
    assert cp0 == c0 * inv(tau, p) % p

    # True B09 one-chord invariant transforms by inverse square.
    l0 = c0 * inv(j, p) % p
    lp = cp0 * inv(jp, p) % p
    assert lp == l0 * inv(tau * tau, p) % p

    # Full natural quadratic coordinate is x^2-y^2 = j(x+y), not C.
    s = (x + y) % p
    sp = (xp + yp) % p
    qnat = j * s % p
    qnatp = jp * sp % p

    rhs = (
        tau * qnat * qnat
        + (tau - pow(tau, 4, p)) * inv(3, p) * pow(j, 4, p)
        + 4 * kappa * inv(3, p) * (tau - tau * tau) * j * j
    ) % p
    assert qnatp * qnatp % p == rhs


def check_cell(p: int, kappa: int) -> bool:
    """Verify the general lambda cross-ratio formula on one score-aligned cell."""
    c0, cp0 = random_equal_score_pair(p, kappa)
    c1, cp1 = random_equal_score_pair(p, kappa)

    a = lam(*c0, kappa, p)
    ap = lam(*cp0, kappa, p)
    b = lam(*c1, kappa, p)
    bp = lam(*cp1, kappa, p)

    if not all((a, ap, b, bp)):
        return False
    if (b - a) % p == 0 or (bp - ap) % p == 0:
        return False
    if (ap - a) % p == 0 or (bp - b) % p == 0:
        return False

    sigma0 = ap * inv(a, p) % p
    sigma1 = bp * inv(b, p) % p

    lhs = crossratio(a, b, ap, bp, p)
    rhs = (
        (b - a)
        * (sigma1 * b - sigma0 * a)
        * inv((sigma0 - 1) * (sigma1 - 1) * a * b, p)
    ) % p
    assert lhs == rhs

    if sigma0 == sigma1:
        sigma = sigma0
        rhs_const = (
            sigma
            * (b - a)
            * (b - a)
            * inv((sigma - 1) * (sigma - 1) * a * b, p)
        ) % p
        assert lhs == rhs_const

    return True


def main() -> None:
    random.seed(20261204)
    primes = [101, 103, 107, 109]
    pair_checks = 0
    cell_checks = 0

    for p in primes:
        kappa = 7 % p

        for _ in range(500):
            c, cp = random_equal_score_pair(p, kappa)
            check_one_pair(c, cp, p, kappa)
            pair_checks += 1

        for _ in range(1000):
            if check_cell(p, kappa):
                cell_checks += 1

    print(f"PASS pair identities: {pair_checks}")
    print(f"PASS clean cell identities: {cell_checks}")


if __name__ == "__main__":
    main()
