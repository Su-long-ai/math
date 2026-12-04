#!/usr/bin/env python3
"""Exact regression for the five-root boundary tangent cancellation."""

import sympy as sp

j,s,k=sp.symbols("j s k")
r1,t1,r2,t2,u1,z1,u2,z2=sp.symbols(
    "r1 t1 r2 t2 u1 z1 u2 z2"
)

Qc=(j**2+3*s**2+4*k)/4

def Qrt(r,t):
    return (r**2+3*t**2+4*k)/4

def zeta(r,t):
    return sp.cancel(r*(j*Qc-r*Qrt(r,t))/(j-r))

BE=sp.cancel(zeta(r2,t2)-zeta(r1,t1))
BF=sp.cancel(zeta(u2,z2)-zeta(u1,z1))
G=sp.cancel((j-r1)*(BE-BF))
Gnum=sp.factor(sp.fraction(G)[0])

D=(-j**3-4*j*k+j*s**2-2*j*s*t1-2*j*t1**2
   +4*k*r1+r1**3+2*r1*s**2+2*r1*s*t1-r1*t1**2)/4

assert sp.factor(D.subs(j,r1)) == 3*r1*(s-t1)*(s+t1)/4

def tangent(sig):
    bd={j:r1,s:sig*t1}
    return sp.factor(
        sp.diff(Gnum,j).subs(bd)*sp.diff(D,s).subs(bd)
        -sp.diff(Gnum,s).subs(bd)*sp.diff(D,j).subs(bd)
    )

def score(r,t):
    return r*(r**2+3*t**2+4*k)/4

score_par=sp.expand(
    4*(score(r2,t2)-score(r1,t1)-score(u2,z2)+score(u1,z1))
)
z2sq=sp.solve(sp.Eq(score_par,0),z2**2)[0]

vals={r1:2,t1:3,r2:5,t2:7,u1:11,z1:13}

out=[]
for sig in (1,-1):
    T=sp.factor(sp.together(tangent(sig).subs(z2**2,z2sq)))
    N=sp.factor(sp.fraction(T)[0])
    P=sp.Poly(N,u2)
    assert P.degree()==1
    lead=sp.factor(P.coeff_monomial(u2))
    # The nontrivial leading factor is independent of k.
    assert k not in lead.free_symbols
    out.append((
        sig,
        sp.factor(lead.subs(vals)),
        sp.factor(P.coeff_monomial(1).subs(vals)),
    ))

assert out[0][1] == 922104
assert out[0][2] == -5184*(9*k+1789)
assert out[1][1] == -957096
assert out[1][2] == 2592*(18*k+3605)

print("PASS boundary tangent cancellation:", out)
