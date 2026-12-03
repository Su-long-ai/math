#!/usr/bin/env python3
"""Exact sparse audit: the fixed-outer Jacobian has no universal right factor.

We use an unreduced denominator-cleared presentation of the same rational
center map.  Multiplying a rational numerator/denominator pair by a common
factor squares that factor in D*dN-N*dD, so this presentation is a polynomial
multiple of any reduced cleared Jacobian.  Therefore absence of a one-port
factor here is stronger than absence in the reduced numerator.

The certificate uses the center coefficient [X^11 j1^3 j2^4] and two left
target specializations (A,V)=(11,7),(13,9), for kappa=0 and kappa=1.
"""
from collections import defaultdict
from functools import reduce
from math import gcd
import sympy as sp

NV=5                    # X,j1,j2,B,W
ZERO=(0,)*NV

def add(a,b,s=1):
    d=dict(a)
    for m,c in b.items():
        v=d.get(m,0)+s*c
        if v:d[m]=v
        elif m in d:del d[m]
    return d

def scale(a,s):
    return {} if s==0 else {m:s*c for m,c in a.items() if s*c}

def mul(a,b):
    d=defaultdict(int)
    for ma,ca in a.items():
        for mb,cb in b.items():
            d[tuple(ma[i]+mb[i] for i in range(NV))]+=ca*cb
    return {m:c for m,c in d.items() if c}

def power(a,n):
    r={ZERO:1}
    while n:
        if n&1:r=mul(r,a)
        n//=2
        if n:a=mul(a,a)
    return r

def der(a,i):
    d={}
    for m,c in a.items():
        if m[i]:
            mm=list(m); mm[i]-=1
            d[tuple(mm)]=c*m[i]
    return d

def const(c): return {} if c==0 else {ZERO:int(c)}
def var(i):
    m=[0]*NV;m[i]=1
    return {tuple(m):1}
def sub(a,b): return add(a,b,-1)

X,j1,j2,B,W=[var(i) for i in range(NV)]

def P(x,k): return add(power(x,3),scale(x,k))
def Q(a,b,k): return add(add(add(power(a,2),mul(a,b)),power(b,2)),const(k))

def zeta_pair(x,y,z,w,k):
    score=add(sub(P(x,k),P(y,k)),sub(P(w,k),P(z,k)))
    r=sub(z,w)
    return mul(score,r), sub(sub(x,y),r)

def theta_pair(x,y,z,w,k):
    j=sub(x,y); r=sub(z,w)
    qzw=Q(z,w,k); qxy=Q(x,y,k)
    ln=sub(mul(j,qzw),mul(r,qxy))
    ld=mul(j,qxy)
    zx=sub(z,x); wy=sub(w,y)
    qwy=Q(w,y,k); qzx=Q(z,x,k)
    mn=sub(mul(zx,qwy),mul(wy,qzx))
    md=mul(zx,qzx)
    return mul(ln,md),mul(ld,mn)

def build(A0,V0,k):
    A=const(A0);V=const(V0)
    y1=sub(X,j1); y2=sub(X,j2)

    C=add(P(y1,k),P(y2,k))
    rowC=[der(C,i) for i in range(3)]

    z1n,z1d=zeta_pair(X,y1,A,V,k)
    z2n,z2d=zeta_pair(X,y2,B,W,k)
    Zn=sub(mul(z2n,z1d),mul(z1n,z2d))
    Zd=mul(z1d,z2d)

    t1n,t1d=theta_pair(X,y1,A,V,k)
    t2n,t2d=theta_pair(X,y2,B,W,k)
    Qn=mul(t2n,t1d)
    Qd=mul(t2d,t1n)

    rowZ=[sub(mul(der(Zn,i),Zd),mul(Zn,der(Zd,i))) for i in range(3)]
    rowQ=[sub(mul(der(Qn,i),Qd),mul(Qn,der(Qd,i))) for i in range(3)]

    m0=sub(mul(rowZ[1],rowQ[2]),mul(rowZ[2],rowQ[1]))
    m1=sub(mul(rowZ[0],rowQ[2]),mul(rowZ[2],rowQ[0]))
    m2=sub(mul(rowZ[0],rowQ[1]),mul(rowZ[1],rowQ[0]))
    return add(sub(mul(rowC[0],m0),mul(rowC[1],m1)),mul(rowC[2],m2))

def coefficient(F,ce=(11,3,4)):
    return {(m[3],m[4]):c for m,c in F.items() if m[:3]==ce}

Bs,Ws=sp.symbols("B W")

def expr(d):
    return sum(sp.Integer(c)*Bs**i*Ws**j for (i,j),c in d.items())

def primitive(P):
    P=sp.Poly(P,Bs,Ws,domain=sp.ZZ)
    c=abs(reduce(gcd,(int(x) for x in P.coeffs())))
    return sp.Poly(P.as_expr()/c,Bs,Ws,domain=sp.ZZ),c

expected={
    0:(76,76,104,103,1371059415023616,
       27650959966705906056304841779044864),
    1:(78,78,104,105,67108864,
       25110614742359843856248093556769536),
}

for k in (0,1):
    F1=build(11,7,k)
    F2=build(13,9,k)
    H1,c1=primitive(expr(coefficient(F1)))
    H2,c2=primitive(expr(coefficient(F2)))

    assert c1==24 and c2==24
    assert sp.gcd(H1,H2).total_degree()==0

    R=sp.Poly(sp.resultant(H1.as_expr(),H2.as_expr(),Ws),Bs,domain=sp.ZZ)
    rcont=abs(reduce(gcd,(int(x) for x in R.coeffs())))

    P1w=sp.Poly(H1.as_expr(),Ws,domain=sp.ZZ[Bs])
    P2w=sp.Poly(H2.as_expr(),Ws,domain=sp.ZZ[Bs])
    c8a=sp.Poly(P1w.coeff_monomial(Ws**8),Bs,domain=sp.ZZ)
    c8b=sp.Poly(P2w.coeff_monomial(Ws**8),Bs,domain=sp.ZZ)
    vertical=abs(int(sp.resultant(c8a.as_expr(),c8b.as_expr(),Bs)))

    got=(len(H1.terms()),len(H2.terms()),R.degree(),len(R.terms()),rcont,vertical)
    assert got==expected[k],(k,got,expected[k])

    print({
        "kappa":k,
        "center_coefficient":(11,3,4),
        "terms":(len(H1.terms()),len(H2.terms())),
        "gcd":"1",
        "W_resultant_degree":R.degree(),
        "W_resultant_terms":len(R.terms()),
        "W_resultant_content":rcont,
        "W8_cross_resultant":vertical,
    })

print("universal-right-factor audit: PASS")
