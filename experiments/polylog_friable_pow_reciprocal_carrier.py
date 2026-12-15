#!/usr/bin/env python3
"""Exact two-root powered carrier and common-retune ledgers on true smooth integers."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, product
from math import gcd, lcm, prod


def prime(n):
    if n<2: return False
    return all(n%d for d in range(2, int(n**.5)+1))


def smooth(x,y):
    for p in range(2,y+1):
        while x%p==0:
            x//=p
    return x==1


def main():
    a_slots=[(60*A,A) for A in (11,13,17)]
    d_slots=[(120*D,D) for D in (5,7)]
    B=(600,630,660,672,720,750,768,840,900,960,1000)
    assert all(512<x<=1024 and x%2==0 and smooth(x,18)
               for x in B+tuple(a for a,A in a_slots)+tuple(d for d,D in d_slots))
    r=Counter(b-c for b,c in product(B,repeat=2))
    pair=[(a-d,A*D) for (a,A),(d,D) in product(a_slots,d_slots)]
    assert len(pair)==len({P for beta,P in pair})
    true=sum(r[-beta] for beta,P in pair)
    assert true>0
    E=sum(w*w for w in r.values())
    checked=heavy=nonnull=0
    for m in (1,2,5,9):
        vals=[(Fraction(beta+h,P**m),beta+h,P,w)
              for beta,P in pair for h,w in r.items() if beta+h]
        mom=defaultdict(list)
        for i,(x,*_) in enumerate(vals):
            for j,(y,*_) in enumerate(vals[i:],i):
                mom[x+y].append((i,j))
        assert sum(len(z) for z in mom.values())==len(vals)*(len(vals)+1)//2
        for coords in mom.values():
            # Cross paired members as well as diagonals; the real norm uses both.
            for left,right in list(zip(coords,coords[1:]))[:4]+[(coords[0],coords[0])]:
                ids=left+right
                W=[vals[i] for i in ids]
                X=[val[2] for val in W]
                H=[val[1] for val in W]
                L=lcm(*X)
                coeffs=[(1 if i<2 else -1)*(L//P)**m for i,P in enumerate(X)]
                assert sum(c*h for c,h in zip(coeffs,H))==0 and all(H)
                sets=defaultdict(list)
                for p in (5,7,11,13,17):
                    I=tuple(i for i,P in enumerate(X) if P%p==0)
                    if I: sets[I].append(p)
                for I,ps in sets.items():
                    q=prod(ps)**m
                    assert all(gcd(coeffs[i],q)==1 for i in I)
                    assert all(coeffs[i]%q==0 for i in range(4) if i not in I)
                    assert sum(coeffs[i]*H[i] for i in I)%q==0
                    if len(I)==1: assert H[I[0]]%q==0
                    if len(I)>=2 and q>2048:
                        i,j=I[:2]
                        z=sum(coeffs[w]*H[w] for w in I if w!=j)
                        assert (-z*pow(coeffs[j],-1,q))%q==H[j]%q
                        heavy+=1
                    checked+=1
                nonnull+=left!=right
        assert nonnull>0

    two=real=lifted=0
    for m in (1,3,7):
        for p in (31,37,151,257):
            assert prime(p) and all(gcd(P,p)==1 for beta,P in pair)
            led=Counter()
            for b,P in pair:
                for h,w in r.items():
                    H=b+h
                    if H: led[H*pow(P**m,-1,p)%p,H%p]+=w
            value=sum(v*v for v in led.values())
            by_d=0
            for (b,P),(c,Q) in product(pair,repeat=2):
                if pow(P,m,p)!=pow(Q,m,p): continue
                # For nonzero modular H both denominator phases must match.
                by_d+=sum(w*z for (h,w),(k,z) in product(r.items(),repeat=2)
                          if b+h and c+k and (b+h)%p and (b+h-c-k)%p==0)
            assert value==by_d+led[0,0]**2
            if p==31:
                aux=311
                z=next(x for x in range(2,aux) if pow(x,p,aux)==1)
                assert prime(aux) and z!=1
                total=0
                for t,s in product(range(p),repeat=2):
                    W=0;Wbar=0
                    for (u,v),n in led.items():
                        r0=(t*u+s*v)%p
                        W+=n*pow(z,r0,aux); Wbar+=n*pow(z,-r0,aux)
                    total+=W*Wbar
                assert total%aux==p*p*value%aux
                lifted+=1
            two+=1
        for pp in ((31,37),(37,43),(103,107)):
            led=Counter()
            formula=0
            for b,P in pair:
                for h,w in r.items():
                    H=b+h
                    if H: led[(H,)+tuple(H*pow(P**m,-1,p)%p for p in pp)]+=w
            for (b,P),(c,Q) in product(pair,repeat=2):
                for h,w in r.items():
                    H=b+h
                    if H and all((H*(P**m-Q**m))%p==0 for p in pp):
                        formula+=w*r.get(H-c,0)
            assert formula==sum(x*x for x in led.values())
            real+=1
    print(f"powered same carrier: E_true={true}, gap energy={E}, {checked} exact coefficient congruences, "
          f"{heavy} heavy partial-bijection checks, {nonnull} nonidentical signed relations, "
          f"{two} joint modular lines, {lifted} full finite character averages, {real} joint real/modular reads")


if __name__=="__main__":
    main()
