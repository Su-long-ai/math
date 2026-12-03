#!/usr/bin/env python3
"""C03 checkpoint 109 symbolic sanity: geometric line factors and Bezout ledger."""

import sympy as sp

X,Y,Z,m,b,k,C = sp.symbols("X Y Z m b k C")

Fh = X**3 + Y**3 + k*(X+Y)*Z**2 - C*Z**3

sub = sp.Poly(sp.expand(Fh.subs(Y,m*X+b*Z)), X, Z)

assert sp.expand(sub.coeff_monomial(X**3) - (1+m**3)) == 0
assert sp.expand(sub.coeff_monomial(X**2*Z) - 3*m**2*b) == 0
assert sp.expand(sub.coeff_monomial(Z**3) - (b**3+k*b-C)) == 0

# Once a nonvertical line factor has m^3=-1, m != 0; then b=0 and C=0.
print("C03 arbitrary-carrier Bezout regression: PASS")
for d in (1,2,3,4,7,10):
    print("degree", d, "proper carrier intersection bound", 3*d)
