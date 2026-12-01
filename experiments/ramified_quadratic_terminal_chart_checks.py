#!/usr/bin/env python3
"""Symbolic identities for depth-one ramified terminal quadratics."""
import sympy as s

r,T,x0,u0,a,b,c,d=s.symbols("r T x0 u0 a b c d")
Lx,Lu=a*T+b,c*T+d
X,U=T*Lx+r*x0,T*Lu+r*u0
h,AA,BB=s.symbols("h AA BB")
A,B=h*Lx**2+r*AA,h*Lu**2+r*BB
first=s.expand(B*X**2-A*U**2).coeff(r,1)
expect=T**2*(BB*Lx**2-AA*Lu**2)+2*h*T*Lx*Lu*(x0*Lu-u0*Lx)
assert s.expand(first-expect)==0
assert s.expand(s.cancel(expect.subs(d,0)/T**2).subs(T,0)-b*b*(BB-2*h*c*u0))==0

rho,G,A0,C0,xx=s.symbols("rho G A0 C0 xx")
uu=rho*xx+r*G
B1=rho**2*A0+r*C0
shift=s.expand((xx+r*B1)**3-xx**3-(uu+r*A0)**3+uu**3)
assert s.expand(shift.coeff(r,2)-3*xx*(xx*C0+rho*A0*((rho**3-1)*A0-2*G)))==0
at_root=s.expand((rho**2*A0)**3-(G+A0)**3+G**3)
assert s.expand(at_root.subs(G,(rho**3-1)*A0/2)-(rho**6-1)*A0**3/4)==0

a0,a1,a2,Ax,Bx,Au,Bu,lam,nu=s.symbols("a0 a1 a2 Ax Bx Au Bu lam nu")
delta=T*(a1+a2*T)
assert s.expand(s.expand(-(G+r*delta)**3+G**3).coeff(r,1)+3*G**2*delta)==0
gap=a0+a1*T+a2*T**2
corr=(lam*(Ax*T**2+Bx*T)-(Au*T**2+Bu*T))*gap+nu*(Ax*T**2+Bx*T)
assert s.expand(corr.subs(Au,lam*Ax)).coeff(T,3)==s.expand(a2*(lam*Bx-Bu))
print("PASS: ramified quadratic jet identities and root-of-unity holdout")
