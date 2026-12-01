#!/usr/bin/env python3
"""Exact regression for the opposite-pair discriminant average."""
from collections import Counter
from itertools import combinations_with_replacement, product
from math import factorial, gcd, isqrt, prod
from weighted_local_e4_e12_checks import independent_scalar, vector_sums


def identity(h,k,l,x,y):
    d=x-y
    u=x+y
    h1=h+d
    h2=k+d*u
    h3=l+x**3-y**3
    assert 4*(h3-l) == d*(3*u*u+d*d)
    f=9*h2*h2-12*h1*h3
    C=9*k*k-12*h*l-3*h*d**3
    assert h*h*f+9*h*d*(h*u-k)**2 == h*(h+d)*C
    return (h1,h2,h3,f,C)


def test_identity():
    flags=Counter()
    for h,k,l,x,y in product(range(-4,5),range(-4,5),range(-2,3),range(5),range(5)):
        h1,h2,h3,f,C=identity(h,k,l,x,y)
        if h1 and f >= 0 and isqrt(f)**2 == f:
            flags[(bool(h),x!=y,bool(C))]+=1
    for t in ((True,True,True),(True,True,False),(True,False,True),(False,True,True)):
        assert flags[t]
    print("Exact conic identity, including degenerate strata:",dict(sorted(flags.items())))


def check_even_average():
    B=(0,1,4,8,10,18,27,36)
    weights=dict.fromkeys(B,1)
    pairs=[(N,d) for N in range(62,125) for d in (1,2)
           if gcd(N,d)==1 and d*max(B)<=2*N]
    ap=set(pairs)
    vectors=vector_sums(B,weights,4)
    fixed_four_map={}
    for choice in combinations_with_replacement(B,3):
        orders=factorial(3)//prod(factorial(c) for c in Counter(choice).values())
        fixed_four_map[choice]=orders
    # The six pinned indices are three on each side; count candidate tuples
    # only when their opposite pair has square discriminant. Independently
    # recount all genuine parameter equalities by scalar convolution.
    exact_from_candidate=Counter()
    candidates=0
    for a,wa in fixed_four_map.items():
        for b,wb in fixed_four_map.items():
            h,k,l=(sum(i**p for i in a)-sum(i**p for i in b) for p in (1,2,3))
            for x,y in product(B,repeat=2):
                h1,h2,h3,f,_=identity(h,k,l,x,y)
                if not h1 or f<0 or isqrt(f)**2!=f:
                    continue
                candidates+=wa*wb
                r=isqrt(f)
                hits=set()
                for sign in (-1,1):
                    nu,den=-3*h2+sign*r,6*h1
                    if (nu<0)!=(den<0) or nu==0:
                        continue
                    nu,den=abs(nu),abs(den)
                    g=gcd(nu,den)
                    if (nu//g,den//g) in ap:
                        hits.add((nu//g,den//g))
                for p in hits:
                    exact_from_candidate[p]+=wa*wb
                assert len(hits)<=2
    assert sum(exact_from_candidate.values())<=2*candidates
    assert exact_from_candidate[(62,1)]>0
    for N,d in pairs:
        C=(3*N*N, 3*N*d, d*d)
        direct=independent_scalar(B,weights,C,4)
        joint=Counter()
        for v,w in vectors.items():
            s=sum(a*b for a,b in zip(C,v))
            joint[s,v[0]]+=w
        offzero=sum(v*v for v in direct.values())-sum(v*v for v in joint.values())
        assert offzero==exact_from_candidate[N,d]
    print(f"{len(pairs)} parameter pairs: {candidates} square-discriminant ordered candidates, "
          f"{sum(exact_from_candidate.values())} actual ordered off-zero eighth incidences.")


if __name__=='__main__':
    test_identity()
    check_even_average()
