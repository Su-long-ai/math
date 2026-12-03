#!/usr/bin/env python3
"""Symbolic regression for physical single-character paired-B09 quotient holonomy."""
import sympy as sp

z,w,x1,y1,x2,y2,kappa,C = sp.symbols(
    "z w x1 y1 x2 y2 kappa C"
)

def P(a):
    return a**3+kappa*a

def Q(a,b):
    return a**2+a*b+b**2+kappa

def N(x,y):
    return sp.expand((z-x)*Q(w,y)-(w-y)*Q(z,x))

def Dz(x):
    return sp.expand(P(z)-P(x))

q=z-w
Qd=Q(z,w)
j1=x1-y1
j2=x2-y2
r1=Q(x1,y1)/j1
r2=Q(x2,y2)/j2

H=sp.together(
    ((Qd-r2*q)*N(x1,y1)*Dz(x2)
    -C*(Qd-r1*q)*N(x2,y2)*Dz(x1))*j1*j2
)
H=sp.Poly(sp.expand(H),w)

cw4=sp.factor(H.coeff_monomial(w**4))
expected=sp.factor(
    -(x1-y1)*(x1-z)*(x2-y2)*(x2-z)
    *(C*Q(z,x1)-Q(z,x2))
)
assert sp.factor(cw4-expected)==0

x,yA,yB=sp.symbols("x yA yB")
Hs=sp.factor(H.as_expr().subs({
    C:1,x1:x,x2:x,y1:yA,y2:yB
}))
factor=(x-z)*(yA-yB)*Q(z,x)
R=sp.factor(Hs/factor)
coeff=sp.factor(sp.Poly(sp.expand(R),w,z).coeff_monomial(z**4))
assert coeff == -(x-yA)*(x-yB)

print("single_character_top_coefficient=PASS")
print("single_character_distinct_source_nonconstant=PASS")
