#!/usr/bin/env python3
"""Exact centered-e3 identity under four true exchanges of the visible head."""
from itertools import combinations
from math import prod
import sympy as s
from check_support_relative_discriminant_old_mixed_pure import C,row,scales

def e2(z):
    return sum(x*y for x,y in combinations(z,2))

def w(Z):
    return prod(2*(Z[0]+z)-sum(Z) for z in Z[1:])

def run(E,F):
    assert s.expand(sum(E)-sum(F))==0
    v,*X=F
    t=sum(E)
    Z0=w(F)-w(E)
    for i,u in enumerate(E):
        U=E[:i]+E[i+1:]
        e1=(-v,*U)
        f1=(-u,*X)
        assert s.expand(sum(e1)-(t-u-v))==s.expand(sum(f1)-(t-u-v))==0
        Zi=w(f1)-w(e1)
        assert s.expand(Z0-Zi-4*(u+v)*(e2(X)-e2(U)))==0

def exact():
    u0,u1,u2,u3,v,z1,z2=s.symbols('u0 u1 u2 u3 v z1 z2')
    E=(u0,u1,u2,u3)
    F=(v,z1,z2,sum(E)-v-z1-z2)
    run(E,F)
    a,h,b,k=scales(114,17)
    E=[C.z(row(b,k,u)) for u in (29,569)]
    F=[C.z(row(a,h,u)) for u in (226,323)]
    assert all(sum(r)==10229481572437 for r in E+F)
    for x in E:
        for y in F:
            run(x,y)
            assert all((u+y[0])%643 for u in x)
    print("PASS symbolic affine recut, and all 16 true pure-cube exchanged identities at p=643")

if __name__=='__main__':
    exact()
