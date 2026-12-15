#!/usr/bin/env python3
"""Exact small positive multiplier-block and actual short-gap comparisons."""
from collections import Counter
from itertools import product
from math import gcd,isqrt


def smooth(n,Y):
    for p in range(2,isqrt(n)+1):
        if n%p==0:
            if p>Y:
                return False
            while n%p==0:
                n//=p
    return n<=Y


def corr(U,V,G):
    bad=Counter();good=Counter();dom=Counter()
    for u,v in product(U,repeat=2):
        g=gcd(u,v)
        target=bad if g>=G else good
        for a,b in product(V,repeat=2):
            target[u*a-v*b]+=1
    for g in {gcd(u,v) for u,v in product(U,repeat=2) if gcd(u,v)>=G}:
        W=[u for u in U if u%g==0]
        for u,v,a,b in product(W,W,V,V):
            dom[u*a-v*b]+=1
    assert all(w<=dom[d] for d,w in bad.items())
    r=Counter(a-b for a,b in product(V,repeat=2))
    direct=split=zero=0
    row=Counter()
    for u,v in product(U,repeat=2):
        g=gcd(u,v)
        if g>=G:
            continue
        l,ll=u//g,v//g
        assert gcd(l,ll)==1 and min(l,ll)>=min(U)/G
        R=Counter()
        for a,b in product(V,repeat=2):
            R[u*a-v*b]+=1
        w=sum(x*x for x in R.values())
        expect=sum(r[l*h]*r[ll*h] for h in range(-max(V),max(V)+1))
        assert expect==w
        direct+=w
        zero+=r[0]**2
        for d in r:
            if d and d%l==0:
                dd=d//l*ll
                if dd in r:
                    row[d]+=1
                    split+=r[d]*r[dd]
    assert split+zero==direct
    assert sum(v*v for v in good.values())<=len(U)**2*direct
    projected=sum(r[h]**2 for h in row)
    assert split<=max(row.values(),default=0)*projected
    return len(good),len(bad),split


if __name__=="__main__":
    ans=[corr([n for n in range(D,2*D+1) if smooth(n,13)],
              [n for n in range(1,V+1) if smooth(n,13)],G)
         for D,V,G in ((12,25,3),(20,37,4),(30,44,5),(19,30,8))]
    assert all(g and b and s for g,b,s in ans)
    print(f"actual distinct-dilate contractions: {len(ans)} stocks, {sum(a[0] for a in ans)} good frequencies, {sum(a[1] for a in ans)} discarded frequencies, {sum(a[2] for a in ans)} exact nonzero scaled-gap matches")
