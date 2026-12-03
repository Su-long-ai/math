#!/usr/bin/env python3
"""Symbolic regression for checkpoints/c02-pade-pencil-bounded-pair-code.md."""

import sympy as sp

x, c, h, eps = sp.symbols("x c h eps", nonzero=True)
s, r, d = sp.symbols("s r d")

U0 = x**2 + c*x - eps/h
V0 = x**2 + (c+h)*x + c*h - eps/h

# Normalized Bezout identity: x V0 - (x+h) U0 = eps.
assert sp.expand(x*V0 - (x+h)*U0 - eps) == 0

Us = sp.expand(U0 + s*x)
Ur = sp.expand(U0 + r*x)
Vr = sp.expand(V0 + r*(x+h))

Rpp = sp.factor(sp.resultant(Us, Ur, x))
expected_Rpp = -eps*(s-r)**2/h
assert sp.factor(Rpp - expected_Rpp) == 0

Rpm = sp.factor(sp.resultant(Us, Vr, x))
Rpm_d = sp.expand(Rpm.subs(r, s+d))
poly = sp.Poly(Rpm_d, s)

assert poly.degree() == 2
assert sp.factor(poly.coeff_monomial(s**2) + d*h) == 0

expected_linear = -2*c*d*h - d**2*h + d*h**2
assert sp.factor(poly.coeff_monomial(s) - expected_linear) == 0

expected_constant = (
    -c**2*d*h**2
    - c*d**2*h**2
    + c*d*h**3
    - d**2*eps
    + d**2*h**3
    - 2*d*eps*h
    - eps*h**2
) / h
assert sp.factor(poly.coeff_monomial(1) - expected_constant) == 0

print("PASS")
print("Res(U_s,U_r) =", Rpp)
print("Res(U_s,V_{s+d}) =", sp.factor(Rpm_d))
print("quadratic leading coefficient =", poly.coeff_monomial(s**2))
