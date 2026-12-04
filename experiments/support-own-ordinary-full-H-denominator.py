#!/usr/bin/env python3
"""Actual ordinary-mark denominator poles and a wide CRT gap terminal."""
from fractions import Fraction
from math import isqrt

def val(x,p):
    x=Fraction(x)
    if x==0:
        return None
    def v(z):
        z=abs(z); k=0
        while z%p==0:
            k+=1
            z//=p
        return k
    return v(x.numerator)-v(x.denominator)
def red(x,p):
    x=Fraction(x)
    return x.numerator*pow(x.denominator,-1,p)%p
def D(e):
    x,y=e
    return x**3-y**3
def gap(e):
    return e[0]-e[1]
def zeta(e,F):
    return Fraction(gap(F)*(D(e)-D(F)),gap(e)-gap(F))
def verify(a,b,c,d,p,P,Q=None):
    raw=a+b+c+d
    assert len(set(raw))==8
    for q,rr in ((p,a+b),(P,c+d)):
        assert all(q%l for l in range(2,isqrt(q)+1))
        for ff in (lambda x:x,lambda x:x**3):
            for x in rr:
                assert ff(x)%q
                assert all(y==x or ((ff(y)-ff(x))%q and (ff(y)+ff(x))%q) for y in raw)
    t=D(a)-D(b)
    de=D(a)-D(c)
    assert t==D(c)-D(d) and t%p and t%P and de
    j,k,r,s=map(gap,(a,b,c,d))
    m0,m1=j-k,r-s
    assert m0%p==0 and m1%P==0 and m0*m1
    assert all((j-r)%q and (k-s)%q for q in (p,P))
    a0,a1=val(m0,p),val(m1,P)
    H=zeta(a,c)+zeta(d,b)-zeta(a,b)-zeta(d,c)
    assert H==de*(Fraction(r,j-r)+Fraction(k,k-s))-t*(Fraction(k,m0)+Fraction(r,m1))
    Hs=H+t*Fraction(k,m0)
    assert val(Hs,P)==-a1
    b1=m1//P**a1
    assert red(-P**a1*Hs/Fraction(t),P)==red(Fraction(r,b1),P)
    if p!=P:
        assert m1%p and m0%P
        assert val(H,p)==-a0 and val(H,P)==-a1
    elif a0==a1:
        zz=red(Fraction(j,m0//p**a0)+Fraction(r,m1//p**a1),p)
        assert red(p**a0*H,p)==(-t*zz)%p
        assert (val(H,p)==-a0)==bool(zz)
    else:
        assert val(H,p)==-max(a0,a1)
    if Q is not None:
        assert Q not in (p,P) and de%Q==0 and t%Q and m0%Q and m1%Q
        assert all((j-r)%Q and (k-s)%Q for _ in (0,))
        bQ=(red(H/Fraction(t),Q)-red(Fraction(k,k-j),Q))%Q
        lamQ=(1+pow(bQ,-1,Q))%Q
        assert red(Fraction(s,r),Q)==lamQ
        assert (P**a1)*pow((1-lamQ)%Q,-1,Q)%Q==red(Fraction(r,b1),Q)
        # Integer rational reconstruction in this genuinely small range.
        rrP=red(Fraction(r,b1),P)
        rrQ=red(Fraction(r,b1),Q)
        assert P*Q>2*(max(raw)-min(raw))*(2*(max(raw)-min(raw))//P**a1)
        options=set()
        width=max(raw)-min(raw)
        for r0 in range(-width,width+1):
            for b0 in range(-(2*width//P**a1),2*width//P**a1+1):
                if not b0 or b0%P==0 or b0%Q==0:
                    continue
                if (r0-b0*rrP)%P==0 and (r0-b0*rrQ)%Q==0:
                    options.add(Fraction(r0,b0))
        assert options=={Fraction(r,b1)}
    return t,H,val(H,p),val(H,P)
V=verify((39,73),(156,447),(327,24),(19,369),257,653,35281657)
assert V[0]==85188509 and V[2:]==(-1,-1)
print("Known distinct own marks read in denominator and CRT gap ratio recovered:", V)
W=verify((130,132),(168,216),(217,172),(185,186),23,23)
assert W[0]==5233096 and W[2:]==(-1,-1),W
print("Real repeated own mark, retained under compatible sign:", W)
Z=verify((136,148),(164,199),(208,173),(179,167),23,23)
assert Z==(2743319,Fraction(0),None,None),Z
print("Real repeated own mark, maximal poles and full H cancel before sign-mask:", Z)
