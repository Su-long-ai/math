#!/usr/bin/env python3
"""Finite checks for pure-cube unit conductor triangles."""

from math import gcd


def qminus(x,y):
    return x*x+x*y+y*y


def qplus(x,y):
    return x*x-x*y+y*y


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


def check_record(a,b,c,d):
    eps=a**3+d**3-b**3-c**3
    assert abs(eps)==1
    edge_data={
        "ab":(b-a,qminus(a,b),("a","b")),
        "ac":(c-a,qminus(a,c),("a","c")),
        "ad":(a+d,qplus(a,d),("a","d")),
        "bc":(b+c,qplus(b,c),("b","c")),
        "bd":(d-b,qminus(b,d),("b","d")),
        "cd":(d-c,qminus(c,d),("c","d")),
    }
    C={e:gcd(abs(L),abs(Q)) for e,(L,Q,uv) in edge_data.items()}
    vals={"a":a,"b":b,"c":c,"d":d}
    witnessed=0
    primes=set()
    for v in C.values():
        primes.update(pf(v))
    for ell in primes:
        if ell in (2,3):
            continue
        E=[e for e,v in C.items() if v%ell==0]
        if len(E)<3:
            continue
        # Complementary edges cannot occur, so a 3-edge non-star set is a triangle.
        common=set(edge_data[E[0]][2])
        for e in E[1:]:
            common &= set(edge_data[e][2])
        if common:
            continue
        tri=set()
        for e in E:
            tri |= set(edge_data[e][2])
        assert len(tri)==3
        assert all(vals[v]%ell==0 for v in tri)
        missing=({"a","b","c","d"}-tri).pop()
        x=vals[missing]
        # The exact sign depends on the missing role, but x^3 is ±1 mod ell^3.
        assert (x**3-1)%(ell**3)==0 or (x**3+1)%(ell**3)==0
        witnessed+=1
    return witnessed


def main():
    total=0
    tri=0
    # Scan enough positive roots to include nontrivial odd triangle examples.
    lim=90
    for a in range(1,lim+1):
        for b in range(a+1,lim+1):
            for c in range(b+1,lim+1):
                # Solve by scanning d; the range is small enough for regression.
                for d in range(c+1,lim+1):
                    if abs(a**3+d**3-b**3-c**3)!=1:
                        continue
                    total+=1
                    tri+=check_record(a,b,c,d)
    assert total>0
    assert tri>0  # e.g. (7,14,19,21) has a 7-triangle.
    print("pure-cube triangle checks: PASS", total, "unit records;", tri,
          "odd conductor triangles")


if __name__=="__main__":
    main()
