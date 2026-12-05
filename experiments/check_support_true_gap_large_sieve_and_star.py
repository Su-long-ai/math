#!/usr/bin/env python3
"""Finite exact checks for actual signed gap projection and private star CRT.
These check the physical bookkeeping, not the asymptotic large sieve.
"""
from collections import Counter
from fractions import Fraction
from itertools import combinations, product
from math import prod

PAIRS = tuple(combinations(range(4), 2))

def cubic(x, b=0):
    return x*x*x + b*x

def row(a, h, u):
    return a, 6*h*u**3-h, 6*h*u**2, 6*h*u**3+h

def coded(quad, b=0):
    x,y,u,v=quad
    g=cubic(x,b)-cubic(y,b)
    return g-(cubic(u,b)-cubic(v,b)), x-y, u-v, g

def gap_energy():
    A=[-5,-3,-2,0,1,3,8,9]
    largest=0
    for b in (0,-1,3):
        for i,j in PAIRS:
            rem=tuple(k for k in range(4) if k not in (i,j))
            B=[tuple((-1 if k in (1,2) else 1)*x for x in A)
               for k in range(4)]
            upper=[(x+y,cubic(x,b)+cubic(y,b),x,-y)
                   for x,y in product(B[i],B[j])]
            lower=[cubic(x,b)+cubic(y,b)
                   for x,y in product(*(B[k] for k in rem))]
            level=Counter((g+d,J) for J,g,_,_ in upper for d in lower)
            energy=sum(c*c for c in level.values())
            diffs=Counter()
            for (J,g,x,y),(J1,g1,x1,y1) in product(upper,repeat=2):
                if J==J1:
                    z=g-g1
                    assert z==3*J*(y-y1)*(y+y1+J)
                    diffs[z]+=1
            lowdiff=Counter(g-g1 for g,g1 in product(lower,repeat=2))
            assert energy==sum(f*lowdiff[-z] for z,f in diffs.items())
            largest=max(largest, max(v for z,v in diffs.items() if z))
            for p in (5,7,11,19):
                for t,nr in Counter(t for t,_ in level).most_common(3):
                    vals={h:c for (tt,h),c in level.items() if tt==t}
                    masses=Counter()
                    for h,c in vals.items():
                        masses[h%p]+=c
                    n=sum(masses.values())
                    l2=sum((Fraction(masses[c],n)-Fraction(1,p))**2
                           for c in range(p))
                    Ramanujan=sum(x*y*(p-1 if (h-k)%p==0 else -1)
                                  for (h,x),(k,y) in product(vals.items(),repeat=2))
                    assert p*l2 == Fraction(Ramanujan,n*n)
    return largest

def primes_to(n):
    return [p for p in range(2,n+1)
            if all(p%d for d in range(2,int(p**.5)+1))]

def crt(items):
    x, m = 0, 1
    for a,p in items:
        x += ((a-x)*pow(m,-1,p)%p)*m
        m *= p
    return x,m

def star():
    target=row(11,49,17)
    t,r,s,g=coded(target)
    refs=[row(59,25,u) for u in range(3,39)]
    probe_left=[row(59,25,u) for u in range(3,52)]
    probe_right=[row(11,49,u) for u in range(3,52) if u!=17]
    assert target not in probe_left+probe_right
    M=max(abs(h) for R in refs+probe_left+probe_right+[target] for h in R)
    names=primes_to(6000)
    obs=[]
    W=Fraction(0)
    for R in refs:
        assert len(set(R+target))==8
        ti,j,k,G=coded(R)
        assert ti==t and 0 not in (j,k,r,s,j-r,k-s,G-g)
        W+=(G-g)*(Fraction(j,j-r)+Fraction(k,k-s)-1)
        obs.append((j,k,G-g))
    all_hit=Counter(p for p in names if p>=181 for j,k,_ in obs
                      if (j-r)*(k-s)%p==0)
    bank=set()
    left_coded=[coded(E) for E in probe_left]
    right_coded=[coded(E) for E in probe_right]
    for p in names:
        if p<181:
            continue
        for slot in (1,2):
            if {L[slot]%p for L in left_coded} & {R[slot]%p for R in right_coded}:
                bank.add(p)
    ports=[[],[]]
    for j,k,D in obs:
        for i,(gap,value) in enumerate(((j,r),(k,s))):
            for p in bank:
                if all_hit[p]==1 and (gap-value)%p==0 and D*gap%p:
                    raw=gap-value
                    pe=1
                    while raw%(pe*p)==0:
                        pe*=p
                    assert W.denominator%pe==0 and W.denominator%(pe*p)!=0
                    assert (W.numerator*pow(W.denominator//pe,-1,p)
                            -D*gap*pow(raw//pe,-1,p))%p==0
                    ports[i].append((gap%p,p))
    assert not ({p for _,p in ports[0]} & {p for _,p in ports[1]})
    pp=[]
    for v,port in zip((r,s), ports):
        z,P=crt(port)
        assert P>4*M and (z-v)%P==0
        assert sum(z+k*P==v for k in (-1,0,1))==1
        pp.append((len(port),P.bit_length()))
    return (t,M,len(bank),pp)

if __name__=="__main__":
    print("PASS exact factorized gap energy, peak offzero fibre",gap_energy())
    print("PASS genuine same-level early-bank private-star CRT",star())
