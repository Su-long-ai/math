#!/usr/bin/env python3
"""Real root-gap obstruction, explicitly not a same-scalar-level obstruction."""
from collections import Counter
from math import gcd
from random import Random

B=900
M=B*B
X=5000
H=M//(10*X)
A=tuple(range(1,B+1))+tuple(B*h for h in range(2,B+2))
cubes={x:x**3 for x in A}
prime=[True]*(2*X+1)
prime[0]=prime[1]=False
for p in range(2,len(prime)):
    if prime[p] and p*p<len(prime):
        prime[p*p::p]=[False]*((len(prime)-1-p*p)//p+1)

def chord(gap):
    h=gap//B+1
    pair=(B*h,B*h-gap)
    assert pair[0] in cubes and pair[1] in cubes and pair[0]-pair[1]==gap
    return pair

def clean(p):
    raw=[min(x%p,(-x)%p) for x in A]
    scores=[min(cubes[x]%p,(-cubes[x])%p) for x in A]
    R,S=Counter(raw),Counter(scores)
    return {x for x,a,b in zip(A,raw,scores) if a and b and R[a]==S[b]==1}

def score(e):
    x,y=e
    return cubes[x]-cubes[y]

bank=[]
for q in range(X,2*X):
    if not prime[q]:
        continue
    live=clean(q)
    if len(live)*4>=len(A)*3:
        bank.append((q,live))
assert bank

def recipients(j,k):
    e,i=chord(j),chord(k)
    if len(set(e+i))<4:
        return []
    t=score(e)-score(i)
    out=[]
    for q,live in bank:
        if not j*k*(j-k)%q or any(x not in live for x in e+i):
            continue
        multiplier=-k*pow(j,-1,q)%q
        for a in range(1,H+1):
            b=multiplier*a%q
            if not 1<=b<=H or gcd(a,b)!=1 or a==b:
                continue
            r,s=j+q*a,k+q*b
            c,d=chord(r),chord(s)
            if len(set(e+i+c+d))<8 or any(x not in live for x in c+d):
                continue
            assert (r*s-j*k)%q**2==0 and r*s>j*k and k*a+j*b>0
            assert (score(e)-score(c))%q
            # Within an exact t layer, the target leading cubic difference lies in
            # at most three integers. The gap-only fan is not a true t fan.
            assert t!=score(c)-score(d)
            # Finite check of uniqueness of the large mark on this true raw pair.
            assert (r-j)%q==0 and (r-j)<X**2
            out.append((r,s,q,a,b))
    assert len({(r,s) for (r,s,_,_,_) in out})==len(out)
    return out

rng=Random(424042)
best=[]
for run in range(750):
    j,k=(rng.randrange(M//4,M//2) for _ in range(2))
    out=recipients(j,k)
    if len(out)>len(best):
        best=out
        seed=(j,k)
assert len(best)>=3, best
print(B,X,H,len(bank),seed,len(best),best)
