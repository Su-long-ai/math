"""Finite checks for the anchor quotient and vertical spacing receiver."""
from collections import deque
from fractions import Fraction
from itertools import combinations, product
from math import prod


def add(x, y):
    return tuple((a + b) % 1 for a, b in zip(x, y))


def sub(x, y):
    return tuple((a - b) % 1 for a, b in zip(x, y))


ZERO = (Fraction(0),) * 3


def vandermonde(abc):
    return prod(b - a for a, b in combinations(abc, 2))


def coords(x, abc):
    return tuple(Fraction(prod(x - b for b in abc if a != b),
                          prod(a - b for b in abc if a != b))
                 for a in abc)


def lift_defect(h, abc):
    return prod(h - a for a in abc)


def quotient_fixture(H, k):
    abc = max(combinations(H, 3), key=vandermonde)
    original = {x: coords(x, abc) for x in H}
    assert all(abs(a) <= 1 for row in original.values() for a in row)
    U = {add(row, ZERO) for row in original.values()}
    assert ZERO in U
    labels = {ZERO}
    for _ in range(k):
        labels = {add(x, y) for x in labels for y in U}
    W = {sub(x, y) for x in labels for y in labels}
    dist = {ZERO: 0}
    queue = deque([ZERO])
    while queue:
        x = queue.popleft()
        for w in W:
            y = add(x, w)
            if y not in dist:
                dist[y] = dist[x] + 1
                queue.append(y)
    assert all(u in dist for u in U)
    assert (max(dist.values()) // 3 + 1) * len(W) <= len(dist)
    assert len(dist) <= vandermonde(abc)
    return len(dist), max(dist.values())


def balancing_fixture(H):
    abc = max(combinations(H, 3), key=vandermonde)
    lhs, rhs = (0, 3, 5, 6), (1, 2, 4, 7)
    assert set(lhs + rhs) <= set(H)
    # A nonzero integral lattice carry, deliberately inserted.
    x = (lhs + (abc[0], abc[0]), rhs + (abc[-1], abc[1]))
    readings = [tuple(sum(coords(h, abc)[j] for h in w)
                      for j in range(3)) for w in x]
    carrier = [a - b for a, b in zip(*readings)]
    assert all(t.denominator == 1 and abs(t) <= 2 * len(x[0]) for t in carrier)
    A, B = [list(w) for w in x]
    for a, c in zip(abc, map(int, carrier)):
        (B if c > 0 else A).extend([a] * abs(c))
    assert len(A) == len(B)
    for j in (1, 2):
        assert sum(h**j for h in A) == sum(h**j for h in B)
    actual = sum(h**3 for h in A) - sum(h**3 for h in B)
    expected = sum(lift_defect(h, abc) for h in x[0]) - sum(
        lift_defect(h, abc) for h in x[1])
    assert actual == expected != 0


def factor(n):
    x = 2
    while x * x <= n:
        e = 0
        while n % x == 0:
            e += 1
            n //= x
        if e:
            yield x, e
        x += 1
    if n > 1:
        yield n, 1


def vertical_fixtures():
    count = 0
    for v, d in product((8, 27, 125, 216, 432, 250),
                        (2, 3, 4, 5, 6, 9)):
        fs = list(factor(v))
        q = prod(p ** ((e + 2) // 3) for p, e in fs)
        for offset, u, w in ((0, 1, 1), (1, 2, 0), (1, 0, 1), (2, 7, -2)):
            # Lower lattice is dZ x Z, and its integer lift has values u,w.
            roots = []
            for x in range(offset, offset + d * v, d):
                residue = x**3 - offset**3 - u * ((x-offset)//d) - w * (x*x-offset**2)
                exact = d*(x**3-offset**3) - u*(x-offset) - d*w*(x*x-offset**2)
                assert exact == d * residue
                if residue % v == 0:
                    assert exact % (d*v) == 0
                    roots.append(x)
            assert len({x % q for x in roots}) <= 3 ** len(fs)
            if roots:
                R = max(roots) - min(roots)
                assert len(roots) * q <= 3 ** len(fs) * (q + R)
            count += 1
    return count



def separated_panels():
    from itertools import combinations_with_replacement
    from math import lcm

    def panel(c, step):
        readings = {}
        for word in combinations_with_replacement(range(-3, 4), 6):
            if sum(word) != 0:
                continue
            x = [c + step*t for t in word]
            s, t = sum(u*u for u in x), sum(u**3 for u in x)
            readings.setdefault(s, t)
        return readings

    tested = defects = 0
    for q1, q2 in ((1, 1), (2, 3), (3, 6), (4, 9), (5, 7)):
        W = 3*max(q1, q2)
        for c2 in (3*W, W**3, 100*W**3):
            c1 = -2*W
            D = c2 - c1
            V1, V2 = panel(c1, q1), panel(c2, q2)
            B = {}
            for x, xv in V1.items():
                for y, yv in V2.items():
                    for ox, oy, oz in B.get(x+y, []):
                        z = x - ox
                        assert y - oy == -z
                        assert z % lcm(q1*q1, q2*q2) == 0
                        assert abs(xv+yv-oz+3*D*z) <= 24*W**3
                        if abs(3*D*z) > 24*W**3:
                            assert xv+yv != oz
                            defects += 1
                        tested += 1
                    B.setdefault(x+y, []).append((x, y, xv+yv))
    assert defects > 0
    return tested, defects

if __name__ == "__main__":
    balancing_fixture(tuple(range(8)))
    quotient = [quotient_fixture(H, 2)
                for H in ((0, 1, 2, 4), (0, 2, 5, 9, 10),
                          (-3, -1, 2, 4, 10), (0, 3, 4, 11, 13))]
    tests, defects = separated_panels()
    print(f"{tests} matched two-panel six-word pairs; {defects} forced by separated slopes")
    print(f"actual quotient sizes/diameters {quotient}; exact nonzero anchor "
          f"carry; {vertical_fixtures()} vertical-coset cases")
