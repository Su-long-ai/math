#!/usr/bin/env python3
"""Finite checks of marked congruences and actual-square peaks of the enlarged kernel."""
from collections import Counter
from cmath import exp
from fractions import Fraction
from itertools import combinations, product
from math import gcd, isqrt, pi, prod


def mul(A,B):
    C=Counter()
    for (x,r),(y,s) in product(A.items(),B.items()):
        C[x+y]+=r*s
    return C


def marked(A,poly,primes):
    B=Counter(poly(a)-poly(b) for a in A for b in A if poly(a)!=poly(b))
    Q=mul(mul(B,B),B)  # B is symmetric, so sign of the middle factor is immaterial
    picks=[(a-b,poly(a)-poly(b)) for a,b in product(A,repeat=2)
           if a>b and poly(a)!=poly(b)]
    lengths=Counter(p for p,v in picks)
    expected=sum(Q[v] for _,v in picks)
    for j in [1,2]:
        Ds=[prod(c) for c in combinations(primes,j)]
        observed=0
        for p,v in picks:
            for m,w in Q.items():
                if (m-v)%p:
                    continue
                s=sum((m-v)%(p*D)==0 for D in Ds)
                assert s==len(Ds) if m==v else s<=3
                observed+=w*s
        assert observed>=expected*len(Ds)
        print("marked",len(A),"j",j,"max length lifts",max(lengths.values()),
              "exact",expected,"false accepts",observed-expected*len(Ds))


def leg(x,q):
    return 0 if not x%q else (1 if pow(x,(q-1)//2,q)==1 else -1)


def mu(x):
    z=x
    sign=1
    for p in range(2,x+1):
        if z%p==0:
            z//=p
            sign=-sign
            if z%p==0:
                return 0
        if z==1:
            return sign
    return sign


def regroup_modes():
    q,r=5,7
    for p in (6,10,14,15):
        N=p*q*r
        for R in (1,2,3,5):
            for Delt in (-7,-1,0,3,14,35,N):
                for sieve_mask in (1,q,r,q*r):
                    left=sum(exp(2j*pi*a*Delt/N)/N for a in range(N)
                             if gcd(a,p)>=R and a%sieve_mask==0)
                    right=Fraction(0)
                    for d in range(R,p+1):
                        if p%d:
                            continue
                        for e in range(1,p//d+1):
                            if p%(d*e):
                                continue
                            h=d*e*sieve_mask//gcd(d*e,sieve_mask)
                            if Delt%(N//h)==0:
                                right+=Fraction(mu(e),h)
                    assert abs(left-right)<1e-9
    print("signed gcd-mode cuts and intersections: exact Möbius weights verified")


def raw_peaks(M,primes):
    ms={a**3-b**3 for a in range((7*M+7)//8,M+1)
                  for b in range(1,M//8+1)}
    Z=len(primes)
    peaks=0
    for m in ms:
        numer=0
        for p in range((M+1)//2,M+1):
            if m%p==0:
                N=3*p*(4*m-p**3)
                signs=[leg(N,q) for q in primes]
                numer+=sum(signs)**2-sum(s*s for s in signs)
        assert 2*numer>=Z*Z
        peaks+=1
    print("raw squared detector",M,"distinct ambient square peaks",peaks)


if __name__=="__main__":
    marked([1,2,5,9,12,17],lambda x:x**3,[13,17,19,23,29])
    marked([1,2,3,5,9,12],lambda x:x**3-18*x**2+22*x,[13,17,19,23,29])
    regroup_modes()
    raw_peaks(96,[q for q in range(127,397) if all(q % d for d in range(2,isqrt(q)+1))])
