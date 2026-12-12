#!/usr/bin/env python3
"""Genuine joint triple residues and a marked late quadratic inventory."""
from collections import Counter, defaultdict
from itertools import product

A=(1,2,3,4,5,6,7,8,9,10,12,14,15,17,18,19,21,23,26,29,33,34)
PROPER=((1,12,2,34),(9,10,15,33))


def raw_gram(p,b):
    f={x:x**3+b*x for x in A}
    c=Counter(f[x]-f[y] for x,y in product(A,repeat=2) if (x-y)%p==0)
    n=len(A)
    assert c.pop(0)==n
    assert all(k!=0 for k in c)
    z2=sum(r*r for r in c.values())
    z3=sum(r*s*c.get(-d-e,0) for d,r in c.items() for e,s in c.items())
    assert z3>=0
    p2count=0
    for eps in [(1,1,1),(1,1,-1),(1,-1,-1)]:
        R=Counter((sum(f[y]*sgn for y,sgn in zip(Y,eps)),
                   tuple(y%p for y in Y)) for Y in product(A,repeat=3))
        off=sum(r*(r-1) for r in R.values())
        assert off==3*n*z2+z3
        p2count+=off
    return f,3*n*z2+z3,p2count


def marked(p,b):
    f,off,all_signed=raw_gram(p,b)
    n=len(A)
    B=max(Counter(x%p for x in A).values())
    L=max(Counter(f[x]+f[y] for x,y in product(A,repeat=2)).values())
    def smooth(t):
        return t%p!=0 and (27*t*t+16*b**3)%p!=0
    src=Counter()
    reps={}
    targets=defaultdict(list)
    triples=Counter((f[x]+f[y]+f[z],(x%p,y%p,z%p)) for x,y,z in product(A,repeat=3))
    for x,y,z,w in product(A,repeat=4):
        z0=f[x]+f[y]+f[z]+f[w]
        t=(f[x]+f[y])%p
        s=(z0-t)%p
        if not (smooth(t) and smooth(s)):
            continue
        if not all(v%p for v in (x,y,z,w)):
            continue
        src[z0,t]+=1
        reps.setdefault((z0,t),(x,y,z,w))
        targets[z0,t,w].append((x,y,z))
    assert max(src.values(),default=0)<=3*n*B*L
    deleted=0
    quadchecks=0
    exact_targets=0
    proper_kept=False
    for (z0,t,w),vv in targets.items():
        good=[]
        for v in vv:
            k=(z0-f[w],tuple(y%p for y in v))
            if triples[k]>1:
                deleted+=src[z0,t]
            else:
                good.append(v)
        if not good:
            continue
        exact_targets+=len(good)
        assert len(set(tuple(y%p for y in v) for v in good))==len(good)
        P=reps[z0,t]
        v0=good[(w+z0)%len(good)]
        if not b and w==PROPER[1][3] and PROPER[1][:3] in good and F(PROPER[0],b)==z0:
            P=PROPER[0]
            v0=PROPER[1][:3]
            proper_kept=True
        def read(v):
            return (sum(a*x*x for a,x in zip(P,v))+
                    w*v[0]+P[3]*v[1]+(t-w)*v[2])%p
        rhs=read(v0)
        passed=[v for v in good if read(v)==rhs]
        assert v0 in passed
        assert len(passed)<=18
        quadchecks+=1
    assert off>0 and all_signed==3*off
    assert deleted<=off*n*3*n*B*L
    print("native_late_true_inventory",dict(p=p,linear=b,n=n,raw_cap=B,
         proper_true_fixture_kept=proper_kept,joint_collision=off,
         deleted_marked_octets=deleted,affine_quadratic_checks=quadchecks,
         unaliased_true_targets=exact_targets))
    return proper_kept


def F(v,b):
    return sum(x**3+b*x for x in v)


if __name__=="__main__":
    assert F(PROPER[0],0)==F(PROPER[1],0) and len(set(PROPER[0]+PROPER[1]))==8
    keep=False
    for p in [5,11,17,23]:
        for b in [0,2]:
            keep |= marked(p,b)
    assert keep
    print("PASS: original signed triple collision counts and same-native late sections")
