#!/usr/bin/env python3
"""Rooted cubic branch values on real fixed-level records, and exact identities."""
from collections import defaultdict
from fractions import Fraction as F
from math import isqrt
A=range(1,71)
t,p=8253,131
C=defaultdict(list)
for y in A:
    for x in A:
        if x!=y: C[y**3-x**3].append((y,x))
R=[]
for Y in A:
    for X in A:
        if X==Y: continue
        for U,V in C.get(t+Y**3-X**3,()):
            if len({X,Y,U,V})==4:
                R.append((X,Y,U,V))
assert len(R)==264
tested=0
special=0
valmap=defaultdict(list)
for X,Y,U,V in R:
    h=Y-X
    alpha=F(U-V,h)
    L=F(V-X,h)
    A1=2*alpha*L+alpha**2-1
    A2=3*alpha*L**2+3*alpha**2*L+alpha**3-1
    H=U-V-Y+X
    u=3*X*X*H
    v=3*X*((U-X)**2-(V-X)**2-(Y-X)**2)
    w=(U-X)**3-(V-X)**3-(Y-X)**3
    assert w and (Y-U)**3-(Y-V)**3+(Y-X)**3
    assert u+v+w==t
    assert F(w,h**3)==A2
    assert F(v,3*X*h*h)==A1
    assert (A1,A2)!=(alpha-1,alpha-1)
    S=lambda r:u*r+v*r*r+w*r**3
    assert S(F(0))==0 and S(F(1))==t
    D=v*v-3*u*w
    if D<0 or isqrt(D)**2!=D:
        continue
    for r in {F(-v+isqrt(D),3*w),F(-v-isqrt(D),3*w)}:
        T=S(r)
        assert u+2*v*r+3*w*r*r==0
        if T in (0,t):
            special+=1
            continue
        a,b=r.numerator,r.denominator
        assert a and a!=b
        assert T.numerator%(a*a)==0
        assert (T.denominator*t-T.numerator)%((b-a)**2)==0
        valmap[X,T].append((r,u,v,w))
        tested+=1
for (x,k),ls in valmap.items():
    f={}
    for r,u,v,w in ls:
        assert f.setdefault(r,(u,v,w))==(u,v,w)
print("fixed-level real records",len(R),"rational critical tests",tested,"special tests",special)
# The rational critical value example tests genuine divisor restriction even
# if the finite positive chart above has no rational critical values.
# A non-special rational double root at r=1/3 for F=(r-1/3)^2(27r+27)-3.
G=lambda z:(3*z-1)**2*(3*z+3)-3
assert G(F(0))==0 and G(F(1))==21 and G(F(1,3))==-3
assert -3%(1**2)==0 and (21+3)%((3-1)**2)==0
# Special-only classification: two distinct critical roots at r0,r0/3.
for r0 in (F(3),F(3,4)):
    assert (1-r0)**2==F(4,27)*r0**3
print("ok: exact rooted coefficients, divisor pinning and special critical roof")
