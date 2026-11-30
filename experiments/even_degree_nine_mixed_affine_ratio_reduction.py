#!/usr/bin/env python3
"""Exact rational elimination front-end; does not certify finite generic H."""
import sympy as s

x,k,h,a,b,l,K,q,z,H,U = s.symbols("x k h a b l K q z H U")
R = x**3-3*k*x-h
T = a*(x*x-2*k)+b*x
Z = (x+l)*R+T
P = s.Poly(s.div(Z**3,R,x)[0]+K*R**2,x)
Q = x*x+q*x+a-2*k+1+(q-l)*q
J0 = x**3+l*x*x+(a-2*k+1)*x
m6 = s.Poly(J0**3-3*Q**2*J0+2*Q**3,x).nth(6)
J = J0+(P.nth(6)-m6)/3
F = s.Poly(P.as_expr()-J**3+3*Q**2*J-2*Q**3,x)
assert F.degree()==5
num=lambda pol:s.cancel(pol).as_numer_denom()[0]
F5=F.nth(5).subs(K,U-h)
assert s.diff(F5,U)==-2*l
U0=s.solve(F5,U)[0]
h0=-k*(k+z*z)/z
assert s.cancel((a*a*k*k+a*b*h+b*b*k).subs({b:a*z,h:h0}))==0
Y={i:num(F.nth(i).subs(K,U-h).subs(U,U0).subs({b:a*z,h:h0}))
   for i in range(5)}
Fac=s.Poly(s.cancel(F.nth(4).subs(K,U-h).subs(U,U0).subs({b:a*z,h:h0})),a)
assert Fac.degree()==2 and s.cancel(Fac.LC()-3*(k-1)/l)==0
factors=[3*z*(k-1),54*z*(k-1),27*z*z*(k-1),9*z]
A,B={},{}
for i,d,degree,terms in zip((3,2,1,0),factors,(8,10,12,16),(101,176,361,990)):
    prem=s.Poly(s.prem(Y[i],Y[4],a),a)
    pol=s.Poly(s.cancel(prem.as_expr()/d),a,k,z,l,q)
    assert pol.degree(a)==1 and pol.total_degree()==degree and len(pol.terms())==terms
    ap=s.Poly(pol.as_expr(),a)
    A[i],B[i]=ap.nth(1),ap.nth(0)
assert all(A[i]!=0 for i in A)
assert s.cancel(h0.subs(k,H*z*z)+H*(H+1)*z**3)==0
print("PASS: exact reduced rank-pivot system and true ratio coordinate")
