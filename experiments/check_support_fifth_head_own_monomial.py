#!/usr/bin/env python3
"""Actual lower-chord monomial recollisions at nonzero true score difference."""
from collections import defaultdict, Counter
from fractions import Fraction
from math import gcd

def exact_root(x,a):
    y=1
    while y**a < x:
        y+=1
    assert y**a==x
    return y

def check(kappa,ar,br):
    X=range(-9,15)
    B=defaultdict(list)
    for u in X:
        for v in X:
            k=u-v
            K=u*u+u*v+v*v+kappa
            if k*K:
                label=Fraction(K)**ar * Fraction(k)**br
                B[label].append((u,v,k,K))
    checks=Counter()
    for label,rows in B.items():
        for u,v,k,K in rows:
            for u1,v1,k1,K1 in rows:
                diff=k*K-k1*K1
                if not diff:
                    continue
                assert k and k1 and K and K1
                if ar==0:
                    assert abs(k)==abs(k1) and diff%k==0
                    if k==k1:
                        assert diff==3*k*(u-u1)*(u+u1-k)
                        checks['same gap sign']+=1
                    else:
                        assert 4*(diff//k)-2*k*k-8*kappa==3*((u+v)**2+(u1+v1)**2)
                        checks['opposite gap sign']+=1
                    continue
                a,b=ar,br
                if a<0:
                    a,b=-a,-b
                if b==0:
                    assert abs(K)==abs(K1)
                    checks['pure cofactor']+=1
                elif b>0:
                    intmark=abs(K)**a*abs(k)**b
                    assert all(intmark%abs(z)==0 for z in (k,k1,K,K1))
                    g=gcd(a,b)
                    A,C=a//g,b//g
                    d,e=gcd(k,k1),gcd(K,K1)
                    r,t=exact_root(abs(k)//d,A),exact_root(abs(k1)//d,A)
                    assert gcd(r,t)==1 and (abs(K),abs(K1))==(e*t**C,e*r**C)
                    assert diff%(d*e*(r*t)**min(A,C))==0
                    checks['integral product']+=1
                else:
                    g=gcd(a,-b)
                    A,B0=a//g,-b//g
                    d,e=gcd(k,k1),gcd(K,K1)
                    r,t=exact_root(abs(k)//d,A),exact_root(abs(k1)//d,A)
                    assert gcd(r,t)==1 and (abs(K),abs(K1))==(e*r**B0,e*t**B0)
                    assert diff==d*e*((1 if k*K>0 else -1)*r**(A+B0)-
                                      (1 if k1*K1>0 else -1)*t**(A+B0))
                    assert diff%(d*e)==0
                    checks['quotient']+=1
    return checks

out=Counter()
for k in (0,2,-3):
    for a,b in ((0,1),(0,2),(1,0),(2,0),(1,1),(1,2),(-2,-3),
                (1,-1),(1,-2),(2,-3),(-1,2),(-3,1)):
        out+=check(k,a,b)
assert set(out)=={'same gap sign','opposite gap sign','pure cofactor','integral product','quotient'}

E=(1,52,74,215)
F=(211,11,4,2)
F1=(211,8,10,5)
assert len(set(E+F+F1))==11
score=lambda row: row[0]**3-row[1]**3-row[2]**3+row[3]**3
assert score(E)==score(F)==score(F1)==9392544
for x,y,u,v in (F,F1):
    assert Fraction(u*u+u*v+v*v,(u-v)**2)==7
print(sum(out.values()),"exact recollision decompositions",dict(out))
print("Actual same-level same-head curvature-7 collision PASS with a disjoint source")
