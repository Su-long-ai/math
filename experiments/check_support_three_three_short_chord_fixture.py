#!/usr/bin/env python3
"""Exact quadratic-template regression plus a finite truly private macro pool."""
from itertools import combinations
from math import gcd
from sympy import Symbol, expand, resultant

T, r = Symbol('T'), Symbol('r')
a = [-1624,1120,-4956,-910,-4172,140,-1428,-910]
b = [6707,3963,1807,784,1611,4355,6511,1960]
P = [7644*T*T+x*T*r+y*r*r for x,y in zip(a,b)]
assert expand(sum(F**3 for F in P[:4])-sum(F**3 for F in P[4:]))==0
assert expand(sum(P[:3])-sum(P[4:7]))==0
assert expand(P[7]-P[3])==1176*r*r
assert expand(sum(P[:4])-sum(P[4:]))==-1176*r*r
for i,j in combinations(range(8),2):
    for free,unit in [(T,r),(r,T)]:
        assert resultant(P[i].subs(unit,1),P[j].subs(unit,1),free)!=0
same_subsums=[]
for k in (1,2,3):
    for I in combinations(range(4),k):
        for J in combinations(range(4,8),k):
            if expand(sum(P[i] for i in I)-sum(P[j] for j in J))==0:
                same_subsums.append((I,J))
assert same_subsums==[((0,1,2),(4,5,6))]

R=1500
rows=[]
used=set()
for t in range(R*R,(103*R*R)//100,3*R):
    for q in range(R,(101*R)//100+1):
        if gcd(q,t)!=1: continue
        xs=tuple(7644*t*t+x*t*q+y*q*q for x,y in zip(a,b))
        assert len(set(xs))==8 and min(xs)>0
        if any(x in used for x in xs): continue
        assert sum(x**3 for x in xs[:4])==sum(x**3 for x in xs[4:])
        assert sum(xs[:3])==sum(xs[4:7])
        assert xs[7]-xs[3]==1176*q*q
        assert all(sum(xs[i] for i in I)!=sum(xs[j] for j in J)
                   for K in (1,2) for I in combinations(range(4),K)
                   for J in combinations(range(4,8),K))
        rows.append((t,q,xs))
        used.update(xs)
assert len(rows)>=10
assert len(used)==8*len(rows)
print({"verified_pair_resultants":56,"literal_private_octuples":len(rows),
       "distinct_short_gaps":len({xs[7]-xs[3] for _,_,xs in rows})})
