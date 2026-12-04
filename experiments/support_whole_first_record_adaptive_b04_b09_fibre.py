#!/usr/bin/env python3
"""Formal pole and pinned odd-sheet regressions for the adaptive receiver."""
import sympy as S
T,X=S.symbols('T X', nonzero=True)
a=(12,10); b=(9,1)
f=lambda z:z**3
Q=lambda x,y:x*x+x*y+y*y
def phase(U,W):
 x,y=U;z,w=W;j=x-y;r=z-w
 return (f(z)-f(x))*(j*Q(z,w)-r*Q(x,y))/((z-x)*Q(w,y)-(w-y)*Q(z,x))
assert f(a[0])-f(a[1])==f(b[0])-f(b[1])==728
# Fixed target head A, H=0. Write r=1/T, v=X/T^2 and retain both v sheets.
r=1/T;s=16*T
A=17
c=(A,A-r);u=2*A-r;h=f(c[0])-f(c[1])
v=X/T**2;d=((v+s)/2,(v-s)/2)
vert=-h*(r+s)/(4*r*s)*((v-u)-(s-r)**2/(v-u))
F=S.cancel(phase(a,c)*phase(b,d)/(phase(a,b)*vert))
even0=S.limit(F,T,0)
odd=S.simplify(S.limit((F-F.subs(X,-X))/T,T,0))
assert S.factor(even0.subs(X**2,S.Rational(1,12)))!=0
assert odd!=0 and S.simplify(odd+2*even0/X)==0
print("Pinned r=infinity even/odd coefficients:",even0,odd)
# The general fixed e, h=infinity H1 regime has same-score vertical formula.
G=S.cancel(phase(a,(X/2+S.Rational(3,2),X/2-S.Rational(3,2)))/X**3)
assert S.limit(G,X,S.oo)==-S.Rational(3,28)
print("Literal horizontal leading cubic coefficient verified.")
