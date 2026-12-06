#!/usr/bin/env python3
"""Actual fifth-head codegrees and universal leading-coefficient gates."""
from collections import defaultdict, Counter
from itertools import product

def cls(E,F,s):
    a,b,B,A=E
    a1,b1,B1,A1=F
    assert a*A-b*B==a1*A1-b1*B1==s!=0
    W=b*B1-b1*B
    if not W:
        if a1*b==a*b1 and A1*b==A*b1:
            assert E==F or E==tuple(-t for t in F)
            return 'proportional'
        return 'rank-one lower block'
    c=b*a1-b1*a
    c1=a*B1-a1*B
    d=b*A1-b1*A
    d1=A*B1-A1*B
    assert c or c1
    if c and c1:
        return 'quartic'
    if not c and d*c1==W*W:
        assert (a,b) in ((a1,b1),(-a1,-b1))
        return 'fixed gaps'
    if not c1 and d1*c==W*W:
        assert (a,B) in ((a1,B1),(-a1,-B1))
        return 'fixed first column'
    return 'cubic'

def trace(E,F):
    a,b,B,A=E
    h,k,K,H=F
    return a*H+A*h-b*K-B*k

def check(kappa):
    X=range(-5,8)
    banks=defaultdict(list)
    for a,b,c,d in product(X,repeat=4):
        h,k=a-b,c-d
        H=a*a+a*b+b*b+kappa
        K=c*c+c*d+d*d+kappa
        s=h*H-k*K
        if not h*k*K*s or 4*s==h**3-k**3+4*kappa*(h-k):
            continue
        banks[s].append((a,(h,k,K,H)))
    counts=Counter()
    checks=0
    worst=0
    bad={'proportional','fixed gaps','fixed first column'}
    for s,rows in banks.items():
        for i,(_,E) in enumerate(rows):
            for j,(_,F) in enumerate(rows[i:],i):
                tag=cls(E,F,s)
                counts[tag]+=1
                if tag in bad or (i+2*j+s)%13:
                    continue
                # All simultaneous exact forecasts, at each genuine head, in this cell.
                hist=Counter((x,trace(E,G),trace(F,G)) for x,G in rows)
                native_max=max(hist.values())
                assert native_max <= (8 if tag=='rank-one lower block' else 16)
                worst=max(worst,native_max)
                checks+=len(hist)
    assert {'quartic','cubic','fixed gaps','fixed first column','rank-one lower block'} <= set(counts)
    print(kappa,sum(counts.values()),checks,worst,dict(sorted(counts.items())))

for kappa in (0,2,-3):
    check(kappa)
