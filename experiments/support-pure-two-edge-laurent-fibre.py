#!/usr/bin/env python3
from collections import defaultdict
from fractions import Fraction as F
from math import gcd
A=range(1,71)
t=8253
C=defaultdict(list)
for a in A:
    for b in A:
        if a!=b:C[a**3-b**3].append((a,b))
R=defaultdict(list)
for y in A:
    for x in A:
        if x==y:continue
        for a,b in C.get(t+y**3-x**3,()):
            H=a-b-y+x
            if H and len({a,b,x,y})==4:
                R[y].append((x,a,b,H))
count=0
for z,edges in R.items():
    for x,a,b,H1 in edges:
        for y,c,d,H2 in edges:
            if x==y:continue
            h1,h2=z-x,y-z
            q1,q2=F(h1,H1),F(h2,H2)
            S=q1+q2
            def away(a,k):
                while (g:=gcd(a,k))!=1:
                    a//=g
                return a
            D=away(q1.denominator,S.denominator)
            assert D==away(q2.denominator,S.denominator)
            P1,P2=H1//D,H2//D
            assert S*D==F(h1,P1)+F(h2,P2)
            assert a-b==h1+P1*D and d-c==h2-P2*D
            if not S:
                assert P1!=P2
            elif P1!=P2:
                Dprime=(F(1,P1)-F(1,P2))/S
                assert (1+P1*Dprime)!=0 or (-1-P2*Dprime)!=0
            count+=1
assert count>0
print("ok:",count,"true alternating two-edge paths and reduced denominator partitions")
