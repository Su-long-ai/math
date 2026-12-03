#!/usr/bin/env python3
"""Genuine fixed-E7 one-column two-erasure matching, exact integer arithmetic."""
from collections import defaultdict
from functools import lru_cache
from itertools import combinations
from math import gcd, isqrt, prod

B = -432*49

def add(P, Q, p):
    if P is None: return Q
    if Q is None: return P
    x,y = P
    u,v = Q
    if x==u and (y+v)%p==0: return None
    m=((3*x*x)*pow(2*y,-1,p) if x==u else (v-y)*pow(u-x,-1,p))%p
    X=(m*m-x-u)%p
    return X,(m*(x-X)-y)%p

@lru_cache(None)
def order(P,p):
    Q=P
    for j in range(1,p+2):
        if Q is None: return j
        Q=add(Q,P,p)
    raise AssertionError((P,p))

@lru_cache(None)
def cubeclass(g):
    for d in range(2,isqrt(g)+1):
        if d**3>g: break
        while g%d**3==0: g//=d**3
    return g

def verify(primes):
    N=prod(primes); M=isqrt((N-1)//2)
    assert N>2*M*M
    p0=primes[0]
    cols=[]; inverses={}
    for x in range((3*M+3)//4,M+1):
        for y in range((M+3)//4,M//2+1):
            g=x**3-y**3; h=x-y; s=x+y
            if g%p0!=7 or any(g%p==0 for p in primes): continue
            if x//gcd(x,y)<=p0: continue
            vs=[]
            for p in primes:
                theta=pow(g*pow(7,-1,p)%p,pow(3,-1,p-1),p)
                X,Y=84*theta*pow(h,-1,p)%p,252*s*pow(h,-1,p)%p
                assert (Y**2-X**3-B)%p==0
                vs.append((X,Y))
            vs=tuple(vs)
            # A torsion point would have equal orders at this pair of places:
            # prime-to-residue-character reduction injects and neither residue
            # characteristic appears in the order of the opposite full group.
            contrasts=[(i,j) for i,j in combinations(range(len(primes)),2)
                       if (primes[i]+1)%primes[j] and (primes[j]+1)%primes[i]]
            if not any(order(vs[i],primes[i]) != order(vs[j],primes[j])
                       for i,j in contrasts): continue
            if vs in inverses:
                X,Y=inverses[vs]
                assert x*Y==X*y
            inverses[vs]=(x,y)
            cols.append(((x,y),cubeclass(g),vs))
    # A representative list is enough for the tiny finite regression.
    bins=defaultdict(list)
    for i,(A,d,vs) in enumerate(cols):
        for j in range(i):
            C,e,ws=cols[j]
            if d==e or len(set(A+C))!=4: continue
            if not all(len({0, *(sign*x % p for sign in (-1,1) for x in A+C)})==9
                       for p in primes): continue
            target=tuple(add(V,W,p) for V,W,p in zip(vs,ws,primes))
            assert any(t is not None for t in target)
            bins[target].append((A,C,d,e))
    for target,rows in sorted(bins.items(),key=lambda row:-len(row[1])):
        U=set(); D=set(); pack=[]
        for A,C,d,e in rows:
            if U.intersection(A+C) or D.intersection((d,e)): continue
            pack.append((A,C,d,e)); U.update(A+C); D.update((d,e))
        if len(pack)>=3:
            print(primes,M,len(cols),len(pack),target,pack[:3])
            return
    raise AssertionError((primes,M,len(cols),max(map(len,bins.values()))))

if __name__ == "__main__":
    verify((17,23,29,41))
    verify((23,29,41,47))
