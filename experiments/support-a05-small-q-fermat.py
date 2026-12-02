#!/usr/bin/env python3
"""Real fixed-t physical graph: nested raw aliases and switched cubic kernel."""
from collections import Counter, defaultdict
from cmath import exp, pi
from math import sqrt
A=range(1,71)
t,p=8253,131
C=defaultdict(list)
for x in A:
    for y in A:
        if x!=y: C[x**3-y**3].append((x,y))
E={}
for s,uv in C.items():
    for x,y in uv:
        for c,d in C.get(s-t,()):
            if len({x,y,c,d})==4:
                assert x**3-y**3-c**3+d**3==t
                E.setdefault((x,y),(x,y,c,d))
E=list(E.values())
assert t%p==0 and len(E)==248
for q in (5,11,17,23):
    assert t%q
    R=[]
    for x,y,c,d in E:
        h=(x**3-c**3)%q
        if not h or h==t%q or any(v%q==0 for v in (x,y,c,d)):
            continue
        r=x*pow(c,-1,q)%q
        assert r!=1
        R.append((x,y,c,d,h,r))
    outer=Counter(x%q for x in {row[0] for row in R})
    dm=Counter((x,c%q) for x,y,c,d,h,r in R)
    raw=Counter((x%q,c%q) for x,y,c,d,h,r in R)
    mu=Counter((h,r) for x,y,c,d,h,r in R)
    bh=Counter(h for x,y,c,d,h,r in R)
    alias=sum(v*v for v in raw.values())
    assert alias==sum(v*v for v in mu.values())
    assert alias<=max(outer.values())*sum(v*v for v in dm.values())
    count=sum(v*v for v in bh.values())
    assert q*count >= len(R)**2
    # use the physical ambient completion: frozen bad entries can be removed later.
    one,w,w2=(1,0),(0,1),(q-1,q-1)
    def mul(a,b):
        a0,a1=a;b0,b1=b
        return (a0*b0-a1*b1)%q,(a0*b1+a1*b0-a1*b1)%q
    def pw(a,n):
        z=one
        while n:
            if n%2:z=mul(z,a)
            a=mul(a,a)
            n//=2
        return z
    def div(a,b): return mul(a,pw(b,q*q-2))
    def g(r): return pw(div((r%q,q-1),((r+1)%q,1)),(q*q-1)//3)
    trans={one:1,w:exp(2j*pi/3),w2:exp(4j*pi/3)}
    const=pw((0,q-1),(q*q-1)//3)
    S=0
    for (h,r),u in mu.items():
        for k in range(1,q):
            v=mu.get((h,k),0)
            z=mul(const,div(g(r*k),mul(g(r),g(k))))
            S+=u*v*trans[z]
    assert abs(S)<=2*sqrt(q)*alias+1e-8
    print("q",q,"true edges",len(R),"true same-row pairs",count,"positive alias",alias,
          "sqrt upper",round(2*sqrt(q)*alias,2),"actual twist",round(abs(S),2))
print("ok: exact high-native-mark graph with all physical transitions retained")
