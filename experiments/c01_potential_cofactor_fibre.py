#!/usr/bin/env python3
"""Symbolic regression for fixed potential point + cofactor slope fibre."""

import sympy as sp

a,k,Tau,kappa,z = sp.symbols("a k Tau kappa z")
X,Y = sp.symbols("X Y")

eq1 = (
    (1+a**2)*X
    - 2*a*k*Y
    + k**2
    - 2*Tau*z
    + (a**2+1)*z**2
)
eq2 = (
    3*a*(1-a)*X
    + 6*a*k*Y
    - 3*k**2
    + (a**3-1)*z**2
    + 4*kappa*(a-1)*z
)

sol = sp.solve([eq1,eq2],[X,Y], dict=True)[0]
Xs = sp.factor(sol[X])
Ys = sp.factor(sol[Y])

P = sp.factor(
    sp.together(Ys**2-Xs) *
    (6*k*a*(a+1))**2
)
P = sp.Poly(sp.expand(P), z)

assert sp.factor(P.coeff_monomial(1)) == 9*k**4*(a+1)**2
assert P.degree() <= 4

lead = sp.factor(P.coeff_monomial(z**4))
expected = (a-1)**2*(a**2+1)**2*(a**2+4*a+1)**2
assert sp.factor(lead-expected) == 0

# k=0 resonance audit.
C = 2*Tau/(1+a**2)
expr = sp.factor((a**2+4*a+1)*z - 3*a*C + 4*kappa)
# Under a^2+4a+1=0, 1+a^2=-4a, the constant condition is Tau=-8kappa/3.
res = sp.rem(
    sp.together(-3*a*C+4*kappa).as_numer_denom()[0],
    a**2+4*a+1,
    a,
)
# Direct substitution via a^2=-4a-1.
res2 = sp.factor(
    (-3*a*(2*Tau) + 4*kappa*(1+a**2)).subs(a**2,-4*a-1)
)
assert sp.factor(res2 + 2*a*(3*Tau+8*kappa)) == 0

print("generic_consistency_constant_term=PASS")
print("quartic_leading_factor=PASS")
print("k_zero_resonance=PASS")
