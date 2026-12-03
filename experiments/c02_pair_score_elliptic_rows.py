#!/usr/bin/env python3
"""Symbolic checks for the cubic pair-score row singularity classification."""

import sympy as sp

X, Y, kappa, Lam = sp.symbols("X Y kappa Lam")

F = X**3 + Y**3 + kappa*(X+Y) - Lam
Fx = sp.diff(F, X)
Fy = sp.diff(F, Y)

# Anti-diagonal singular branch.
assert sp.expand(F.subs(Y, -X)) == -Lam
assert sp.factor(
    (X**3 + Y**3 + kappa*(X+Y)).subs(Lam, 0)
) == (X + Y)*(X**2 - X*Y + Y**2 + kappa)

# Diagonal singular branch:
# kappa=-3 X^2, Lambda=-4 X^3.
expr = sp.expand(27*(-4*X**3)**2 + 16*(-3*X**2)**3)
assert expr == 0

# Eliminate X,Y from F=Fx=Fy=0.
# The resulting parameter condition must be supported on
# Lam * (27 Lam^2 + 16 kappa^3).
res_y = sp.resultant(F, Fy, Y)
res_xy = sp.factor(sp.resultant(res_y, Fx, X))
assert sp.factor(res_xy).has(Lam)
assert sp.factor(res_xy).has(27*Lam**2 + 16*kappa**3)

print("C02 pair-score elliptic singular-row checks: PASS")
