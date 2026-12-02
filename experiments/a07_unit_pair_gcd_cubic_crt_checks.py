#!/usr/bin/env python3
"""Exact checks for the pure-cube unit pair-gcd cubic CRT."""

from math import gcd


def pf(n):
    n=abs(n)
    out=[]
    p=2
    while p*p<=n:
        if n%p==0:
            out.append(p)
            while n%p==0:
                n//=p
        p+=1
    if n>1:
        out.append(n)
    return out


def strip_primes(n, bad):
    out=1
    n=abs(n)
    p=2
    while p*p<=n:
        if n%p==0:
            q=1
            while n%p==0:
                q*=p
                n//=p
            if p not in bad:
                out*=q
        p+=1
    if n>1 and n not in bad:
        out*=n
    return out


def audit(a,b,c,d):
    eps=a**3+d**3-b**3-c**3
    assert abs(eps)==1

    roots={"a":a,"b":b,"c":c,"d":d}
    edges={
        "ad":(("a","d"),a**3+d**3),
        "bc":(("b","c"),b**3+c**3),
        "cd":(("c","d"),d**3-c**3),
        "ab":(("a","b"),b**3-a**3),
        "bd":(("b","d"),d**3-b**3),
        "ac":(("a","c"),c**3-a**3),
    }
    g={}
    for e,(uv,P) in edges.items():
        x,y=(roots[v] for v in uv)
        g[e]=gcd(x,y)
        assert P % (g[e]**3) == 0

    matchings=[("ad","bc"),("cd","ab"),("bd","ac")]
    for ep,em in matchings:
        assert edges[ep][1]-edges[em][1]==eps
        assert gcd(g[ep],g[em])==1
        mod=(g[ep]*g[em])**3
        assert edges[ep][1] % (g[ep]**3) == 0
        assert (edges[ep][1]-eps) % (g[em]**3) == 0
        assert (edges[em][1]+eps) % (g[ep]**3) == 0
        assert edges[em][1] % (g[em]**3) == 0
        # Both exact scores occupy the CRT class modulo the combined cube modulus.
        assert (edges[ep][1] - (edges[em][1]+eps)) % mod == 0

    # Prime support of exact pair gcds is either one edge or a triangle.
    primes=set()
    for x in roots.values():
        primes.update(pf(x))
    triangle_primes=set()
    for p in primes:
        verts={v for v,x in roots.items() if x%p==0}
        E=[e for e,(uv,P) in edges.items() if all(v in verts for v in uv)]
        if len(verts)>=3:
            triangle_primes.add(p)
        assert len(verts)<=3
        if len(E)>1:
            assert len(verts)==3 and len(E)==3

    gamma={e:strip_primes(val,triangle_primes) for e,val in g.items()}
    elist=list(gamma)
    for i,e in enumerate(elist):
        for ee in elist[i+1:]:
            assert gcd(gamma[e],gamma[ee])==1

    prod=1
    for val in gamma.values():
        prod*=val
    assert (a*b*c*d) % (prod*prod) == 0
    return prod


def main():
    total=0
    maxprod=0
    lim=90
    for a in range(1,lim+1):
        for b in range(a+1,lim+1):
            for c in range(b+1,lim+1):
                for d in range(c+1,lim+1):
                    if abs(a**3+d**3-b**3-c**3)!=1:
                        continue
                    total+=1
                    maxprod=max(maxprod,audit(a,b,c,d))
    assert total>0
    print("unit pair-gcd cubic CRT checks: PASS",total,
          "unit records; max private product",maxprod)


if __name__=="__main__":
    main()
