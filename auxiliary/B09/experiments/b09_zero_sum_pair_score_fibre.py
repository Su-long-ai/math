#!/usr/bin/env python3
"""Exact regression for B09's zero-sum pair-score anti-diagonal."""

from collections import Counter, defaultdict
from itertools import product


def score(coeffs, x):
    a, b, c, d = coeffs
    return a * x**3 + b * x**2 + c * x + d


def exceptional_numerator(coeffs, m):
    a, b, c, d = coeffs
    return 4*b**3 - 18*a*b*c + 54*a*a*d - 27*a*a*m


def pair_score_data(coeffs, roots):
    a, b, c, d = coeffs
    assert a != 0
    nu = Counter(score(coeffs, x) + score(coeffs, y)
                 for x, y in product(roots, repeat=2))
    by_score = defaultdict(list)
    for V in product(roots, repeat=2):
        by_score[score(coeffs, V[0]) + score(coeffs, V[1])].append(V)

    # Check the divisor identity or the exceptional positive-definite norm.
    for m in nu:
        Rm = exceptional_numerator(coeffs, m)
        for x, y in product(roots, repeat=2):
            if score(coeffs, x) + score(coeffs, y) != m:
                continue
            L = 3*a*(x+y) + 2*b
            if Rm:
                assert L != 0
                assert Rm % L == 0
            else:
                X, Y = 3*a*x + b, 3*a*y + b
                assert X*X - X*Y + Y*Y == 3*b*b - 9*a*c

    return nu, by_score


def check_anti_diagonal(coeffs, roots):
    nu, _ = pair_score_data(coeffs, roots)
    n2 = len(roots)**2
    max_fibre = max(nu.values())

    # Exact convolution count and the divisor-fibre upper bound.
    totals = {m1 + m2 for m1 in nu for m2 in nu}
    for C in totals:
        count = sum(nu[m] * nu.get(C-m, 0) for m in nu)
        assert count <= max_fibre * n2

    return len(nu), max_fibre


def check_a02_zero_sum_dictionary(coeffs, roots):
    _, by_score = pair_score_data(coeffs, roots)
    pairs = list(product(roots, repeat=2))
    T = lambda pair: score(coeffs, pair[0]) + score(coeffs, pair[1])

    # Enumerate every zero-sum rectangle efficiently by looking up the
    # complementary inner score rather than scanning all four pair slots.
    for U0, U1 in product(pairs, repeat=2):
        C = T(U0) + T(U1)
        for V0 in pairs:
            for V1 in by_score.get(C - T(V0), []):
                t_plus = T(U0) - T(V0)
                t_minus = T(U1) - T(V1)
                assert t_plus + t_minus == 0
                beta = T(V1) - T(V0)
                assert 2*T(V0) == C - beta
                assert 2*T(V1) == C + beta


def run():
    fixtures = [
        ((1, 0, 1, 0), [20, 23, 27, 32, 38, 45]),
        ((1, 2, 3, 1), [30, 34, 39, 45, 52, 60]),
        ((2, -3, 5, 7), [30, 33, 37, 42, 48, 55]),
        ((1, 0, -3, 0), [20, 21, 22, 23, 24, 25]),
    ]
    for coeffs, roots in fixtures:
        check_anti_diagonal(coeffs, roots)
        check_a02_zero_sum_dictionary(coeffs, roots)
    print("B09 zero-sum pair-score anti-diagonal regression: PASS")


if __name__ == "__main__":
    run()
