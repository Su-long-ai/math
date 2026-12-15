#!/usr/bin/env python3
"""Exact prime-square joint/outer determinant-product and physical tag projections."""
from collections import Counter
from itertools import product
from math import prod


def det(u):
    return u[0]*u[3]-u[1]*u[2]


def az(u,v,t,k,l,q,twists=()):
    H=sum(x*y for x,y in zip(u,v))
    R=det(u)*prod(v)%q
    static=sum(x*y*c for x,y,c in zip(u,v,twists))
    return (H*(t+k*pow(R,-1,q)+l*R)+static)%q


def cyc(hist,p):
    q=len(hist)
    d=q//p
    return tuple(hist[r]-hist[r%d+(p-1)*d] for r in range((p-1)*d))


def outer(p,v,k,l,t):
    q=p*p
    b=[i for i in range(1,q) if i%p]
    hist=[0]*q
    for u in product(b,repeat=4):
        if det(u)%p:
            hist[az(u,v,t,k,l,q)]+=1
    station=[0]*q
    n=0
    for u in product(range(1,p),repeat=4):
        D=det(u)%p
        if not D:
            continue
        H=sum(x*y for x,y in zip(u,v))%p
        R=D*prod(v)%p
        A=t+k*pow(R,-1,p)+l*R
        B=-k*pow(R,-1,p)+l*R
        grad=(u[3],-u[2],-u[1],u[0])
        direct=[(A*vv+H*B*w*pow(D,-1,p))%p for vv,w in zip(v,grad)]
        for i in range(4):
            uu=u[:i]+(u[i]+p,)+u[i+1:]
            change=(az(uu,v,t,k,l,q)-az(u,v,t,k,l,q))%q
            assert change==p*direct[i]
        if not any(direct):
            assert H and (3*l*R*R+t*R-k)%p==0
            n+=1
            station[az(u,v,t,k,l,q)]+=p**4
    assert n<=4 and cyc(hist,p)==cyc(station,p)
    return n


def joint():
    p=5
    k,l=1,2
    checked=matched=gauge=0
    for u in product(range(1,p),repeat=4):
        D=det(u)%p
        if not D:
            continue
        U=(u[3],-u[2],-u[1],u[0])
        for v in product(range(1,p),repeat=4):
            w=[x*y%p for x,y in zip(u,v)]
            H=sum(w)%p
            R=D*prod(v)%p
            A=(k*pow(R,-1,p)+l*R)%p
            B=(-k*pow(R,-1,p)+l*R)%p
            assert A and B
            baseU=[(z*A+H*B*x*du*pow(D,-1,p))%p for z,x,du in zip(w,u,U)]
            baseV=[(z*A+H*B)%p for z in w]
            assert any(baseU+baseV)
            twists=(0,0,1,0)
            assert any((d+z*t)%p for d,z,t in zip(baseU+baseV,w*2,twists*2))
            critU=[-d%p for d in baseU]
            critV=[-d%p for d in baseV]
            if sum(critU)%p==sum(critV)%p:
                assert H==0 and critU==critV and all(critU)
                matched+=1
            if checked%1024==0:
                hist=[0]*(p*p)
                for j in range(p):
                    s=1+p*j;q=p*p
                    uu=tuple(s*x for x in u)
                    vv=tuple(pow(s,-1,q)*x for x in v)
                    hist[az(uu,vv,0,k,l,q)]+=1
                want=[0]*(p*p)
                if H==0:
                    want[az(u,v,0,k,l,p*p)]=p
                assert cyc(hist,p)==cyc(want,p)
                gauge+=1
            checked+=1
    assert matched and gauge
    return checked,matched,gauge


def true_tags():
    U=(7,8,9,10)
    V=(40,45,48,50)
    bytag=Counter();bytuple=Counter()
    exact=nonzero=deg=0
    for u in product(U,repeat=4):
        D=det(u)
        if not D:
            continue
        for v in product(V,repeat=4):
            a=(v[0],-v[1],-v[2],v[3])
            H=sum(x*y for x,y in zip(u,a))
            J=H*D*prod(a)
            assert (J==0)==(H==0)
            if H:
                nonzero+=1
                bytuple[(a,H,D)]+=1
                bytag[J]+=1
                deg+=a[2]*u[0]+a[3]*u[1]==0
            else:
                exact+=1
    assert exact and nonzero and deg
    assert max(bytuple.values())<=2*len(U)**2
    return exact,nonzero,len(bytag),deg


if __name__=="__main__":
    n=[outer(5,(1,1,1,3),1,2,0),outer(5,(1,1,1,1),1,2,0),outer(7,(1,2,3,5),1,1,0)]
    assert n[0]>0 and n[1:]==[0,0]
    j,m,g=joint()
    w,z,f,d=true_tags()
    print(f"outer determinant phase: {len(n)} complete comparisons {n}; joint {j} base points, {m} matched, {g} exact high-gauge ledgers")
    print(f"literal determinant tag: {w} physical zeros, {z} nonzero words, {f} exact tags, {d} degenerate coefficient branches")
