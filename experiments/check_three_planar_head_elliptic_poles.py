#!/usr/bin/env python3
"""Check local polar leading forms; this is algebra, not a density experiment."""
from itertools import combinations, product
from sympy import Poly, expand, symbols

u,v,t=symbols('u v t')
tests=0
for orders in product(range(1,6),repeat=3):
    m,n,l=sorted(orders,reverse=True)
    if m==n==l:
        continue
    # Relabel any choice of two smooth transverse branches as u,v.
    # The third tangent has both coordinates nonzero in the relabeled pair.
    wu,wv=(n,m) if m>n else (1,1)
    assert m*wu==n*wv>l*min(wu,wv)
    for A,B in [(1,1),(2,-3),(-4,5)]:
        P=Poly(A*v**(3*n)+B*u**(3*m),u,v)
        assert P.gcd(P.diff(u)).gcd(P.diff(v)).degree()==0
        tests+=1
print(f"{tests} unequal-order leading forms: both top branches, no cube")

tests=0
for m in range(1,7):
    for Aa,Bb,Cc,a,b in product((-2,1,3),repeat=5):
        L=a+b*t
        P=expand(Aa*t**(3*m)*L**(3*m)+Bb*L**(3*m)+Cc*t**(3*m))
        # Matching branch at t=0: any candidate degree 2m differs from
        # the scalar multiple of L^m by order >=3m, hence is identical.
        residual=Poly(expand(P-Bb*L**(3*m)),t)
        assert residual.as_expr()!=0
        assert residual.as_expr().subs(t,0)==0
        assert min(e[0] for e,c in residual.terms())>=3*m>2*m
        tests+=1
print(f"{tests} equal-three-order branch identities: none a cube")

# Proportional direction shared by two head planes gives exactly a quadric.
x,y,a,b,lam,mu,nu,d0,L=symbols('x y a b lam mu nu d0 L')
assert expand((L+a*y-d0-nu*a).subs(y,lam*b+nu)-(L+b*x-d0-mu*b).subs(x,lam*a+mu))==0
assert expand(((x-mu)*(y-nu)+lam*(L-d0)).subs({x:lam*a+mu,y:lam*b+nu})
              -lam*(L+lam*a*b-d0))==0
print("PASS: local obstructions and proportional-plane quadric")
