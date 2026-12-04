#!/usr/bin/env python3
"""
Exact guardrail for a universal center factor in the fixed-outer Jacobian.

At kappa=1 compute the denominator-cleared Jacobian numerator
F_b(X,j1,j2) for two different fixed target-chord pairs using the same
polynomial derivative-row construction as the rank-drop checkpoint.

The two degree-28 polynomials have gcd 1.  Hence at kappa=1 there is no
nonconstant center polynomial dividing every outer specialization.
"""

import sympy as sp

X,j1,j2=sp.symbols("X j1 j2")
k=sp.Integer(1)

def P(x):
    return x**3+k*x

def qdiv(a,b):
    return a*a+a*b+b*b+k

def theta(x,y,z,w):
    j=x-y
    r=z-w
    lam=qdiv(z,w)/qdiv(x,y)-r/j
    mu=qdiv(w,y)/qdiv(z,x)-(w-y)/(z-x)
    return sp.cancel(lam/mu)

def voltage(x,y,z,w):
    j=x-y
    r=z-w
    return sp.cancel((P(x)-P(y)-P(z)+P(w))*r/(j-r))

C=sp.expand(P(X-j1)+P(X-j2))
gradC=[sp.diff(C,z) for z in (X,j1,j2)]

def frac_cancel(expr):
    n,d=sp.fraction(sp.cancel(expr))
    return sp.expand(n),sp.expand(d)

def cleared_F(d1,d2):
    A,V=d1
    B,W=d2

    Z=sp.cancel(
        -voltage(X,X-j1,A,V)
        +voltage(X,X-j2,B,W)
    )
    Q=sp.cancel(
        theta(X,X-j2,B,W)
        /theta(X,X-j1,A,V)
    )

    Zn,Zd=frac_cancel(Z)
    Qn,Qd=frac_cancel(Q)

    RZ=[
        sp.expand(Zd*sp.diff(Zn,z)-Zn*sp.diff(Zd,z))
        for z in (X,j1,j2)
    ]
    RQ=[
        sp.expand(Qd*sp.diff(Qn,z)-Qn*sp.diff(Qd,z))
        for z in (X,j1,j2)
    ]

    F=sp.expand(
        gradC[0]*(RZ[1]*RQ[2]-RZ[2]*RQ[1])
        -gradC[1]*(RZ[0]*RQ[2]-RZ[2]*RQ[0])
        +gradC[2]*(RZ[0]*RQ[1]-RZ[1]*RQ[0])
    )
    return sp.Poly(F,X,j1,j2,domain=sp.QQ)

F1=cleared_F((11,7),(13,9))
F2=cleared_F((10,6),(15,8))

assert F1.total_degree()==28
assert F2.total_degree()==28
assert len(F1.terms())==2619
assert len(F2.terms())==2630

g=sp.gcd(F1,F2)
assert g.total_degree()==0

print("F1 degree/terms =",F1.total_degree(),len(F1.terms()))
print("F2 degree/terms =",F2.total_degree(),len(F2.terms()))
print("gcd =",g.as_expr())
print("PASS: no universal nonconstant center factor at kappa=1")
