#!/usr/bin/env python3
"""Regression for the exact Sigma=0 cubic-level factorization used by C01."""
import sympy as sp

x,y,s,kappa = sp.symbols("x y s kappa")
z = s-y
w = -x-s

P = lambda q: q**3+kappa*q
D = sp.expand(P(x)-P(y)-P(z)+P(w))
target = -s*(2*kappa+2*s**2+3*s*x-3*s*y+3*x**2+3*y**2)

assert sp.expand(D-target) == 0
assert sp.Poly(target,y).degree() == 2
assert sp.factor(sp.Poly(target,y).LC()+3*s) == 0
print("PASS", sp.factor(D))
