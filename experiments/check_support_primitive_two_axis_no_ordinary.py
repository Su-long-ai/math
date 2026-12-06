#!/usr/bin/env python3
"""Exact primitive Mahler packets with the actual ambient raw/CRT lookup."""
from itertools import permutations
from math import gcd, isqrt
from random import Random

CHORDS=((0,7),(4,1),(5,2),(3,6))
def raw(u,v):
    return (u+v,u-v,12*(u+v),12*(u-v),
            9*u+11*v,9*u-11*v,10*u+8*v,10*u-8*v)

def ext(a,b):
    if not b:
        return (abs(a), 1 if a>=0 else -1, 0)
    g,x,y=ext(b,a%b)
    return g,y,x-(a//b)*y
def dot(a,b):
    return a[0]*b[0]+a[1]*b[1]
def mul(k,a):
    return (k*a[0],k*a[1])
def add(a,b):
    return (a[0]+b[0],a[1]+b[1])
def nearest(a,b):
    return (2*a+b)//(2*b)

def reduced(a,b):
    while True:
        if dot(a,a)>dot(b,b):
            a,b=b,a
        m=nearest(dot(a,b),dot(a,a))
        if not m:
            return a,b
        b=add(b,mul(-m,a))

def primes(p,q):
    assert all(z>3 and all(z%i for i in range(2,isqrt(z)+1)) for z in (p,q))
    assert p%3==q%3==2
    m=p*q
    c=(-273*pow(1727,-1,p))%p
    d=next(x for x in range(1,q) if (135*x*x+47)%q==0)
    l=(c+p*((d-c)*pow(p,-1,q)%q))%m
    return l,m

def progression(p,q):
    l,m=primes(p,q)
    a,b=reduced((m,0),(l,1))
    # Finite miniature: search the small, deep cone directly.  The proof
    # instead uses a nearest lattice point and a constant perturbation.
    v=min(((l*v % m,v) for v in range(1,20*p)
           if 30*v<l*v % m<100*v and gcd(l*v % m,v)==1
           and (l*v % m)%p and (l*v % m)%q), key=lambda z:z[0])
    r,s=(v[0]-l*v[1])//m,v[1]
    D,c,e=ext(r,s)
    assert D==1
    w=(c*l-e*m,c)
    w=add(w,mul(-nearest(dot(v,w),dot(v,v)),v))
    assert abs(w[0]*v[1]-w[1]*v[0])==m
    offset=0
    while not (w[0]+offset*v[0] > 20*(w[1]+offset*v[1]) > 0):
        offset+=1
    return w,v,offset

def signed_unique(p,S):
    return len({min(x%p,(-x)%p) for x in S})==len(S) and all(x%p for x in S)
def scores(row):
    return [row[i]**3-row[j]**3 for i,j in CHORDS]

def check(p,q):
    w,b,k0=progression(p,q)
    m=p*q
    rows=[]
    for k in range(k0,k0+80):
        u,v=add(w,mul(k,b))
        if gcd(u,v)!=1:
            continue
        assert u>20*v>0
        a=raw(u,v)
        G=scores(a)
        s,t=G[0]-G[1],G[0]-G[2]
        assert G[2]-G[3]==s==-(1727*u+273*v)*(u*u+3*v*v)
        assert G[1]-G[3]==t==76*v*(135*u*u+47*v*v)
        assert s%p==t%q==0 and s%q and t%p and abs(s*t)>0
        assert gcd(gcd(s,t),m)==1
        ds=[a[i]-a[j] for i,j in CHORDS]
        assert all(h%l0 for l0 in (p,q) for h in
                   (ds[0]-ds[1],ds[2]-ds[3],ds[0]-ds[2],ds[1]-ds[3]))
        rows.append(a)

    chosen=[]
    A=set()
    for row in rows:
        trial=A.union(row)
        if len(trial)!=len(A)+8 or not all(signed_unique(l,trial) for l in (p,q)):
            continue
        target={x%m for R in chosen+[row] for x in scores(R)}
        if len(target)!=4*(len(chosen)+1):
            continue
        count={g:0 for g in target}
        for u,v in permutations(trial,2):
            g=(u**3-v**3)%m
            if g in count:
                count[g]+=1
        if all(c==1 for c in count.values()):
            chosen.append(row)
            A=trial
        if len(chosen)==9:
            break
    assert len(chosen)>=8, (p,q,len(chosen))

    # Pad in a finite interval while preserving each exact CRT dictionary entry.
    M=max(max(A)+150000,300000)
    assert M<m
    n=max(180,min(1400,p//3,isqrt(M)//5),len(A)+30)
    rr=Random(p*q)
    wanted={s%m for row in chosen for s in scores(row)}
    while len(A)<n:
        u=rr.randrange(1,M+1)
        if u in A or not all(signed_unique(l,A|{u}) for l in (p,q)):
            continue
        if any((u**3-v**3)%m in wanted or (v**3-u**3)%m in wanted for v in A):
            continue
        A.add(u)
    count={g:0 for g in wanted}
    first={g%p:0 for g in wanted}
    for u,v in permutations(A,2):
        g=u**3-v**3
        if g%m in count:
            count[g%m]+=1
        if g%p in first:
            first[g%p]+=1
    assert all(c==1 for c in count.values())
    assert max(first.values())<=20*(1+n*n//p)
    print(p,q,len(A),len(chosen),max(A),max(first.values()),
          "primitive full-raw/CRT gates PASS")

unit=raw(-273,1727)
for i,mate in enumerate((1,0,3,2)):
    goal=scores(unit)[i]
    assert {(a,b) for a,b in permutations(range(8),2)
            if unit[a]**3-unit[b]**3==goal}=={CHORDS[i],CHORDS[mate]}

for p,q in ((2837,5657),(16937,33857),(36677,45137)):
    check(p,q)
