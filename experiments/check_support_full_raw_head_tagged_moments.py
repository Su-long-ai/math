#!/usr/bin/env python3
"""Exact physical full-raw head tags and joint-output S4 counts in pure inert charts."""
from collections import Counter
from itertools import product

def test(p,a=1,b=3):
    assert p%3==2
    c=(a-b)%p
    root={x**3%p:x for x in range(p)}
    raw=[(x,root[(x**3-a)%p],X,root[(X**3-b)%p]) for x,X in product(range(p),repeat=2)]
    def joint(E,F):
        x,y,X,Y=E
        u,v,U,V=F
        j,r,k,s=[z%p for z in (x-y,X-Y,u-v,U-V)]
        d,e=(U-u+x-X)%p,(V-v+y-Y)%p
        A=c*k*s*(k-s)*(j-r)*(j*k-r*s)%p
        if not ((u-U)%p and d and e and A): return None
        H=(x**3-X**3+U**3-u**3)*((x-u)*pow(d,-1,p)+(y-v)*pow(e,-1,p)-1)%p
        return H,A

    M=[[joint(E,F) for F in raw] for E in raw]
    fibre_counts=[Counter(v for v in z if v is not None) for z in zip(*M)]
    largest=max(max(z.values(),default=0) for z in fibre_counts)

    # In this inert chart a physical target's actual two heads read both mates.
    # Off diagonal targets the forward/reverse multisets can meet only in each
    # target head cell. The same-target baseline includes every live pair.
    score=0
    for row in M:
        for ref in M:
            both=sum(z is not None and w is not None for z,w in zip(row,ref))
            eq=sum(z is not None and z==w for z,w in zip(row,ref))
            score+=both+eq*(eq-1)
    same_target=sum(sum(z.values())**2 for z in fibre_counts)
    off=0
    for i,F in enumerate(raw):
        for j in range(i):
            fold=Counter((row[i],row[j]) for row in M if row[i] is not None and row[j] is not None)
            off+=2*sum(v*v for v in fold.values())
    assert score==same_target+off
    assert score<4*p**6
    print(p,len(raw),largest,score,round(score/p**6,6))
for p in (5,11,17,23): test(p)
