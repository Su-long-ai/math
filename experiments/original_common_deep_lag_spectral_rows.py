#!/usr/bin/env python3
"""Small exact-provenance regressions; not a numerical proof of the scale statements."""
from cmath import exp, pi
from math import sin
from collections import Counter
from fractions import Fraction as Q
from itertools import product


def e(x):
    return exp(2j*pi*float(x % 1))


def near(a, b):
    assert abs(a-b) <= 2e-8*max(1,abs(a),abs(b)), (a,b)


def fejer(x, width):
    if x % 1 == 0:
        return 1.0
    z = pi*float(x % 1)
    return (sin(width*z)/(width*sin(z)))**2


def real_cubic():
    roots = [2,3,5,7,8,10,11,14]
    S = [r**3-r for r in roots]
    P = Counter(x+y for x,y in product(S,repeat=2))
    coeff = Counter()
    for (a,u),(b,v) in product(P.items(),repeat=2):
        coeff[a-b] += u*v
    R,E,q,M = 3,7,11,4*(max(S)-min(S))+7
    K = {d:c for d,c in coeff.items() if d%(R*E)==0}

    def wave(b,t):
        return sum(c*e((Q(b,q)+Q(t,M))*d) for d,c in K.items())

    for b,t in ((1,17), (3,-4),(5,0),(0,0)):
        lhs=wave(b,t)
        v=0.0
        for a,g in product(range(R),range(E)):
            theta=Q(a,R)+Q(g,E)+Q(b,q)+Q(t,M)
            v+=abs(sum(e(theta*s) for s in S))**4/(R*E)
        near(lhs,v)
        assert lhs.real>=-1e-8 and abs(lhs.imag)<1e-8

    b,bp,t0,t1,W = 1,4,5,-4,111
    direct = sum((1-abs(t)/W)*wave(b,t0+t)*wave(bp,t1+t).conjugate()
                 for t in range(-W+1,W))/W
    diag=0j
    off=0j
    for (x,u),(y,v) in product(K.items(),repeat=2):
        z=u*v*e((Q(b,q)+Q(t0,M))*x-(Q(bp,q)+Q(t1,M))*y)
        if x==y:
            diag+=z
        else:
            off+=z*fejer(Q(x-y,M),W)
    near(direct,diag+off)
    near(diag,sum(v*v*e((Q(b-bp,q)+Q(t0-t1,M))*d) for d,v in K.items()))
    print(dict(actual_roots=len(roots), exact_four_lags=len(coeff), native_lags=len(K),
               finite_fejer_checks=5))


def progression_pricing():
    # A synthetic step lattice only calibrates the combinatorial identities.
    a1,a2,R2,n = 1020, 117*29, 29, 21
    A = {a1*x for x in range(n) if x%9}
    B = {a2*y for y in range(n) if y%8}
    assert len({x%R2 for x in A})==len(A)
    assert len({x+y for x,y in product(A,B)})==len(A)*len(B)
    ratio=Q(a2,a1)
    heights=max(ratio.numerator,ratio.denominator)
    pairs=Counter(x+y for x,y in product(A,B))
    assert max(pairs.values()) <= 1+(n-1)//heights
    print(dict(actual_index_candidates=len(A)*len(B), distinct_sums=len(pairs)))


if __name__ == "__main__":
    real_cubic()
    progression_pricing()
