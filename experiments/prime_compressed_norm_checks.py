#!/usr/bin/env python3
from collections import Counter
from itertools import product
from math import isqrt
from random import Random


def check_norm(a,b,c,d):
    P=lambda x:a*x**3+b*x*x+c*x+d
    signed = []
    for x in range(1,48):
        for y in range(1,48):
            if x == y or P(x) == P(y):
                continue
            for p in range(1,abs(x-y)+1):
                if (x-y)%p:
                    continue
                h=(x-y)//p
                t=(P(x)-P(y))//p
                U=3*a*(x+y)+2*b
                V=a*h*p
                assert t%h == 0
                assert 12*a*(t//h)-(12*a*c-4*b*b) == U*U+3*V*V > 0
                signed.append((t,h,U,V))
    assert len(set(signed)) == len(signed)


def match(A,p):
    C={}
    for x in A:
        if x%p in C:
            yield x,C.pop(x%p)
        else:
            C[x%p]=x


def check_real_lifting():
    rng=Random(20261201)
    for p in (5,7,11,17,23):
        for _ in range(8):
            A=rng.sample(range(1,1001),48)
            S={x**3 for x in A}
            edges=list(match(A,p))
            assert len(edges)>=(len(A)-p)/2
            assert len({x for e in edges for x in e})==2*len(edges)
            T=[(x**3-y**3)//p for x,y in edges]
            assert all((x-y)%p==0 for x,y in edges)
            R=Counter(t+u for t in T for u in T)
            E=sum(r*r for r in R.values())
            assert len(R)*E>=len(T)**4
            reps={x%p:x for x in S}
            lifting={x+p*t for x in reps.values() for t in R}
            assert len(lifting)==len(reps)*len(R)
            # Every lifted value reuses true score witnesses.
            for t in R:
                i,j=next((i,j) for i,j in product(range(len(T)),repeat=2) if T[i]+T[j]==t)
                x,y=edges[i]
                z,w=edges[j]
                assert p*t==x**3+z**3-y**3-w**3


if __name__=='__main__':
    for args in [(1,0,0,0),(1,5,-19,1),(-17,11,23,-71),(2,183,-7,5)]:
        check_norm(*args)
    check_real_lifting()
    print("prime compressed score: PASS (actual integer norm, lift injectivity, Cauchy support, residue matching)")
