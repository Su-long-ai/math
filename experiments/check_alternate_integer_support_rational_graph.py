#!/usr/bin/env python3
"""Test the original alternate-phase integer support and polynomial graph proof."""
from collections import defaultdict
from fractions import Fraction
from itertools import islice
from math import gcd

def test(kappa, stop, limit=6000):
    f=lambda x:x**3+kappa*x
    chords=[(x,y,f(x)-f(y)) for x in range(1,stop) for y in range(1,stop) if x!=y]
    rows=defaultdict(list)
    for x,y,a in chords:
        for X,Y,b in chords:
            if len({x,y,X,Y})==4 and a!=b:
                rows[a-b].append((x,y,X,Y))
    clean=0
    def split_support(D, factors, groups):
        left=D
        for factor,(g,h) in zip(factors,groups):
            m=gcd(left,factor)
            assert g%m==h%m==0
            left//=m
        assert 3%left==0
    for C, stock in rows.items():
        if clean>=limit:
            break
        for E in stock:
            x,y,X,Y=E
            for F in stock:
                u,v,U,V=F
                if len(set(E+F))!=8:
                    continue
                s,t=U-u+x-X,V-v+y-Y
                W=f(x)-f(X)-f(u)+f(U)
                if not s*t*W:
                    continue
                assert W==f(y)-f(Y)-f(v)+f(V)
                def check(a,b,c,d,line):
                    D=gcd(W,line)
                    assert (3*(a-b)*(a-c)*(b+c))%D==0
                    split_support(D,[(a-b),(a-c),(b+c)],
                        [(f(a)-f(b),f(d)-f(c)),
                         (f(a)-f(c),f(d)-f(b)),
                         (f(a)+f(d),-f(b)-f(c))])
                    return D
                gs=check(x,X,u,U,s)
                gt=check(y,Y,v,V,t)
                H=W*(Fraction(x-u,s)+Fraction(y-v,t)-1)
                if H:
                    assert (H.numerator*gs*gt)%W==0
                r=v-y
                ell=gcd(r,t)
                assert gt%ell==0 and W%ell==0
                slope=Fraction(r,t)
                signed_ell=ell if t>0 else -ell
                assert v==y+signed_ell*slope.numerator
                assert V==Y+signed_ell*(slope.numerator+slope.denominator)
                assert f(V)-f(v)==f(U)+C-f(u)
                clean+=1
                if clean>=limit:
                    break
            if clean>=limit:
                break
    assert clean==limit, (kappa,clean)
    print(f"kappa={kappa}: {clean} genuine distinct-root alternate charts")

for kappa in (0,1,-3,7):
    test(kappa,22)

# Non-affine rational forecast can be normalized polynomial-by-polynomial.
# This real example checks all signs after the reduced ratio evaluation.
import sympy as sp
Z=sp.symbols('Z')
for kappa in [0,1,-3]:
    f=lambda w:w**3+kappa*w
    y,Y=7,3
    P,Q=2*Z**2+3*Z+5,3*Z**2+Z+1
    R=int(sp.resultant(P,Q,Z))
    for U in range(-25,26):
        p,q=int(P.subs(Z,U)),int(Q.subs(Z,U))
        d=gcd(p,q)
        assert R%d==0
        for e in (-3,4):
            v=y+e*p//d
            V=Y+e*(p+q)//d
            pol=f(Y+sp.Rational(e,d)*(P+Q))-f(y+sp.Rational(e,d)*P)-f(Z)
            assert sp.Poly(pol,Z).degree()==6
            assert pol.subs(Z,U)==f(V)-f(v)-f(U)
print("PASS: signed-gcd support, primitive readoff, and rational graph elimination")
