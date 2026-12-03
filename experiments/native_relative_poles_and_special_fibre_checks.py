#!/usr/bin/env python3
"""Exact checks for the relative pole, degree-7 cutoff and p-residue model."""
from fractions import Fraction
from math import comb
import sympy as sp


def check_symbolic():
    z, u, j, r, k = sp.symbols("z u j r k")
    P = lambda x: x**3 + k*x
    Q = lambda x, y: x*x + x*y + y*y + k
    M = (z-u)*Q(z-r, u-j) - (z-r-u+j)*Q(z, u)
    N = j*Q(z, z-r) - r*Q(u, u-j)
    assert sp.Poly(M, z).nth(2) == -2*j-r
    assert sp.expand(sp.Poly(M.subs(r, -2*j), z).nth(1)
                     + 3*j*(2*u-j)) == 0
    theta = N*(P(z)-P(u))/(j*Q(u, u-j)*M)
    assert sp.cancel(theta.subs(r, j) + (P(z)-P(u))/(j*Q(u, u-j))) == 0

    a, t, C, X, Y = sp.symbols("a t C X Y")
    U, V = t*t-a*a, a*t
    assert sp.expand(U**3 + 3*U*V**2 - (t**6-a**6)) == 0
    for d in range(3, 18):
        n = 2*d+1
        b = Fraction(n*comb(2*d, d), 4**d)
        assert b*b != n and b*b != Fraction(3*n, 4)

    # y^2 = x^3 - 12 k x^2 - 432 C^2 before translating x by 4 k.
    short = sp.expand((X+4*k)**3 - 12*k*(X+4*k)**2 - 432*C*C)
    assert short == X**3 - 48*k*k*X - 128*k**3 - 432*C*C
    disc = -16*(4*(-48*k*k)**3 + 27*(-128*k**3-432*C*C)**2)
    assert sp.factor(disc) == -2985984*C*C*(16*k**3+27*C*C)


def residue(x, p):
    p_num, p_den = x.numerator, x.denominator
    assert p_den % p
    return p_num * pow(p_den, -1, p) % p


def check_residue():
    # Arbitrary p-adic coefficient heights do not create a long list of
    # nonconstant residue charts: the only change is at one critical radius.
    p, k = 11, 200
    for r, expected in ((0, 1), (k-1, 1), (k, 4), (k+1, p-1), (2*k, p-1)):
        T = 2*p**r
        f = Fraction(T-p**k, T+p**k)
        assert residue(f, p) == expected

    # Native pure inert: a complete-field no-root count is exactly zero, not
    # the large geometric Kummer degree of the formal companion family.
    for p, k in ((1009, 0), (1013, 0), (1009, 1), (1013, 1)):
        assert all(p % d for d in range(2, int(p**0.5)+1))
        image = {(t**3+k*t) % p for t in range(p)}
        shifts = [0, 3, 11, 24]
        valid = sum(all((s-a) % p in image for a in shifts)
                    for s in range(p))
        if not k and p % 3 == 2:
            assert valid == p
        else:
            assert valid < p
        print(p, k, len(image), valid)


if __name__ == "__main__":
    check_symbolic()
    check_residue()
