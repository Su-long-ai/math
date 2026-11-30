#!/usr/bin/env python3
"""Actual two-score, same-sign length ratio, depth-one off-diagonal fixtures."""

from fractions import Fraction
from itertools import combinations
from math import isqrt


def prime(n):
    return n > 1 and all(n % t for t in range(2, isqrt(n) + 1))


def mod_fraction(x, q):
    x = Fraction(x)
    return x.numerator * pow(x.denominator, -1, q) % q


def check(p):
    assert prime(p) and p > 3
    ell = 9*p*p + 1
    A = (ell**3 - 1)//9
    B = 3*(ell**3 + 1)
    U, V, W, Z = -p*(1+p), 2, p, 2*(1+p)
    K = B*(1+p)//2 - A//p
    assert 9*A == ell**3 - 1 and A % (p*p) == 0
    assert A*B == (ell**6 - 1)//3
    assert U*V + W*Z == A*V + B*U + 2*K*W == 0
    slopes = (Fraction(U+V, 2), Fraction(W+Z, 2),
              Fraction(V-U, 2*ell), Fraction(Z-W, 2))
    for q in range(101, 10000):
        if not prime(q) or (2*3*p*ell*Z) % q == 0:
            continue
        sq = {mod_fraction(t, q)**2 % q for t in slopes}
        if len(sq) == 4 and 0 not in sq:
            break
    else:
        raise AssertionError('No good q')
    h = 4*ell*q
    low, high = p**4*h//100, p**4*h//50
    s = next(s for s in range((low+4*ell*p-1)//(4*ell*p)*(4*ell*p),
                              high+1, 4*ell*p) if s % q)
    hs = (h, h, ell*ell*h, h)
    centers = ((A+B)*h//2 + (U+V)*s//2,
               K*h + (W+Z)*s//2,
               ((B-A)*h + (V-U)*s)//(2*ell),
               K*h + (Z-W)*s//2)
    s1, s2, s3, s4 = centers
    assert s1-ell*s3 == A*h+U*s and s1+ell*s3 == B*h+V*s
    assert s2-s4 == W*s and s2+s4 == 2*K*h+Z*s
    assert all(z % 2 == 0 for z in centers+hs)
    xs = [(z+j)//2 for z, j in zip(centers, hs)]
    ys = [(z-j)//2 for z, j in zip(centers, hs)]
    assert min(xs+ys) > 0 and len(set(xs+ys)) == 8
    assert min(abs(x-y) for x,y in combinations(xs+ys, 2)) >= h
    assert {x % p for x in xs} == {2*h % p}
    assert {y % p for y in ys} == {h % p}
    assert 0 < h % p and 2*h % p != h % p
    assert len({3*x*x % q for x in xs}) == 4
    assert all(3*x*x % q for x in xs)
    vs = [x**3-y**3 for x,y in zip(xs,ys)]
    assert all(z % q == 0 and z % (q*q) for z in list(hs)+vs)
    d = vs[0]-vs[2]
    assert d == vs[3]-vs[1] and d % q == 0 and d % (q*q)
    assert 4*d == -3*h*p*s*(2*K*h+Z*s)
    same = 4*(vs[0]+vs[1]) - hs[0]**3 - hs[1]**3
    assert same == 3*(hs[0]*s1*s1 + hs[1]*s2*s2) > 0
    # Two independently pinned exact score differences:
    # h,-h cancels its cubic terms; the unequal pair is nonresonant by q depth.
    assert 4*d - hs[3]**3 - (-hs[1])**3 == 3*(hs[3]*s4*s4-hs[1]*s2*s2)
    assert 4*d - hs[0]**3 - (-hs[2])**3 == 3*(hs[0]*s1*s1-hs[2]*s3*s3)
    assert (4*d - hs[0]**3 - (-hs[2])**3) % (q*q)
    r1 = hs[0]*hs[2]*(xs[0]-xs[2])*(ys[0]-ys[2])
    r2 = hs[3]*hs[1]*(xs[3]-xs[1])*(ys[3]-ys[1])
    dx, dy = xs[3]-xs[1], ys[3]-ys[1]
    assert dx == dy == -p*s//2
    assert dx % p == 0 and dx % q != 0
    assert d == 3*h*dy*(ys[3]+ys[1]+h)
    assert r1 > r2 > 0
    assert hs[0]+hs[1]-hs[2]-hs[3] == (1-ell*ell)*h != 0
    qs = [x*x-y*y for x,y in zip(xs,ys)]
    assert qs[0]+qs[1]-qs[2]-qs[3] < 0


if __name__ == '__main__':
    for p in (5, 11, 19, 43, 73, 127):
        check(p)
    print('Exact growing p row off-diagonal, derivative-separated depth-one checks passed.')
