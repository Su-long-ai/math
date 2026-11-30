"""Exact coarse-root pitch and an actual long-chord AP at a fixed anchor."""

from collections import defaultdict
from fractions import Fraction

for ell in (2,3,5,7):
    for e in range(1,5):
        mod=ell**e
        pitch=ell**((e+2)//3)
        for k0 in (0,1,-5,7,ell):
            buckets=defaultdict(set)
            for y in range(mod):
                buckets[(y**3+k0*y)%mod].add(y%pitch)
            assert max(map(len,buckets.values()))<=3

for ell in (5,7,11):
    for e in range(1,4):
        mod=ell**e
        for k in (0,7,-5):
            buckets=defaultdict(set)
            for y in range(mod):
                if (3*y*y+k)%ell:
                    buckets[((y**3+k*y)%mod,y%ell)].add(y)
            assert max(map(len,buckets.values()))<=1

for x,h,k in ((17,4,5),(-10,2,-36),(0,7,-21)):
    values=[(x+j*h)**3+k*(x+j*h) for j in range(4)]
    assert values[3]-3*values[2]+3*values[1]-values[0]==6*h**3

p,q,m,T = 5,11,13,60
X=12+p*q*4*T
x=m*X
ys=[m*(1+p*q*t) for t in range(T,2*T+1)]
a=min(x**3-y**3 for y in ys)
step=m**3*p*q
length=(max(x**3-y**3 for y in ys)-a)//step+1
assert all((x**3-y**3-a)%step==0 for y in ys)
assert Fraction(length, (p*q)**2*T**3) >= 1
assert Fraction(length, (p*q)**2*T**3) <= 10
assert x%p==1 and all(y%p==3 for y in ys)
assert (3*x*x-3*ys[0]*ys[0])%p
assert all((x-y)%q==0 and y%q for y in ys)
depth1=[y for y in ys if (x-y)%(q*q)]
assert len(depth1)>T//2 and min(x-y for y in depth1)>x//3

print("PASS: exact coarse cubic lanes, unit digits, and a genuine long chord score AP")
