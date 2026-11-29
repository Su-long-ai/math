#!/usr/bin/env python3
"""Exact witnesses for the affine-line stratum and for one finite integer score grid."""
from itertools import chain, combinations, product
from math import gcd
from fractions import Fraction
import random


def check_lines():
    eps = (1, 1, -1, -1)
    total = 0
    for a, b in combinations(range(1, 13), 2):
        for u in (2, 4, 6, 8):
            points = []
            for s in (4000, 4002, 4004, 4006):
                x = ((a*s+b*b*u)//2, (b*s-a*a*u)//2,
                     (a*s-b*b*u)//2, (b*s+a*a*u)//2)
                assert min(x) > 0 and len(set(x)) == 4
                level = sum(e*z**3 for e, z in zip(eps, x))
                assert level == (b**6-a**6)*u**3//4 != 0
                points.append(x)
            assert all(tuple(p-y for p, y in zip(points[j+1], points[j])) == (a,b,a,b)
                       for j in range(3))
            v = (a,b,a,b)
            r = [Fraction(x, w) for x, w in zip(points[0], v)]
            for i, c in enumerate(e*w**3 for e, w in zip(eps, v)):
                denom = Fraction(1)
                for j in range(4):
                    if j != i:
                        denom *= r[i]-r[j]
                assert denom*c == level
            total += 1
    return total


def check_integer_grid():
    f = 12320
    xs, ys = (9, 18, 42), (8, 43, 88)
    chords = [(23,4), (45,3), (90,33), (20,10), (51,36), (102,72),
              (14,40), (30,21), (116,98)]
    roots = set(xs + ys)
    values = []
    lengths = set()
    for i,x in enumerate(xs):
        for j,y in enumerate(ys):
            c,d = chords[3*i+j]
            assert c not in roots and d not in roots and c != d
            roots.update([c,d])
            assert abs(c-d) not in lengths
            lengths.add(abs(c-d))
            values.append(c**3-d**3)
            assert x**3-y**3+values[-1] == f
    assert len(roots) == 24 and len(values) == len(lengths) == 9
    assert values[5] == 8*values[4]
    return max(gcd(a,b) for a,b in combinations(values,2))


def check_non_line_witness():
    x, p = (2, 3, 1, 4), 11
    eps = (1, 1, -1, -1)
    assert sum(s*a**3 for s,a in zip(eps,x)) == -30
    searched = 0
    for first in range(4):
        for tail in product(range(p), repeat=3-first):
            v = (0,)*first + (1,) + tail
            totals = [sum(s * a**(3-k) * b**k for s,a,b in zip(eps,x,v))
                      for k in (1, 2, 3)]
            assert any(t % p != 0 for t in totals)
            searched += 1
    return searched


def check_normalized_prime_exponents():
    rng = random.Random(301123)
    types = [0]*4
    for p in (2, 3, 5, 11):
        def vp(q):
            assert q
            v, a, b = 0, abs(q.numerator), q.denominator
            while a % p == 0:
                a //= p
                v += 1
            while b % p == 0:
                b //= p
                v -= 1
            return v
        explicit = [
            [Fraction(j) for j in (1,2,3,4)],
            [Fraction(1,p**2), Fraction(1), Fraction(1+p), Fraction(1+2*p)],
            [Fraction(1,p), Fraction(2,p), Fraction(1), Fraction(1+p**2)],
            [Fraction(1,p**4), Fraction(1,p), Fraction(1), Fraction(1+p**5)],
        ] if p >= 5 else []
        random_rows = ([Fraction(rng.randrange(1,p**4), p**rng.randrange(0,7))
                        for _ in range(4)] for _ in range(20_000))
        for rs in chain(explicit, random_rows):
            if len(set(rs)) < 4:
                continue
            w = {(i,j):vp(rs[i]-rs[j]) for i,j in combinations(range(4),2)}
            W = [sum(t for ij,t in w.items() if i in ij) for i in range(4)]
            u = max(W)
            if u < 0 or W.count(u) < 2 or any((u-t)%3 for t in W):
                continue
            e = [(u-t)//3 for t in W]
            if sum(e)%2 or any(ee+vp(r)<0 for ee,r in zip(e,rs)):
                continue
            g = {(i,j):min(e[i],e[j]) for i,j in w}
            q = [(ee-sum(v for ij,v in g.items() if i in ij))//2 for i,ee in enumerate(e)]
            assert min(q) >= 0
            F = {}
            for i,j in w:
                k,l = (r for r in range(4) if r not in (i,j))
                D = e[i]+e[j]+w[i,j]
                assert D >= 0
                F[i,j] = D-q[k]-q[l]-g[i,j]-2*g[k,l]
            assert sum(F.values()) == 2*u
            assert min(F.values()) >= 0 and max(F.values()) <= u
            assert all(sum(v for ij,v in F.items() if i in ij) == u for i in range(4))
            assert F[0,1] == F[2,3] and F[0,2] == F[1,3] and F[0,3] == F[1,2]
            negvals = [-vp(r) for r in rs if vp(r)<0]
            kind = len(negvals) if len(negvals)<2 else (2 if negvals[0]==negvals[1] else 3)
            types[kind] += 1
    assert all(types)
    return types


if __name__ == "__main__":
    print("nonzero-level affine-line families PASS:", check_lines())
    print("genuine grid witness PASS; max gcd:", check_integer_grid())
    print("non-line affine direction witness PASS:", check_non_line_witness())
    print("normalized p-adic cases PASS:", check_normalized_prime_exponents())
