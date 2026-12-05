#!/usr/bin/env python3
"""True critical-height Hensel fixture for the fresh p-pole, depth three only."""
from collections import Counter
from fractions import Fraction
from itertools import permutations, product

def base(p,h):
    out=[]
    for r in range(1,p):
        s=pow(r,3,p)
        ell=(((s+p*h-r**3)//p)*pow(3*r*r,-1,p))%p
        u=r+p*ell
        assert u**3%(p*p)==s+p*h
        out.append(u)
    return out

def data(E,p):
    x,y,u,v=E
    G=x**3-y**3
    t=G-u**3+v**3
    return t,t%p**3,(x-y)%p,x-y,u-v,G

def clean(E,F,p):
    tz,t,_,j,k,G=data(E,p)
    sz,s,_,r,v,g=data(F,p)
    if s!=t or s%p==0 or tz==sz or (j-r)%p or (j-r)%p**2==0 or (k-v)%p==0:
        return False
    L=[min(x%p,(-x)%p) for x in E+F]
    return len(set(L))==8 and (G-g)%p!=0

def fixture(p=23,K=2):
    assert p%3==2 and p>2*K
    all_bases=[base(p,h) for h in range(p)]
    def gap_energy(B):
        return sum(x*x for x in Counter((u-v)%(p*p) for u,v in product(B,repeat=2)).values())
    h=min(range(p),key=lambda i:gap_energy(all_bases[i]))
    B=all_bases[h]
    energy=gap_energy(B)
    assert energy<=7*p*p
    A=[x+p*p*k for x,k in product(B,range(K))]
    assert len(set(A))==len({pow(x,3,p**3) for x in A})
    assert {x%p for x in A}==set(range(1,p))
    target=Counter(x%p for x in A)
    assert set(target.values())=={K}
    banks={}
    found=None
    for E in permutations(A,4):
        if len({min(x%p,(-x)%p) for x in E})!=4:
            continue
        _,t,c,*_=data(E,p)
        if not t%p:
            continue
        key=t,c
        edges=banks.setdefault(key,[])
        for F in edges:
            if clean(E,F,p):
                found=(E,F)
                break
        if found:
            break
        edges.append(E)
    assert found
    E,F=found
    tz,t,_,j,k,G=data(E,p)
    sz,s,_,r,v,g=data(F,p)
    H=(G-g)*(Fraction(j,j-r)+Fraction(k,k-v)-1)
    assert H.denominator%p==0 and H.denominator%(p*p)!=0
    assert H.numerator*pow(H.denominator//p,-1,p)%p == ((G-g)*j*pow((j-r)//p,-1,p))%p
    return p,K,h,A,E,F,tz,sz,t,energy,H

if __name__=="__main__":
    p,K,h,A,E,F,tz,sz,t,en,H=fixture()
    print(f"PASS p={p}, n={len(A)}, h={h}, M={max(A)}, base mod-p² gap energy={en}")
    print(f"E={E}, F={F}, exact scores {tz}, {sz}, equal only in local check mod p³ as {t}; ord_p(den H)=1; pH mod p={(H.numerator*pow(H.denominator//p,-1,p))%p}")
