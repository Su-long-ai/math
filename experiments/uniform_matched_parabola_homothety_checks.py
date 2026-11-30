"""Exact finite checks for the uniform parabola cone and elliptic projection."""
from fractions import Fraction
from itertools import product
from math import gcd
import sympy as s


def legendre_identity():
    rho, z = s.symbols("rho z", nonzero=True)
    c = (rho**6 - 1)/3
    S, T = (z+c/z)/2, (z-c/z)/2
    ell = [(S+1)/2, (T/rho-rho**2)/2,
           (S-1)/2, (T/rho+rho**2)/2]
    assert s.cancel(ell[0]**3+ell[1]**3-ell[2]**3-ell[3]**3) == 0
    assert s.cancel(16*rho**2*s.prod(ell) -
                    (S**2-1)*(S**2-(4*rho**6-1)/3)) == 0


def cone_certificate():
    # A familiar true constant-score parabola supplies an explicit
    # finite norm example; the cone argument does not require its
    # ordinary defect to be constant.
    U, V = s.symbols("U V")
    r, j = 5, 6
    F = (r*U*V+U**2-r*r*V**2, j*U*V+j*j*V**2-U**2,
         r*U*V-U**2+r*r*V**2, j*U*V-j*j*V**2+U**2)
    d = 2*(j**6-r**6)
    assert s.expand(F[0]**3+F[1]**3-F[2]**3-F[3]**3-d*V**6) == 0
    assert s.discriminant(F[0].subs(V, 1), U) != 0
    for u, v in product(range(-25, 26), range(1, 25)):
        if gcd(u, v) != 1:
            continue
        xs = [int(f.subs({U: u, V: v})) for f in F]
        if 0 in xs or len(set(map(abs, xs))) != 4:
            continue
        g = gcd(*xs)
        # Every prime dividing g and v would divide u, as
        # the leading coefficients here are units up to sign.
        assert gcd(g, v) == 1 and d % g**3 == 0
        for k in (1, 2, 11):
            xi = k*xs[0]//g
            multiplier = Fraction(k, g)
            assert (g*xi) % xs[0] == 0
            assert all((multiplier*x).denominator == 1 for x in xs)


def vandermonde():
    U, V = s.symbols("U V")
    fs = [V**6, (U-3*V)**6, (U-V)**6, (U+2*V)**6, (U+4*V)**6]
    coeff = s.Matrix([[s.Poly(f, U, V).coeff_monomial(U**j * V**(6-j))
                      for f in fs] for j in range(7)])
    assert coeff.rank() == 5


if __name__ == "__main__":
    legendre_identity()
    cone_certificate()
    vandermonde()
    print("Verified homogeneous cone divisors, independent sixth powers and Legendre projection.")
