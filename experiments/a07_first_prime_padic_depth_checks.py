#!/usr/bin/env python3
"""Finite checks for A07 primitive-determinant p-adic depth and slope lattices."""

from math import gcd
from collections import Counter


def v_p(n,p):
    n=abs(n)
    e=0
    while n and n%p==0:
        e+=1
        n//=p
    return e


def primitive_slope_counts(q,B):
    counts=Counter()
    for u in range(-B,B+1):
        for v in range(-B,B+1):
            if v==0 or gcd(abs(u),abs(v))!=1 or gcd(v,q)!=1:
                continue
            lam=(u*pow(v,-1,q))%q
            if gcd(lam,q)==1:
                counts[lam]+=1
    return counts


def lattice_checks():
    tests=0
    for q in (17,29,49,121,169,289,529):
        for B in (3,5,8,12,18):
            counts=primitive_slope_counts(q,B)
            mx=max(counts.values(),default=0)
            assert mx <= 20*(1+B*B/q)
            tests+=1
    return tests


def determinant_checks():
    tests=0
    primes=(11,13,17,19)
    for p in primes:
        for e in (1,2,3):
            D=(p**e)*(p+2)
            for r in range(1,min(p,8)):
                s=1
                b=1
                a=D+r
                if a%p==0:
                    continue
                det=s*a-r*b
                assert det==D
                assert v_p(det,p)==e
                mod=p**(e+1)
                lhs=(s*pow(r,-1,mod))%mod
                rhs=(b*pow(a,-1,mod))%mod
                diff=(lhs-rhs)%mod
                assert diff%(p**e)==0
                assert diff%mod!=0
                Dstar=D//(p**e)
                digit=(diff//(p**e))%p
                expected=(Dstar*pow((r*a)%p,-1,p))%p
                assert digit==expected
                tests+=1
    return tests


if __name__=="__main__":
    print("slope lattice checks:",lattice_checks())
    print("exact determinant-depth checks:",determinant_checks())
    print("A07 first-prime p-adic depth checks: PASS")
