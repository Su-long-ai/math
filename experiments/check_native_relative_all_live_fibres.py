#!/usr/bin/env python3
"""Test native relative port fibres on complete small active target charts."""
from collections import Counter
from itertools import combinations, product
import sympy as sp


def series_check():
    q, t, u, v, k = sp.symbols("omega t u v k")
    z, w = 1/((1-q)*t), q/((1-q)*t)
    Q = lambda a,b:a*a+a*b+b*b+k
    # q is a primitive cube root here, not the modulus of the numerical check.
    mu = Q(w,v)/Q(z,u) - (w-v)/(z-u)
    expn = sp.series(mu, t, 0, 2).removeO()
    for i,want in [(0,q*q-q),(1,(1-q)*(u-q*q*v))]:
        N,D = sp.fraction(sp.cancel(expn.coeff(t,i)-want))
        assert sp.rem(N,q*q+q+1,q) == 0


def fixture(p, k):
    score = lambda x: (x*x*x+k*x)%p
    sing = lambda x: (3*x*x+k)%p==0
    sign = lambda x: min(x%p, -x%p)
    Q = lambda a,b:(a*a+a*b+b*b+k)%p
    X = range(1,p)
    inv = {u: pow(u,-1,p) for u in X}
    seen = {u: score(u) for u in X}
    source = []
    for u,v in product(X,repeat=2):
        if sign(u)==sign(v) or sing(u) or sing(v) or not Q(u,v):
            continue
        if sign(seen[u])==sign(seen[v]):
            continue
        source.append((u,v))
    target = [(z,w) for z,w in product(X,repeat=2) if z!=w]
    maps = {}
    for u,v in source:
        j = (u-v)%p
        G = (seen[u]-seen[v])%p
        Qc = Q(u,v)
        mp = {}
        for z,w in target:
            r = (z-w)%p
            jmr, zmu = (j-r)%p,(z-u)%p
            Qzu = Q(z,u)
            if not jmr or not zmu or not Qzu:
                continue
            mu = (Q(w,v)*inv[Qzu]-(w-v)*inv[zmu])%p
            lam = (Q(z,w)*inv[Qc]-r*inv[j])%p
            if not mu or not lam:
                continue
            zet = ((G-seen[z]+seen[w])*r*inv[jmr])%p
            theta = lam*inv[mu]%p
            mp[(z,w)] = zet,theta
        maps[u,v]=mp
    total, cap = 0, 0
    for c0,c1 in combinations(source,2):
        u,v = c0
        a,b = c1
        if len({sign(x) for x in (u,v,a,b)})!=4 or len({sign(seen[x]) for x in (u,v,a,b)})!=4:
            continue
        tot = Counter()
        m0,m1 = maps[c0],maps[c1]
        for root in m0.keys() & m1.keys():
            z0,t0 = m0[root]
            z1,t1 = m1[root]
            tot[(z0-z1)%p,t0*inv[t1]%p]+=1
        total+=1
        cap=max(cap,max(tot.values(),default=0))
    assert total > 0
    assert cap <= 20
    print(f"p={p}, k={k}, distinct fully clean source pairs={total}, max all live fibre={cap}")


if __name__=="__main__":
    series_check()
    for p,k in ((17,0),(17,1),(23,-1),(23,4)):
        fixture(p,k)
