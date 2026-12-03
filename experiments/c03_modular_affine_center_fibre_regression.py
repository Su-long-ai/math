#!/usr/bin/env python3
"""C03 checkpoint 21 finite regression for the modular-center fibre mechanism.

The script checks, on a small depressed cubic fixture, that after fixing
a source record, exact (DeltaSigma, DeltaTau), exact level, and the square
residue Delta k^2 mod p, the target h residues are contained in at most
six classes and that each exact natural tuple has at most four records.
"""

from collections import defaultdict
from itertools import product


def P(x, kappa=1):
    return x**3 + kappa*x


def coords(q):
    x,y,z,w=q
    Sigma=x+y+z+w
    h=x-y-z+w
    Tau=x*x+y*y+z*z+w*w
    k=x*x-y*y-z*z+w*w
    D=P(x)-P(y)-P(z)+P(w)
    return D,Sigma,h,Tau,k


def main():
    A=range(1,9)
    p=13
    recs=[]
    fibres=defaultdict(list)
    for q in product(A, repeat=4):
        if len(set(q))<4:
            continue
        c=coords(q)
        recs.append((q,c))
        fibres[c].append(q)

    assert max(map(len,fibres.values())) <= 4

    checked=0
    max_h_res=0
    for q0,c0 in recs[:400]:
        D0,S0,h0,T0,k0=c0
        if D0==0 or D0%p:
            continue
        buckets=defaultdict(set)
        for q1,c1 in recs:
            D1,S1,h1,T1,k1=c1
            if D1!=D0:
                continue
            u=S1-S0
            if u==0 or u%p==0:
                continue
            z=T1-T0
            y=k1-k0
            key=(u,z,(y*y)%p)
            buckets[key].add(h1%p)
        for hs in buckets.values():
            max_h_res=max(max_h_res,len(hs))
            assert len(hs)<=6
        checked+=1

    print("C03 modular affine-center fibre regression: PASS")
    print("checked_sources =",checked)
    print("max_h_residue_classes =",max_h_res)


if __name__=="__main__":
    main()
