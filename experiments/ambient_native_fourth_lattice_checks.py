"""Arithmetic checks for ambient native fourth majorants and cube conductors."""

from collections import Counter, defaultdict
from itertools import product
from math import gcd
from random import Random

rng = Random(20422)

for _ in range(300):
    x,y,A,B,C,D = (rng.randrange(-30,31) for _ in range(6))
    if x == y or A == 0:
        continue
    f = lambda z: A*z**3+B*z**2+C*z+D
    h,S = x-y,x+y
    assert 4*(f(x)-f(y)) == h*(A*h*h+3*A*S*S+4*B*S+4*C)


def vp(x,p,e):
    v = 0
    while v < e and x % p == 0:
        x //= p
        v += 1
    return v


for p,e in product((2,3,5,7,13),range(1,4)):
    pp = p**e
    by_score = defaultdict(list)
    for x in range(pp):
        by_score[pow(x,3,pp)].append(x)
    for y in range(pp):
        g = min(vp(y,p,e),(e+2)//3)
        effective = p**(e-2*g if 3*g<e else g)
        lanes = set()
        for x in by_score[pow(y,3,pp)]:
            assert x % p**g == y % p**g == 0
            lanes.add(x % effective)
            if 3*g >= e:
                continue
            dprime=p**(e-3*g)
            rho=(x//p**g)*pow(y//p**g,-1,dprime)%dprime
            assert pow(rho,3,dprime)==1
            if p == 3:
                assert rho%max(1,dprime//3)==1%max(1,dprime//3)
            elif rho != 1:
                assert gcd(1-rho,dprime)==1
        assert len(lanes)<=3


def additive_fourth(scores):
    pair_counts=Counter(a+b for a,b in product(scores,repeat=2))
    return sum(n*n for n in pair_counts.values())


# Genuine independently nontrivial length and center conductors.
q,c,m=11,25,49
d=c*m
rho=next(r for r in range(2,m) if pow(r,3,m)==1)
kappa=(-(1+rho)*pow(1-rho,-1,m))%m
X=940
actual=[]
full=[]
for t in range(1,4):
    h=q*c*t
    st=kappa*h%m
    for z in range(-1,2*X//m+2):
        S=st+m*z
        full.append(t*(h*h+3*S*S))
        if (S+h)%2 or (S-h)%2:
            continue
        x,y=(S+h)//2,(S-h)//2
        if not 1<=y<x<=X or gcd(x*y,d*q)!=1:
            continue
        assert h%q==0 and h%q**2!=0 and h%c==0
        assert x%49 == rho*y%49 and (x**3-y**3)%d==0
        assert 4*(x**3-y**3)//(q*c) == t*(h*h+3*S*S)
        actual.append(x**3-y**3)
assert len(actual)>4
assert additive_fourth(actual)<=additive_fourth(full)

print("PASS: exact ambient polynomial scores, true independent CRT pitches, and positive enlargement")
