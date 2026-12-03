#!/usr/bin/env python3
"""Exact regression for complementary-gap record reconstruction."""

import sympy as sp

Z,tau,r1,r2,k,h=sp.symbols("Z tau r1 r2 k h")
W=tau-Z
X=Z+r1
Y=W+r2
P=lambda u:u**3+k*u

expr=sp.expand(P(X)+P(Y)-P(Z)-P(W))
s=r1+r2
target=(
    3*s*Z**2
    +3*(s*(r1-r2)-2*r2*tau)*Z
    +r1**3+r2**3
    +3*r2*tau**2
    +3*r2**2*tau
    +k*s
)
assert sp.expand(expr-target)==0

diag=sp.factor(expr.subs(r2,-r1))
assert sp.expand(diag-3*r1*tau*(2*Z+r1-tau))==0

sigma=tau
assert sp.expand(
    sigma*(X-Z)*(X+Z-sigma)
    - (diag/3)
)==0

print("PASS: complementary-gap exact-level reconstruction verified")
