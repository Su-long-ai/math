#!/usr/bin/env python3
"""Exact midpoint, shifted diagonal ray, and fixed-parabola-slope recollisions."""
from collections import defaultdict, Counter
from fractions import Fraction
from math import gcd

def prim(z):
    g=gcd(*z)
    assert g
    for t in z:
        if t:
            if t<0:
                g=-g
            break
    return (z[0]//g,z[1]//g),g

cnt=Counter()
for kk in (0,2,-3):
    C=[]
    for u in range(-7,11):
        for w in range(-7,11):
            k,m=u-w,u+w
            K=u*u+u*w+w*w+kk
            if k*K:
                C.append((u,w,k,m,k*K))
    for N,D0 in ((0,1),(3,1),(5,2),(-19,7),(4,5)):
        rays=defaultdict(list)
        for u,w,k,m,g in C:
            ray,l=prim((D0*u-N,D0*w-N))
            rays[ray].append((l,k,m,g))
        for (a,b),rows in rays.items():
            A,S=a-b,a+b
            for l,k,m,g in rows:
                for l1,k1,m1,g1 in rows:
                    delta=g-g1
                    if not delta:
                        continue
                    D,L=l-l1,l+l1
                    assert D0**3*delta%(A*D)==0
                    CC=A*A*D*D+16*(3*N*N+kk*D0*D0)-16*D0**3*delta//(A*D)
                    assert 3*(A*A+3*S*S)*L*L+48*N*S*L+3*D*D*S*S+CC==0
                    V=6*(A*A+3*S*S)*L+48*N*S
                    a4,b2,c0=-108*D*D,(48*N)**2-36*(A*A*D*D+CC),-12*A*A*CC
                    assert V*V==a4*S**4+b2*S*S+c0
                    X,Y=a4*S*S,a4*S*V
                    assert Y*Y==X**3+b2*X*X+a4*c0*X
                    cnt['ray']+=1
                    cnt['smooth' if c0 and b2*b2!=4*a4*c0 else 'singular']+=1

    mids=defaultdict(list)
    for u,w,k,m,g in C:
        mids[abs(m)].append((k,g))
    for m,rows in mids.items():
        for k,g in rows:
            for k1,g1 in rows:
                delta=g-g1
                if delta:
                    assert 4*delta==(k-k1)*(k*k+k*k1+k1*k1+3*m*m+4*kk)
                    cnt['midpoint']+=1

    for alpha in (Fraction(1),Fraction(3,2),Fraction(-8),Fraction(9)):
        pars=defaultdict(list)
        for u,w,k,m,g in C:
            pars[m*m-alpha*k].append((k,m,g))
        for rows in pars.values():
            for k,m,g in rows:
                for k1,m1,g1 in rows:
                    delta=g-g1
                    if delta:
                        D=k-k1
                        assert D and (4*alpha.denominator*delta)%D==0 and m*m-m1*m1==alpha*D
                        assert 4*delta == 3*D*k1*k1+3*D*D*k1+D**3+3*((k1+D)*m*m-k1*m1*m1)+4*kk*D
                        cnt['parabola']+=1
print(dict(cnt),"exact centered forecast recollisions PASS")
assert all(cnt[name] for name in ('ray','smooth','singular','midpoint','parabola'))
