#!/usr/bin/env python3
"""Classify synchronous constant levels in the A08.17 affine model."""

from itertools import product

V=(289,78,2809,2808)
A0=(5661696,10893168,54336,2808)
P=10007
C0=-1111111014653925143040

# Pair-sum collision classification for direction cubes.
pair_sums={}
for i in range(4):
    for j in range(i,4):
        pair_sums.setdefault(V[i]**3+V[j]**3,[]).append((i,j))

nontrivial=[]
for S,pairs in pair_sums.items():
    if len(pairs)>1:
        for u in range(len(pairs)):
            for w in range(u+1,len(pairs)):
                if pairs[u]!=pairs[w]:
                    nontrivial.append((S,pairs[u],pairs[w]))

# The only genuinely different unordered pair collision.
assert nontrivial == [
    (22164835681,(0,3),(1,2))
]

def coeffs(i,j,k,l):
    # polynomial in r for X_i(r)^3-X_j(r)^3-X_k(r)^3+X_l(r)^3
    c3=V[i]**3-V[j]**3-V[k]**3+V[l]**3
    c2=3*P*(A0[i]*V[i]**2-A0[j]*V[j]**2-A0[k]*V[k]**2+A0[l]*V[l]**2)
    c1=3*P**2*(A0[i]**2*V[i]-A0[j]**2*V[j]-A0[k]**2*V[k]+A0[l]**2*V[l])
    c0=P**3*(A0[i]**3-A0[j]**3-A0[k]**3+A0[l]**3)
    return c0,c1,c2,c3

constant=[]
for typ in product(range(4),repeat=4):
    c0,c1,c2,c3=coeffs(*typ)
    if c1==c2==c3==0:
        constant.append((typ,c0))

nonzero=[x for x in constant if x[1]]
assert len(nonzero)==8
assert {c for _,c in nonzero}=={P**3*C0,-P**3*C0}

# Every other constant pattern is an exact role cancellation and has level 0.
for (i,j,k,l),c0 in constant:
    if c0==0:
        assert sorted((i,l))==sorted((j,k))

print("PASS")
print("constant patterns:",len(constant))
print("nonzero synchronous patterns:",len(nonzero))
print("only nonzero levels:",sorted({c for _,c in nonzero}))
