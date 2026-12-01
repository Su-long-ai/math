"""Finite local checks for the derivative-refined good-prime lane lemma."""
from collections import defaultdict
from math import gcd

def P(x):
    # a=1,b=0,c=1: derivative 3x^2+1, bad primes divide 18? discr=-12.
    return x**3+x

def dP(x):
    return 3*x*x+1

def vp(n,p,e):
    n%=p**e
    if n==0:
        return e
    d=0
    while n%p==0:
        d+=1;n//=p
    return min(d,e)

checks=0
for p in (5,7,11,13):
    # all are good for x^3+x except p=2,3.
    for e in (1,2,3,4):
        mod=p**e
        groups=defaultdict(list)
        for x in range(mod):
            C=P(x)%mod
            d=vp(dP(x),p,e)
            groups[(C,d)].append(x)
        for (C,d),xs in groups.items():
            q=max((e+1)//2,e-d)
            pitch=p**q
            classes={x%pitch for x in xs}
            # degree 3 + at most two critical branches; a generous absolute bound.
            assert len(classes)<=6, (p,e,C,d,len(classes),pitch,xs[:20])
            checks+=1

print(f"PASS: {checks} good-prime derivative-refined lane fibres")
