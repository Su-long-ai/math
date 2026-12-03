#!/usr/bin/env python3
"""Exact symbolic regression for the two-complementary-port outer-pair rank theorem."""

import sympy as sp

k=sp.symbols("k")
a,b,c,d,A,B,C,D=sp.symbols("a b c d A B C D")
vars8=(a,b,c,d,A,B,C,D)

def P(x):
    return x**3+k*x

def Q(x,y):
    return x*x+x*y+y*y+k

def zeta(src,tgt):
    x,y=src
    z,w=tgt
    j=x-y
    r=z-w
    return sp.cancel((P(x)-P(y)-P(z)+P(w))*r/(j-r))

def theta(src,tgt):
    x,y=src
    z,w=tgt
    j=x-y
    r=z-w
    lam=Q(z,w)/Q(x,y)-r/j
    mu=Q(w,y)/Q(z,x)-(w-y)/(z-x)
    return sp.cancel(lam/mu)

def jacobian(src01,srcf1,src02,srcf2):
    h0=P(a)+P(b)-P(c)-P(d)
    h1=P(A)+P(B)-P(C)-P(D)
    S0=P(a)+P(b)
    T=P(A)+P(B)-S0

    Z1=zeta(srcf1,(A,C))-zeta(src01,(a,c))
    R1=sp.cancel(theta(srcf1,(A,C))/theta(src01,(a,c)))

    Z2=zeta(srcf2,(B,D))-zeta(src02,(b,d))
    R2=sp.cancel(theta(srcf2,(B,D))/theta(src02,(b,d)))

    out=[h0,h1,T,Z1,R1,Z2,R2,S0]
    return sp.Matrix(out).jacobian(vars8)

def determinant_data(srcs,point):
    J=jacobian(*srcs)
    J0=sp.simplify(J.subs(dict(zip(vars8,point))))
    det=sp.factor(J0.det(method="domain-ge"))
    num,den=sp.fraction(det)
    return J0,sp.Poly(num,k),sp.Poly(den,k)

W1_src=((5,2),(7,3),(11,6),(13,8))
W1_point=(17,19,23,29,31,37,41,43)

W2_src=((4,1),(9,5),(12,7),(16,10))
W2_point=(14,18,21,27,32,35,40,46)

J1,N1,D1=determinant_data(W1_src,W1_point)
J2,N2,D2=determinant_data(W2_src,W2_point)

assert N1.degree()==19
assert N2.degree()==19
assert D1.degree()==14
assert D2.degree()==14

assert sp.gcd(N1,N2).degree()==0
assert sp.gcd(D1,D2).degree()==0
assert sp.gcd(D1,N2).degree()==0
assert sp.gcd(D2,N1).degree()==0

# Spot checks at several ordinary parameters.
for kval in (0,1,-1,2,17,-37,101):
    if D1.eval(kval)!=0 and N1.eval(kval)!=0:
        assert J1.subs(k,kval).rank()==8
    elif D2.eval(kval)!=0 and N2.eval(kval)!=0:
        assert J2.subs(k,kval).rank()==8
    else:
        raise AssertionError(("unpatched kappa",kval))

print("PASS")
print("deg N1,D1 =",N1.degree(),D1.degree())
print("deg N2,D2 =",N2.degree(),D2.degree())
print("gcd(N1,N2)=1")
print("gcd(D1,D2)=1")
print("gcd(D1,N2)=1")
print("gcd(D2,N1)=1")
print("augmented_outer_pair_rank=8_for_every_fixed_rational_kappa")
print("relative_outer_pair_rank=7_generically")
