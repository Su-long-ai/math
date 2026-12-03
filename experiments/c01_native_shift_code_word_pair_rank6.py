#!/usr/bin/env python3
"""Exact symbolic regression for C01 6-to-6 center-pair transversality.

Checks the physical multiplicative output through dlog(Q), not dQ.
Each witness pair remains on one common exact level for every kappa.
"""

import sympy as sp

X,j1,j2,X2,k = sp.symbols("X j1 j2 X2 k")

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

D = P(X)+P(X2)-P(X-j1)-P(X-j2)
C = P(X-j1)+P(X-j2)
Z = -voltage(X,X-j1,11,7)+voltage(X,X-j2,13,9)
Q = sp.cancel(theta(X,X-j2,13,9)/theta(X,X-j1,11,7))

h = X-(X-j1)-(X-j2)+X2
Sigma = X+(X-j1)+(X-j2)+X2
Tau = X**2+(X-j1)**2+(X-j2)**2+X2**2
Psi = sp.cancel((h**4+4*k*h**2-4*D*h)/3)

base=(X,j1,j2)

JF = sp.Matrix([
    [sp.diff(C,v) for v in base],
    [sp.diff(Z,v) for v in base],
    [sp.cancel(sp.diff(Q,v)/Q) for v in base],
])

Kvec=sp.Matrix([-Psi,Sigma,Tau])
Kbase=Kvec.jacobian(base)
KX2=Kvec.diff(X2)
Dbase=sp.Matrix([sp.diff(D,v) for v in base])
DX2=sp.diff(D,X2)
JK = Kbase-KX2*(Dbase.T/DX2)

def dphi_at(t):
    sub={X:t[0],X-j1 if False else j1: X}  # never executed

def matrices_at(t):
    x0,y10,y20,x20=t
    sub={X:x0,j1:x0-y10,j2:x0-y20,X2:x20}
    A=sp.simplify(JF.subs(sub))
    B=sp.simplify(JK.subs(sub))
    return A,B

def detdiff(t1,t2):
    A1,B1=matrices_at(t1)
    A2,B2=matrices_at(t2)
    M1=sp.cancel(B1*A1.inv())
    M2=sp.cancel(B2*A2.inv())
    return sp.cancel((M1-M2).det())

witnesses=[
    ((1,2,4,5),(3,4,5,6)),
    ((1,2,4,9),(8,5,9,10)),
    ((1,2,7,4),(2,5,8,7)),
]

# Same-level polynomial identity in k for each pair.
for a,b in witnesses:
    Da=sp.expand(D.subs({X:a[0],j1:a[0]-a[1],j2:a[0]-a[2],X2:a[3]}))
    Db=sp.expand(D.subs({X:b[0],j1:b[0]-b[1],j2:b[0]-b[2],X2:b[3]}))
    assert sp.expand(Da-Db)==0

bad=[]
for a,b in witnesses:
    det=detdiff(a,b)
    num,den=sp.fraction(det)
    num=sp.Poly(num,k)
    den=sp.Poly(den,k)
    assert not num.is_zero
    assert not den.is_zero
    bad.append(sp.Poly(num.as_expr()*den.as_expr(),k))

g=bad[0]
for b in bad[1:]:
    g=sp.gcd(g,b)
assert g.degree()==0

# Concrete live algebraic witness at k=1 for the first pair.
val=sp.cancel(detdiff(*witnesses[0]).subs(k,1))
assert val != 0

print("all witness pairs remain same-level for symbolic kappa: PASS")
print("three bad-polynomial gcd is constant: PASS")
print("dlog(Q) pair transversality witness: PASS")
print("witness-A determinant at kappa=1 =", val)
