#!/usr/bin/env python3
"""True six-root projected-name incidences, including the zero midpoint norm."""
from collections import defaultdict
from itertools import permutations
from fractions import Fraction
from math import gcd

def f(x,k):
    return x*x*x+k*x

def profile(P,a,b,k):
    u,v,z=P
    return f(u,k)+f(v,k)+f(z,k),a*u+b*v

def check(P,Q,a,b,kappa):
    assert profile(P,a,b,kappa)==profile(Q,a,b,kappa)
    u,v,z=P
    U,V,Z=Q
    assert z!=Z
    h,k=u-U,v-V
    t=f(Z,kappa)-f(z,kappa)
    S,T=u+U,v+V
    assert h and k and t and a*h+b*k==0
    assert t%gcd(h,k)==0
    terminal=4*t-h*(h*h+4*kappa)-k*(k*k+4*kappa)
    assert terminal==3*h*S*S+3*k*T*T
    if terminal==0:
        assert k==Fraction(-a*h,b)
        assert T*T==Fraction(-h*S*S,k)
        assert f(Z,kappa)-f(z,kappa)==f(u,kappa)-f(U,kappa)+f(v,kappa)-f(V,kappa)
    return terminal

explicitP=(-49,-29,5)
explicitQ=(-51,-21,-1)
assert len(set(map(abs,explicitP+explicitQ)))==6
assert check(explicitP,explicitQ,4,1,0)==0
num=[0,1]
R=tuple(range(-15,-1))+tuple(range(2,16))
for kappa in (0,1,-3,7):
    assert len({f(x,kappa) for x in R})==len(R)
    for a,b in ((1,1),(4,1),(2,-3),(3,7)):
        labels=defaultdict(list)
        for P in permutations(R,3):
            if len(set(map(abs,P)))==3:
                labels[profile(P,a,b,kappa)].append(P)
        for group in labels.values():
            by_z=defaultdict(int)
            for P in group:
                by_z[P[2]]+=1
            assert max(by_z.values())<=3
            differing=sum(1 for P in group for Q in group if P[2]!=Q[2])
            assert differing>=len(group)**2-3*len(group)
            for P in group:
                for Q in group:
                    if P[2]!=Q[2] and len(set(map(abs,P+Q)))==6:
                        num[check(P,Q,a,b,kappa)==0]+=1
assert num[0]>100 and num[1]>1
print("PASS:",num[0],"nonzero norm and",num[1],"terminal norm actual six-private-root pairs")
