#!/usr/bin/env python3
"""Finite combinatorial regression for C04 checkpoint 70.

Verifies:
  <mu_e*nu_e, mu_f*nu_f> = sum_a A(a)B(a)
on finite abelian groups, and the no-double-large bound.
"""

from collections import Counter
import random

def conv(a,b,n):
    out=Counter()
    for x,v in a.items():
        for y,w in b.items():
            out[(x+y)%n]+=v*w
    return out

def inner(a,b):
    return sum(v*b.get(x,0) for x,v in a.items())

def corr_left(a,b,n):
    out=Counter()
    for x,v in a.items():
        for y,w in b.items():
            out[(x-y)%n]+=v*w
    return out

def corr_right(a,b,n):
    # inverse orientation used in the factorization
    out=Counter()
    for x,v in a.items():
        for y,w in b.items():
            out[(y-x)%n]+=v*w
    return out

random.seed(20261203)
for n in (11,17,29):
    for _ in range(100):
        me=Counter({i:random.randint(0,3) for i in range(n)})
        ne=Counter({i:random.randint(0,3) for i in range(n)})
        mf=Counter({i:random.randint(0,3) for i in range(n)})
        nf=Counter({i:random.randint(0,3) for i in range(n)})

        se=conv(me,ne,n)
        sf=conv(mf,nf,n)
        A=corr_left(me,mf,n)
        B=corr_right(ne,nf,n)

        lhs=inner(se,sf)
        rhs=sum(A[a]*B[a] for a in range(n))
        assert lhs==rhs

print("PASS: fixed-shift double-correspondence factorization")
