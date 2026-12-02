#!/usr/bin/env python3
"""Exact regression for B09 asymmetric anti-diagonal prime synchronization."""

from itertools import product


def P(coeffs, x):
    a, b, c, d = coeffs
    return a*x**3 + b*x**2 + c*x + d


def pair_score(coeffs, pair):
    return P(coeffs, pair[0]) + P(coeffs, pair[1])


def prime_factors(n):
    n = abs(n)
    if n < 2:
        return []
    out = []
    d = 2
    while d*d <= n:
        if n % d == 0:
            out.append(d)
            while n % d == 0:
                n //= d
        d += 1 if d == 2 else 2
    if n > 1:
        out.append(n)
    return out


def check_fixture(coeffs, roots):
    pairs = list(product(roots, repeat=2))
    scores = {V: pair_score(coeffs, V) for V in pairs}
    checked = zero_diagonal = zero_cross = 0
    for U0, U1, V0 in product(pairs, repeat=3):
        C = scores[U0] + scores[U1]
        target = C - scores[V0]
        for V1 in pairs:
            if scores[V1] != target:
                continue
            t0 = scores[U0] - scores[V0]
            t1 = scores[U1] - scores[V1]
            g0 = scores[U0] - scores[V1]
            g1 = scores[U1] - scores[V0]
            assert t0 + t1 == 0
            assert g0 + g1 == 0
            if t0 == 0:
                zero_diagonal += 1
            else:
                assert prime_factors(t0) == prime_factors(t1)
            if g0 == 0:
                zero_cross += 1
            else:
                assert prime_factors(g0) == prime_factors(g1)
            checked += 1
    return checked, zero_diagonal, zero_cross


def run():
    fixtures = [
        ((1, 0, 1, 0), [3, 5, 8, 12, 17]),
        ((1, 2, 3, 1), [4, 7, 11, 16, 22]),
        ((2, -3, 5, 7), [5, 9, 14, 20, 27]),
        ((3, 1, -2, 4), [6, 10, 15, 21, 28]),
    ]
    total = 0
    for coeffs, roots in fixtures:
        checked, zd, zc = check_fixture(coeffs, roots)
        total += checked
        print("fixture", coeffs, "anti-diagonal atoms", checked,
              "zero diagonal", zd, "zero crossed", zc)
    print("B09 asymmetric anti-diagonal prime synchronization: PASS",
          "checked", total, "atoms")


if __name__ == "__main__":
    run()
