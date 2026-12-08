#!/usr/bin/env python3
"""Exact critical-square-chart tag and native prime factor checks."""
from collections import defaultdict
from itertools import combinations, product
from math import gcd, isqrt
from sympy import factorint, integer_nthroot

A=range(2,24)
rows=defaultdict(list)
for x,y,X,Y in product(A,repeat=4):
    C=x**3-y**3-X**3+Y**3
    if C and len({x,y,X,Y})==4:
        rows[C].append((x,y,X,Y))
sf={z:1 for z in A}
for z in A:
    for p,e in factorint(z).items():
        if e%2: sf[z]*=int(p)
found=0
nontrivial_V=0
nontrivial_g=0
primes=[2,3,5,7,11,13,17,19,23,29,31]
for C,rr in sorted(rows.items(),key=lambda s:-len(s[1]))[:55]:
    for E,F in combinations(rr,2):
        x,y,X,Y=E
        h,z,H,Z=F
        if len(set(E+F))!=8:continue
        a=sf[z]
        u=isqrt(z//a)
        assert z==a*u*u
        A0=h**3-x**3+y**3
        if A0<=0 or A0%a:continue
        s=isqrt(A0//a)
        if a*s*s!=A0:continue
        if integer_nthroot(A0,3)[1]:continue
        t=z**3-A0
        if not t:continue
        assert t==a*((a*u**3)**2-s*s)
        for pm in [1,-1]:
            factor=a*u**3+pm*s
            if not factor:continue
            for p in primes:
                if factor%p:continue
                B=abs(factor)//p
                g=gcd(B,a)
                assert s%g==0
                D=B//g
                assert gcd(a//g,D)==1
                V=gcd(D,u**3)
                assert s% (g*V)==0
                R=a*g*g*V*V
                assert t%R==0 and z**3%R==0 and g**3*V**2<=R
                found+=1
                nontrivial_V+=V>1
                nontrivial_g+=g>1

# Independent exhaustive prime-factor pitch check, including nontrivial g,V.
aux=0
struct=0
for a,u,s in product([1,2,3,5,6,7,10,15,30],range(2,45),range(1,80)):
    for p in primes:
        N=a*u**3-s
        if not N or N%p: continue
        B=abs(N)//p
        g=gcd(a,B)
        assert s%g==0
        D=B//g
        V=gcd(D,u**3)
        t=a*((a*u**3)**2-s*s)
        z=a*u*u
        R=a*g*g*V*V
        assert gcd(a//g,D)==1 and s%(g*V)==0
        assert t%R==0 and z**3%R==0 and g**3*V**2<=R
        aux+=1
        struct+=g>1 and V>1
assert found>0 and struct>0
print("actual_source_target_factor_marks",found,"true_nontrivial_V",nontrivial_V,
      "true_nontrivial_g",nontrivial_g,"auxiliary_exact_identities",aux,
      "simultaneous_nontrivial_tags",struct)
