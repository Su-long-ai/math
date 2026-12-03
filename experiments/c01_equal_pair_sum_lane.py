#!/usr/bin/env python3
"""Exact symbolic check for the equal-pair-sum fixed-level factorization."""

import sympy as sp

X,Z,s,k=sp.symbols("X Z s k")

def P(t):
    return t**3+k*t

H_X=sp.expand(P(X)+P(s-X))
H_Z=sp.expand(P(Z)+P(s-Z))

diff=sp.factor(H_X-H_Z)
assert sp.simplify(diff-3*s*(X-Z)*(X+Z-s)) == 0

u,v=sp.symbols("u v")
solX=sp.simplify((s+u+v)/2)
solZ=sp.simplify((s-u+v)/2)

assert sp.simplify(solX-solZ-u)==0
assert sp.simplify(solX+solZ-s-v)==0

print("PASS")
print("factorization =",diff)
