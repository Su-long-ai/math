#!/usr/bin/env python3
"""Exact finite holdout for the locked-q ordinary-row octagon."""
from math import prod


def score(B):
    x, y, u, v = B
    return x**3 - y**3 - u**3 + v**3


def ordinary(B):
    x, y, u, v = B
    return x - y - u + v


def resultant(B):
    x, y, u, v = B
    return prod((x - y, x - u, v - y, v - u))


def main():
    p, q, s, t = 7, 5, 11, 13
    A, B = (21, 42, 261, 9), (173, 47, 288, 99)
    d = -17843679
    assert score(A) == score(B) == d and all(d % r for r in (q, s, t))
    assert len(set(A + B)) == 8 and min(A + B) > 0
    for X, r in [(A, s), (B, t)]:
        x, y, u, v = X
        assert (x-y) % p == (v-u) % p == (x-u) % q == (v-y) % r == 0
    assert (B[3]-B[1]) % s != 0 and (A[3]-A[1]) % t != 0
    assert (A[1]-B[1]) % q == (A[3]-B[3]) % q == 0
    assert len({x % p for x in (A[1], A[3], B[1], B[3])}) == 4
    rows = tuple(x % q for x in (A[0], B[0], A[1], A[3]))
    assert rows == (1, 3, 2, 4) and (rows[2]+rows[3]) % q
    assert len({3*r*r % q for r in rows}) > 1
    dh = ordinary(A) - ordinary(B)
    assert dh == -210 and dh % q == 0 and dh % q**2 != 0
    bottom_product = (-A[1]**3 * A[3]**3) % q
    for Z in (A, B):
        h = ordinary(Z) % q
        assert h
        w = (h**3 - d) * pow(3*h, -1, q) % q
        assert w**3 % q == bottom_product
    assert (resultant(A), resultant(B)) == (41912640, 142407720)
    print(f"locked-q holdout: d={d}, q-rows={rows}, whole ordinary difference={dh}")


if __name__ == "__main__":
    main()
