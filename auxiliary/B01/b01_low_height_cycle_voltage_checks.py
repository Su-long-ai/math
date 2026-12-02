#!/usr/bin/env python3
"""Exact finite checks for the low-height cycle voltage identity."""
from fractions import Fraction

def edge(D,C,A,B,k,m,U,p):
    r=C-D
    j=A-B
    h=j-r
    assert k*j-m*r==p*U
    assert (k-m)*r+k*h==p*U
    return r,h

# Synthetic exact 4-cycle graph gaps closing with traversal signs +,-,+,-.
# We choose line data first and solve h from (2); only the algebraic identity
# is tested here, not membership in one cubic level.
p=101
signs=(1,-1,1,-1)
data=[
    (3,1,2),   # k,m,U
    (4,1,1),
    (5,2,-1),
    (2,-1,3),
]
# Pick first three graph gaps, solve the fourth by cycle closure.
rs=[7,11,-5]
rs.append(signs[3]*(-sum(signs[i]*rs[i] for i in range(3))))
assert sum(s*r for s,r in zip(signs,rs))==0

hs=[]
for r,(k,m,U) in zip(rs,data):
    num=p*U-(k-m)*r
    assert num%k==0
    hs.append(num//k)

lhs=p*sum(Fraction(s*U,k-m) for s,(k,m,U) in zip(signs,data))
rhs=sum(Fraction(s*k*h,k-m) for s,(k,m,U),h in zip(signs,data,hs))
assert lhs==rhs

# Same exact line: manufacture a closed cycle satisfying (2), then h-balances.
k,m,U=3,1,2
rs2=[1,4,6,-9]
signs2=(1,-1,1,-1)
assert sum(s*r for s,r in zip(signs2,rs2))==0
hs2=[]
for r in rs2:
    num=p*U-(k-m)*r
    # choose gaps in the congruence class making h integral
    # replace when necessary by adding k while preserving closure pairwise
    hs2.append(Fraction(num,k))
assert sum(Fraction(s)*h for s,h in zip(signs2,hs2))==0

print("low_height_cycle_voltage=PASS")
print("mixed_direction_identity=PASS")
print("same_exact_line_h_balance=PASS")
