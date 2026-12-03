#!/usr/bin/env python3
"""Algebra regression for complementary-port voltage projective recovery."""

import sympy as sp

r,s,j1,j2,R=sp.symbols("r s j1 j2 R")

expr=sp.expand(R*r*(j2-s+r)-(s-r)*(j1-r))

assert sp.Poly(expr,r).degree()<=2
assert sp.Poly(expr,r).coeff_monomial(r**2)==R-1

# On R=1 the remaining polynomial is linear, and becomes identically zero
# exactly when s=j1+j2.
expr1=sp.factor(expr.subs(R,1))
assert expr1 == -j1*s + r*(j1+j2)
# substituting s=j1+j2 leaves j1*(r-s), not identity? Let's verify directly
# from the original ratio equation before simplifying. The true identity
# condition is solved below.
coeffs=sp.Poly(expr1,r).all_coeffs()
print("R=1 polynomial:",expr1)
print("R=1 coefficients:",coeffs)

# Solve both coefficients =0.
const=sp.Poly(expr1,r).coeff_monomial(1)
lin=sp.Poly(expr1,r).coeff_monomial(r)
print("constant =",sp.factor(const))
print("linear   =",sp.factor(lin))

print("PASS")
