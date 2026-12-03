#!/usr/bin/env python3
"""Algebra regression for C05 two-opposite-transition first-phase normal form."""

import sympy as sp

g,h,j0,j1,k0,k1 = sp.symbols("g h j0 j1 k0 k1", nonzero=True)

delta = g-h
r0 = g/j0**2
r1 = g/j1**2
s0 = h/k0**2
s1 = h/k1**2

lam_plus = sp.cancel((j0/k0)*(1-delta/g) - k0/j0)
lam_minus = sp.cancel((k1/j1)*(1+delta/h) - j1/k1)

assert sp.factor(lam_plus - (k0/j0)*(s0-r0)/r0) == 0
assert sp.factor(lam_minus - (j1/k1)*(r1-s1)/s1) == 0

rhs = sp.cancel((j1/(j0*r0))*(k0/(k1*s1))*(s0-r0)*(r1-s1))
assert sp.factor(sp.cancel(lam_plus*lam_minus)-rhs) == 0

print("lambda_plus_vertex_difference=PASS")
print("lambda_minus_vertex_difference=PASS")
print("two_axis_product_separable=PASS")
