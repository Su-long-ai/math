#!/usr/bin/env python3
"""Finite regression for the A07 curved center-norm identities."""

from collections import Counter
from itertools import permutations

def f(u,k):
    return u**3+k*u

def audit(U,kappa):
    by_tN=Counter()
    zero=[]
    for x,y,c,d in permutations(U,4):
        t=f(x,kappa)-f(y,kappa)+f(c,kappa)-f(d,kappa)
        if t==0:
            continue
        j=x-y; k=c-d
        S=x+y; T=c+d
        h=j+k
        A=j*k
        q=x*x-y*y+c*c-d*d
        R=(x-y)*(x-d)*(c-y)*(c-d)
        N=j*S*S+k*T*T
        assert 3*N == 4*t-h**3+3*A*h-4*kappa*h
        assert h*N-q*q == A*h*h-4*R
        by_tN[(t,N)] += 1
        if N==0:
            assert h != 0
            assert (4*t) % h == 0
            zero.append((t,h,A,j,k))
    return {
        "roots":len(U),
        "kappa":kappa,
        "levels":len({t for t,N in by_tN}),
        "max_nonzero_tN_fibre":max((v for (t,N),v in by_tN.items() if N!=0), default=0),
        "zero_records":len(zero),
    }

for U,k in [
    (list(range(4,10)),0),
    ([5,7,9,12,16,21],2),
    ([8,11,15,20,26,33],-3),
]:
    print("PASS", audit(U,k))
