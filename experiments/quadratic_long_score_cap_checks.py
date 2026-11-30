#!/usr/bin/env python3
"""Finite true-score chart checks, not a numerical test of decoupling."""

from collections import Counter
from fractions import Fraction
from itertools import product


def f(x):
    return x**3 - 2*x*x + 5*x + 1


def true_chord(y, u):
    return f(y+u) - f(y)


def main():
    X, D, J = 10**8, 200_000, 6
    r, s = 16*X//10, 11*X//10
    U = r-s
    centers = [true_chord(s+D*j, U) for j in range(J)]
    steps = [b-a for a, b in zip(centers, centers[1:])]
    assert all(step > 0 for step in steps)
    K = 6*D*D*U
    assert all(b-a == K for a, b in zip(steps, steps[1:]))
    theta = Fraction(J*J*K, steps[0])
    assert 0 < theta <= 1
    div = J*J*steps[0]
    assert Fraction(theta*div, J**4) == K

    W = K//20
    assert all(step > 3*W for step in steps)
    H = D*D//X
    ypool = sorted({s+D*j+h for j in range(J)
                    for h in (-H-2, -2*H//3, -H//10, -1, 0, 3, H//9, H+2)})
    us = [U+delta for delta in (-H//20, -7, -1, 0, 13, H//20)]
    retain = Counter()
    pools_minus, pools_plus = [set() for _ in centers], [set() for _ in centers]
    for y, u in product(ypool, us):
        q = true_chord(y, u)
        caps = [j for j in range(J) if abs(q-centers[j]) <= W]
        assert len(caps) <= 1
        if caps:
            j = caps[0]
            assert abs(y-(s+D*j)) <= H
            assert abs((y+u)-(r+D*j)) <= H
            retain[j, q] += 1
            pools_minus[j].add(y)
            pools_plus[j].add(y+u)
    assert {j for j, q in retain} == set(range(J))
    for pools in (pools_minus, pools_plus):
        assert len(set.union(*pools)) == sum(map(len, pools))

    enlarged = Counter()
    for j, (pplus, pminus) in enumerate(zip(pools_plus, pools_minus)):
        for x, y in product(pplus, pminus):
            q = f(x)-f(y)
            if abs(q-centers[j]) <= W:
                enlarged[j, q] += 1
    assert all(enlarged[key] >= mass for key, mass in retain.items())
    print('True quadratic gaps, cap disjointness, automatic root patches and positive projection passed.')


if __name__ == '__main__':
    main()
