#!/usr/bin/env python3
"""Projective primitive scales and four distinct rational split branches."""
from collections import defaultdict
from fractions import Fraction
from itertools import combinations
from math import gcd
from random import Random

def det(x,y):
    return x[0]*y[1]-x[1]*y[0]
def score(A):
    a,b,B,H=A
    return a*H-b*B
def mat(A,u):
    a,b,B,H=A
    return a*u[0]+b*u[1], B*u[0]+H*u[1]
def adj(A):
    a,b,B,H=A
    return H,-b,-B,a
def prim(X):
    g=gcd(*X)
    assert g
    return (X[0]//g,X[1]//g),g
def odd_out(a,inside):
    a=abs(a)
    out=1
    d=2
    while d*d<=a:
        v=0
        while a%d==0:
            a//=d
            v+=1
        if v%2 and inside%d:
            out*=d
        d+=1
    if a>1 and inside%a:
        out*=a
    return out
def row(x,y,u,v,k):
    return x-y,u-v,u*u+u*v+v*v+k,x*x+x*y+y*y+k

Z=((9,1),(-9,1),(1,9),(-1,9),(17,9),(-17,9),(9,17),(-9,17),(1,0))
assert all(gcd(*z)==1 for z in Z)
seed=Random(282087)
lives=0
expansions=0
quartics=0
for k in (0,2,-3):
    rosters=defaultdict(set)
    for _ in range(35000):
        a=seed.sample(range(-16,23),4)
        E=row(*a,k)
        s=score(E)
        if s:
            rosters[s].add(E)
    all_banks=[sorted(B) for B in rosters.values() if len(B)>4]
    assert all_banks
    for counter in range(200):
        bank=seed.choice(all_banks)
        E,F=seed.sample(bank,2)
        s=score(E)
        v=((1,0),(2,3),(-3,2))[counter%3]
        VF,gF=prim(mat(F,v))
        r,g=prim(mat(adj(E),mat(F,v)))
        assert s%gF==0 and s*s%g==0 and g%gF==0 and s%(g//gF)==0
        offs=[det(r,z) for z in Z]
        for z,val in zip(Z,offs):
            target=mat(E,z)
            assert det(mat(F,v),target)==g*val
            assert det(VF,target)*gF==g*val
        for i,j in combinations(range(len(Z)),2):
            if offs[i] and offs[j]:
                assert det(Z[i],Z[j])%gcd(offs[i],offs[j])==0
        lives+=1
        if counter%16==0 and all(offs):
            early=abs(s)
            for z,w in combinations(Z,2):
                early*=abs(det(z,w))
            priv=[odd_out(val,early) for val in offs]
            for nn in (2,4):
                for I in combinations(range(len(Z)),nn):
                    value=1
                    prod=1
                    for i in I:
                        value*=offs[i]
                        prod*=priv[i]
                    assert odd_out(value,early)==prod
                    expansions+=1

        # Check the degree-4 homogeneous conversion over actual target directions
        # from four independent old rows, not arbitrary anonymous field points.
        sources=seed.sample(bank,4)
        W=[mat(G,Z[counter%len(Z)]) for G in sources]
        if not all(det(w,w1) for w,w1 in combinations(W,2)):
            continue
        L4=det(VF,W[3])
        if not L4:
            continue
        # Choose J=R or T independent of L4=det((R,T),W[3]).
        Jvector=(0,1) if W[3][0] else (1,0)
        JJ=det(VF,Jvector)
        den=det(Jvector,W[3])
        u=Fraction(JJ,L4)
        prod=1
        expected=1
        for w in W[:3]:
            a=Fraction(det(w,W[3]),den)
            b=Fraction(det(Jvector,w),den)
            assert a
            val=det(VF,w)
            assert Fraction(val,L4)==a*u+b
            prod*=a*u+b
            expected*=val
        assert prod==Fraction(expected,L4**3)
        quartics+=1

print(lives,"actual matrix/content tests,",expansions,"private subset identities, and",quartics,"split cross-row quartics PASS")
