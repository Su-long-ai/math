#!/usr/bin/env python3
"""Finite checks for the variable-rotation true four-column construction."""
from fractions import Fraction
from itertools import combinations
from math import gcd, isqrt

AUX=(13,19,31,37)
SEEDS=((1,0,10),(0,1,2),(0,1,17),(0,1,7))
PRIMES=(563,587,599,647)
M=10**6
C=99438317611

def primality(p):
    return all(p%d for d in range(2,isqrt(p)+1))

def roots(u,v,w,a,b,d,mod=None):
    if mod is None:
        assert (a*v+b*w)%d==(-b*v+a*w)%d==0
        V,W=(a*v+b*w)//d,(-b*v+a*w)//d
    else:
        V,W=(a*v+b*w)*pow(d,-1,mod)%mod,(-b*v+a*w)*pow(d,-1,mod)%mod
    row=((u+v,u+V),(u-v,u+W),(u+w,u-V),(u-w,u-W))
    return row if mod is None else tuple((x%mod,y%mod) for x,y in row)

def factor(n):
    n=abs(n); out={}
    for a in range(2,isqrt(n)+1):
        if a*a>n: break
        while n%a==0:
            out[a]=out.get(a,0)+1
            n//=a
    if n>1: out[n]=out.get(n,0)+1
    return out

def rclass(t,k):
    f=factor(t.numerator)
    for p,e in factor(t.denominator).items():
        f[p]=f.get(p,0)-e
    return t<0 and k==2,tuple(sorted((p,e%k) for p,e in f.items() if e%k))

def v(n,p):
    n=abs(n); e=0
    while n%p==0:
        n//=p; e+=1
    return e

def rank3(a):
    a=[r[:] for r in a]; i=0
    for j in range(len(a[0])):
        k=next((k for k in range(i,len(a)) if a[k][j]%3),None)
        if k is None: continue
        a[i],a[k]=a[k],a[i]
        b=pow(a[i][j],-1,3)
        a[i]=[b*x%3 for x in a[i]]
        for k in range(len(a)):
            if k!=i:
                b=a[k][j]
                a[k]=[(x-b*y)%3 for x,y in zip(a[k],a[i])]
        i+=1
    return i

def add(P,Q,p):
    if P is None: return Q
    if Q is None: return P
    x,y=P;u,z=Q
    if x==u and (y+z)%p==0:return None
    m=(3*x*x*pow(2*y,-1,p) if x==u else (z-y)*pow(u-x,-1,p))%p
    X=(m*m-x-u)%p
    return X,(m*(x-X)-y)%p

def order(P,p):
    Q=P
    for j in range(1,p+2):
        if Q is None:return j
        Q=add(Q,P,p)
    raise AssertionError((P,p))

if __name__=="__main__":
    assert all(primality(p) and p%12==11 for p in PRIMES)
    for i,(r,seed) in enumerate(zip(AUX,SEEDS)):
        pairs=roots(*seed,3,4,5,mod=r*r)
        g=[x**3-y**3 for x,y in pairs]
        assert v(g[i],r)==1 and all(v(t,r)==0 for j,t in enumerate(g) if j!=i)
    rows=[roots(1287333,25024,57092,3,4,5),roots(1806136,54822,55697,5,12,13)]
    allraw=[x for R in rows for pair in R for x in pair]
    assert len(set(allraw))==16 and all(M<=x<=2*M for x in allraw)
    assert all(len({0,*(s*x%p for s in (-1,1) for x in allraw)})==33 for p in PRIMES)
    allg=[]; profile={}
    for j,row in enumerate(rows):
        gs=[x**3-y**3 for x,y in row]; hs=[x-y for x,y in row]
        assert sum(gs)==sum(hs)==0
        assert Fraction(hs[1],hs[2])==[Fraction(-1,3),Fraction(-1,5)][j]
        allg+=gs
        for k in (2,3):
            R={rclass(Fraction(x,y),k) for x,y in combinations(hs,2)}
            assert (False,()) not in R
            assert not (profile.get(k,set()) & R)
            profile[k]=R
        for i,(x,y) in enumerate(row):
            g=gs[i]; orders=[]
            assert (g-7*C**3)%PRIMES[i]==0
            for p in PRIMES:
                assert all((q+1)%p for q in PRIMES if q!=p)
                theta=pow(g*pow(7,-1,p)%p,pow(3,-1,p-1),p)
                X,Y=84*theta*pow(x-y,-1,p)%p,252*(x+y)*pow(x-y,-1,p)%p
                assert (Y*Y-X**3+432*49)%p==0 and theta
                orders.append(order((X,Y),p))
            # Prime-to-p injectivity and disjoint residue characteristics from
            # the opposite finite group orders rule out a torsion point.
            assert len(set(orders))>1
    witness=(283,29191,3,11,491,73,571,1061)
    assert all(primality(p) and p!=7 for p in witness)
    assert rank3([[v(g,p)%3 for g in allg] for p in witness])==8
    print(f"same scale {C}, p={PRIMES}, 16 fully signed-private roots, 8 independent score classes")
    print(rows)


