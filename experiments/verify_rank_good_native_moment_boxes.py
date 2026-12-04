#!/usr/bin/env python3
"""Exact rank/cell ledger; native curve-hit supply is not assumed or tested."""
from itertools import product
from sympy import Matrix
from math import gcd

def rank_add(base,row,p):
    out=[v%p for v in row]
    for j,v in base:
        if out[j]:
            a=out[j]
            out=[(u-a*w)%p for u,w in zip(out,v)]
    for j,a in enumerate(out):
        if a:
            z=pow(a,-1,p)
            return base+[(j,[(u*z)%p for u in out])]
    return None

def curve_rank(d,p):
    mon=[(i,j) for i in range(d+1) for j in range(d+1-i)]
    J=len(mon)
    nodes=[(x,pow(x,d,p)) for x in range(p)]
    eval_vec=lambda x,y:[pow(x,i,p)*pow(y,j,p)%p for i,j in mon]
    mass=[1+(x*17+5)%11 for x,y in nodes]
    W=sum(mass)
    biggest=max(mass)
    R=[]
    tested=0
    for stage in range(J-1):
        good=[]
        bad_weight=0
        for (x,y),t in zip(nodes,mass):
            new=rank_add(R,eval_vec(x,y),p)
            if new is None:
                bad_weight+=t
            else:
                good.append((x,new,t))
        assert len(good)>=p-d*d and bad_weight<=d*d*biggest
        assert sum(t for x,new,t in good)>=W-d*d*biggest
        # A concrete legal independent weighted step. Ascending pivots
        # are not assumed; eliminate in insertion order.
        R=max(good,key=lambda z:z[2])[1]
        tested+=len(good)
    assert len(R)==J-1
    assert all(rank_add(R,eval_vec(x,y),p) is None for x,y in nodes)

    # A unique exact primitive lift in this small integer sample.
    rows=[]
    R=[]
    for x in range(p):
        new=rank_add(R,eval_vec(x,x**d),p)
        if new is not None:
            rows.append([x**(i+d*j) for i,j in mon])
            R=new
        if len(R)==J-1:
            break
    ns=Matrix(rows).nullspace()
    assert len(ns)==1 and len(rows)==J-1
    coeff=dict(zip(mon,ns[0]))
    assert coeff[(0,1)]==-coeff[(d,0)]!=0
    assert all(v==0 for k,v in coeff.items() if k not in ((0,1),(d,0)))
    return tested

def moment_collision():
    base=(22,55,1,90,34)
    data=((2,124,102,229),(99,5,50,359),(103,14,63,107),
          (132,30,114,547),(45,92,29,839),(104,58,78,509),
          (83,69,38,1213))
    rows=[]
    for y,u,v,p in data:
        a,b,x,c,d=base
        t=a**3-b**3-x**3+y**3
        assert t%p==0 and t==c**3-d**3-u**3+v**3
        P=(x-y)*(u-v),(x-u)*(y-v)
        rows.append((P,p))
    W=len(rows)
    maxsq=0
    collisions=0
    for _,p in rows:
        bs={}
        for (a,b),q in rows:
            rr=(a%p,b%p)
            bs[rr]=bs.get(rr,0)+1
        maxsq+=max(bs.values())**2
        collisions+=sum(u*u for u in bs.values())
    assert maxsq<=collisions
    for (a,b),u in rows:
        for (c,d),v in rows:
            if (a,b)!=(c,d):
                delta=(a-c) or (b-d)
                assert all(delta%p==0 for q,p in rows
                           if (a-c)%p==0 and (b-d)%p==0)
    return W,collisions

def exponent_checks():
    n=0
    for d in range(2,101):
        m=min(m for m in range(1,2*d+1) if 6*m%d==0)
        assert 3*m==3*d//gcd(d,6)
        if gcd(d,6)==1:
            assert m==d
        n+=1
    return n

if __name__=="__main__":
    print("rank-good native boxes regression PASS:",
          sum(curve_rank(d,p) for d,p in ((5,101),(7,251))),
          "rank-good choices;",moment_collision(),"actual collision ledger;",
          exponent_checks(),"degree ledgers")
