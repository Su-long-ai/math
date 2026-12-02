#!/usr/bin/env python3
"""Finite arithmetic checks for B09 checkpoint 12 bookkeeping."""
from math import isclose

# Slice Cauchy: deliberately use many same-sign slices.
A=[1.0,4.0,9.0,16.0]
B=[4.0,1.0,16.0,9.0]
Z=[(a*b)**0.5 for a,b in zip(A,B)]
lhs=sum(Z)
rhs=(sum(A)*sum(B))**0.5
assert lhs <= rhs + 1e-12

# Normalisation identity: eight factors u = sqrt(n) w absorb n^-4 exactly.
n=17
u=[complex(k+1,2-k) for k in range(8)]
w=[z/(n**0.5) for z in u]
prod_u=1+0j; prod_w=1+0j
for z in u: prod_u*=z
for z in w: prod_w*=z
assert isclose((prod_u/(n**4)).real,prod_w.real,rel_tol=1e-12,abs_tol=1e-12)
assert isclose((prod_u/(n**4)).imag,prod_w.imag,rel_tol=1e-12,abs_tol=1e-12)

# Direct-sum l2 control does not by itself control coherent scalar summation.
# M identical outer coordinates: ||y||_2=sqrt(M), but |sum y|=M.
M=25
direct=sum(abs(1.0)**2 for _ in range(M))
coherent=abs(sum(1.0 for _ in range(M)))**2
assert direct==M and coherent==M*M

print("phase_slice_cauchy=PASS")
print("normalization_absorbs_n^-4=PASS")
print("outer_direct_sum_not_scalar_sum=PASS")