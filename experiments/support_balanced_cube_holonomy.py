#!/usr/bin/env python3
"""Exact checks for flat score cubes, true roots and native genericity."""

from itertools import product
from math import gcd, isqrt


def prime(p):
    return p > 1 and all(p % d for d in range(2, isqrt(p) + 1))


def cube_score(pair):
    x, y = pair
    return x**3 - y**3


def generic_roots(roots, p):
    roots = list(roots)
    assert all(x % p for x in roots)
    assert len({x % p for x in roots}) == len(roots)
    assert len({x*x % p for x in roots}) == len(roots)
    assert len({x**3 % p for x in roots}) == len(roots)


def distinct_cube():
    raw = [
        [(450, 474), (306, 298), (538, 546), (394, 370)],
        [(183, 279), (159, 127), (259, 291), (235, 139)],
    ]
    face_order = list(product((0, 1), repeat=2))
    roots = {(i, j, z): raw[z][k] for z in (0, 1)
             for k, (i, j) in enumerate(face_order)}
    V = {bits: cube_score(pair) for bits, pair in roots.items()}
    allroots = [x for pair in roots.values() for x in pair]
    assert min(allroots) > 0 and len(set(allroots)) == 16
    base = V[0, 0, 0]
    axis = (8_320_960, 17_560_448, -217_728)
    assert gcd(*axis[:2]) == 64
    for bits, value in V.items():
        assert value == base + sum(a*b for a, b in zip(axis, bits))
    rows = ((-20, -1, -14), (-11, 23, -16))
    steps = (-816_448, 728_000)
    coord = {bits: tuple(sum(a*b for a, b in zip(row, bits)) for row in rows)
             for bits in V}
    assert all(base + sum(a*b for a, b in zip(steps, coord[bits])) == val
               for bits, val in V.items())
    assert tuple(max(row)-min(row)+1 for row in zip(*coord.values())) == (36, 51)
    primitive_kernel = min(abs(t) for t in steps) // gcd(*steps)
    assert primitive_kernel > 200 * 51
    assert rows[0][0]*rows[1][1]-rows[0][1]*rows[1][0] == -471
    for i, p in enumerate((26_003, 137_191)):
        assert prime(p)
        generic_roots(allroots, p)
        assert axis[i] % p == 0 and axis[i] % p**2 != 0
        assert all(a % p for j, a in enumerate(axis) if j != i)
        assert all(a % p for a in V.values())
        assert len({v % p for v in V.values()}) == 4
        # The usual gap/sum/square-gap changes on every native p edge.
        for bits, pair in roots.items():
            if bits[i]:
                continue
            other = list(bits)
            other[i] = 1
            pair2 = roots[tuple(other)]
            g, h = pair[0]-pair[1], pair2[0]-pair2[1]
            assert (g-h) % p and (g*g-h*h) % p and (sum(pair)-sum(pair2)) % p
    print("full cube: 16 distinct positive roots; 36x51 strong proper carrier; two depth-one native primes")


def recycled_cube():
    r, s, b, c = 10_007_182, 14_003_449, 1_004_548, 2_006_594
    A, B, C = r*s, r*b, s*c
    Q2 = -3*A*A - 7*B*B + 6*C*C
    Q3 = 3*A*A + 7*C*C - 6*B*B
    T = (9*A*(C*C-B*B), B*Q2, C*Q3)
    assert -13*b*c*T[0] + 9*s*c*T[1] + 9*r*b*T[2] == 0
    steps = (13**2*r*Q2, 13**2*s*Q3)
    assert gcd(T[1], T[2]) == 16
    seen, scores = set(), set()
    for z, i, j in product((-1, 1), repeat=3):
        X, Y = 13*(A*z+B*i+2*C*j), 13*(A*z+2*B*i+C*j)
        assert X*Y > 0
        x, y = (X, Y) if X > 0 else (-Y, -X)
        seen.update((x, y))
        V = x**3-y**3
        scores.add(V)
        assert V == 13**3*(T[0]*z+T[1]*i+T[2]*j)
        assert V == steps[0]*(9*s*z+13*b*i) + steps[1]*(9*r*z+13*c*j)
    assert len(scores) == len(seen) == 8
    assert min(abs(t) for t in steps)//gcd(*steps) > 100 * (s + b + r + c)
    rr = [13*v for i, j in product((-1, 1), repeat=2)
          for v in (A+B*i+2*C*j, A+2*B*i+C*j)]
    for which, p in ((1, 101), (2, 109)):
        generic_roots(rr,p)
        assert T[which] % p == 0 and all(t % p for i,t in enumerate(T) if i != which)
        a = 13**3*(T[0]+T[1]+T[2])
        d = 13**3*(T[0]-T[1]-T[2])
        assert (a*a+d**3) % p != 0
    print("CRT cube: exact proper two-axis parametrization; primitive crossed gcd=32 before fixed dilation; opposite-root reuse explicit")


if __name__ == "__main__":
    distinct_cube()
    recycled_cube()
