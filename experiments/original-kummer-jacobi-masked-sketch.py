#!/usr/bin/env python3
"""Exact unit-Jacobi and four-corner/Walsh checks on physical scalar rosters."""
from collections import defaultdict,Counter
from functools import lru_cache
from itertools import product
from math import prod, gcd, isqrt
@lru_cache(None)
def fac(n):
    out=[]; p=2
    while p*p<=n:
        if n%p==0:
            e=0
            while n%p==0: n//=p; e+=1
            out.append((p,e))
        p=3 if p==2 else p+2
    if n>1:out.append((n,1))
    return tuple(out)
def unit(a,p):
    assert a
    while a%p==0:a//=p
    return a%p
@lru_cache(None)
def probe(d,a):
    assert d>0 and d%2 and a
    return prod((1 if pow(unit(a,p),(p-1)//2,p)==1 else -1)**e for p,e in fac(d))
def sf(a):
    return (-1 if a<0 else 1)*prod(p for p,e in fac(abs(a)) if e%2)
def split(d,a):
    u=sf(a); factors=fac(d)
    bad=prod(p**e for p,e in factors if u%p==0); g=d//bad
    assert gcd(g,u)==1
    return probe(bad,u)*prod((1 if pow(u%p,(p-1)//2,p)==1 else -1)**e for p,e in fac(g))
def get_roster(k):
    rows=defaultdict(list)
    for a,b,c,d in product(range(1,9),repeat=4):
        if len({a,b,c,d})<4:continue
        h=a-b; t=c-d; H=a*a+a*b+b*b+k; K=c*c+c*d+d*d+k
        s=h*H-t*K; x=t*H-h*K
        if s and x not in (0,s,-s):rows[s].append(((a,b,c,d),x))
    s=max(rows,key=lambda z:len({x for t,x in rows[z]}))
    seen=set(); r=[]
    for t,x in rows[s]:
        if x not in seen:seen.add(x);r.append((t,x))
    return s,r[:7]
checks=0; rectangles=0; spectrum=0
for d in range(1,850,2):
    for a,b in [(-12,30),(45,98),(121,-35),(-5,18),(2,17),(1,9)]:
        assert probe(d,a*b)==probe(d,a)*probe(d,b)==split(d,a*b)
        assert probe(d,a)==probe(d,sf(a));checks+=1
for k in (0,2):
    s,rows=get_roster(k); assert len(rows)>=4
    size=len(rows); inds=range(size)
    I=[[2*(y-x-2*s)*(x*(y-2*s)+s*s) for _,y in rows] for _,x in rows]
    mask=[[int(I[i][j]!=0 and (i+2*j)%5!=0) for j in inds] for i in inds]
    chosen=(7,33,55)
    vec={}
    for i,j in product(inds,repeat=2):
        if mask[i][j]:
            vec[i,j]=tuple(probe(d,I[i][j])*(-1)**(i+int(rows[j][0][0]%3==0)+j*t) for t,d in enumerate(chosen))
    counts=Counter(vec.values()); vals=list(product((1,-1),repeat=3)); total=len(vec)
    coeff=[]
    for bits in product((0,1),repeat=3):
        coeff.append(sum(counts[v]*prod(z for z,t in zip(v,bits) if t) for v in vals))
    assert 8*sum(t*t for t in counts.values())==sum(t*t for t in coeff);spectrum+=len(coeff)
    for D in (5,15,21,49,55,63,155):
        A=[[mask[i][j]*probe(D,I[i][j]) if mask[i][j] else 0 for j in inds] for i in inds]
        gram=sum(sum(A[i][j]*A[h][j] for j in inds)**2 for i,h in product(inds,repeat=2))
        rect=0
        for i,h,j,l in product(inds,repeat=4):
            if mask[i][j]*mask[i][l]*mask[h][j]*mask[h][l]:
                # Compute via the four labels' signed parity classes, not matrix products.
                rect+=prod(probe(D,sf(z)) for z in (I[i][j],I[h][j],I[i][l],I[h][l]));rectangles+=1
        assert gram==rect
# Conditional CRT tests: fixed q signs vs outside-q complete primitive averages.
for u in (-13,7,77,-35):
    m=8*3*5
    for a in (1,7,11,13,17):
        if gcd(a,m)>1:continue
        # Ordinary good-smooth complement; dividing bad factors out uses exactly this inner sum.
        v=4*abs(sf(u))
        assert sum(probe(a+m*j,u) for j in range(v) if gcd(a+m*j,2*abs(u))==1)==0
print("unit and squareclass identities",checks,"signed real rectangle products",rectangles,"Walsh checks",spectrum)
hist_checks=0
for k in (0,2):
    s,rows=get_roster(k); n=len(rows); B=[[1+((7*i+j)%3) if (2*i+j)%5 else 0 for j in range(n)] for i in range(n)]
    vals16={(i,j):2*(y-x-2*s)*(x*(y-2*s)+s*s) for i,(_,x) in enumerate(rows) for j,(_,y) in enumerate(rows)}
    for (i,j),z in vals16.items():
        if not z:B[i][j]=0
    for ds in ((9,25),(21,35),(15,77),(17,33)):
        raw={(i,j):sum((1<<t)*(probe(d,z)<0) for t,d in enumerate(ds)) for (i,j),z in vals16.items() if z}
        corr=[(raw.get((j,j),0)+j+2*raw.get((0,j),0))%4 for j in range(n)]
        for colour in sorted({r[0][0]%2 for r in rows}):
            js=[j for j in range(n) if rows[j][0][0]%2==colour]
            lhs=rhs=0
            for i in range(n):
                g=[0]*4; mass=sum(B[i][j] for j in js)
                for j in js:
                    if B[i][j]:g[raw[i,j]^corr[j]]+=B[i][j]
                # Conditional row mass, not a freely assigned level mass.
                lhs+=4*sum(t*t for t in g)-mass*mass
                perm=[(t*3+i)%4 for t in range(4)]
                assert sum(abs(4*g[t]-mass) for t in range(4))==sum(abs(4*g[perm[t]]-mass) for t in range(4))
            for j,h in product(js,repeat=2):
                hists=[0]*4
                for i in range(n):
                    if B[i][j]*B[i][h]:
                        ratio=vals16[i,j]*vals16[i,h]  # ratio has the same quadratic class as product
                        t=sum((1<<l)*(probe(d,ratio)<0) for l,d in enumerate(ds))
                        hists[t]+=B[i][j]*B[i][h]
                rhs+=4*hists[corr[j]^corr[h]]-sum(hists)
            assert lhs==rhs;hist_checks+=1
print("conditional original five-input histogram identities",hist_checks)