def weighted_rows(u,v,w):
    V,W=3*v+4*w,-4*v+3*w
    return ((25*u+30*v,25*u+6*V),(25*u-30*v,36*u+5*W),
            (36*u+25*w,25*u-6*V),(36*u-25*w,36*u-5*W))

def weighted_check():
    seeds=((1,0,4),(0,1,0),(0,1,9),(0,1,9))
    for i,(r,seed) in enumerate(zip(AUX,seeds)):
        gs=[x**3-y**3 for x,y in weighted_rows(*seed)]
        assert v(gs[i],r)==1 and all(v(g,r)==0 for j,g in enumerate(gs) if j!=i)
    qs=(167,179,191,227)
    C0=973307251
    B0=10**7
    args=((467288,13689,28448),(461564,15028,32290))
    rows=[weighted_rows(*a) for a in args]
    xx=[z for row in rows for pair in row for z in pair]
    assert len(set(xx))==16 and all(B0<=x<=2*B0 for x in xx)
    assert all(primality(p) and p%12==11 for p in qs)
    assert all(len({0,*(s*x%p for s in (-1,1) for x in xx)})==33 for p in qs)
    allg=[]; squares=[]; profile={}
    for (u,a,b),row in zip(args,rows):
        gs=[x**3-y**3 for x,y in row]; hs=[x-y for x,y in row]
        assert sum(gs)==sum(hs)==0
        U=sum(x*x-y*y for x,y in row)
        assert U==176*(a-2*b)*(2*a+b) and all(U%p for p in qs)
        squares.append(U); allg.extend(gs)
        for k in (2,3):
            A={rclass(Fraction(x,y),k) for x,y in combinations(hs,2)}
            assert (False,()) not in A and not (profile.get(k,set())&A)
            profile[k]=A
        for i,((x,y),g) in enumerate(zip(row,gs)):
            assert (g-7*C0**3)%qs[i]==0
            orders=[]
            for p in qs:
                assert all((q+1)%p for q in qs if q!=p)
                theta=pow(g*pow(7,-1,p)%p,pow(3,-1,p-1),p)
                X,Y=84*theta*pow(x-y,-1,p)%p,252*(x+y)*pow(x-y,-1,p)%p
                assert theta and (Y*Y-X**3+432*49)%p==0
                orders.append(order((X,Y),p))
            assert len(set(orders))>1
    assert squares[0]!=squares[1]
    witness=(601,29,997,103,163,263,3464959,10391)
    assert all(primality(p) and p!=7 for p in witness)
    assert rank3([[v(g,p)%3 for g in allg] for p in witness])==8
    print(f"weighted-centre check: p={qs}, C={C0}, distinct nonzero square defects={squares}")

if __name__=="__main__":
    weighted_check()
