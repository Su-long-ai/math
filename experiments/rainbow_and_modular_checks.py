#!/usr/bin/env python3
"""Finite verification of the rainbow witness and of the prime-power bin mechanism."""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import isqrt


def c4():
    edges = [(2,20),(15,20),(15,21),(2,21)]
    labels = [(6,11),(1,17),(7,18),(4,14)]
    vertices = {x for edge in edges for x in edge}
    assert len(vertices) == 4
    assert len(vertices | {x for lab in labels for x in lab}) == 12
    for scale in (1, 1000):
        levels = []
        for (a,b),(c,d) in zip(edges, labels):
            h = a+b-c-d
            q = a*a+b*b-c*c-d*d
            assert h and q and min(abs(x-y) for x,y in product((a,b),(c,d))) >= 2
            lev = (a**3+b**3-c**3-d**3)*scale**3
            levels.append(lev)
        assert set(levels) == {6461*scale**3}
    x = [a**3+b**3 for a,b in labels]
    assert x[0]+x[2] == x[1]+x[3]
    print("rainbow C4: 12 distinct roots, nonzero h and q, common level 6461")


def bins(p):
    assert all(p % j for j in range(2,isqrt(p)+1)) and p>3
    B = [dict() for j in range(p)]
    for u in range(1,p):
        counts = Counter()
        for v in range(p):
            a = u+p*v
            b = pow(a,3,p**3)//(p*p)
            counts[b] += 1
            B[b].setdefault(u,a)
        assert sum(c*c for c in counts.values()) <= 5*p
    b=max(range(p), key=lambda i:len(B[i]))
    A=sorted(B[b].values())
    n=len(A)
    assert 5*n>=p-1 and len({a%p for a in A})==n and all(a%p for a in A)
    cuberes=[pow(a,3,p**3) for a in A]
    assert max(cuberes)-min(cuberes)<p*p
    twos=Counter((a+b)%p**3 for a,b in product(cuberes,repeat=2))
    fours=Counter()
    for (s,ns),(t,nt) in product(twos.items(),repeat=2):
        fours[(s+t)%p**3]+=ns*nt
    E=sum(m*m for m in fours.values())
    assert E*(4*p*p+1)>=n**8
    print("prime-power concentration:",p,"unit roots",n,"occupied four-sums",len(fours),"modular energy",E)


if __name__=="__main__":
    c4()
    for p in (11,23,47,53):
        bins(p)
