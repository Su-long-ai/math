#!/usr/bin/env python3
"""Exact sanity checks for native cube-depth peeling."""
from collections import defaultdict
from itertools import product

# Factorable branches: retaining the signed divisor of the true nonzero
# constant leaves a genuine quadratic, for either sign of the cube.
by_key=defaultdict(list)
for b,w,m in product((-3,-2,-1,1,2,3),range(1,35),range(1,32)):
    K=w**3-(b*m)**3
    if not K: continue
    d=w-b*m
    assert d and K%d==0
    assert K//d==3*b*b*m*m+3*b*d*m+d*d
    by_key[b,K,d].append((w,m))
assert max(map(len,by_key.values()))<=2

# A genuine critical-height profile from the two-axis control.
A=(56670986095,109011817122,683648215,167957712)
B=(56672873843,109012326618,701996603,186299568)
p,q=10007,5807
a,b,c,d=A[:2],A[2:],(B[3],B[1]),(B[2],B[0])
f=lambda x:x**3
s=lambda pair:f(pair[0])-f(pair[1])
t,u=s(a)-s(b),s(a)-s(c)
assert t==s(c)-s(d) and u==s(b)-s(d) and t and u
assert t%p**3==0 and t%p**4 and u%q==0 and u%p and t%q
e=t//p**3
K0=f(A[0])-f(A[1])-f(A[2])
assert A[3]**3-e*p**3==-K0!=0
K1=f(B[3])-f(B[1])-f(B[2])
assert B[0]**3-e*p**3==-K1!=0
assert all(len({x**3%ell for x in A+B})==8 for ell in (p,q))

# Check exact shifts and nonzero-sum/zero-sum branches for every possible
# choice of the omitted slot in a small true positive source.
root=(1,2,3,5,6,7,8,11,12)
signs=(1,-1,-1,1)
marks=0
for R in product(root,repeat=4):
    t0=sum(sg*w**3 for sg,w in zip(signs,R))
    if not t0: continue
    for p0 in (2,3,5,7):
        if t0%p0**3: continue
        marks+=1
        e0=t0//p0**3
        for i,w in enumerate(R):
            sg=signs[i]
            K0=sum(signs[j]*R[j]**3 for j in range(4) if i!=j)
            assert w**3-sg*e0*p0**3==-sg*K0
            if K0==0: assert w%p0==0
print(f"PASS: {len(by_key)} genuine norm factor cells, {marks} marked quartets, and exact depth-3 OT at p={p}, q={q}")
