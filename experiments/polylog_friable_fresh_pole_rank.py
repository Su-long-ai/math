#!/usr/bin/env python3
"""Exact finite checks for adaptive fresh-pole reciprocal rank (stdlib only)."""

from fractions import Fraction as F
from math import gcd, prod


def primes_of(n):
    n = abs(n)
    assert n
    out = set()
    p = 2
    while p * p <= n:
        while n % p == 0:
            out.add(p)
            n //= p
        p += 1
    if n > 1:
        out.add(n)
    return out


def vp_int(n, p):
    n = abs(n)
    assert n
    r = 0
    while n % p == 0:
        n //= p
        r += 1
    return r


def vp(q, p):
    return vp_int(q.numerator, p) - vp_int(q.denominator, p)


def det_2(row0, row1):
    return row0[0] * row1[1] - row0[1] * row1[0]


def keys(bookset):
    return prod(x for x, _y, _k in bookset), prod(y for _x, y, _k in bookset)


def witness(left, right, p, powers):
    # Removing a common book is important: its contribution is zero.
    common = set(left) & set(right)
    left = [b for b in left if b not in common]
    right = [b for b in right if b not in common]
    scores = [k for _x, _y, k in left + right]
    assert len(scores) == len(set(scores))
    first, second = sorted((vp_int(k, p) for k in scores), reverse=True)[:2]
    assert first > second
    values = []
    for a in powers:
        u = sum((F(y, k)**a for _x, y, k in left), F(0))
        u -= sum((F(y, k)**a for _x, y, k in right), F(0))
        assert vp(u, p) == -a * first
        values.append(u)
    return tuple(values), first, set().union(*(primes_of(k) for k in scores))


def fixed_fiber():
    d, smooth_cutoff, cutoff = 3, 13, 13
    as_books = lambda xs: [(x, 1, (x - 1) // d) for x in xs]
    A, B, C = map(as_books, ((4, 130), (13, 40), (10, 52)))
    for x, y, k in A + B + C:
        assert x - y == d * k and gcd(x, y) == 1
        assert all(p <= smooth_cutoff for p in primes_of(x * y))
    assert keys(A) == keys(B) == keys(C) == (520, 1)
    p0, p1 = 43, 17
    assert p0 > cutoff and p1 > cutoff
    row0, e0, pool = witness(A, B, p0, (1, 2, 3))
    first_cofactor = row0[0]  # Leading principal determinant of size one.
    forbidden = pool | primes_of(first_cofactor.numerator) | primes_of(first_cofactor.denominator)
    assert p1 not in forbidden
    row1, e1, _ = witness(A, C, p1, (1, 2, 3))
    assert e0 == e1 == 1
    assert vp(first_cofactor, p1) == 0
    term_hi, term_lo = row0[0] * row1[1], row0[1] * row1[0]
    assert vp(term_hi, p1) == -2 and vp(term_lo, p1) >= -1
    matrix_det = det_2(row0, row1)
    assert matrix_det and vp(matrix_det, p1) == -2
    for a in range(-cutoff + 1, cutoff):
        for b in range(-cutoff + 1, cutoff):
            if a or b:
                assert a * row0[0] + b * row1[0] != 0
    return keys(A), matrix_det


def parameter_margins():
    gamma, beta_prime, beta_old = F(167, 500), F(1874, 2500), F(3749, 5000)
    C, alpha, B = F(100), F(9, 20), F(20)
    rho, beta, c0, eta, eps = F(1, 10), F(1, 25), F(1, 2), F(3, 500), F(1, 50)
    assert C > F(3, 2) and C * alpha > 2 * B + F(1, 2)
    assert 0 < beta < rho and 0 < alpha < 1 and 0 < c0 < 1 and 0 < eps < 1
    margins = []
    # Each quantity is affine or constant in nu.
    for nu in (F(1499, 2000), F(1503, 2000)):
        u = 1 - nu
        kappa = 2 * beta_prime - beta_old - (gamma + F(1, 3)) * nu - F(1, 10000)
        g = u - kappa
        assert 0 <= g and rho < u
        margins.extend(((u-rho)/C - g, (1-alpha)*(rho-beta)-2*g,
                        (1-alpha)*eta-g, c0*beta-eta-eps*u))
    assert min(margins) > 0
    return min(margins)


if __name__ == "__main__":
    key, det = fixed_fiber()
    print(f"PASS: fixed product key {key}, adaptive poles 43 and 17, determinant {det}, minimum exponent margin {parameter_margins()}")
