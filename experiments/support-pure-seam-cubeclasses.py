#!/usr/bin/env python3
"""Exact rooted seam formulas on real positive cubics, and raw prime-power pitch."""
from collections import Counter,defaultdict
from math import gcd
from fractions import Fraction as F

A=range(1,71);t=8253
C=defaultdict(list)
for a in A:
    for b in A:
        if a!=b:C[a**3-b**3].append((a,b))
stats=Counter()
for X in A:
    for Y in A:
        if X==Y:continue
        for a,b in C.get(t+Y**3-X**3,()):
            if len({a,b,X,Y})!=4:continue
            H=a-b-Y+X
            Q=a*a-b*b-Y*Y+X*X
            W=(a-X)**3-(b-X)**3-(Y-X)**3
            assert W and W==t-3*X*Q+3*X*X*H
            c=Q-X*H
            L=X**3-t
            S=b+Y-a
            R=-S*S+X*S-c
            assert 2*(L-S**3)==3*R*(b+Y)
            RES=c**3-L*(X**3-3*X*c)+L*L
            if R:
                assert (2*RES)%R==0
            h=Y-X
            b1=F(t*h**3,W)
            Wrev=(b-Y)**3-(a-Y)**3-(X-Y)**3
            fminus=F((Y-a)**3-(Y-b)**3+(Y-X)**3,h**3)
            b2=F(t,1)/fminus
            assert b2==F(-t,1)/F(Wrev,(-h)**3)
            stats[X,W]+=1
assert sum(stats.values())==264
for p in (2,3,5,7,11):
    for e in range(1,5):
        P=p**e
        occupancy=defaultdict(list)
        for z in range(P): occupancy[z**3%P].append(z)
        for t0 in range(P):
            vals=occupancy[t0]
            v=0;u=t0
            while v<e and u%p==0:
                v+=1;u//=p
            if v==e:
                step=p**((e+2)//3)
                assert {z%step for z in vals}<={0}
            elif v%3==0:
                step=p**(e-2*(v//3))
                assert len({z%step for z in vals})<=3
            else:
                assert not vals
print("ok:",sum(stats.values()),"real seam equations and exact prime-power cubing checks")
