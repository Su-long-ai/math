#!/usr/bin/env python3
"""C03 checkpoint 108: symbolic factorization / Bezout sanity checks."""

import sympy as sp

X,Y,k,C = sp.symbols("X Y k C")
F = X**3 + Y**3 + k*(X+Y) - C

# Exceptional row factors exactly.
assert sp.expand(F.subs(C,0) - (X+Y)*(X**2-X*Y+Y**2+k)) == 0

# Generic line substitution: coefficients reproduce the C02 classification.
r,A,B,u,v = sp.symbols("r A B u v")
Fr = sp.Poly(sp.expand(F.subs({X:A+r*u, Y:B+r*v})), r)

c3 = sp.expand(Fr.coeff_monomial(r**3))
c2 = sp.expand(Fr.coeff_monomial(r**2))
assert c3 == u**3 + v**3
assert c2 == 3*A*u**2 + 3*B*v**2

# Under v=-u, the quadratic coefficient is 3*u^2*(A+B).
assert sp.expand(c2.subs(v,-u) - 3*u**2*(A+B)) == 0

print("C03 conic-on-pair-score-row symbolic regression: PASS")
print("exceptional factorization:", sp.factor(F.subs(C,0)))
print("Bezout noncommon conic bound = 3*2 = 6")
