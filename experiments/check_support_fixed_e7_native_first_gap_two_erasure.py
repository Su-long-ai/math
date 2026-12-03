#!/usr/bin/env python3
"""A native first-gap moment with its actual fixed-E7 elliptic sum."""
from collections import Counter
from itertools import product

B = -432*49

def neg(P,p): return None if P is None else (P[0],-P[1]%p)

def add(P,Q,p):
    if P is None: return Q
    if Q is None: return P
    x,y=P; u,v=Q
    if x==u and (y+v)%p==0: return None
    slope=(3*x*x*pow(2*y,-1,p) if x==u else (v-y)*pow(u-x,-1,p))%p
    t=(slope*slope-x-u)%p
    return t,(slope*(x-t)-y)%p

def raw(P,p,C):
    X,Y=P
    h=84*C*pow(X,-1,p)%p
    s=Y*h*pow(252,-1,p)%p
    x,y=(s+h)*pow(2,-1,p)%p,(s-h)*pow(2,-1,p)%p
    assert (x**3-y**3-7*C**3)%p==0
    return x,y

def verify(p,C):
    E=[(x,y) for x in range(p) for y in range(p) if (y*y-x*x*x-B)%p==0]
    assert len(E)==p and all(x for x,_ in E)
    assert {raw(P,p,C) for P in E}=={(x,y) for x in range(p) for y in range(p)
                                   if (x**3-y**3-7*C**3)%p==0}
    sharp=0; cases=0
    gaps={P:(raw(P,p,C)[0]-raw(P,p,C)[1])%p for P in E}
    for T,(eps,eta) in product([None]+E,product((-1,1),repeat=2)):
        counts=Counter()
        for P in E:
            Q=add(T,neg(P,p),p)
            if Q is None: continue
            L=(eps*gaps[P]+eta*gaps[Q])%p
            f=(eps*pow(P[0],-1,p)+eta*pow(Q[0],-1,p))%p
            assert L==(84*C*f)%p
            if T is None and eps!=eta:
                # Undo the assigned group signs: both original physical chords
                # are equal mod p, so the raw mask forbids this private lift.
                assert (P if eps==1 else neg(P,p))==(Q if eta==1 else neg(Q,p))
                assert L==0
            counts[L]+=1
        if not (T is None and eps!=eta):
            assert max(counts.values(),default=0)<=4
            sharp=max(sharp,max(counts.values(),default=0))
            cases+=1
    print(f"p={p} C={C}, nonconstant cases={cases}, sharp observed max={sharp}")
    return sharp

def barrier_fixture():
    # Three truly different representations have the same original four-place
    # group value. The new native-gap datum distinguishes them at p=23.
    pairs=[((627,292),(616,215)),((634,249),(632,363)),((715,323),(624,379))]
    primes=(23,29,41,47)
    observed=[]
    for pairs2 in pairs:
        sums=[]
        for p in primes:
            pts=[]
            for x,y in pairs2:
                g=x**3-y**3; h=x-y
                theta=pow(g*pow(7,-1,p)%p,pow(3,-1,p-1),p)
                pts.append((84*theta*pow(h,-1,p)%p,252*(x+y)*pow(h,-1,p)%p))
                if p==primes[0]:
                    assert theta==1 and raw(pts[-1],p,1)==(x%p,y%p)
            sums.append(add(*pts,p))
        observed.append(tuple(sums))
    assert len(set(observed))==1
    gaps=[sum(x-y for x,y in row)%primes[0] for row in pairs]
    assert len(set(gaps))==3
    print(f"same group value={observed[0]}, new native gap residues={gaps}")

if __name__=="__main__":
    assert max(verify(p,2) for p in (11,17,23,29,41,47,53,59))==4
    barrier_fixture()
