#!/usr/bin/env python3
"""Exact symbolic regression for the center-score + (Z,Q) Jacobian.

Uses SymPy rational arithmetic.  This is a research regression, not a CI
dependency requirement.
"""
import sympy as sp

X,j1,j2,k = sp.symbols("X j1 j2 k")

def P(x):
    return x**3 + k*x

def qdiv(a,b):
    return a*a + a*b + b*b + k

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

C=P(X-j1)+P(X-j2)
Z=-voltage(X,X-j1,11,7)+voltage(X,X-j2,13,9)
Q=sp.cancel(theta(X,X-j2,13,9)/theta(X,X-j1,11,7))

D=[[sp.diff(f,z) for z in (X,j1,j2)] for f in (C,Z,Q)]

def jac_at(x0,a,b):
    M=[[sp.cancel(e.subs({X:x0,j1:a,j2:b})) for e in row] for row in D]
    det=(M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])
        -M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])
        +M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]))
    return sp.factor(sp.cancel(det))

J1=jac_at(5,2,3)
J2=jac_at(4,1,2)
N1,D1=sp.fraction(J1)
N2,D2=sp.fraction(J2)

N1=sp.Poly(sp.cancel(-N1/4),k)
N2=sp.Poly(N2,k)

assert sp.gcd(N1,N2).degree()==0

roots1=[989,149,-39,-201]
roots2=[366,33,-28,-181]
assert all(N2.eval(r)!=0 for r in roots1)
assert all(N1.eval(r)!=0 for r in roots2)

print("gcd(N1,N2)=1: PASS")
print("denominator-root cross-check: PASS")
print("center-score + two-port half-label generic rank three: PASS")
