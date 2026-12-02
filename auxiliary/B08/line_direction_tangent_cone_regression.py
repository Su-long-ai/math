#!/usr/bin/env python3
"""Exact tangent-cone / cube-class regression for rational lines on F(X)=T."""

from fractions import Fraction
from itertools import permutations, product
from math import gcd, isqrt, prod

EPS = (1, -1, -1, 1)
T0 = -1111111014653925143040
A0 = (5661696, 10893168, 54336, 2808)
V0 = (289, 78, 2809, 2808)
V1 = (243, 484, 1587, 1600)


def F(v):
    return v[0] ** 3 - v[1] ** 3 - v[2] ** 3 + v[3] ** 3


def tangent_linear(v, x):
    return sum(e * x_i * v_i * v_i for e, x_i, v_i in zip(EPS, x, v))


def tangent_quadratic(v, x):
    return sum(e * v_i * x_i * x_i for e, x_i, v_i in zip(EPS, x, v))


def exact_icbrt(n):
    n = abs(int(n))
    lo, hi = 0, 1
    while hi ** 3 < n:
        hi *= 2
    while lo + 1 < hi:
        m = (lo + hi) // 2
        if m ** 3 < n:
            lo = m
        else:
            hi = m
    return hi if hi ** 3 == n else None


def is_rational_cube(x):
    x = Fraction(x)
    return (
        exact_icbrt(x.numerator) is not None
        and exact_icbrt(x.denominator) is not None
    )


def tangent_generators(v):
    """Return the two rational tangent-cone generators when abcd is square."""
    a, b, c, d = map(int, v)
    assert all(v_i != 0 for v_i in v)
    assert F(v) == 0
    abcd = prod(v)
    assert abcd > 0 and isqrt(abcd) ** 2 == abcd

    A = a * b * (b ** 3 - a ** 3)
    B = a * b * b * c * c
    C = a * c * (c ** 3 - a ** 3)
    disc = B * B - A * C
    assert disc == a ** 5 * b * c * d ** 3
    assert disc >= 0 and isqrt(disc) ** 2 == disc
    sqrt_disc = isqrt(disc)

    D1 = (b * b, a * a, 0, 0)
    D2 = (c * c, 0, a * a, 0)
    out = []
    for sign in (1, -1):
        raw = tuple(
            C * x + (-B + sign * sqrt_disc) * y
            for x, y in zip(D1, D2)
        )
        g = 0
        for x in raw:
            g = gcd(g, abs(x))
        W = tuple(x // g for x in raw)
        if next(x for x in W if x) < 0:
            W = tuple(-x for x in W)

        assert tangent_linear(v, W) == 0
        assert tangent_quadratic(v, W) == 0
        for r in (-3, -1, 0, 1, 2, 7):
            assert F(tuple(W[i] + r * v[i] for i in range(4))) == F(W)
        out.append((W, F(W)))
    return out


def projective_signed_orbit(v):
    orbit = set()
    for perm in set(permutations(v)):
        for signs in product((1, -1), repeat=4):
            if sum(s < 0 for s in signs) % 2:
                continue
            w = tuple(x * s for x, s in zip(perm, signs))
            if F(w) != 0:
                continue
            g = 0
            for x in w:
                g = gcd(g, abs(x))
            w = tuple(x // g for x in w)
            if next(x for x in w if x) < 0:
                w = tuple(-x for x in w)
            orbit.add(w)
    return orbit


def main():
    # A08 direction: one tangent component is exactly its known base point.
    g0 = tangent_generators(V0)
    assert tuple(A0[i] - V0[i] for i in range(4)) == g0[0][0]
    assert g0[0][1] == T0
    assert is_rational_cube(Fraction(T0, g0[0][1]))
    assert not is_rational_cube(Fraction(T0, g0[1][1]))

    # A second nondegenerate square-product direction does not lie on level T0.
    assert F(V1) == 0
    assert isqrt(prod(V1)) ** 2 == prod(V1)
    g1 = tangent_generators(V1)
    assert all(not is_rational_cube(Fraction(T0, value)) for _, value in g1)

    # Small taxicab directions fail the necessary square-product test.
    for v in ((1, 9, 10, 12), (2, 9, 15, 16)):
        assert F(v) == 0
        assert isqrt(prod(v)) ** 2 != prod(v)

    # All 24 projective signed permutations of A08's direction retain T0.
    orbit = projective_signed_orbit(V0)
    assert len(orbit) == 24
    for v in orbit:
        assert any(
            is_rational_cube(Fraction(T0, value))
            for _, value in tangent_generators(v)
        )

    print("PASS: tangent discriminant, both A08 branches, second direction,")
    print("      nonsquare controls, and all 24 signed/projective symmetries")


if __name__ == "__main__":
    main()
