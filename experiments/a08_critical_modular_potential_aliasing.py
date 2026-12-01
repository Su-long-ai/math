#!/usr/bin/env python3
"""A08 finite certificates for critical-height modular potential aliasing.

For p == 2 mod 3, choose n=floor(sqrt(p)).  A cyclic interval of length
3n contains at least n elements of 3*(F_p^*)^2 by averaging.  Choose n of
them and lift one square root for each potential value.
"""
from collections import Counter
from math import isqrt

def energy_mod(vals, p):
    r=Counter((a+b)%p for a in vals for b in vals)
    return sum(v*v for v in r.values())

def energy_Z(vals):
    r=Counter(a+b for a in vals for b in vals)
    return sum(v*v for v in r.values())

def certificate(p):
    assert p % 3 == 2
    n=isqrt(p)
    L=3*n
    assert 2*L < p

    potentials={3*x*x % p for x in range(1,p)}
    assert len(potentials)==(p-1)//2

    best_t=None
    best=[]
    for t in range(p):
        hit=[(t+k)%p for k in range(L) if (t+k)%p in potentials]
        if len(hit)>len(best):
            best_t=t
            best=hit
    assert len(best)>=n
    S=best[:n]

    A=[]
    for s in S:
        roots=[x for x in range(1,p) if 3*x*x % p == s]
        assert len(roots)==2
        A.append(min(roots))

    assert len(A)==len(set(A))==n
    # p == 2 mod 3: the cube map is a permutation.
    assert len({pow(x,3,p) for x in A})==n
    assert {3*x*x % p for x in A}==set(S)

    Emod=energy_mod(S,p)
    Eint=energy_Z([3*x*x for x in A])

    # The general proof gives Emod >= n^3/6.
    assert 6*Emod >= n**3

    print(
        f"p={p} n={n} interval_start={best_t} hits={len(best)} "
        f"Emod={Emod} Emod/n^3={Emod/n**3:.6f} "
        f"Eint={Eint} Eint/n^2={Eint/n**2:.6f}"
    )

for p in (101,149,167,197,227):
    certificate(p)

print("PASS")
