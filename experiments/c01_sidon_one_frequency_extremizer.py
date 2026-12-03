#!/usr/bin/env python3
"""Finite-field regression for the one-frequency Sidon extremizer."""

import cmath
from math import pi

def primitive_chars(p):
    # Character index k: chi_k(g^j)=exp(2pi i k j/(p-1)).
    # Build a primitive root and discrete-log table.
    def factors(n):
        out=[]
        d=2
        while d*d<=n:
            if n%d==0:
                out.append(d)
                while n%d==0:
                    n//=d
            d+=1
        if n>1: out.append(n)
        return out
    fac=factors(p-1)
    g=None
    for a in range(2,p):
        if all(pow(a,(p-1)//q,p)!=1 for q in fac):
            g=a; break
    log={}
    x=1
    for j in range(p-1):
        log[x]=j
        x=x*g%p
    return g,log

def Lam(c,p):
    return (2*c+1)*pow(c*(c+1)%p,-1,p)%p

for p in (11,23):
    g,log=primitive_chars(p)
    C=[c for c in range(p) if c not in (0,p-1) and (2*c+1)%p!=0]
    N=len(C)
    u,v=2,3
    xi0=4%p
    k0=2%(p-1)

    def chi(x,k):
        return cmath.exp(2j*pi*k*log[x]/(p-1))

    f={}
    gg={}
    for c in C:
        phase=cmath.exp(2j*pi*xi0*u*c/p)*chi(Lam(c,p),k0)
        f[c]=phase.conjugate()/(N**0.5)
    for d in C:
        phase=cmath.exp(2j*pi*xi0*v*d/p)*chi(Lam(d,p),k0)
        gg[d]=phase.conjugate()/(N**0.5)

    B=0j
    for c in C:
        for d in C:
            ph=cmath.exp(2j*pi*xi0*(u*c+v*d)/p)
            ph*=chi(Lam(c,p)*Lam(d,p)%p,k0)
            B += f[c]*gg[d]*ph

    assert abs(B-N)<1e-8
    Btilde=B/p
    spike4=abs(Btilde)**4/(p*(p-1))
    assert spike4 > 0
    print("p",p,"N",N,"normalized_spike",abs(Btilde),"fourth_mean_floor",spike4)

print("one_frequency_extremizer=PASS")
