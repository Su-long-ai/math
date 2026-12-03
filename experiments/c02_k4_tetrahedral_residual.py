#!/usr/bin/env python3
"""Symbolic regression for C02 k=4 tetrahedral residual classification."""

import sympy as sp

x, y, a = sp.symbols("x y a")
w = sp.symbols("w")

F = lambda z: (z**3 + 2) / (3*z)

# Universal self-fibre factorization.
num = sp.together(F(y) - F(x)).as_numer_denom()[0]
expected = -(x-y) * (x**2*y + x*y**2 - 2)
assert sp.expand(num - expected) == 0

# Nontrivial tetrahedral lift sigma.
sigma = (x + 2) / (x - 1)
lhs_sigma = sp.factor(F(sigma))
rhs_sigma = sp.factor((F(x) + 2) / (F(x) - 1))
assert sp.factor(lhs_sigma - rhs_sigma) == 0

# rho lift, reduced under w^2+w+1=0 and w^3=1.
rho_diff = sp.together(F(w*x) - w**2 * F(x))
rho_num = sp.Poly(sp.together(rho_diff).as_numer_denom()[0], w)
rho_rem = sp.rem(rho_num, sp.Poly(w**2 + w + 1, w)).as_expr()
assert sp.expand(rho_rem) == 0

# Residual projection discriminant.
# D: x*y^2 + x^2*y - 2 = 0, quadratic in y.
disc = sp.expand(x**4 + 8*x)
assert disc == x * (x**3 + 8)

# Physical normalized quartic branch polynomial.
q_phys = x * (x**3 + 4*a*x - 4)

# If x^3=-8 and q_phys/x=0 then a*x=3.
common_reduction = sp.expand((x**3 + 4*a*x - 4).subs(x**3, -8))
assert common_reduction == 4*a*x - 12

print("PASS: k=4 tetrahedral residual symbolic identities verified")
