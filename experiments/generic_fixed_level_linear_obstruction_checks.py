#!/usr/bin/env python3
"""Exact finite regressions for A07 generic fixed-level affine-linear obstructions."""

from fractions import Fraction
from itertools import product
from math import gcd


def primitive(v):
    g = 0
    for x in v:
        g = gcd(g, abs(x))
    return g == 1


def c3(v):
    return v[0]**3 + v[1]**3 - v[2]**3 - v[3]**3


def exceptional(v):
    a, b, c, d = v
    return (
        (a == c and b == d)
        or (a == d and b == c)
        or (a == -b and c == -d)
    )


def hyperplane_contains_rational_fermat_line(v):
    a, b, c, d = v
    return (
        (a*a == c*c and b*b == d*d)
        or (a*a == d*d and b*b == c*c)
        or (a*a == b*b and c*c == d*d)
    )


def f(z, kappa):
    return z**3 + kappa*z


def phi(u, kappa):
    return f(u[0], kappa) + f(u[1], kappa) - f(u[2], kappa) - f(u[3], kappa)


def line_value(u, v, s, kappa):
    return phi(tuple(u[i] + s*v[i] for i in range(4)), kappa)


def exceptional_formula_first_family(p, q, A, kappa, c):
    """v=(p,q,p,q). Return a rational base point and predicted fixed level."""
    p = Fraction(p)
    q = Fraction(q)
    A = Fraction(A)
    kappa = Fraction(kappa)
    c = Fraction(c)
    B = -A*p*p/(q*q)
    e = (A*p**3 + A*q**3 + 2*c*q**3)/(2*p*q*q)
    u = (c + A, e + B, c, e)
    D = -A*(p*p-q*q) * (
        A*A*(p**4+p*p*q*q+q**4) + 4*kappa*q**4
    ) / (4*q**6)
    return u, D


def exceptional_formula_same_side(p, q, A, kappa, c):
    """v=(p,-p,q,-q). Return a rational base point and predicted fixed level."""
    p = Fraction(p)
    q = Fraction(q)
    A = Fraction(A)
    kappa = Fraction(kappa)
    c = Fraction(c)
    B = A*p*p/(q*q)
    e = (A*p**3 + q**3*(-A + 2*c))/(2*p*q*q)
    u = (c, A-c, e, B-e)
    D = -A*(p*p-q*q) * (
        A*A*(p**4+p*p*q*q+q**4) + 4*kappa*q**4
    ) / (4*q**6)
    return u, D


def audit_direction_classification(B=5):
    seen = 0
    for v in product(range(-B, B+1), repeat=4):
        if 0 in v or not primitive(v) or c3(v) != 0:
            continue
        seen += 1
        contains = hyperplane_contains_rational_fermat_line(v)
        assert contains == exceptional(v), (v, contains, exceptional(v))
    assert seen > 0
    return seen


def audit_exceptional_formula():
    fixtures = [
        (2, 3, 1, 0, 4),
        (2, 5, -3, 7, -2),
        (-3, 2, 4, -5, 1),
        (4, -3, 2, 9, 3),
    ]
    for p, q, A, kappa, c in fixtures:
        assert p and q
        for make, v in [
            (exceptional_formula_first_family, (p, q, p, q)),
            (exceptional_formula_same_side, (p, -p, q, -q)),
        ]:
            u, D = make(p, q, A, kappa, c)
            assert c3(v) == 0
            for s in (-3, -1, 0, 2, 5):
                assert line_value(u, v, Fraction(s), Fraction(kappa)) == D
            if p*p == q*q:
                assert D == 0


def audit_no_plane_quadratic_coefficients():
    for A in range(-4, 5):
        for B in range(-4, 5):
            if A == B == 0:
                continue
            assert (3*A, 3*B) != (0, 0)
            assert (3*A, -3*B) != (0, 0)


if __name__ == "__main__":
    n = audit_direction_classification()
    audit_exceptional_formula()
    audit_no_plane_quadratic_coefficients()
    print(f"checked {n} primitive all-nonzero Fermat directions")
    print("generic fixed-level affine-linear obstruction regressions: PASS")
