#!/usr/bin/env python3
"""Algebra regression for complementary-port voltage projective recovery."""

import sympy as sp

r,s,j1,j2,R=sp.symbols("r s j1 j2 R")

expr=sp.expand(R*r*(j2-s+r)-(s-r)*(j1-r))

assert sp.Poly(expr,r).degree()<=2
assert sp.Poly(expr,r).coeff_monomial(r**2)==R-1

# On R=1 the remaining polynomial is linear:
#   -j1*s + r*(j1+j2).
# On the live j1 != 0 chart it is identically zero iff
#   s=0 and j1+j2=0.
expr1=sp.factor(expr.subs(R,1))
assert expr1 == -j1*s + r*(j1+j2)

const=sp.Poly(expr1,r).coeff_monomial(1)
lin=sp.Poly(expr1,r).coeff_monomial(r)
assert const == -j1*s
assert lin == j1+j2
assert sp.simplify(expr1.subs({s:0,j2:-j1})) == 0

print("R=1 polynomial:",expr1)
print("degenerate_lane: s=0, j1+j2=0")
print("PASS")
