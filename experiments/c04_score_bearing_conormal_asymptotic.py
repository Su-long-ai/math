#!/usr/bin/env python3
"""Symbolic leading-degree regression for C04 checkpoint 96."""

import sympy as sp

j, X, z, w, kappa = sp.symbols("j X z w kappa")
P = lambda u: u**3 + kappa*u
Q = lambda a,b: a*a + a*b + b*b + kappa

y = X-j
r = z-w
G = P(X)-P(y)
D = P(z)-P(w)

Z = sp.cancel((G-D)*r/(j-r))
lam = sp.cancel(Q(z,w)/Q(X,y) - r/j)
mu = sp.cancel(Q(w,y)/Q(z,X) - (w-y)/(z-X))
theta = sp.cancel(lam/mu)

def degree_at_infinity(expr):
    num, den = sp.fraction(sp.cancel(expr))
    pn = sp.Poly(num, j)
    pd = sp.Poly(den, j)
    return pn.degree()-pd.degree(), sp.factor(pn.LC()/pd.LC())

assert degree_at_infinity(Z) == (2, r)
assert degree_at_infinity(sp.diff(Z,j)) == (1, 2*r)

deg_theta, lc_theta = degree_at_infinity(theta)
deg_dtheta, lc_dtheta = degree_at_infinity(sp.diff(theta,j))
assert deg_theta == -3
assert deg_dtheta == -4

dscore = sp.expand(sp.diff(P(X-j),j))
assert sp.Poly(dscore,j).degree() == 2
assert sp.Poly(dscore,j).LC() == -3

print("PASS: score derivative dominates one-port voltage/phase derivatives at large gap")
