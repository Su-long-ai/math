#!/usr/bin/env python3
"""Exact regression for A07 rooted fixed-level / ordinary-defect factorization."""

from collections import defaultdict
from itertools import product


def f(x, kappa):
    return x**3 + kappa*x


def audit(A, kappa):
    cells = defaultdict(int)
    degrees = defaultdict(int)

    for x, y, z, w in product(A, repeat=4):
        if len({x, y, z, w}) != 4:
            continue

        tau = f(x, kappa)-f(y, kappa)-f(z, kappa)+f(w, kappa)
        if tau == 0:
            continue
        h = x-y-z+w
        a0 = x-h

        lhs = tau-(f(x, kappa)-f(x-h, kappa))
        rhs = 3*(y+z)*(y-a0)*(z-a0)
        assert lhs == rhs

        cells[(tau, x, h)] += 1
        degrees[(tau, x)] += 1

        if lhs == 0:
            assert y != a0 and z != a0
            assert y+z == 0

    for (tau, x), deg in degrees.items():
        vals = [m for (tt, xx, h), m in cells.items() if tt == tau and xx == x]
        assert sum(vals) == deg
        assert sum(m*m for m in vals) <= max(vals)*deg

    return {
        "records": sum(cells.values()),
        "rooted_cells": len(cells),
        "max_rooted_cell": max(cells.values(), default=0),
        "max_root_degree": max(degrees.values(), default=0),
    }


if __name__ == "__main__":
    fixtures = [
        (list(range(-5, 6)), 0),
        (list(range(-6, 7)), 2),
        (list(range(1, 10)), -3),
        ([-8, -5, -2, 1, 4, 7, 11], 5),
    ]
    for A, kappa in fixtures:
        print("PASS", "kappa=", kappa, audit(A, kappa))
    print("rooted fixed-level factorization regressions: PASS")
