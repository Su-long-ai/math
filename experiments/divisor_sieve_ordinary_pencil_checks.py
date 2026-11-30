"""Exact finite checks for the pencil eliminant and its local scope."""
from collections import Counter
from itertools import combinations, product
from math import gcd

from sympy import Poly, expand, resultant, symbols

p, H, D, m, X, Y, s = symbols("p H D m X Y s")


def check_eliminants() -> int:
    pencils = (H - p, D - 2 * H - p - 3, (p + 1) * D + (2 * p - 1) * H - p**2 - 5)
    anchor_sets = ((1, 3, 5, 8), (2, 4, 6, 9), (1, 4, 10, 14))
    patterns = ((1, -1, 1, -1, 1, -1), (1, -1, -1, -1, 1, 1))
    tested = 0
    for anchors, signs, G in product(anchor_sets, patterns, pencils):
        h4, d4, m4 = (
            sum(sig * x**k for sig, x in zip(signs, anchors))
            for k in (1, 2, 3)
        )
        assert m4
        a, b = signs[4:]
        hh, dd, mm = h4 + a * Y + b * X, d4 + a * Y**2 + b * X**2, m4 + a * Y**3 + b * X**3
        eliminate = resultant(mm, G.subs({p: 0, H: hh, D: dd}), X)
        assert Poly(eliminate, Y).is_zero is False
        R = [int(eliminate.subs(Y, y)) for y in range(20)]
        for y, x in product(range(1, 20), repeat=2):
            h, d, v = h4 + a * y + b * x, d4 + a * y**2 + b * x**2, m4 + a * y**3 + b * x**3
            for length in range(1, 20):
                if v and v % length == 0 and G.subs({p: length, H: h, D: d}) == 0:
                    assert R[y] % length == 0
                    tested += 1
    assert tested > 0
    native = resultant(3 * p * s**2 - 4 * m + p**3, D - s * H, s)
    assert expand(native - (3 * p * D**2 - (4 * m - p**3) * H**2)) == 0
    assert expand(native.subs(p, 0) + 4 * m * H**2) == 0
    tag = resultant(s**2 - (3 * p + 5), D - p - s * (H + 1), s)
    assert expand(tag - ((D - p)**2 - (3 * p + 5) * (H + 1)**2)) == 0
    return tested


def check_native_tag() -> None:
    positive, negative = (21, 28, 33), (24, 27, 32)
    a, b = 10, 5
    length, center = a - b, a + b
    H0, D0, m0 = (
        sum(x**k for x in positive) - sum(y**k for y in negative)
        for k in (1, 2, 3)
    )
    assert (H0, D0, m0) == (-1, -15, 875)
    assert m0 == a**3 - b**3 and m0 % length**2 == 0
    assert D0 == center * H0 and H0 != length and D0 % H0 == 0
    scores = [x**3 - y**3 for x, y in zip(positive, negative)] + [m0]
    assert all(gcd(x, y) == 1 for x, y in combinations(scores, 2))
    first5_m, first5_d = m0 + negative[-1]**3, D0 + negative[-1]**2
    elim = int(resultant(first5_m - X**3, 3 * (first5_d - X**2)**2, X))
    assert elim and elim % length == 0



def check_local(q: int, equal_signs: bool) -> tuple[int, int, int]:
    assert q > 3 and q % 3 == 2
    roots3 = {x**3 % q: x for x in range(q)}
    assert len(roots3) == q
    inv2, inv4 = pow(2, -1, q), pow(4, -1, q)
    anchors = (1, 2, 3, 4)
    signs = (1, -1, -1, -1, 1, 1) if equal_signs else (1, -1, 1, -1, 1, -1)
    h4, d4, m4 = (
        sum(sig * x**k for sig, x in zip(signs, anchors)) % q
        for k in (1, 2, 3)
    )
    a, b = signs[4:]
    labels = Counter()
    reflected = 0
    for length in range(1, q):
        for center in range(q):
            v = length * (length**2 + 3 * center**2) * inv4 % q
            u, w = (center + length) * inv2 % q, (center - length) * inv2 % q
            assert (u**3 - w**3) % q == v
            if not v:
                continue
            for y in range(q):
                x = roots3[(b * (v - m4 - a * y**3)) % q]
                if len(set(anchors + (y, x, u, w))) != 8:
                    continue
                h = (h4 + a * y + b * x) % q
                d = (d4 + a * y**2 + b * x**2) % q
                labels[length, h, d] += 1
                reflected += (d - center * h) % q == 0 or (d + center * h) % q == 0
    assert len(labels) >= q**3 // 50
    assert max(labels.values()) <= 4
    accepted_by_one_test_line = sum(d == (length * h + 1) % q for length, h, d in labels)
    assert accepted_by_one_test_line <= q**2
    assert reflected <= 14 * q**2
    return len(labels), accepted_by_one_test_line, reflected


if __name__ == "__main__":
    print("exact candidate rows checked:", check_eliminants())
    check_native_tag()
    for q in (17, 29, 47):
        for equal in (False, True):
            points, line_points, reflected = check_local(q, equal)
            print(f"q={q:2d} equal_signs={equal!s:5} labels={points:6d} test_line={line_points:4d} reflected_lifts={reflected:4d}")
