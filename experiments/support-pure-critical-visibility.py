#!/usr/bin/env python3
"""Exact target-critical source-image algebra on genuinely fixed-level records."""
from collections import defaultdict
from fractions import Fraction as F
from math import gcd, isqrt
A=range(1,71)
t=8253
C=defaultdict(list)
for U in A:
    for V in A:
        if U!=V:C[U**3-V**3].append((U,V))
stats=defaultdict(int)
for X in A:
    for Y in A:
        if X==Y:continue
        for U,V in C.get(t+Y**3-X**3,()):
            if len({X,Y,U,V})!=4:continue
            h=Y-X
            a=F(U-V,h)
            l=F(V-X,h)
            A1=2*a*l+a*a-1
            A2=3*a*l*l+3*a*a*l+a**3-1
            H=U-V-Y+X
            D=U*U-V*V-Y*Y+X*X
            u=3*X*X*H
            v=3*X*((U-X)**2-(V-X)**2-(Y-X)**2)
            w=(U-X)**3-(V-X)**3-(Y-X)**3
            assert (u+2*v+3*w)==3*(t-X*D)
            assert (X+h)*(u+2*v+3*w)-3*h*t==3*X*(t-Y*D)
            stats['actual derivative identities']+=1
            # ((X+hT)F'-3hF)(T), highest cubic term cancels.
            ka,kb,kc=3*X*w-h*v,2*X*v-2*h*u,X*u
            if not ka:
                roots=[] if not kb else [F(-kc,kb)]
                assert A1==A2
                if H:
                    assert w and not (3*a**3+3*a*a+3*a==1)
            else:
                dd=kb*kb-4*ka*kc
                roots=[] if dd<0 or isqrt(dd)**2!=dd else [
                    F(-kb+isqrt(dd),2*ka),F(-kb-isqrt(dd),2*ka)]
            for r in set(roots):
                assert ka*r*r+kb*r+kc==0
                T0=u*r+v*r*r+w*r**3
                assert (X+h*r)*(u+2*v*r+3*w*r*r)==3*h*T0
                if T0 in (0,t) or r in (0,1) or not (X+h*r):
                    continue
                aa,bb=r.numerator,r.denominator
                assert T0.numerator%aa==0
                assert (T0.denominator*t-T0.numerator)%(bb-aa)==0
                stats['rational finite source images']+=1

# Exact two equations used for the irrational parameter with rational source.
# Their highest-u determinant coefficient is X*r*(1-r).
for X in (1,4,10):
    for r in (F(1,3),F(3,2),F(-1,2)):
        for c,d in ((2,3),(3,2),(-1,2)):
            T0=c*r
            def det(u):
                lineh=u*u*(1-r)-2*u*c+u*d*(r-2)+d*d
                linex=u*u*X*(1-2*r)-u*d*X
                consh=u*c*(2*r-1)-3*u*T0+c*d
                consx=u*u*X*r-2*u*c*X-u*d*X*r
                return lineh*consx-consh*linex
            xs=[det(i) for i in range(5)]
            while len(xs)>1: xs=[b-a for a,b in zip(xs,xs[1:])]
            assert xs[0]==24*X*r*(1-r)
assert stats['actual derivative identities']==264
print(dict(stats))
print("ok: true physical visibility-derivative data and nonzero quadratic-root resultant leading term")
