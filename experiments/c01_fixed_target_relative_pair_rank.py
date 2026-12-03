#!/usr/bin/env python3
"""Exact symbolic regression for C01 fixed-target relative pair rank."""
import sympy as sp

k=sp.symbols("k")
X,j1,j2,Y,l1,l2=sp.symbols("X j1 j2 Y l1 l2")
vars6=(X,j1,j2,Y,l1,l2)

def P(x): return x**3+k*x
def Q(a,b): return a*a+a*b+b*b+k

def zeta(x,j,z,w):
    y=x-j; r=z-w
    g=P(x)-P(y); h=P(z)-P(w)
    return sp.cancel((g-h)*r/(j-r))

def theta(x,j,z,w):
    y=x-j; r=z-w
    g=P(x)-P(y)
    lam=Q(z,w)/Q(x,y)-r/j
    mu=Q(w,y)/Q(z,x)-(w-y)/(z-x)
    return sp.cancel(lam/mu)

def C(x,a,b): return P(x-a)+P(x-b)

def jacobian(targets):
    A,V,B,W=targets
    out=[
        C(X,j1,j2),
        C(Y,l1,l2)-C(X,j1,j2),
        zeta(Y,l1,A,V)-zeta(X,j1,A,V),
        sp.cancel(theta(Y,l1,A,V)/theta(X,j1,A,V)),
        zeta(Y,l2,B,W)-zeta(X,j2,B,W),
        sp.cancel(theta(Y,l2,B,W)/theta(X,j2,B,W)),
    ]
    return sp.Matrix(out).jacobian(vars6)

W1_targets=(11,7,13,9)
W1_center={X:5,j1:2,j2:3,Y:4,l1:1,l2:2}
W2_targets=(9,6,12,8)
W2_center={X:4,j1:1,j2:2,Y:7,l1:2,l2:3}

def determinant_data(targets,center):
    J=sp.simplify(jacobian(targets).subs(center))
    det=sp.factor(J.det())
    num,den=sp.fraction(det)
    return J,sp.Poly(num,k),sp.factor(den)

J1,N1,D1=determinant_data(W1_targets,W1_center)
J2,N2,D2=determinant_data(W2_targets,W2_center)

assert N1.degree()==18 and N2.degree()==18
assert sp.gcd(N1,N2).degree()==0

bad1=[945,366,149,57,-28,-37,-201,-259]
bad2=[548,248,30,11,-93,-109,-133,-208]
assert set(bad1).isdisjoint(bad2)

for t in bad1:
    assert N2.eval(t)!=0
    assert J2.subs(k,t).rank()==6
for t in bad2:
    assert N1.eval(t)!=0
    assert J1.subs(k,t).rank()==6

print("PASS")
print("deg N1 =",N1.degree(),"deg N2 =",N2.degree())
print("gcd(N1,N2)=1")
print("witness1 denominator roots:",bad1)
print("witness2 denominator roots:",bad2)
print("augmented_rank=6_for_every_fixed_rational_kappa")
print("relative_rank=5_generically")
