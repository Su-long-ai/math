#!/usr/bin/env python3
"""Exact symbolic regression for C04 checkpoint 51.

Checks:
1. fixed-gap cubic score is quadratic in the boundary root;
2. on q=j, the physical quotient phase simplifies to
       theta = -(P(a)-P(x))/G.
"""

import sympy as sp

a, x, j, kappa = sp.symbols("a x j kappa")
y = x - j
v = a - j

P = lambda u: u**3 + kappa*u
R = lambda u, w: u**2 + u*w + w**2 + kappa

G = sp.expand(P(x) - P(y))
expected_G = sp.expand(j*(3*x**2 - 3*j*x + j**2 + kappa))
assert sp.expand(G - expected_G) == 0
assert sp.Poly(G, x).degree() == 2

num = sp.expand(
    (P(a)-P(x)) *
    (j**2*R(a, v) - G*j)
)
den = sp.expand(
    j*G *
    ((a-x)*R(v, y) - (v-y)*R(a, x))
)

identity = sp.factor(num*G + den*(P(a)-P(x)))
assert identity == 0

print("PASS: equal-gap score degree and quotient-phase cancellation")
