#!/usr/bin/env python3
"""Exact checks for relative cells and the universal midpoint Laurent test."""

from collections import Counter
from fractions import Fraction as F
from math import comb, gcd
from polylog_friable_designated_coordinate import det


def smooth(n, primes):
    for p in primes:
        while n % p == 0:
            n //= p
    return n == 1


def cells(t, m):
    idx = [[] for _ in range(m)]
    for n in range(1, int(t) + 1):
        if 2*n <= t or not smooth(n, (2, 3, 5, 7)):
            continue
        q = (2*n / t - 1)*m
        idx[(q.numerator - 1)//q.denominator].append(n)
    return idx


def mixed(a, b):
    return sum(c*c for c in Counter(x+y for x in a for y in b).values())


def cell_checks():
    checks = 0
    for t in (F(97), F(200), F(737, 2)):
        for m in (1, 2, 3, 5, 8, 17):
            parts = cells(t, m)
            all_roots = sum(parts, [])
            cross = sum(mixed(a, b) for a in parts for b in parts)
            diag = sum(mixed(a, a) for a in parts)
            assert mixed(all_roots, all_roots) <= 3*m*cross
            assert cross <= m*diag
            for d in (1, 2, 3, 5, 6, 7, 8, 15, 35):
                assert cells(t/d, m) == [[x//d for x in a if x % d == 0] for a in parts]
                checks += 1
    return checks


def stencil(k, e):
    w = [comb(2*k, k+q) for q in range(k+1)]
    row = []
    for j in range(e):
        values = []
        for ell in range(e):
            m = j + 2*ell
            s = sum(w[q]*(2*q)**m for q in range(1, k+1))
            if m % 2:
                assert s % w[0] == 0
                assert sum(w[q]*((k+q)*(2*q-1)**(m-1)-(k-q)*(2*q+1)**(m-1))
                           for q in range(1, k+1)) == k*w[0]
                values.append(s//w[0])
            else:
                a = 2*s + (w[0] if not m else 0)
                assert a % 4**k == 0
                values.append(a//4**k)
        row.append(values)
    cofs = [(-1)**i * det([r[:i]+r[i+1:] for r in row[1:]]) for i in range(e)]
    assert all(int(c) == c for c in cofs)
    coeffs = [int(c) for c in cofs]
    assert det(row) > 0
    values = [sum(c*(2*q)**(2*i) for i, c in enumerate(coeffs)) for q in range(k+1)]
    assert max(map(abs, values)) <= (2*k+1)**(6*e*e)
    for j in range(1, e):
        assert not sum(w[q]*(2*q)**j*values[q] for q in range(1, k+1))
    assert sum(w[abs(q)]*values[abs(q)] for q in range(-k, k+1)) == det(row) * 4**k
    return values


def differences(values, d):
    for _ in range(d + 1):
        values = [b-a for a, b in zip(values, values[1:])]
    return values


def laurent(k, e, values, h):
    degree = 2*e-2
    mod = h**(2*k-degree)
    projected = []
    checks = 0
    for x in range(1, h):
        y = h-x
        z = F(-x, y)
        terms = [(-1)**(q % 2)*comb(2*k, k+q)*values[abs(q)]*z**q
                 for q in range(-k, k+1)]
        left, right = sum(terms[:k]), sum(terms[k:])
        assert (left*x**k).denominator == (right*y**k).denominator == 1
        if gcd(x, y) == 1:
            assert (left+right).numerator % mod == 0
            test = left.numerator*pow(left.denominator, -1, mod) % mod
            a, b = (x+2)*x**k, (y-2)*y**k
            assert (a*left+b*right - (a-b)*test) % mod == 0
            checks += 1
        r = (left+right)*(x*y)**k/h**(2*k)
        assert (h**degree*r).denominator == 1
        assert r == sum(comb(2*k, m)*F(x, h)**m*F(y, h)**(2*k-m)*values[abs(m-k)]
                        for m in range(2*k+1))
        projected.append(r)
    assert not any(differences(projected, degree))
    return checks


if __name__ == "__main__":
    c = cell_checks()
    n = p = 0
    for k in (1, 2, 3, 4, 5, 8, 13, 21, 37):
        for e in range(1, min(k, 7)+1):
            v = stencil(k, e)
            n += 1
            for h in (16, 21, 25, 31):
                p += laurent(k, e, v, h)
    print(f"PASS: {c} relative-cell dilations, {n} exact midpoint stencils, "
          f"{p} unit Laurent tests, all projected polynomial degrees")
