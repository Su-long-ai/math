#!/usr/bin/env python3
"""Exact integer checks for the opposite-axis hexagon and two-switch cut."""
from math import gcd, prod


def score(block):
    x, y, u, v = block
    return x**3 - y**3 + v**3 - u**3


def resultant(block):
    x, y, u, v = block
    return prod((x - y, x - u, v - y, v - u))


def true_p_stride(block, p):
    x, y, u, v = block
    return (x - y) % p == (v - u) % p == 0


def seven_root_check():
    p, q, s1, s2 = 19, 23, 853, 857
    a, b, y = 7291, 723311, 4185430434292885
    x1 = 201 * a*a - 71 * a*b + 674 * b*b
    x2 = 1005 * a*a + 3085 * a*b + 3370 * b*b
    x3 = 603 * a*a + 2999 * a*b + 4718 * b*b
    y1 = 201 * a*a + 2539 * a*b + 3370 * b*b
    y2 = 1005 * a*a + 3229 * a*b + 4718 * b*b
    y3 = 603 * a*a + 2309 * a*b + 674 * b*b
    first, second = (x1, y, y3, x3), (y1, y, x2, y2)
    d = -57993781971088457623928587139801075610458725797
    assert len(set(first) | set(second)) == 7
    assert score(first) == score(second) == d
    assert all(d % r != 0 for r in (q, s1, s2))
    assert true_p_stride(first, p) and true_p_stride(second, p)
    assert (x1 - y3) % q == (y1 - x2) % q == (x3 - y2) % q == 0
    assert (x3 - y) % s1 == (y2 - y) % s2 == 0
    assert gcd(x3 - y, y2 - y) == 1
    assert 0 != resultant(first) != resultant(second) != 0
    print("seven-root:", first, second, "score =", d)


def two_switch_check():
    p, q, s = 3, 5, 11
    anchor = (87, 210, 7, 34)
    closing = (48, 204, 57, 9)
    horizontal = (48, 210, 18, 84)
    vertical = (87, 204, 95, 50)
    blocks = anchor, closing, horizontal, vertical
    assert len(set().union(*map(set, blocks))) == 12
    assert all(len(set(block)) == 4 for block in blocks)
    d = -8563536
    assert all(score(block) == d and true_p_stride(block, p) for block in blocks)
    assert d % q and d % s
    assert (anchor[0] - anchor[2]) % q == (horizontal[0] - horizontal[2]) % q == 0
    assert (anchor[3] - anchor[1]) % s == (vertical[3] - vertical[1]) % s == 0
    assert horizontal[3]**3 % q == anchor[3]**3 % q
    assert vertical[2]**3 % s == anchor[2]**3 % s
    assert horizontal[0]**3 - horizontal[2]**3 == d + anchor[1]**3 - horizontal[3]**3 != 0
    assert vertical[3]**3 - vertical[1]**3 == d - anchor[0]**3 + vertical[2]**3 != 0
    assert (resultant(anchor), resultant(closing)) == (46759680, 13141440)
    print("two switches:", blocks, "score =", d)


if __name__ == "__main__":
    seven_root_check()
    two_switch_check()
