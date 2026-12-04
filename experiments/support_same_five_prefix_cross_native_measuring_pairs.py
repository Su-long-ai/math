#!/usr/bin/env python3
"""Actual same-five-prefix, cross-native measuring-pair fixture."""
from math import gcd

P=lambda x:x**3
phi=lambda x:3*x*x
a=(6,14);c=(33,18);z=25
left=(191,-18145,2,45,35);right=(137,-17810,7,59,54)
D=lambda x,y:P(x)-P(y)
W=P(z)-D(*a);K=W+D(*c)
assert (W,K)==(18153,48258)
old=a+c+(z,)
for p,t,w,u,v in (left,right):
    assert t!=0 and t%p==0 and len(set(old+(w,u,v)))==8
    assert t==D(*a)-D(z,w)==D(*c)-D(u,v)
    assert t==P(w)-W and K==P(w)+P(u)-P(v)
assert gcd(left[1],right[1])==5
mark=left[0]
assert right[1]%mark!=0
roots=old+left[2:]+right[2:]
for p in (left[0],right[0]):
    signed=[s*x for x in roots for s in (-1,1)]
    assert len(set(x%p for x in signed))==22
    assert len(set(P(x)%p for x in signed))==22
B=(phi(a[1])+phi(z))%mark
assert B and phi(left[2])%mark!=phi(right[2])%mark
print("11 actual roots, states at different native primes;",
      "measuring p",mark,"shift",(-right[1])%mark,"fixed potential",B)
