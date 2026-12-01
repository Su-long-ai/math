#!/usr/bin/env python3
"""Exact regression for A04 colored switching identities."""


def P(x, a=2, b=-3, c=5, d=7):
    return a * x**3 + b * x**2 + c * x + d


def pair_score(U):
    return P(U[0]) + P(U[1])


def h(U, V):
    return U[0] + U[1] - V[0] - V[1]


def qlabel(U, V):
    return U[0] ** 2 + U[1] ** 2 - V[0] ** 2 - V[1] ** 2


def level(U, V):
    return pair_score(U) - pair_score(V)


def check(U0, U1, V0, V1):
    t00 = level(U0, V0)
    t11 = level(U1, V1)
    assert t00 == t11

    delta = pair_score(U0) - pair_score(U1)
    assert delta == pair_score(V0) - pair_score(V1)

    tp = level(U0, V1)
    tm = level(U1, V0)
    assert tp == t00 + delta
    assert tm == t00 - delta
    assert tp + tm == 2 * t00

    hs = [
        [h(U0, V0), h(U0, V1)],
        [h(U1, V0), h(U1, V1)],
    ]
    qs = [
        [qlabel(U0, V0), qlabel(U0, V1)],
        [qlabel(U1, V0), qlabel(U1, V1)],
    ]
    assert hs[0][0] - hs[0][1] - hs[1][0] + hs[1][1] == 0
    assert qs[0][0] - qs[0][1] - qs[1][0] + qs[1][1] == 0


def make_fixture(U0, U1, V0):
    # Choose V1 only through pair-score equality is hard in arbitrary
    # integers, so use a symmetry that preserves pair score exactly.
    # Reversing an ordered pair preserves its pair score.
    V1 = (V0[1], V0[0])
    # To force the same diagonal level, use U1 as the reversal of U0.
    U1 = (U0[1], U0[0])
    check(U0, U1, V0, V1)


if __name__ == "__main__":
    # Degenerate score-preserving reversal checks.
    make_fixture((1, 8), None, (3, 11))
    make_fixture((-4, 7), None, (2, 13))

    # Genuine eight-root-distinct, nonzero-pitch fixture:
    # t=882, delta=-490, so crossed levels are 1372 and 392.
    U0 = (-10, 11)
    U1 = (-8, 10)
    V0 = (-7, -1)
    V1 = (-5, -2)
    assert len(set(U0 + U1 + V0 + V1)) == 8
    assert level(U0, V0) == 882
    assert pair_score(U0) - pair_score(U1) == -490
    assert level(U1, V0) == 1372
    assert level(U0, V1) == 392
    check(U0, U1, V0, V1)

    print("colored_switching=PASS")
