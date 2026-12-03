#!/usr/bin/env python3
"""Algebraic regression for the exact A01 nonprincipal variance identity."""

import random
import cmath

def chars(p):
    # Primitive root by brute force for tiny regression primes.
    def order(a):
        x=1
        for k in range(1,p):
            x=x*a%p
            if x==1:
                return k
        return None
    g=next(a for a in range(2,p) if order(a)==p-1)
    log={}
    x=1
    for k in range(p-1):
        log[x]=k
        x=x*g%p
    out=[]
    for m in range(p-1):
        out.append(lambda a,m=m: 0 if a%p==0 else cmath.exp(2j*cmath.pi*m*log[a%p]/(p-1)))
    return out

for p in (5,7,11):
    X=chars(p)
    for _ in range(20):
        N=[random.random() for _ in range(p-1)]
        lhs=sum(abs(sum(X[m](c+1)*N[c] for c in range(p-1)))**2
                for m in range(1,p-1))/(p-1)
        rhs=sum(x*x for x in N)-abs(sum(N))**2/(p-1)
        assert abs(lhs-rhs) < 1e-8, (p,lhs,rhs)
    print("p=",p,"variance_parseval=PASS")
