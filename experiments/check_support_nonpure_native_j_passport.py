"""Exact arithmetic of the coprime nonpure elliptic j passport."""
from fractions import Fraction
from math import gcd
from itertools import combinations

def minimum(a,b):
    if a==3:
        left=5*b
    else:
        left=(4 if a%2==0 else 3)*b
    if b==3:
        right=5*a
    else:
        right=(4 if b%2==0 else 3)*a
    return left+right
assert all(minimum(a,b)>28 for a,b in combinations(range(3,70),2) if gcd(a,b)==1)
def D_options(m,S,nfinite):
    out=[]
    for d in range(S,121,m):
        if d%2:continue
        for r in range(1,d+1):
            if r%3==0 or (d-r)%3:continue
            delta=Fraction(nfinite-1)-Fraction(r,3)-Fraction(S,m) - (Fraction(1,6)-Fraction(1,m))*d
            if delta>=0:
                out.append((d,r,delta))
    return out
assert D_options(10,18,5)==[(28,1,0)]
assert D_options(10,20,5)==[(20,2,0)]
assert all(r==1 and delta==0 for d,r,delta in D_options(6,22,5))
assert all((r,delta) in [(1,1),(4,0)] for d,r,delta in D_options(6,16,5))
print("coprime minimum, exact modular valuation sign, and degree-five/three passport budgets PASS")
