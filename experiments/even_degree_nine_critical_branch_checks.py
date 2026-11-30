#!/usr/bin/env python3
"""Exact arithmetic identities used in the p-adic branch separation."""
import sympy as s
t,h,b,a,k,u,ell,K=s.symbols("t h b a k u ell K")
cs=s.symbols("c0:8")
Y=sum(q*t**i for i,q in enumerate(cs))
D=s.expand(Y-cs[0]-t*(s.diff(Y,t)+cs[1])/2)
assert D.coeff(t,1)==D.coeff(t,2)==0 and D.coeff(t,3)==-cs[3]/2
assert s.expand(s.diff(Y,t)-cs[1]-2*cs[2]*t-3*cs[3]*t*t).coeff(t,2)==0

R=u**3-3*k*u-h
T=a*u*u+b*u-2*a*k
g=a*a*k*k+a*b*h+b*b*k
C=a**3*h*h-8*a**3*k**3-3*a*a*b*h*k+b**3*h
assert s.expand(s.rem(T**3,R,u)-C-3*g*(a*u*u+b*u))==0
P=s.div(((u+ell)*R+T)**3,R,u)[0]+K*R*R
assert s.expand(P.subs({h:0,k:0,K:0})-(u**3+ell*u*u+a*u+b)**3)==0

y=s.symbols("y")
cyc=y**3+(3*b-2*h)*y*y+(h*h-3*b*h+3*b*b)*y+b**3
assert s.expand(P.subs({a:0,k:0,K:0,ell:0})-cyc.subs(y,u**3))==0
eq=27*b*b-14*b*h+3*h*h
assert s.factor(cyc.subs(y,(h-b)/4)-(b+3*h)*eq/64)==0
assert s.factor(s.diff(cyc,y).subs(y,(h-b)/4)-eq/16)==0
for r,c in ((1,16),(-3,288),(s.Rational(5,9),s.Rational(32,9))):
    assert s.cancel(eq.subs(b,r*h)/h**2)==c

r,A1,B1,k1,h1=s.symbols("r A1 B1 k1 h1")
R1=u**3-3*k1*u-h1
Z1=(r*u+ell)*R1+A1*u*u+B1*u-2*A1*k1
normal=3*ell*u*u+2*(A1+3*r*k1)*u+B1+3*r*h1-3*ell*k1
assert s.expand(s.rem(s.diff(Z1,u),R1,u)-normal)==0
formal=s.diff(Z1,u).subs({r:1,A1:a,B1:b,k1:k,h1:h})
assert s.expand(s.rem(formal,R,u)-(3*ell*u*u+2*(a+3*k)*u+b+3*h-3*ell*k))==0
X,c,D0,D1,K0=s.symbols("X c D0 D1 K0")
sq=s.Poly(X**6+K0*(D1*X+D0)**3-(X**3+c)**2,X)
assert sq.nth(3)==K0*D1**3-2*c and sq.nth(0)==K0*D0**3-c*c
assert sq.nth(2)==3*K0*D1*D1*D0 and sq.nth(1)==3*K0*D1*D0*D0

V,W=s.symbols("V W")
J=V+(W-V)/3
Pd=J**3-3*((W-V)/3)**2*J+2*((W-V)/3)**3
assert s.expand(Pd-V**2*W)==0
print("PASS: exact cubic-critical Taylor, score identity, and cyclic residue coefficients")
