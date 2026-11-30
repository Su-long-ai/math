"""Exact finite sanity checks for real phase availability and sign sampling."""

from fractions import Fraction as F
from itertools import combinations, product
from math import gcd


def arcs(freq, center, eps):
    intervals = []
    for k in range(-1,freq+2):
        lo = max(F(0),(k+center-eps)/freq)
        hi = min(F(1),(k+center+eps)/freq)
        if lo < hi:
            intervals.append((lo,hi))
    return intervals


def overlap(A,B):
    total = F(0)
    i=j=0
    while i<len(A) and j<len(B):
        lo = max(A[i][0],B[j][0])
        hi = min(A[i][1],B[j][1])
        total += max(F(0),hi-lo)
        if A[i][1]<B[j][1]:
            i += 1
        else:
            j += 1
    return total


eps = F(1,41)
for x,y in [(5,6),(7,10),(12,15),(13,14),(15,16),(16,20)]:
    for sx,sy in product((F(0),F(1,2)),repeat=2):
        lhs = overlap(arcs(x**3,sx,eps),arcs(y**3,sy,eps))
        bound = F(gcd(x,y)**6,3*x**3*y**3)
        assert abs(lhs-(2*eps)**2) <= bound

# The q^2 digit selector, on a p*q*q' progression of true integers,
# cycles through all q residues despite the two extra native classes.
p,q,qp = 5,7,11
for start in range(1,3*p*q*qp+1,13):
    for length in range(1,200,11):
        xx = [start+p*q*qp*t for t in range(length)]
        r = start%q
        ll = [((x-r)//q)%q for x in xx]
        for selector in ((0,1,2),(3,4,5,6)):
            actual = sum(d in selector for d in ll)
            assert abs(actual-F(len(selector)*length,q)) < q

# One row with two independently chosen candidate phase pools.
pools = {1:[0,0,1,2,2], -1:[0,1,1,1,2,3]}
m=3
weight=F(1,2)
mu = [F(0) for _ in range(4)]
second = [F(0) for _ in range(4)]
expected_var=F(0)
bias = [F(0) for _ in range(4)]
for sign, pool in pools.items():
    opts=list(combinations(range(len(pool)),m))
    for i in range(4):
        prob=F(pool.count(i),len(pool))
        bias[i] += weight*sign*m*prob
        expected_var += weight*m*prob*(1-prob)*F(len(pool)-m,len(pool)-1)
        for choice in opts:
            val=sign*sum(pool[j]==i for j in choice)
            mu[i] += weight*F(val,len(opts))
            second[i] += weight*F(val*val,len(opts))
assert mu==bias
sign_var=F(0)
for i in range(4):
    for sign, pool in pools.items():
        prob=F(pool.count(i),len(pool))
        sign_var += weight*(sign*m*prob-bias[i])**2
assert sum(z-z0*z0 for z,z0 in zip(second,mu)) == expected_var+sign_var

print("PASS: exact real gcd covariance, CRT lift digits, and signed occupancy variance")
