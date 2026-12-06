#!/usr/bin/env python3
"""Actual fifth-head affine/corner forecasts and scaled-normal exceptions."""
from collections import Counter, defaultdict
from itertools import product
from random import Random

def d(E,F):
    a,b,B,A=E
    h,k,K,H=F
    return A*h-b*K,a*H-B*k
def normal(E,scale):
    a,b,B,A=E
    alpha,beta=scale
    return beta*a,alpha*b,beta*B,alpha*A
def matrix_data(E,F,ee,ff,s):
    a,b,B,A=ee
    a1,b1,B1,A1=ff
    W=b*B1-b1*B
    if not W:
        return 'proportional lower block'
    c=b*a1-b1*a
    c1=a*B1-a1*B
    dn=b*A1-b1*A
    dn1=A*B1-A1*B
    assert c or c1
    if not c and dn*c1==W*W:
        assert E[0]*E[1]==F[0]*F[1]
        return 'same true gap product'
    if not c1 and dn1*c==W*W:
        assert E[0]*F[2]==F[0]*E[2]
        return 'same true first direction'
    return 'finite leading codegree'
def slopes(E):
    from fractions import Fraction
    a,b,B,A=E
    ans={Fraction(a,B),Fraction(b,A)}
    assert len(ans)==2
    return ans

rr=Random(456804)
total=Counter()
samples=Counter()
worst=0
for kk in (0,2,-3):
    banks=defaultdict(list)
    for x,y,u,v in product(range(-6,8), repeat=4):
        a,b=x-y,u-v
        A=x*x+x*y+y*y+kk
        B=u*u+u*v+v*v+kk
        s=a*A-b*B
        if a*b*A*B*s and 4*s!=a**3-b**3+4*kk*(a-b):
            banks[s].append((x,(a,b,B,A)))
    profiles=[(s,rows) for s,rows in banks.items() if len(rows)>8]

    def polys(kind):
        if kind=='affine':
            a,b=rr.choice(((1,0),(0,1),(1,-2),(3,1)))
            return lambda u,v: a*u+b*v
        if kind=='bilinear':
            a,b=rr.randrange(-8,9),rr.randrange(-8,9)
            return lambda u,v: u*v+a*u+b*v
        return lambda u,v: u*u*v*v-3*u*u+16*u*v+4*v

    for j in range(24000):
        s,rows=rr.choice(profiles)
        (_,E),(_,F)=rr.sample(rows,2)
        # Sometimes force c=0 identically before examining the cubic term.
        if j%2:
            ee=normal(E,(E[0],E[1]))
            ff=normal(F,(F[0],F[1]))
        else:
            scales=((-1,-3),(5,1),(-2,-2),(3,-1))
            ee=normal(E,rr.choice(scales))
            ff=normal(F,rr.choice(scales))
        total[matrix_data(E,F,ee,ff,s)]+=1

        if slopes(E)&slopes(F) or E[0]*E[1]==F[0]*F[1]:
            continue
        h,G=rr.choice(rows)
        kinds=('affine','bilinear','corner')
        r1,r2=rr.choice(kinds),rr.choice(kinds)
        P,Q=polys(r1),polys(r2)
        c1,c2=P(*d(E,G)),Q(*d(F,G))
        targets=[K for x,K in rows if x==h and P(*d(E,K))==c1 and Q(*d(F,K))==c2]
        assert targets and len(targets)<=16
        worst=max(worst,len(targets))
        samples[tuple(sorted((r1,r2)))]+=1

assert total['same true gap product'] and total['same true first direction']
assert len(samples)==6
print(sum(total.values()),"rescaled leading tests,",sum(samples.values()),
      "actual head-adaptive prediction pairs; max observed codegree",worst)
print(dict(sorted(total.items())),dict(sorted(samples.items())))
