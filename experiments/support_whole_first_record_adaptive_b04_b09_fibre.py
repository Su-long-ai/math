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

# Literal graph voltage, c head pinned, r infinity and the r=j test values.
j,k=2,8
Pab=S.Rational(phase(a,b))
for sign in (1,-1):
    M0=b[0]+sign*(A-a[0])
    F0=f(M0)-f(A)
    d0=(S.Integer(M0), A-r + S.Rational(F0,3)*T**2)
    s0=d0[0]-d0[1]
    v0=sum(d0)
    vert0=-h*(r+s0)/(4*r*s0)*((v0-u)-(s0-r)**2/(v0-u))
    out=S.limit(phase(a,c)*phase(b,d0)/(Pab*vert0),T,0)
    # M0 can equal -bhead only on a finite excluded score-alias locus.
    expected=-S.Rational(3,2)*j*k*Q(A,a[0])*Q(M0,b[0])/(Pab*F0)
    assert S.simplify(out-expected)==0 and expected!=0
    print("Graph pinned infinity coefficient",sign,expected)

# Same-gap horizontal limiting identities used at the actual pole r=j.
P=S.symbols('P')
assert S.simplify(phase(a,(P,P-j))+(f(P)-f(a[0])))==0
assert S.simplify(phase(b,(P,P-k))+(f(P)-f(b[0])))==0
