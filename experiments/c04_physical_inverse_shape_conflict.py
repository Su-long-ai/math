#!/usr/bin/env python3
"""Exact symbolic regression for C04 checkpoint 61."""

import sympy as sp

lam=sp.symbols("lam")
C,u,v,r,kappa=sp.symbols("C u v r kappa")

P=lambda x: x**3+kappa*x

D=C-r
A=C+u
B=C+v

E=C+lam*r
A2=C-lam*v
B2=C-lam*u

t1=sp.expand(P(A)-P(B)-P(C)+P(D))
t2=sp.expand(P(A2)-P(B2)-P(E)+P(C))

h=sp.expand(u-v-r)
S2=sp.expand(r**2+u**2-v**2)
H3=sp.expand(u**3-v**3-r**3)

Q=sp.expand(
    H3*lam**2
    -(3*C*S2+H3)*lam
    +(3*C**2+kappa)*h+3*C*S2+H3
)

assert sp.factor(t1+t2-(lam+1)*Q)==0

# lambda=-1 is exact physical reversal.
assert sp.factor(E.subs(lam,-1)-D)==0
assert sp.factor(A2.subs(lam,-1)-B)==0
assert sp.factor(B2.subs(lam,-1)-A)==0

# Exceptional-shape elimination.
x,y=sp.symbols("x y")
f2=x**2-y**2+1
f3=x**3-y**3-1
res=sp.factor(sp.resultant(f2,f3,y))
assert res == x**2*(3*x**2+2*x+3)

G=sp.groebner([f2,f3,3*x**2+2*x+3],y,x,order="lex")
assert sp.expand(list(G.polys)[0].as_expr() - (x + 2*y - 1)) == 0
assert sp.expand(list(G.polys)[1].as_expr() - (3*x**2 + 2*x + 3)) == 0

print("PASS: physical inverse-shape exact-level factorization and exception menu")
