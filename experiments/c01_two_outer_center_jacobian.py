#!/usr/bin/env python3
"""Symbolic regression for the two-outer-state center Jacobian.

Requires sympy.  It reproduces the two exact numerator specializations and
checks that they are coprime.
"""

import sympy as sp

k = sp.symbols("k")
X, j = sp.symbols("X j")

def P(x):
    return x**3 + k*x

def Q(a,b):
    return a*a + a*b + b*b + k

def voltage(z,u):
    y = X-j
    return sp.cancel(
        (P(X)-P(y)-P(z)+P(z-u))*sp.Rational(u,1)/(j-u)
    )

def theta(z,u):
    y = X-j
    lam = Q(z,z-u)/Q(X,y) - sp.Rational(u,1)/j
    mu = Q(z-u,y)/Q(z,X) - (sp.Rational(z-u,1)-y)/(sp.Rational(z,1)-X)
    return sp.cancel(lam/mu)

def edge_data(z,u,x0,j0):
    V = voltage(z,u)
    T = theta(z,u)
    out=[]
    for E in (V,T):
        out.append((
            sp.cancel(E.subs({X:x0,j:j0})),
            sp.cancel(sp.diff(E,X).subs({X:x0,j:j0})),
            sp.cancel(sp.diff(E,j).subs({X:x0,j:j0})),
        ))
    return out

def minor_num(t1,t2,point):
    x0,j10,j20=point

    (v10,v1x,v1j),(th10,th1x,th1j)=edge_data(t1[0],t1[1],x0,j10)
    (v20,v2x,v2j),(th20,th2x,th2j)=edge_data(t1[2],t1[3],x0,j20)

    Z1x=-v1x+v2x
    Z1j1=-v1j
    Z1j2=v2j

    Q1=sp.cancel(th20/th10)
    Q1x=sp.cancel(Q1*(th2x/th20-th1x/th10))
    Q1j1=sp.cancel(-Q1*th1j/th10)
    Q1j2=sp.cancel(Q1*th2j/th20)

    (w10,w1x,w1j),_=edge_data(t2[0],t2[1],x0,j10)
    (w20,w2x,w2j),_=edge_data(t2[2],t2[3],x0,j20)

    M=sp.Matrix([
        [Z1x,Z1j1,Z1j2],
        [Q1x,Q1j1,Q1j2],
        [-w1x+w2x,-w1j,w2j],
    ])

    det=sp.factor(sp.cancel(M.det()))
    num,_=sp.fraction(det)
    return sp.factor(num)

N1=minor_num((11,4,13,5),(17,6,19,7),(5,2,3))
N2=minor_num((9,3,12,4),(15,5,18,6),(4,1,2))

assert sp.degree(N1,k)==8
assert sp.degree(N2,k)==8
assert sp.gcd(N1,N2)==1

print("two_outer_center_minor_1_degree",sp.degree(N1,k))
print("two_outer_center_minor_2_degree",sp.degree(N2,k))
print("gcd=1")
print("aggregate_center_generic_rank_three=PASS")
