#!/usr/bin/env python3
"""Exact Laurent tests for the two-dimensional alternate old Gram."""
from sympy import (I, Poly, QQ, Rational, expand, factor, fraction, gcd,
                   limit, resultant, simplify, sqrt, symbols, together)
u,k,s,lam,mu,L,M,a,b,c,d,e,x,y,X,Y,A0,A1=symbols(
    "u k s lam mu L M a b c d e x y X Y A0 A1")
# The formal chart tolerates O(u^-1) errors in v, V, as they enter below the tested orders.
b1=(x-u)/((k-1)*u+d)
b2=(y-lam*u)/((mu*k-lam)*u+e)
def S(q): return q.subs({x:0,y:0,d:0,e:0},simultaneous=True)
F= (k**3-1)*u**3*(b1+b2-S(b1+b2))
got=limit(F/u**2,u,float("inf"))
assert simplify(got-(k**3-1)*(x/(k-1)+d/(k-1)**2+y/(mu*k-lam)+lam*e/(mu*k-lam)**2))==0
assert simplify(got.subs(k,0)-(x-d+(y-e)/lam))==0
assert simplify(limit(got/k**2,k,float("inf"))-(x+y/mu))==0
# generic nonvanishing of polynomials of two independent target branches
omega=(-1+sqrt(3)*I)/2
same=Poly((k*k+k+1)*(L*(k-1)+M),k)
assert same.degree()==3 and same.discriminant()!=0
eta=symbols("eta")
W=expand(a*(k-1)*(k-eta)**2+b*(k-1)**2*(k-eta)+c*(k-eta)**2+d*(k-1)**2)
from sympy import Matrix, det
D=Matrix([[Poly(W,k).nth(i).diff(j) for j in [a,b,c,d]] for i in range(4)])
assert factor(det(D))==-(eta-1)**4
# Four split poles at a second exceptional have three simple finite zeros
# (one forced at s=0) and a simple zero at infinity.
g=together(-3*s*(1/(s+1)-1/(s+2)+1/(s+3)-1/(s+5)))
num,den=fraction(g)
P=Poly(num,s)
assert P.degree()==3 and P.discriminant()!=0 and gcd(P,Poly(den,s)).degree()==0
assert limit(s*g,s,float("inf"))!=0
# One-pole-pair case: the inner chart coefficient at the crossed centre.
g2=together(-3*s*(1/(s+d)-1/(s+e)))
assert simplify(limit(g2/s,s,0)+3*(1/d-1/e))==0
assert simplify(limit(g2*s,s,float("inf"))-3*(d-e))==0
print("outer quadratic, both corner leading terms, and inner simple-zero gates verified")
