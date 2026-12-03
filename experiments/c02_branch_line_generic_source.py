#!/usr/bin/env python3
"""Exact witness: fixed-source branch-line critical cylinders are nongeneric."""

import sympy as sp

A,q=sp.symbols("A q")
x=sp.Integer(5)
y=sp.Integer(3)
k=sp.Integer(0)
j=x-y

def P(u):
    return u**3+k*u

def Q(a,b):
    return a*a+a*b+b*b+k

zeta=sp.cancel((P(x)-P(y)-P(A)+P(A-q))*q/(j-q))
lam=Q(A,A-q)/Q(x,y)-q/j
mu=Q(A-q,y)/Q(A,x)-(A-q-y)/(A-x)
theta=sp.cancel(lam/mu)

Jnum=sp.factor(
    sp.together(
        sp.diff(zeta,A)*sp.diff(theta,q)
        -
        sp.diff(zeta,q)*sp.diff(theta,A)
    ).as_numer_denom()[0]
)

factors=sp.factor_list(Jnum)[1]
assert len(factors)==1
H,e=factors[0]
assert e==1
assert sp.Poly(H,A,q).total_degree()==11

R=sp.cancel(-sp.diff(theta,q)/sp.diff(zeta,q))
RN,RD=map(sp.factor,sp.fraction(R))

T=sp.expand(
    sp.diff(H,q)*(sp.diff(RN,A)*RD-RN*sp.diff(RD,A))
    -
    sp.diff(H,A)*(sp.diff(RN,q)*RD-RN*sp.diff(RD,q))
)

g=sp.gcd(
    sp.Poly(H,A,q,domain=sp.QQ),
    sp.Poly(T,A,q,domain=sp.QQ)
)
assert g.total_degree()==0

# Reciprocal projective slope chart.
R2=sp.cancel(-sp.diff(zeta,q)/sp.diff(theta,q))
R2N,R2D=map(sp.factor,sp.fraction(R2))
T2=sp.expand(
    sp.diff(H,q)*(sp.diff(R2N,A)*R2D-R2N*sp.diff(R2D,A))
    -
    sp.diff(H,A)*(sp.diff(R2N,q)*R2D-R2N*sp.diff(R2D,q))
)
g2=sp.gcd(
    sp.Poly(H,A,q,domain=sp.QQ),
    sp.Poly(T2,A,q,domain=sp.QQ)
)
assert g2.total_degree()==0

print("PASS: degree-11 ramification residual has no constant projective slope component")
