#!/usr/bin/env python3
"""Exact ratio elliptic receiver on genuine signed, pure/nonpure eight-root labels."""
from itertools import product,combinations
from collections import defaultdict
from math import gcd,isqrt
from fractions import Fraction as Q
def poly(s,y,t):
    return ((s*t-y)**2,2*s*(-t*t*s*y-t*y*y+t*s*s+s*y),s*s*(t*y+s)**2)
def K(s,x,y,t):
    return s*s*(x-y)**2*t*t-2*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2
def disc(f):
    a,b,c=f;return b*b-4*a*c
def res(f,g):
    a,b,c=f;h,i,j=g
    return (a*j-c*h)**2-(a*i-b*h)*(b*j-c*i)
def sqrat(q):
    return q>=0 and isqrt(q.numerator)**2==q.numerator and isqrt(q.denominator)**2==q.denominator
def check(f,g,x):
    a,b,c=f;h,i,j=g
    n=f[0]*x*x+b*x+c;m=h*x*x+i*x+j
    if not n*m:return False
    di,dj=disc(f),disc(g)
    e=4*(a*j+c*h)-2*b*i
    assert e*e-4*di*dj==16*res(f,g)
    if not di*dj*res(f,g):return False
    # Do not require d to be the enormous squarefree product for the receiver:
    # any representative of the rational ratio works, can include either sign.
    g0=gcd(n,m)
    d=Q(n//g0,m//g0)*Q(25,49)
    u=Q(7,5)
    assert d*u*u==Q(n,m)
    w=2*(a-d*u*u*h)*x+b-d*u*u*i
    assert w*w==di+e*d*u*u+dj*d*d*u**4
    z=dj*d*d*u*u
    v=dj*d*d*u*w
    assert v*v==z*(z*z+d*e*z+di*dj*d*d)
    assert z and di*dj*d*d and (e*d)**2!=4*di*dj*d*d
    assert a-d*u*u*h or b-d*u*u*i or c-d*u*u*j
    return True
ncheck=ndis=0
for k in [0,2,-3]:
    out=defaultdict(list)
    for a,b,c,d in product(range(1,11),repeat=4):
        if len({a,b,c,d})!=4:continue
        h=a-b;j=c-d;H=a*a+a*b+b*b+k; J=c*c+c*d+d*d+k
        s=h*H-j*J;x=j*H-h*J
        if s*x and x*x!=s*s:out[s].append(x)
    chosen=sorted(out,key=lambda s:-len(set(out[s])))[:5]
    for s in chosen:
        rows=sorted(set(out[s]))[:7]
        for t in (2,17,61):
            for y,y1 in combinations(rows,2):
                if s*t in (y,y1):continue
                f=poly(s,y,t);g=poly(s,y1,t)
                assert disc(f)==16*t*(t*t-1)*s**3*y*(y*y-s*s)
                if disc(f)*disc(g)<0 or not sqrat(Q(disc(f))) or not sqrat(Q(disc(g))):ndis+=1
                for x in rows:
                    assert K(s,x,y,t)==f[0]*x*x+f[1]*x+f[2]
                    ncheck+=check(f,g,x)
print("true two-quadratic elliptic receivers",ncheck,"nonsplit-pair fixtures",ndis)
assert ncheck>1000 and ndis>100
