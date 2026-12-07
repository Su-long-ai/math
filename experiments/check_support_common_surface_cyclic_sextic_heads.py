#!/usr/bin/env python3
"""Exact coefficient checks for common-surface cyclic sextic heads."""
from sympy import I, Poly, expand, factor, symbols
A,r,u,v,U,V,cx,cy,cw,m,n0,C,s=symbols("A r u v U V cx cy cw m n0 C s")
P=Poly(expand(r+(u*r+v)**2+cy+(I*u*r+V)**2+cw-A),r)
assert P.degree()==1 and expand(P.nth(1)-(1+2*u*(v+I*V)))==0
Q=Poly(expand(r*r+cx+(u*r+v)**2+cy+(U*r+V)**2+cw-A),r)
assert Q.nth(2)==1+u*u+U*U and Q.nth(1)==2*(u*v+U*V)
assert factor(Q.nth(0).subs({v:U*s,V:-u*s})-(cx+cy+cw-A+s*s*(u*u+U*U)))==0
# At the critical root A=a+x fixed, actual a=-x+A and b=(2m+1)x+2n(A)-A.
a=A-r
b=(2*m+1)*r+2*n0-A
G=Poly(expand(a*a*a+3*a*b*b-4*(C-r**3)),r)
assert factor(G.nth(3))==-12*m*(m+1)
print("common physical three-head degree cases: exact coefficient checks passed")
