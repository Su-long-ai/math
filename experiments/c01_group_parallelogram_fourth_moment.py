#!/usr/bin/env python3
"""Finite-group check of the trivial/off-diagonal fourth-moment split."""

import cmath
from math import pi

def chars_of_group(p):
    # primitive root / log table for F_p^*
    fac=[]
    n=p-1
    d=2
    m=n
    while d*d<=m:
        if m%d==0:
            fac.append(d)
            while m%d==0:
                m//=d
        d+=1
    if m>1: fac.append(m)
    root=None
    for a in range(2,p):
        if all(pow(a,n//q,p)!=1 for q in fac):
            root=a; break
    log={}
    x=1
    for j in range(n):
        log[x]=j
        x=x*root%p
    return log

for p in (7,11):
    log=chars_of_group(p)
    labels=[(s,m) for s in range(p) for m in range(1,p)]

    # deterministic sparse complex coefficients
    A={}
    for idx,l in enumerate(labels[:min(8,len(labels))]):
        A[l]=complex((idx%3)-1, ((2*idx)%5)-2)

    M2=sum(abs(z)**2 for z in A.values())

    fourth=0.0
    for xi in range(p):
        for k in range(p-1):
            B=0j
            for (s,m),a in A.items():
                chi=cmath.exp(2j*pi*k*log[m]/(p-1))
                B+=a*cmath.exp(2j*pi*xi*s/p)*chi
            fourth+=abs(B)**4
    fourth/=p*(p-1)

    energy=0j
    items=list(A.items())
    for l1,a1 in items:
      for l2,a2 in items:
       prod=((l1[0]+l2[0])%p,(l1[1]*l2[1])%p)
       for l3,a3 in items:
        for l4,a4 in items:
         prod2=((l3[0]+l4[0])%p,(l3[1]*l4[1])%p)
         if prod==prod2:
          energy+=a1*a2*(a3*a4).conjugate()

    diag=2*M2*M2-sum(abs(a)**4 for a in A.values())

    assert abs(fourth-energy.real)<1e-6
    assert diag<=2*M2*M2+1e-9
    print("p",p,"fourth",round(fourth,6),"diag",round(diag,6),
          "offdiag_real",round((energy.real-diag),6))

print("group_parallelogram_fourth_moment=PASS")
