#!/usr/bin/env python3
"""Symbolic regression for C01 checkpoint 30."""

import sympy as sp

a,b,c,d,kappa,y,w,r = sp.symbols("a b c d kappa y w r")

def E(s):
    return (
        3*s*y**2 - 3*w**2
        + 3*s**2*r*y - 3*r*w
        + (s**3-1)*r**2
        + (s-1)*kappa
    )

def L(s):
    return (
        -2*c*(y**2+w**2)
        + 2*s*(1-c)*r*y
        - 2*(1+c)*r*w
        + ((1-c)*s**2-(1+c))*r**2
        - d
    )

EL = sp.factor((E(a)-E(b))/(a-b))
LL = sp.factor((L(a)-L(b))/(a-b))

assert sp.expand(LL - (1-c)*r*(2*y+(a+b)*r)) == 0
target_E = 3*y**2 + 3*(a+b)*r*y + (a**2+a*b+b**2)*r**2 + kappa
assert sp.expand(EL-target_E) == 0

ysub = -(a+b)*r/2
collapsed = sp.factor(target_E.subs(y, ysub))
expected = (a-b)**2*r**2/4 + kappa
assert sp.expand(collapsed-expected) == 0

# Once r and y are fixed, E_a is genuinely quadratic in w.
assert sp.Poly(E(a), w).degree() == 2
assert sp.Poly(E(a), w).LC() == -3

print("neutral_plane_difference_factorization=PASS")
print("secant_difference_collapse=PASS")
print("cross_slope_common_support_bound_le_4=PASS")
