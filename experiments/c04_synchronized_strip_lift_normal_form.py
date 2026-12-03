#!/usr/bin/env python3
"""Exact arithmetic regression for C04 checkpoint 71.

Checks the synchronized two-row lift normal form and the fact that a fixed
column shift has at most two canonical CRT representative differences.
"""

from random import Random

def crt_col_lift(j,p,q):
    # canonical b in [0,pq): b=0 mod p, b=j mod q
    pinv=pow(p,-1,q)
    return p*((j*pinv)%q)

def check(p,q):
    pq=p*q
    b=[crt_col_lift(j,p,q) for j in range(q)]
    for tau in range(1,q):
        vals=set()
        for j in range(q):
            jp=(j+tau)%q
            vals.add(b[jp]-b[j])
        assert len(vals)<=2
        for v in vals:
            assert v%p==0
            assert v%q==tau%q

    rng=Random(pq)
    a0,a1=7,19
    lam=3
    ell=[rng.randint(-20,20) for _ in range(q)]
    h=(a0-a1)+pq*lam
    for j in range(q):
        L0=ell[j]+lam
        L1=ell[j]
        S0=a0+b[j]+pq*L0
        S1=a1+b[j]+pq*L1
        assert S0-S1==h

for p,q in [(5,7),(7,11),(11,13)]:
    check(p,q)

print("PASS: synchronized-strip lift normal form and two-wrap shift")
