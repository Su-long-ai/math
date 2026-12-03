#!/usr/bin/env python3
"""Symbolic checks for the C01 mixed pair-potential character kernel."""

import sympy as sp

s,t,u,C,D=sp.symbols("s t u C D")

F=s*t**3-s**3*t+2*D*s-2*C*t
Fu=u*t**3-u**3*t+2*D*u-2*C*t

assert sp.factor(F.subs(D,C)) == -(s-t)*(-2*C+s**2*t+s*t**2)
assert sp.factor(F.subs(D,-C)) == -(s+t)*(2*C+s**2*t-s*t**2)
assert sp.factor(F.subs(C,0)) == -s*(s**2*t-t**3-2*D)
assert sp.factor(F.subs(D,0)) == -t*(s**3-s*t**2+2*C)

res=sp.factor(sp.resultant(F,Fu,t))
expected=-2*D*(s-u)**3*(-2*C+s**2*u+s*u**2)**3
assert sp.expand(res-expected)==0

disc=sp.factor(sp.discriminant(F,t))
expected_disc=4*s*(8*C**3+12*C**2*s**3+6*C*s**6-27*D**2*s**3+s**9)
assert sp.expand(disc-expected_disc)==0

print("PASS")
print("row_resultant =", res)
print("row_discriminant =", disc)
