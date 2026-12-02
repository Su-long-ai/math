#!/usr/bin/env python3
"""Exact checks for the pure-cube composite triangle conductor modulus."""

from math import gcd


def qminus(x,y):
    return x*x+x*y+y*y


def qplus(x,y):
    return x*x-x*y+y*y


def vp(n,p):
    n=abs(n)
    t=0
    while n and n%p==0:
        t+=1
        n//=p
    return t


def pf(n):
    n=abs(n)
    out=[]
    p=2
    while p*p<=n:
        if n%p==0:
            out.append(p)
            while n%p==0:n//=p
        p+=1
    if n>1:out.append(n)
    return out


def audit(a,b,c,d):
    eps=a**3+d**3-b**3-c**3
    assert abs(eps)==1
    edges={
        "ab":(b-a,qminus(a,b),("a","b")),
        "ac":(c-a,qminus(a,c),("a","c")),
        "ad":(a+d,qplus(a,d),("a","d")),
        "bc":(b+c,qplus(b,c),("b","c")),
        "bd":(d-b,qminus(b,d),("b","d")),
        "cd":(d-c,qminus(c,d),("c","d")),
    }
    C={e:gcd(abs(L),abs(Q)) for e,(L,Q,uv) in edges.items()}
    vals={"a":a,"b":b,"c":c,"d":d}
    # Each entry is (missing vertex, the three edges among the other vertices).
    triangles=[
        ("a",("bc","bd","cd")),
        ("b",("ac","ad","cd")),
        ("c",("ab","ad","bd")),
        ("d",("ab","ac","bc")),
    ]
    checked=0
    for missing,es in triangles:
        tri={"a","b","c","d"}-{missing}
        G=0
        for v in tri:
            G=gcd(G,vals[v])
        J=0
        for e in es:
            J=gcd(J,C[e])
        assert J>0
        assert (3*G*G)%J==0

        x=vals[missing]
        assert (x**3-1)%(G**3)==0 or (x**3+1)%(G**3)==0

        for ell in set(sum((pf(C[e]) for e in es),[])):
            t=min(vp(C[e],ell) for e in es)
            if not t:
                continue
            if ell==3:
                assert t<=1+2*min(vp(vals[v],3) for v in tri)
            else:
                assert t<=2*min(vp(vals[v],ell) for v in tri)
            checked+=1
    return checked


def main():
    total=0
    checked=0
    lim=85
    for a in range(1,lim+1):
        for b in range(a+1,lim+1):
            for c in range(b+1,lim+1):
                for d in range(c+1,lim+1):
                    if abs(a**3+d**3-b**3-c**3)!=1:
                        continue
                    total+=1
                    checked+=audit(a,b,c,d)
    assert total>0 and checked>0
    print("pure-cube composite triangle checks: PASS",total,
          "unit records;",checked,"prime-primary triangle layers")


if __name__=="__main__":
    main()
