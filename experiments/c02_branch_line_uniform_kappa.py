#!/usr/bin/env python3
"""Uniform-in-kappa branch-line certificate for source (5,3), plus kappa=-49 patch."""

import sympy as sp

A,q,k=sp.symbols("A q k")
x=sp.Integer(5)
y=sp.Integer(3)
j=x-y

def P(u):
    return u**3+k*u

def Q(a,b):
    return a*a+a*b+b*b+k

zeta=sp.cancel((P(x)-P(y)-P(A)+P(A-q))*q/(j-q))
lam=Q(A,A-q)/Q(x,y)-q/j
mu=Q(A-q,y)/Q(A,x)-(A-q-y)/(A-x)
theta=sp.cancel(lam/mu)

za,zq=sp.diff(zeta,A),sp.diff(zeta,q)
ta,tq=sp.diff(theta,A),sp.diff(theta,q)

Jnum=sp.factor(
    sp.together(za*tq-zq*ta).as_numer_denom()[0]
)
fac=sp.factor_list(Jnum)
assert len(fac[1])==1
H,e=fac[1][0]
assert e==1
assert sp.Poly(H,A,q).total_degree()==11
assert sp.Poly(H,q).degree()==8

# No k-content in H.
coeffs=[sp.Poly(c,k,domain=sp.QQ) for c in sp.Poly(H,A,q).coeffs()]
g=coeffs[0]
for c in coeffs[1:]:
    g=sp.gcd(g,c)
assert g.degree()==0

def resultant_certificate(R, expected_degA, expected_degk):
    RN,RD=map(sp.factor,sp.fraction(R))
    Traw=(
        sp.diff(H,q)*(sp.diff(RN,A)*RD-RN*sp.diff(RD,A))
        -
        sp.diff(H,A)*(sp.diff(RN,q)*RD-RN*sp.diff(RD,q))
    )
    dom=sp.QQ.frac_field(k,A)
    Hp=sp.Poly(H,q,domain=dom)
    Tp=sp.Poly(Traw,q,domain=dom).rem(Hp)
    assert sp.gcd(Hp,Tp).degree()==0

    res=sp.cancel(sp.resultant(H,Tp.as_expr(),q))
    num,den=sp.fraction(res)
    assert sp.Poly(num,A,k).degree(A)==expected_degA
    assert sp.Poly(num,A,k).degree(k)==expected_degk

    ncoeff=[sp.Poly(c,k,domain=sp.QQ)
            for c in sp.Poly(num,A).all_coeffs() if c!=0]
    gn=ncoeff[0]
    for c in ncoeff[1:]:
        gn=sp.gcd(gn,c)
    assert gn.degree()==0

    dcoeff=[sp.Poly(c,k,domain=sp.QQ)
            for c in sp.Poly(den,A).all_coeffs() if c!=0]
    gd=dcoeff[0]
    for c in dcoeff[1:]:
        gd=sp.gcd(gd,c)
    assert gd.degree()==0

resultant_certificate(sp.cancel(-tq/zq),92,49)
resultant_certificate(sp.cancel(-zq/tq),96,54)

# Patch the only non-live source value k=-49 by source (5,2).
def patch_source(xv,yv,kv):
    A,q=sp.symbols("A q")
    xv=sp.Integer(xv); yv=sp.Integer(yv); kv=sp.Integer(kv)
    jj=xv-yv
    PP=lambda u:u**3+kv*u
    QQ=lambda a,b:a*a+a*b+b*b+kv
    assert jj!=0
    assert QQ(xv,yv)!=0
    assert PP(xv)-PP(yv)!=0
    zz=sp.cancel((PP(xv)-PP(yv)-PP(A)+PP(A-q))*q/(jj-q))
    la=QQ(A,A-q)/QQ(xv,yv)-q/jj
    mm=QQ(A-q,yv)/QQ(A,xv)-(A-q-yv)/(A-xv)
    tt=sp.cancel(la/mm)
    za,zq=sp.diff(zz,A),sp.diff(zz,q)
    ta,tq=sp.diff(tt,A),sp.diff(tt,q)
    JJ=sp.factor(sp.together(za*tq-zq*ta).as_numer_denom()[0])
    fs=sp.factor_list(JJ)[1]
    assert len(fs)==1
    HH,_=fs[0]
    assert sp.Poly(HH,A,q).total_degree()==11
    for R in (sp.cancel(-tq/zq),sp.cancel(-zq/tq)):
        RN,RD=map(sp.factor,sp.fraction(R))
        TT=sp.expand(
            sp.diff(HH,q)*(sp.diff(RN,A)*RD-RN*sp.diff(RD,A))
            -
            sp.diff(HH,A)*(sp.diff(RN,q)*RD-RN*sp.diff(RD,q))
        )
        gg=sp.gcd(sp.Poly(HH,A,q,domain=sp.QQ),
                  sp.Poly(TT,A,q,domain=sp.QQ))
        assert gg.total_degree()==0

patch_source(5,2,-49)

print("PASS: branch-line source locus is proper in every rational kappa fibre")
