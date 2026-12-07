"""Exact head-Stein exponent and medium-degree endpoint checks."""
from fractions import Fraction as F
from itertools import product
from math import ceil

def E(s,k):
    return min(F(1),F(2,k)) + F(2*k,3*s)

for s0 in range(4,81):
    target=1+F(2,3*ceil(s0/2))
    for s in range(s0,101):
        for k in range(1,s+1):
            if s%k==0:
                assert E(s,k)<=target
for s in range(6,101):
    for k in range(3,s+1):
        if s%k==0:
            assert E(s,k)<=1

good=0
# At d=6 and h=3 a no-improvement pattern forces three quadratic
# Steiner heads and three physical fixed boundary multiplicities equal 2.
for ms in product(range(6),repeat=3):
    if sum(ms)>6:continue
    ss=[6-m for m in ms]
    for ks in product(*(tuple(k for k in range(1,s+1) if s%k==0) for s in ss)):
        if min(E(s,k) for s,k in zip(ss,ks))>=F(4,3):
            assert ms==(2,2,2) and ks==(2,2,2)
            good+=1
assert good==1
print("PASS exact medium raw degrees and sole d6 head-Stein residual")
