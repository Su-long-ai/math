#!/usr/bin/env python3
"""Finite arithmetic checks for positive-score pitch and exact Kummer reduction."""
from itertools import product
from math import gcd, isqrt, prod
from random import Random

def factors(n):
    out = {}
    d = 2
    while d*d <= n:
        if n%d == 0:
            v=0
            while n%d==0:
                v+=1
                n//=d
            out[d]=v
        d+=1
    if n>1: out[n]=1
    return out

def pitch(h,k,m):
    e=factors(m).get(2,0)
    modd=m//2**e
    if gcd(h,modd)>1: return None
    if h%2 or not e:
        d=prod(p**((j+2)//3) for p,j in factors(m).items())
        return d, lambda x: (h*x+k)**3%m, lambda g: -g%m
    if h%4==0:
        if e>=2: return None
        d=prod(p**((j+2)//3) for p,j in factors(modd).items())
        return d, lambda x: (h*x+k)**3%modd, lambda g: -g%modd
    v=2**(e-1)
    c=-pow(h//2,-1,v)*k%v if v>1 else 0
    d=v*prod(p**((j+2)//3) for p,j in factors(modd).items())
    return d, lambda x: ((h*x+k)**3%modd,x%v), lambda g: (-g[0]%modd,(c-g[1])%v)

pitch_cases=0
for h,k,v,modd in product(range(1,13),range(0,12),range(6),(1,3,5,7,9,15,25)):
    if gcd(h,k)!=1: continue
    m=2**v*modd
    p=pitch(h,k,m)
    if p is None:
        assert all(((h*x+k)**3+(h*y+k)**3)%m for x in range(1,8) for y in range(1,8))
        continue
    d,P,C=p
    assert 8*d**3>=m
    G={}
    for x in range(m):
        G.setdefault(P(x),set()).add(x%d)
    assert max(map(len,G.values())) <= 3**len(factors(m))
    for x,y in product(range(1,8), repeat=2):
        assert (((h*x+k)**3+(h*y+k)**3)%m==0) == (P(x)==C(P(y)))
    pitch_cases+=1

def nm(U):
    a,b=U
    return a*a-a*b+b*b

def emul(A,B):
    a,b=A;c,d=B
    return a*c-b*d,a*d+b*c-b*d

def econj(A):
    a,b=A
    return a-b,-b

def ediv(A,B):
    x,y=emul(A,econj(B))
    n=nm(B)
    return (x//n,y//n) if x%n==0 and y%n==0 else None

def val(A,P):
    out=0
    while (B:=ediv(A,P)) is not None:
        A=B
        out+=1
    return out

def binary_coeffs(D):
    # (a+bω)^3=a³-3ab²+b³+(3a²b-3ab²)ω.
    x,y=D
    return x,-3*y,3*y-3*x,x

def discriminant(L):
    a,b,c,d=L
    return b*b*c*c-4*a*c**3-4*b**3*d-27*a*a*d*d+18*a*b*c*d

for x,y in product(range(-7,8),repeat=2):
    if (x,y)==(0,0):continue
    D=x,y
    a,b,c,d=binary_coeffs(D)
    assert discriminant((a,b,c,d))>0
    for r,s in ((1,0),(0,1),(2,3),(-3,2)):
        U=r,s
        assert emul(D,emul(U,emul(U,U)))[0] == a*r**3+b*r*r*s+c*r*s*s+d*s**3

P={}
for p in (7,13,19,31,37,43,61,67,73,79,97):
    P[p]=next((a,b) for a,b in product(range(-p,p+1),repeat=2) if nm((a,b))==p)

def gamma(u,v):
    g=gcd(u,v)
    L=u//g,v//g
    S=u**3+v**3
    assert S%nm(L)==0
    assert val(L,(1,-1))<=1
    out={}
    for p,pp in P.items():
        m,n=val(L,pp),val(L,econj(pp))
        assert min(m,n)==0
        delta=(m-n)%3
        if delta:
            assert S%p==0
            out[p]=delta
    return S,out

rng=Random(982147)
for _ in range(4000):
    Ss,G=zip(*(gamma(rng.randrange(1,100),rng.randrange(1,100)) for _ in range(6)))
    es=[rng.randrange(3) for _ in range(6)]
    for i,e in enumerate(es):
        if not e: continue
        sg=prod(gcd(Ss[i],s) for j,s in enumerate(Ss) if i!=j)
        outside_G=prod(p for p in G[i] if sum(ee*g.get(p,0) for ee,g in zip(es,G))%3==0)
        assert sg%outside_G==0
        vf=factors(Ss[i])
        outside_Q=prod(p**(v%3) for p,v in vf.items()
                       if sum(ee*factors(s).get(p,0) for ee,s in zip(es,Ss))%3==0)
        assert sg**2%outside_Q==0

print("ok:",pitch_cases,"affine complement/pitch cases, separable Thue coefficient checks, 4000 true six-pair support tests")
