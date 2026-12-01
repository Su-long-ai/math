#!/usr/bin/env python3
"""Actual primitive directions, crossed active cells, and Sidon-grid checks."""
from collections import Counter
from itertools import product
from math import gcd

bands = (7,11,13)
charts = ((100,7,2,14,1), (800,49,5,3,2))
tables = []
for origin,B,C,U,V in charts:
    point = {origin+B*u+C*v:(u,v)
             for u,v in product(range(U+1),range(V+1))}
    tables.append(point)
    assert len(point) == (U+1)*(V+1)
    assert 2*U*V < min(bands)**2
    for r in bands:
        assert gcd(gcd(B,C),r)==1
        directions=set()
        for x,y in product(point,repeat=2):
            if x==y or (x-y)%r**2:
                continue
            a,b=(point[x][j]-point[y][j] for j in (0,1))
            divisor=gcd(a,b)
            assert 0<divisor<r**2
            a,b=a//divisor,b//divisor
            if (a,b)<(0,0):
                a,b=-a,-b
            directions.add((a,b))
            assert (B*a+C*b)%r==0 and B*a+C*b!=0
        assert len(directions)<=1

A,B=tables
assert not (A.keys() & B.keys())
assert (149-100)%49==0 and A[149]==(7,0) and A[100]==(0,0)
assert (149-100)//7==7 and ((149-100)//7)%49!=0
assert max(Counter(x%49 for x in A).values())==3<15  # active vs geometric
singleton,heavy=0,0
for r in bands:
    ai,bi=Counter(x%r**2 for x in A),Counter(y%r**2 for y in B)
    full=sum(a*bi[b] for b,a in ai.items())
    S=sum(a*bi[b] for b,a in ai.items() if min(a,bi[b])<=1)
    V=full-S
    wi=sum(a*(a-1) for a in ai.values())
    wj=sum(a*(a-1) for a in bi.values())
    assert full==sum((x-y)%r**2==0 for x,y in product(A,B))
    assert S<=len(A)+len(B) and V*V<=4*wi*wj
    singleton+=S
    heavy+=V
assert singleton and heavy

m,q,s=11,59,61
X0=[2*m*j+j*j%m for j in range(m)]
X=[]
for x in X0:
    if all((x-y)%q and (x-y)%s for y in X):
        X.append(x)
assert len(X)>m//2
P={1+q*q*x+s*s*y for x,y in product(X,repeat=2)}
assert len(P)==len(X)**2
for r in (q,s):
    assert set(Counter(x%r**2 for x in P).values())=={len(X)}
    assert set(Counter(x%r for x in P).values())=={len(X)}
counts=Counter(a+b for a,b in product(P,repeat=2))
assert sum(c*c for c in counts.values())==(2*len(X)**2-len(X))**2
print("PASS: true independent-chart crossing and finite Sidon grid energy")
