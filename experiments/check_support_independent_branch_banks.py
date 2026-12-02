#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
from math import isqrt

# Genuine stored native rows and common secondary color, but different local
# shape permissions even with the two distinguished edges themselves omitted.
p,q,t=131,2531,-8253
assert q>3 and all(q%i for i in range(2,isqrt(q)+1))
bank=(((9,12,23,17),(16,12,22,3)),
      ((9,21,4,7),(16,21,18,14)),
      ((9,37,41,48),(16,37,10,34)))
e,f=bank[0][0],bank[2][1]
score=lambda row:row[0]**3-row[1]**3
assert t%p==0 and t%q!=0 and score(e)-score(f)==18*q
assert len(set(e+f))==8
roots=set(v for b in bank for row in b for v in row)
assert len(roots)==len({x**3%q for x in roots})==17
def raw(row):
    X,Y,B,A=row
    d=Y-X
    H=(A-X)-(B-X)-d
    C=(A-X)**2-(B-X)**2-d*d
    D=(A-X)**3-(B-X)**3-d**3
    assert H*3*X*X+3*X*C+D==t
    assert D%q and H%q and (C*C-H*D)%q
    return H,C,D
def lifts(row,x):
    H,C,D=raw(row)
    return [r for r in range(q)
            if (D*r**3+3*x*C*r*r+3*x*x*H*r-t)%q==0]
for b in bank:
    for row in b:
        assert 1 in lifts(row,row[0])
assert bank[2][0]!=e and not lifts(bank[2][0],f[0])
assert bank[1][1]!=f and not lifts(bank[1][1],e[0])

def trim(v):
    v=[a%q for a in v]
    while v and not v[-1]:v.pop()
    return v
def gcd_poly(a,b):
    a,b=trim(a),trim(b)
    while b:
        while len(a)>=len(b):
            j=len(a)-len(b)
            s=a[-1]*pow(b[-1],-1,q)
            for i,x in enumerate(b): a[i+j]-=s*x
            a=trim(a)
        a,b=b,a
    return trim(a)
def branch_poly(row):
    H,C,D=raw(row)
    c=[-27*D**2*t*t,108*C**3*t-162*D*C*H*t,81*C*C*H*H-108*D*H**3]
    assert len(trim(c))==3 and c[0]%q and len(gcd_poly(c,[c[1],2*c[2]]))==1
    return c
pairs=0
for role in (0,1):
    polys=[branch_poly(b[role]) for b in bank]
    for j,c in enumerate(polys):
        for d in polys[:j]:
            assert len(gcd_poly(c,d))==1
            pairs+=1

# A formal family of exact triple roots checks the eliminated equation,
# independently of any sign convention for a discriminant.
trips=0
for b,C,D,H in product((2,-3),(1,-2),(1,5),(1,3)):
    rho=F(-b*C,D)
    k=3*D*rho*rho/H-3*b*b
    V=D*rho**3
    assert b**3*C**3==-V*D*D
    assert 3*b*b*(C*C-H*D)==k*H*D
    assert 27*V*V*D*(C*C-H*D)**3==k**3*H**3*C**6
    trips+=1

# Exact independent S3 class means. Indicator of a 3-cycle is Bernoulli 1/3.
J,h=4,2
weight={0:F(2,3),1:F(1,3)}
want=F(0)
for vals in product((0,1),repeat=J):
    w=F(1)
    for v in vals:w*=weight[v]
    want+=w*(F(sum(vals),J)-F(1,3))**(2*h)
comb=F(0); survive=0
for indices in product(range(J),repeat=2*h):
    m=[indices.count(j) for j in range(J)]
    val=F(1)
    for s in m:
        val*=sum(weight[v]*(v-F(1,3))**s for v in weight)
    if 1 in m: assert val==0
    else: survive+=1
    comb+=val/J**(2*h)
assert want==comb and survive<=J**h*(2*h)**(2*h)
print("ok:",trips,"triple eliminants;",pairs,"fresh independent modular branch orbits;",
      "two true color-transfer failures on 17 actual roots; exact bounded moment")
