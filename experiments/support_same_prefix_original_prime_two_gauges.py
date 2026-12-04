#!/usr/bin/env python3
"""Exact integer/pair-weight regression for the same-prefix prime-bank lemma."""
from collections import Counter
from fractions import Fraction
from itertools import product
from math import isqrt, gcd, tau
import cmath

a=(17,24)
c=(101,111)
z=16
PREFIX=a+c+(z,)
rows=[
    (311,14,85,98),(107,96,37,108),(179,99,87,125),(139,323,367,437),
    (83,61,172,178),(191,99,87,125),(2689,37,40,76),(2689,37,96,108),
]

def f(x):
    return x**3

def score(a):
    return f(a[0])-f(a[1])

def gap(a):
    return a[0]-a[1]

def zeta(a,b):
    return Fraction((score(a)-score(b))*gap(b),gap(a)-gap(b))

def zeta2(a,b):
    return Fraction((score(a)-score(b))*(b[0]-a[0]),gap(a)-gap(b))

j,r=gap(a),gap(c)
delta=score(a)-score(c)
W=f(z)-score(a)
K=score(c)+W

def binary(row):
    p,w,u,v=row
    b,d=(z,w),(u,v)
    t=f(w)-W
    assert t!=0 and t%p==0
    assert all(p%x for x in range(2,isqrt(p)+1))
    assert score(a)-score(b)==score(c)-score(d)==t
    assert score(b)-score(d)==delta!=0
    assert f(w)+f(u)-f(v)==K
    return p,b,d,t

def phases(row):
    _,b,d,t=binary(row)
    k,s=gap(b),gap(d)
    h=Fraction(delta*(j*k-r*s),(j-r)*(k-s))
    full=zeta(a,c)+zeta(d,b)-zeta(a,b)-zeta(d,c)
    assert full==h+Fraction(t*k,k-j)+Fraction(t*r,s-r)
    assert s*Fraction(k,gcd(k,s))==k*Fraction(s,gcd(k,s))
    assert delta%gcd(k,s)==0
    h2=delta*(Fraction(c[0]-a[0],j-r)+Fraction(b[0]-d[0],k-s))
    full2=zeta2(a,c)+zeta2(d,b)-zeta2(a,b)-zeta2(d,c)
    assert full2==h2-Fraction(t*(b[0]-a[0]),j-k)+Fraction(t*(c[0]-d[0]),s-r)
    assert delta%gcd(b[0]-d[0],b[1]-d[1])==0
    return h,full,h2,full2

def labels(row):
    _,w,u,v=row
    m=w+u-v
    assert f(m)-K==3*(w+u)*(w-v)*(u-v)!=0
    return (m,(z-w)*(u-v),(z-u)*(w-v),phases(row)[0],phases(row)[2])

def res(x,p):
    x=Fraction(x)
    return x.numerator*pow(x.denominator,-1,p)%p

def live(xs,p):
    return len(xs)==len(set(xs))==len({min(x%p,-x%p) for x in xs})==len({
        min(f(x)%p,-f(x)%p) for x in xs})

def rowlive(E,F):
    p=E[0]
    return E[0]!=F[0] and (f(F[1])-W)%p and live(PREFIX+E[1:]+F[1:],p)

def product_terminal(row,i):
    target=labels(row)[i]
    physical={x for rr in rows for x in rr[1:]}|set(PREFIX)
    counted=set()
    for first in physical:
        if first==z or target%(z-first):continue
        remainder=target//(z-first)
        for v in physical:
            if v+remainder not in physical:continue
            if i==1: w,u=first,v+remainder
            else: u,w=first,v+remainder
            if f(w)+f(u)-f(v)==K:counted.add((w,u,v))
    assert row[1:] in counted

for row in rows:
    p,b,d,t=binary(row)
    h,g,h2,g2=phases(row)
    assert live(PREFIX+row[1:],p)
    assert res(h,p)==res(g,p)
    assert res(h2,p)==res(g2,p)
    product_terminal(row,1)
    product_terminal(row,2)
target=rows[4]
assert len(set(PREFIX+target[1:]+tuple(x for row in rows[:4] for x in row[1:])))==20
assert all(rowlive(row,target) for row in rows[:4])
assert all(res(phases(target)[0],row[0])!=res(phases(target)[1],row[0])
           for row in rows[:4])
# A nonidentical exact Q1 collision at a genuine pivot prime.
assert labels(rows[0])[1]!=labels(rows[7])[1]
assert res(labels(rows[0])[1],139)==res(labels(rows[7])[1],139)

# Prove the finite row-pair Fourier count directly on a small genuinely masked
# rectangular block, with prime 179 repeated only when sampling the same row.
idx=(2,4)
A=[17,11,5,3,2,7,13,19]
test=[]
for l in range(5):
    accum=0
    for i,jj in product(idx,repeat=2):
        p,q=rows[i][0],rows[jj][0]
        for k,kk in product(range(len(rows)),repeat=2):
            if not all(rowlive(rows[s],rows[t]) for s in (i,jj) for t in (k,kk)):
                continue
            if p!=q and any(res(labels(rows[k])[l],prime)!=res(labels(rows[kk])[l],prime)
                            for prime in (p,q)):
                continue
            accum+=A[i]*A[jj]*A[k]*A[kk]
    direct=0
    p,q=rows[2][0],rows[4][0]
    def angles(i,x):
        return [cmath.exp(tau*1j*x*res(labels(row)[l],rows[i][0])/rows[i][0])
                if rowlive(rows[i],row) else 0 for row in rows]
    U=[angles(2,x) for x in range(p)]
    V=[angles(4,y) for y in range(q)]
    for u,v in product(U,V):
        xx=sum(w*abs(z)**2 for w,z in zip(A,u))
        yy=sum(w*abs(z)**2 for w,z in zip(A,v))
        xy=sum(w*s*t.conjugate() for w,s,t in zip(A,u,v))
        direct+=A[2]**2*xx**2+A[4]**2*yy**2+2*A[2]*A[4]*abs(xy)**2
    assert abs(direct/(p*q)-accum)<1e-6
    test.append(accum)

# Explicit weighted exact-alias / prime-attachment census over all 8 atoms.
sizes=Counter(row[0] for row in rows)
assert sizes[2689]==2
for label in range(5):
    cls=Counter(labels(row)[label] for row in rows)
    assert max(cls.values())<=2
    for F,G in product(rows,repeat=2):
        D=Fraction(labels(F)[label])-Fraction(labels(G)[label])
        if not D:continue
        ds={p for p in sizes if D.numerator%p==0 and D.denominator%p!=0}
        for p in sizes:
            if all(Fraction(labels(X)[label]).denominator%p!=0 for X in (F,G)):
                assert (res(labels(F)[label],p)==res(labels(G)[label],p))==(p in ds)
print("8 true marked rows; 4 pairwise-private nonnative measuring pivots; native H checked; weighted moments:",test)
