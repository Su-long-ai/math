#!/usr/bin/env python3
"""Exact pure singular-tag pitches, reverse readback, and uniform Hua bookkeeping."""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import gcd

def vp(a,p,e):
    a=abs(a)
    k=0
    while k<e and a%p==0:
        a//=p
        k+=1
    return k

crt_groups=0
tagged_roots=0
for p,e0 in [(2,6),(3,6),(5,4),(7,4),(11,3)]:
    for e in range(1,e0+1):
        D=p**e
        facts=defaultdict(set)
        for z in range(D):
            a=vp(z,p,e)
            A=pow(z,3,D)
            V=gcd(D,A)
            pitch=p**max(a,e-2*a)
            assert pitch**3*V**2>=D**3
            facts[A,a].add(z%pitch)
            tagged_roots+=1
        assert all(len(v)<=3 for v in facts.values())
        crt_groups+=len(facts)

pure_reverse=generic_reverse=strong=0
for AA,BB,DD in [(1,0,0),(1,0,-7),(3,2,-1),(6,1,5),(2,3,-2)]:
    def f(z): return AA*z**3+BB*z*z+DD*z
    def derivative(z): return 3*AA*z*z+2*BB*z+DD
    A=range(2,17)
    rr=defaultdict(list)
    for x,y,X,Y in product(A,repeat=4):
        C=f(x)-f(y)-f(X)+f(Y)
        if C and len({x,y,X,Y})==4:
            rr[C].append((x,y,X,Y))
    for C,rows in sorted(rr.items(),key=lambda v:-len(v[1]))[:20]:
        for E,F in combinations(rows,2):
            x,y,X,Y=E
            h,z,H,Z=F
            if len(set(E+F))!=8 or not derivative(z):continue
            G_E=f(x)-f(y)
            G_F=f(h)-f(z)
            t=G_E-G_F
            if not t:continue
            p=next((p for p in [5,7,11,13,17,19,23,29] if t%p==0),None)
            if p is None:continue
            d=abs(t)//p
            for rho in range(1,5):
                if d%rho:continue
                D=d//rho
                g=gcd(D,abs(derivative(z)))
                assert g==gcd(g,abs(t))
                assert (f(x)-(G_F+f(y)))==t and (f(y)-(f(x)-G_F))==-t
                for w in [x,y]:
                    assert gcd(g,abs(derivative(w)))<=gcd(abs(derivative(z)),abs(derivative(w)))
                    generic_reverse+=1
                if (AA,BB,DD)==(1,0,0):
                    V=gcd(D,z**3)
                    assert V==gcd(D,abs(f(h)-G_E))
                    assert t%V==0
                    assert all(gcd(V,3*w*w)<=3*gcd(z,w)**3 for w in [x,y])
                    assert abs(f(x)-(f(y)+C))<=2*max(X,Y)**3
                    assert abs(f(y)-(f(x)-C))<=2*max(X,Y)**3
                    pure_reverse+=1
                    strong+=(V>=3*min(x,y)*max(gcd(z,x),gcd(z,y))**3)
assert pure_reverse>100 and generic_reverse>500

hua_counts=[]
for AA,BB,DD,N in [(1,0,0,13),(1,-22,150,13),(3,2000,-10,12),(26,2,9,11)]:
    def f(z): return AA*z**3+BB*z*z+DD*z
    four=Counter(f(a)+f(b)-f(c)-f(d) for a,b,c,d in product(range(1,N+1),repeat=4))
    T=sum(v*v for v in four.values())
    deltas=Counter()
    zero_hk=0
    for h,k in product(range(1-N,N),repeat=2):
        seen=set()
        for x in range(1,N+1):
            if not all(1<=j<=N for j in (x+h,x+k,x+h+k)):continue
            b=f(x+h+k)-f(x+h)-f(x+k)+f(x)
            assert (b%(h*k)==0 and b not in seen) if h*k else b==0
            if not h*k: zero_hk+=1
            seen.add(b)
            deltas[b]+=1
    rhs=(2*N-1)*sum(value*four[-a] for a,value in deltas.items())
    assert T<=rhs and zero_hk<=2*N*N
    hua_counts.append((T,rhs))
print("CRT_groups",crt_groups,"CRT_roots",tagged_roots,"generic_reverse",generic_reverse,
      "pure_reverse",pure_reverse,"overheight_fixture",strong,"Hua",hua_counts)
