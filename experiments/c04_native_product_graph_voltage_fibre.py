#!/usr/bin/env python3
"""Symbolic regression for C04 checkpoint 53.

Checks the two key algebraic facts used in the proof:
1. the A01 pair potential has a nonzero quadratic leading coefficient on
   every pair-score infinity branch rho^3=-1;
2. if the U pair goes to infinity while V stays finite, the literal
   graph voltage has leading term R^3.
"""

import sympy as sp

R, rho = sp.symbols("R rho")
x, y, z, ws, b0, c0, g, kappa = sp.symbols(
    "x y z ws b0 c0 g kappa"
)

# Pair-potential leading coefficient.
# On rho^3=-1, 1+rho^2 cannot vanish in char >3.
assert sp.gcd(sp.Poly(rho**3 + 1, rho), sp.Poly(rho**2 + 1, rho)).degree() == 0

P = lambda u: u**3 + kappa*u

a = R
d = rho*R
b = b0
c = c0

h = sp.expand(P(a) - P(b))

W1 = sp.cancel((a-x)*(g-h) / ((x-y)-(a-b)))
W2 = sp.cancel((c-z)*(g-h) / ((z-ws)-(c-d)))
H = sp.cancel(W1-W2)

# Extract degree at infinity using numerator/denominator degrees.
num, den = sp.together(H).as_numer_denom()
lead_degree = sp.Poly(num, R).degree() - sp.Poly(den, R).degree()
assert lead_degree == 3

# Leading coefficient reduced by rho^3=-1 is 1.
lc_num = sp.Poly(num, R).LC()
lc_den = sp.Poly(den, R).LC()
lead = sp.cancel(lc_num/lc_den)
lead_num, lead_den = sp.together(lead-1).as_numer_denom()
rem = sp.rem(sp.Poly(sp.expand(lead_num), rho), sp.Poly(rho**3+1, rho)).as_expr()
assert sp.factor(rem) == 0

print("PASS: native-product infinity branch forces cubic graph-voltage pole")
