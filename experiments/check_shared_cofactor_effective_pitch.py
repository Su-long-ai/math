#!/usr/bin/env python3
"""Exact local/effective pitches and honest paired allocation for fixed level."""
from itertools import product
from math import gcd, prod
from random import Random


def exponents(d):
    e={}
    p=2
    while p*p<=d:
        while d%p==0:
            e[p]=e.get(p,0)+1
            d//=p
        p+=1
    if d>1:e[d]=e.get(d,0)+1
    return e


def sqroot_part(d):
    return prod(p**(e//2) for p,e in exponents(d).items())


def gcdlabels(X,d,k):
    r=sqroot_part(d)
    if not k:
        return gcd(X,r)
    delta=3*X*X+4*k
    t=1
    for p,e in exponents(r).items():
        for j in range(1,e+1):
            if delta%(p**(2*j))==0:
                t*=p
            else:break
    return t


def local():
    rng=Random(842143)
    tested=0
    for d in range(2,310):
        for X in (*range(-12,13),0,2**9,3**8,5**7):
            for k in (0,-13,11,36):
                r=sqroot_part(d)
                t=gcdlabels(X,d,k)
                modulus=d//t
                residues={Y%modulus for Y in range(d)
                          if (X*X+X*Y+Y*Y+k)%d==0}
                assert len(residues) <= (4 if k else 1)*2**len(exponents(d))
                if not k:
                    assert all(Y%t==0 for Y in range(d)
                               if (X*X+X*Y+Y*Y)%d==0)
                else:
                    assert (3*X*X+4*k)%(t*t)==0
                tested+=1
    for _ in range(1000):
        p=rng.choice((2,3,5,7,11,13))
        d=p**rng.randint(1,4)
        X=rng.randint(-d*3,d*3)
        k=rng.randint(-30,30)
        t=gcdlabels(X,d,k)
        y={Y%(d//t) for Y in range(d) if (X*X+X*Y+Y*Y+k)%d==0}
        assert len(y)<=8
        tested+=1
    return tested


def actual():
    found=0
    for X,Y,Z,W in product(range(-10,11),repeat=4):
        h,u=X-Y,Z-W
        Q,D=X*X+X*Y+Y*Y,Z*Z+Z*W+W*W
        L=h*Q+u*D
        if not h*Q*u*D*L:continue
        d=gcd(Q,D)
        assert L%d==0
        r=sqroot_part(d)
        g1,g2=gcd(X,r),gcd(Z,r)
        R=r*gcd(r,abs(L//d))
        assert h%g1==0 and u%g2==0
        assert L%(d*gcd(g1,g2))==0
        assert g1*g2<=R and min(g1,g2)**2<=R
        found+=1
    return found


if __name__=='__main__':
    print(f"{local()} local shifted/monic effective-square pitches: PASS")
    print(f"{actual()} genuine nonzero score paired allocations: PASS")
