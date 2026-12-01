#!/usr/bin/env python3
"""Exact arithmetic checks for the freely marked source-jet determinant."""
from fractions import Fraction

import sympy as sp


def main():
    rho = Fraction(123, 100)
    lam = 1 / (2 * (1 + rho))
    margin = lam * (1 - lam) / 2 - rho * lam**2 / 2 - Fraction(1, 18)
    assert margin == Fraction(1, 8) / (1 + rho) - Fraction(1, 18) > 0
    assert Fraction(1, 8) / (1 + Fraction(5, 4)) == Fraction(1, 18)

    # Illustrative monomial expansions; these are not a new score
    # chart. Jets share one rational denominator and the assigned
    # native primes need not coincide.
    u = sp.symbols("u")
    d = 10
    polys = [sp.Poly(p, u) for p in (
        1, 2+u/d, 3+u**2/d**2, 4+u**3/d**3,
        5+2*u/d+u**4/d**4, 6+u**2/d**2+u**5/d**5,
    )]
    j = 3
    primes = [13, 17, 19]
    values = [d*p*p for p in primes]
    jets = [[d**k*f.nth(k) for f in polys] for k in range(j)]
    actual = [[f.eval(v) for f in polys] for v in values]
    mat = sp.Matrix(jets+actual)
    det = mat.det()
    assert det and all(x.is_Integer for x in mat)
    assert all(det % p**(2*j) == 0 for p in primes)
    assert sp.Matrix(jets).rank() == j
    print("PASS: exact variable-prime confluent row divisibility and threshold")


if __name__ == "__main__":
    main()
