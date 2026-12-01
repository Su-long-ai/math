#!/usr/bin/env python3
"""Exact checks for the Hilbert/normalization argument, not a pure-score fixture."""
from itertools import product
from math import comb
from sympy import Matrix, Poly, expand, symbols

for m in (6, 7, 32, 64, 100):
    hilbert = comb(m + 3, 3) - 2 * comb(m, 3) + comb(m - 3, 3)
    assert hilbert == 9 * m - 9
    assert 9 * m - 2 - 2 * (9 * m - hilbert) > 0
assert 9 * 32 // 2 - 9 == 135 > 4 * 32

x, y, s, z, t = symbols("x y s z t")
W = x**3 - x + 1
S, Z, T = x**3, x**4, x**3 * y + x**4 + x**3 + 1

def pull(f):
    out = expand(f.subs({s: S, z: Z, t: T}, simultaneous=True))
    return Poly(out, y).rem(Poly(y**2 - W, y)).as_expr().expand()

# A sheared illustrative complete intersection, not claimed to be a pure score.
t0 = t - z - s - 1
assert pull(t0**2 - s**3 + s*z - s**2) == 0
assert pull(s*t0**2 - z**3 + s**2*z - s**3) == 0
assert pull(z) == x * pull(s)
assert pull(t0**4).coeff(y) == 0
assert Poly(pull(t0**4), x).degree() == 18

m = 6
monomials = [s**i * z**j * t**k for i, j, k in product(range(m+1), repeat=3)
             if i+j+k <= m]
basis = [(a, b) for b in (0, 1) for a in range(9*m//2+1)
         if 2*a+3*b <= 9*m]
cols = [Poly(pull(f), x, y) for f in monomials]
vectors = Matrix([[f.coeff_monomial(x**a*y**b) for f in cols]
                  for a, b in basis])
assert len(basis) == 9*m
assert vectors.to_DM().rank() == 9*m - 9

# Generic symbolic coefficients for the monic degree-six relation used in lifting.
S3, S2, S1, S0, U1, U0, WW1, WW0, obs = symbols("S3 S2 S1 S0 U1 U0 WW1 WW0 obs")
eq = Poly((obs - (S3*x**3 + S2*x**2 + S1*x + S0))**2
          - (U1*x + U0)**2 * (x**3 + WW1*x + WW0), x)
assert eq.degree() == 6 and eq.LC() == S3**2
print("degree-nine Hilbert/inversion and monic-lift checks passed")
