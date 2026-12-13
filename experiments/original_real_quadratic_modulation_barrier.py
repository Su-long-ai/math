#!/usr/bin/env python3
"""Exact finite CRT and raw-gap tests; not a density/asymptotic test."""
from collections import Counter
from itertools import combinations
from math import cos, pi
from random import Random


def f(x):
    return 2*x*x*x-5*x*x+4*x+7


def test(q,r,den,jseed):
    n=q
    M=n*n
    period=q*r
    def dist(z):
        return min(z%period,-z%period)
    admissible=lambda x: den*dist(r*x*x-q*f(x))<=period
    residues={x for x in range(period) if admissible(x)}
    assert all(admissible(x)==(x%period in residues)
               for x in range(M,2*M))
    B=[x for x in range(M,2*M) if x%period in residues]
    assert len(B)>=n
    rng=Random(jseed)
    X=sorted(rng.sample(B,n))
    max_alpha=den//18
    for alpha in range(1,max_alpha+1):
        assert all(den*dist(r*x*x-q*f(x))<=period for x in X)
        assert sum(cos(2*pi*((alpha*(r*x*x-q*f(x)))%period)/period)
                   for x in X) >= .9*n
    m=Counter(y-x for x,y in combinations(X,2))
    max_regular=max(u for h,u in m.items() if h%period)
    peak_special=max((u for h,u in m.items() if not h%period),default=0)
    denominator_sq_mass=sum(u*u for h,u in m.items() if not h%period)
    assert denominator_sq_mass <= (M//period)*peak_special**2
    max_grid_factor=0.
    for step in range(1,M):
        running=0
        for k in range(1,M//step+1):
            running+=2*m.get(k*step,0)**2
            if running:
                max_grid_factor=max(max_grid_factor,running/max(n,k))
    assert max_grid_factor<120
    print(q,r,"B",len(B),"roots",n,"high alphas",max_alpha,
          "ordinary gap max",max_regular,"periodic gap max",peak_special,
          "max all-grid ratio",round(max_grid_factor,3))


if __name__=="__main__":
    test(173,37,95,1233)
    test(257,59,73,1902)
