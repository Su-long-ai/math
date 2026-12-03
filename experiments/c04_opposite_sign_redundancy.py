#!/usr/bin/env python3
"""Exact symbolic regression for C04 checkpoint 60."""

import sympy as sp

B,C,L,M = sp.symbols("B C L M")

def A1(B,L):
    return 2*(B+1)*L + (B+1)**2 - 1

def A2(B,L):
    return 3*(B+1)*L**2 + 3*(B+1)**2*L + (B+1)**3 - 1

A1b=A1(B,L); A2b=A2(B,L)
A1c=A1(C,M); A2c=A2(C,M)

# Opposite-sign scale s=-B/C, scalar lambda=-1.
eq1 = sp.factor(A1c*B**2 - (2*B-A1b)*C**2)
Msol = sp.factor(sp.solve(sp.Eq(eq1,0),M)[0])

eq2 = sp.factor(
    -A2c*B**3 + 3*A1c*B**2*C - 3*B*C**3 + A2b*C**3
)
red = sp.factor(sp.together(eq2.subs(M,Msol)))
num, den = sp.fraction(red)

assert sp.factor(num) == 3*C**2*L*(B+1)*(B-C)*(B*C+B+C*L)

# Identity component.
assert sp.factor(Msol.subs(C,B) - (-B-L)) == 0

# Effective invariants off B=C, set K=1.
ce = sp.factor((C-B)/(B*C))
ue = sp.factor(A1b*C/(B*(C-B)))
ve = sp.factor(A2b*C**2/(B*(C-B)**2))

# Component I.
ci=sp.factor(ce.subs(L,0))
ui=sp.factor(ue.subs(L,0))
Ji=sp.factor(sp.Matrix([ci,ui]).jacobian([B,C]).det())
assert Ji == -2/(B*C*(B-C))

# Component III.
L3=sp.factor(-B*(C+1)/C)
c3=sp.factor(ce.subs(L,L3))
u3=sp.factor(ue.subs(L,L3))
v3=sp.factor(ve.subs(L,L3))
J=sp.Matrix([c3,u3,v3]).jacobian([B,C])
mins=[
    sp.factor(J[[0,1],:].det()),
    sp.factor(J[[0,2],:].det()),
    sp.factor(J[[1,2],:].det()),
]
for m in mins:
    num_m,_=sp.fraction(sp.together(m))
    assert sp.rem(sp.Poly(num_m,C), sp.Poly(B*C+B+C,C)).as_expr() == 0

Ccrit=-B/(B+1)
ccrit=sp.factor(c3.subs(C,Ccrit))
assert ccrit == (B+2)/B
assert sp.factor(sp.diff(ccrit,B)) == -2/B**2

print("PASS: opposite-sign redundancy classification and identity family")
