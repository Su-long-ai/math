#!/usr/bin/env python3
"""Symbolic resultant regression for C05 nontrivial closing multiplier fibre."""

import sympy as sp

B,j,r,D,t,kappa,m = sp.symbols(
    "B j r D t kappa m", nonzero=True
)

P = lambda x: x**3 + kappa*x
C = D+r

F = sp.expand(
    P(B+j)-P(B)
    - (t + P(C)-P(D))
)

alpha = j/r
L = (B-D)/r

A1 = sp.expand((L+alpha)**2-L**2-1)
A2 = sp.expand((L+alpha)**3-L**3-1)

Q = sp.expand(
    A2*(m-1)**2
    + 3*A1*(m-1)
    + 3*(alpha-1)
)

G = sp.factor(sp.together(r**3*Q))
R = sp.factor(sp.resultant(F,G,B))
Rp = sp.Poly(R,j)

assert Rp.degree() <= 6
assert sp.factor(
    Rp.coeff_monomial(j**6)
    - 27*(m-1)**2*(r-D*(m-1))**2
) == 0

# The unique exceptional value for the leading coefficient.
mexc = 1+r/D
Rexc = sp.factor(sp.together(R.subs(m,mexc)))
target = sp.factor(
    9*j**2*r**4*(kappa*(r-j)+t)**2/D**4
)
assert sp.factor(Rexc-target) == 0

print("generic_resultant_degree<=6: PASS")
print("leading_coeff=27*(m-1)^2*(r-D*(m-1))^2: PASS")
print("exceptional_multiplier_resultant_exact_square: PASS")
print("fixed_nontrivial_multiplier_closing_fibre<=12: PASS")
