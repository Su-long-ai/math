"""Exact center/radius categories for a rational mask translated by every q-index."""
from fractions import Fraction
from math import gcd

def centers(q,L):
    ref={}
    exact={}
    def insert(target,center,radius):
        center=center%1
        target[center]=max(target.get(center,0),radius)
    for ell in range(1,L+1):
        for numerator in range(ell):
            if gcd(numerator,ell)!=1: continue
            a=Fraction(numerator,ell)
            radius=Fraction(L,ell*10**9)
            for c in range(q):
                insert(ref,a+Fraction(c,q),radius)
            if ell%q:
                for c in range(q):
                    center=(a+Fraction(c,q))%1
                    assert center not in exact
                    insert(exact,center,radius)
            elif ell%(q*q)==0:
                assert a not in exact
                insert(exact,a,radius)
    assert exact==ref
    centers=sorted(exact)
    next_centers=centers[1:]+[centers[0]+1]
    assert all(b-a>exact[a]+exact[b%1] for a,b in zip(centers,next_centers))

for q in (3,5,7,11):
    for L in (3,q,2*q,q*q+2):
        centers(q,L)
print('exact all-alias reduced-center union, radii, and disjointness pass')
