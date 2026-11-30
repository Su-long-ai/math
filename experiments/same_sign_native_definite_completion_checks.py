#!/usr/bin/env python3
"""An actual scalar-zero native-depth-two tuple with a homogeneous fixed pivot."""
from itertools import combinations
x,y=(139,227,1),(89,177,201)
k,q=119,5
f=lambda t:t**3+k*t
h=[a-b for a,b in zip(x,y)]
S=[a+b for a,b in zip(x,y)]
v=[f(a)-f(b) for a,b in zip(x,y)]
assert len(set(x+y))==6 and min(x+y)>0
assert sum(v)==0 and len(set(v))==3 and all(v)
assert all(a%q**2==0 and a%q**3!=0 for a in h)
assert all(4*c==a**3+4*k*a+3*a*b*b for a,b,c in zip(h,S,v))
U=[3*a*b*b for a,b in zip(h,S)]
assert U[1]+U[2]==0  # bad fixed exposed slot 0
j,m=next((j,m) for j,m in combinations(range(3),2) if h[j]*h[m]>0)
i=3-j-m
assert 0!=U[j]+U[m]==-4*v[i]-h[j]**3-4*k*h[j]-h[m]**3-4*k*h[m]
print("PASS: genuine homogeneous fixed pivot, definite same-sign alternative")
