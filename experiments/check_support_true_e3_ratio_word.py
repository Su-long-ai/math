#!/usr/bin/env python3
"""Genuine fixed-head bilateral label shifts and exact private prime rows."""
from fractions import Fraction
from math import prod, gcd, isqrt
from itertools import combinations
from sympy import primerange
from check_support_relative_discriminant_old_mixed_pure import row, scales, C

def W(R):
    q=C.z(R)
    t=sum(q)
    return prod(2*(q[0]+x)-t for x in q[1:])

def ordp(x,p):
    assert x
    x=abs(x); k=0
    while x%p==0:
        x//=p; k+=1
    return k

def main():
    a,h,b,k=scales(6,1)
    F=[row(a,h,u) for u in (2,3,4)]
    E=[row(b,k,u) for u in (5,6,7,8)]
    t=sum(C.z(F[0]))
    assert all(sum(C.z(R))==t for R in F+E)
    assert len({R[0] for R in F})==1
    g=list(map(W,F))
    assert len(set(g))==len(g)
    D0=prod(abs(g[i]-g[j]) for i,j in combinations(range(3),2))
    good=[]
    for R in E:
        W0=W(R); Z=[x-W0 for x in g]
        assert all(Z)
        for i,j in combinations(range(3),2):
            assert gcd(Z[i],Z[j])==gcd(Z[i],g[i]-g[j])
        private=[]
        for p in primerange(2,3000):
            if D0%p==0:continue
            valuation=[ordp(z,p) for z in Z]
            assert sum(d>0 for d in valuation)<=1
            vector=tuple((valuation[i]-valuation[-1])%2 for i in range(2))
            if any(vector):private.append((p,vector))
        if len(set(x[1] for x in private))>=2:
            good.append((R[0],private[:5]))
        for i,j in combinations(range(3),2):
            d=Fraction(Z[i],Z[j])
            if d>0 and isqrt(d.numerator)**2==d.numerator and isqrt(d.denominator)**2==d.denominator:
                u,v=isqrt(d.numerator),isqrt(d.denominator)
                e=Z[i]//(u*u)
                assert e*u*u==Z[i] and e*v*v==Z[j]
                assert e*(u*u-v*v)==g[i]-g[j]
    assert good
    print("PASS actual t",t,"shared target head",a,"private norm/valuation examples",good)

if __name__=="__main__":
    main()
