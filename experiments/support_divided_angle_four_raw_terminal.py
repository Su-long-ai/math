#!/usr/bin/env python3
"""Two actual p,Q rectangles for the valuation of the divided angle correction."""
from fractions import Fraction
from math import isqrt
f=lambda x:x**3
def Q(x,y):
    return x*x+x*y+y*y
def D(e):
    return f(e[0])-f(e[1])
def gap(e):
    return e[0]-e[1]
def phi(e,c):
    x,y=e
    u,v=c
    j,r=gap(e),gap(c)
    F=f(u)-f(x)
    A,B=u-x,v-y
    rawB=A*Q(v,y)-B*Q(u,x)
    return Fraction(F*(j*Q(u,v)-r*Q(x,y)),rawB),rawB
def theta(e,c):
    x,y=e
    u,v=c
    A,B=u-x,v-y
    j,r=gap(e),gap(c)
    return Fraction(-A*B*(j+r),j*r*(A+B))
def valuation(x,p):
    x=Fraction(x)
    if not x:return None
    def cnt(z):
        z=abs(z);n=0
        while z%p==0:
            z//=p;n+=1
        return n
    return cnt(x.numerator)-cnt(x.denominator)
def analyze(a,b,c,d,p,qq):
    roots=a+b+c+d
    assert len(set(roots))==8
    for q in (p,*qq):
        assert all(q%e for e in range(2,isqrt(q)+1))
        for FF in (f,lambda a:a):
            assert len({min(FF(x)%q,-FF(x)%q) for x in roots})==8
        for x,y in ((a,b),(c,d),(a,c),(b,d)):
            assert valuation(phi(x,y)[0],q)==0
    t=D(a)-D(b)
    eps=D(a)-D(c)
    assert t==D(c)-D(d) and eps==D(b)-D(d)
    assert t*p*eps and t%p==0 and eps%p
    assert all(eps%q==0 and t%q for q in qq)
    x,y=a
    u,v=c
    j,r=gap(a),gap(c)
    A,B=u-x,v-y
    c0=Q(x,y)
    der=3*x*x
    Z=(A+B)*(j*A+der)-2*c0*A
    phi0,B0=phi(a,c)
    th=theta(a,c)
    R=phi0/(D(a)*th)-1
    assert R==eps*Fraction(j*(A+j)*Z,D(a)*(j+r)*B*B0)
    if Z==0:
        assert (j*A+der)*(j*(A+B)-2*c0)==-2*c0*der
    else:
        for q in qq:
            assert valuation(R,q)==valuation(eps,q)+valuation(Z,q)
    return eps,Z,R
# Actual same-score auxiliary reductions; no extra digit on either auxiliary prime.
E=analyze((49,19),(86,67),(4,56),(47,38),227,(113,181))
assert E[0]==286342 and E[1]==285546
assert [valuation(E[2],q) for q in (113,181)]==[1,1]
# Genuine exact exceptional coefficient, all original raw roots in one macro interval.
assert 32<2*21
Z=analyze((21,22),(31,25),(30,32),(28,23),151,(337,))
assert Z[0]==4381 and Z[1]==0 and Z[2]==0
print("Actual ordinary auxiliary angle agreement lacks extra q-adic digit; independent true normalized zero fixture also passes")
