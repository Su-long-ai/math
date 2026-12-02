#!/usr/bin/env python3
"""Exact regression for B09's zero-sum pair-score anti-diagonal."""

from collections import Counter
from itertools import product


def score(coeffs, x):
    a, b, c, d = coeffs
    return a * x**3 + b * x**2 + c * x + d


def exceptional_numerator(coeffs, m):
    a, b, c, d = coeffs
    return 4*b**3 - 18*a*b*c + 54*a*a*d - 27*a*a*m


def check_pair_score_fibres(coeffs, roots):
    a, b, c, d = coeffs
    assert a != 0
    nu = Counter(score(coeffs, x) + score(coeffs, y)
                 for x in roots for y in roots)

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
                X = 3*a*x + b
                Y = 3*a*y + b
                assert X*X - X*Y + Y*Y == 3*b*b - 9*a*c

    return nu


def check_anti_diagonal(coeffs, roots):
    nu = check_pair_score_fibres(coeffs, roots)
    n2 = len(roots)**2
    max_fibre = max(nu.values())

    totals = {m1 + m2 for m1 in nu for m2 in nu}
    for C in totals:
        direct = sum(
            1
            for x0, y0, x1, y1 in product(roots, repeat=4)
            if (score(coeffs, x0) + score(coeffs, y0)
                + score(coeffs, x1) + score(coeffs, y1) == C)
        )
        compressed = sum(nu[m] * nu.get(C-m, 0) for m in nu)
        assert direct == compressed
        assert direct <= max_fibre * n2

        for beta in range(-2*max(abs(m) for m in nu),
                          2*max(abs(m) for m in nu) + 1):
            if (C-beta) % 2 or (C+beta) % 2:
                continue
            m0, m1 = (C-beta)//2, (C+beta)//2
            count = nu.get(m0, 0) * nu.get(m1, 0)
            assert count <= max_fibre**2

    return len(nu), max_fibre


def check_a02_zero_sum_dictionary(coeffs, roots):
    pairs = list(product(roots, repeat=2))
    T = lambda pair: score(coeffs, pair[0]) + score(coeffs, pair[1])

    for U0, U1, V0, V1 in product(pairs, repeat=4):
        t_plus = T(U0) - T(V0)
        t_minus = T(U1) - T(V1)
        if t_plus + t_minus == 0:
            C = T(U0) + T(U1)
            beta = T(V1) - T(V0)
            assert T(V0) == (C-beta)//2
            assert T(V1) == (C+beta)//2
            assert 2*T(V0) == C-beta
            assert 2*T(V1) == C+beta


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
