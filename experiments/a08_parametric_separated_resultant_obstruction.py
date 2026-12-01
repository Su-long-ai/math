#!/usr/bin/env python3
"""Exact regression for the A08 parametric separated-resultant obstruction."""

from itertools import combinations
from math import gcd

Q = 2 * 3 * 5 * 7 * 13 * 19 * 31 * 41 * 83 * 193 * 229
assert Q == 241842532656270


def block_data(block):
    x, y, z, w = block
    t = x**3 - y**3 - z**3 + w**3
    h = x - y - z + w
    q = x*x - y*y - z*z + w*w
    R = (x-y) * (x-z) * (w-y) * (w-z)
    gaps = (x-y, x-z, w-y, w-z)
    return t, h, q, R, gaps


def audit(k: int):
    m = 1 + k * Q
    b1 = (15, 2, 2*m, 33*m)
    b2 = (16, 9, 15*m, 34*m)
    d1 = block_data(b1)
    d2 = block_data(b2)
    t1, h1, q1, R1, g1 = d1
    t2, h2, q2, R2, g2 = d2

    assert t1 == t2 == 3367 + 35929*m**3
    assert h1 == 13 + 31*m
    assert h2 == 7 + 19*m
    assert q1 == 221 + 1085*m*m
    assert q2 == 175 + 931*m*m
    assert R1 == -403*m*(2*m-15)*(33*m-2)
    assert R2 == -133*m*(15*m-16)*(34*m-9)
    assert R1 - R2 == 6*m*(6872*m*m + 18465*m + 1177)

    pos = (15, 33*m, 9, 15*m)
    neg = (2, 2*m, 16, 34*m)
    assert len(set(pos + neg)) == 8
    assert sum(x**3 for x in pos) == sum(y**3 for y in neg)
    assert sum(pos) != sum(neg)

    for p in combinations(pos, 2):
        for n in combinations(neg, 2):
            assert sum(p) != sum(n)
            assert sum(x*x for x in p) != sum(y*y for y in n)

    triple = (15*m)**3 + 15**3 + 9**3
    assert (15*m)**3 < triple < (15*m + 1)**3

    assert gcd(abs(R1), abs(R2)) == m
    reduced = min(abs(R1), abs(R2)) // m
    assert reduced >= 12896*m*m
    assert abs(R1-R2) > 41232*m**3

    assert all(R2 % g != 0 for g in g1)
    assert all(R1 % g != 0 for g in g2)

    # Stronger gcd diagnostics used in the proof note.
    assert [gcd(abs(g), abs(R2)) for g in g1] == [1, 1, 1, m]
    assert [gcd(abs(g), abs(R1)) for g in g2] == [1, 1, 1, m]

    return m, h1, h2, q1, q2, R1, R2


rows = [audit(k) for k in range(1, 201)]
assert len({r[1] for r in rows}) == len(rows)
assert len({r[2] for r in rows}) == len(rows)
assert len({r[3] for r in rows}) == len(rows)
assert len({r[4] for r in rows}) == len(rows)
assert len({r[5] for r in rows}) == len(rows)
assert len({r[6] for r in rows}) == len(rows)

# Growing-set distinctness for the first 200 parameters.
A = {2, 9, 15, 16}
for m, *_ in rows:
    A.update((2*m, 15*m, 33*m, 34*m))
assert len(A) == 4 + 4*len(rows)

print("PASS", len(rows), "parameters", "Q=", Q, "|A|=", len(A))
