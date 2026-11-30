#!/usr/bin/env python3
"""Exact checks for the long depth-two q hexagon with own prime 5."""

from itertools import combinations
from math import gcd, isqrt


def check(q, R):
    assert q > 5 and all(q % k for k in range(2, isqrt(q) + 1))
    assert gcd(R, 5*q) == 1
    w = q*q*R
    T = next(t for t in range(2000*w, 2100*w + 1)
             if (t - 4*w) % 5 == 0 and t % q)
    xs = (4*T - 654*w, 29*T + 75*w, 13*T - 260*w)
    ys = (4*T - 680*w, 29*T - 29*w, 13*T + 260*w)
    all_roots = xs + ys
    assert all(7000*w < x < 62000*w for x in all_roots)
    assert all(26*w <= abs(x - y) < 62000*w
               for x, y in combinations(all_roots, 2))

    assert tuple(x % 5 for x in xs) == tuple(k*w % 5 for k in (2, 1, 2))
    assert tuple(y % 5 for y in ys) == tuple(k*w % 5 for k in (1, 2, 2))
    assert all((x - ys[(i - 1) % 3]) % 5 == 0
               for i, x in enumerate(xs))
    assert all(x % 5 != 0 for x in all_roots)

    hs = [x - y for x, y in zip(xs, ys)]
    vs = [x**3 - y**3 for x, y in zip(xs, ys)]
    assert hs == [26*w, 104*w, -520*w]
    assert sum(vs) == 0
    derivatives = {3*x*x % q for x in xs}
    assert len(derivatives) == 3 and 0 not in derivatives
    assert tuple(x % q for x in xs) == tuple(B*T % q for B in (4, 29, 13))
    ordinary = sum(hs)
    squares = sum(x*x - y*y for x, y in zip(xs, ys))
    assert ordinary == -390*w
    assert squares == -29900*w*w - 7280*w*T
    for v in hs + vs + [ordinary, squares]:
        assert v != 0 and v % q**2 == 0 and v % q**3 != 0


if __name__ == '__main__':
    check(103, 7)
    check(107, 131)
    print('Fixed-5 exact depth-two hexagons pass at q=103,107.')
