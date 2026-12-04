#!/usr/bin/env python3
"""Exact identities for the remaining inert cross-base common curves."""
import sympy as S

j,s,r,t,k = S.symbols('j s r t k')
a,v=(t+r)/2,(t-r)/2
X,Y=(s+j)/2,(s-j)/2
Q=lambda x,y:x*x+x*y+y*y+k
den=lambda X,Y,a,v:(a-X)*Q(v,Y)-(v-Y)*Q(a,X)
B=den(X,Y,a,v)
Bref=(j+2*r)*s*s/4+(r-j)*t*s/2-j**3/4-j*k-j*t*t/2+k*r+r**3/4-r*t*t/4
assert S.expand(B-Bref)==0
w,u,L=S.symbols('w u L')
c,d=(u+w)/2,(u-w)/2
I=[3*t*t+r*r+4*k-4*L*r,3*u*u+w*w+4*k-4*L*w]
Qbase=S.groebner(I,t,u,k,L,w,r,domain=S.QQ)
assert Qbase.reduce(S.expand(den(-v,-a,c,d)-(r-w)*(a+c)*(v+d)))[1]==0

z1,z2=S.symbols('z1 z2')
z3=-S.Rational(1,3)-z2
z4=-S.Rational(1,3)-z1
gap=lambda z:j*z/(1+z)
ratio=z1/z2
identity=S.factor((gap(z4)/ratio-gap(z3)).subs(z1,S.Rational(1,3)-z2))
want=-j*(6*z2-1)*(9*z2*z2-3*z2+1)/((3*z2-2)*(3*z2-1)*(3*z2+1))
assert S.cancel(identity-want)==0
print("verified exact reflected-denominator identity and two Laurent leading terms")
