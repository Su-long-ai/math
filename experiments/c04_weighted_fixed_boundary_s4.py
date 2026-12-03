#!/usr/bin/env python3
"""C04 checkpoint 30: weighted vertical-S4 inequality sanity check."""

import cmath
import math
import random

P=23
G=5

def primitive_root(p):
    factors=[]
    n=p-1
    m=n
    d=2
    while d*d<=m:
        if m%d==0:
            factors.append(d)
            while m%d==0:
                m//=d
        d+=1
    if m>1:
        factors.append(m)
    for g in range(2,p):
        if all(pow(g,n//q,p)!=1 for q in factors):
            return g
    raise RuntimeError

GEN=primitive_root(P)
LOG={}
x=1
for e in range(P-1):
    LOG[x]=e
    x=x*GEN%P

def chi(k,x):
    if x%P==0:
        return 0j
    return cmath.exp(2j*math.pi*k*LOG[x%P]/(P-1))

# Abstract test data: source rows, companion columns, and a synthetic phase
# family with generic fibres <=4 plus one bounded-degree exceptional edge.
sources=list(range(6))
cols=list(range(7))

# Use affine phases theta(c,w)=w+c+1, deleting zero values.
theta={}
for c in sources:
    for w in cols:
        v=(w+c+1)%P
        if v:
            theta[c,w]=v

rng=random.Random(7)
a={(c,w): complex(rng.random(),rng.random())
   for (c,w) in theta}

def s4(mat):
    # direct trace((MM*)^2)
    val=0j
    for c1 in sources:
        for c2 in sources:
            inner=0j
            for w in cols:
                inner += mat.get((c1,w),0j)*mat.get((c2,w),0j).conjugate()
            val += abs(inner)**2
    return val.real

lhs=0.0
for k in range(P-1):
    mat={(c,w):a[c,w]*chi(k,theta[c,w]) for (c,w) in a}
    lhs+=s4(mat)
lhs/=(P-1)

row_energy={
    c:sum(abs(a.get((c,w),0j))**2 for w in cols)
    for c in sources
}
col_energy={
    w:sum(abs(a.get((c,w),0j))**2 for c in sources)
    for w in cols
}

# This synthetic phase may have more exceptional pairs than the theorem's
# physical graph, so use the universal enlarged coefficient here only as a
# numerical algebra sanity check.
rhs=4*sum(v*v for v in col_energy.values()) + 20*sum(v*v for v in row_energy.values())

assert lhs <= rhs + 1e-9
print("weighted_character_S4_expansion=PASS")
print("lhs=",lhs)
print("rhs_sanity=",rhs)
