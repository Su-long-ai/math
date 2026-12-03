#!/usr/bin/env python3
"""C01 weighted center-codegree S4 regression."""

import math

def matmul(A,B):
    return [[sum(A[i][k]*B[k][j] for k in range(len(B)))
             for j in range(len(B[0]))] for i in range(len(A))]

def transpose(A):
    return [list(row) for row in zip(*A)]

def s4_fourth(A):
    G=matmul(transpose(A),A)
    return sum(x*x for row in G for x in row)

c=3.0
v=[2.0,5.0,7.0]
A=[[math.sqrt(c*x) for x in v]]
lhs=s4_fourth(A)
rhs=c*c*(sum(v)**2)
assert abs(lhs-rhs)<1e-9

centers=[1.0,2.0,4.0]
outer=[3.0,5.0,2.0]
inc=[
    [1,1,0],
    [1,0,1],
    [0,1,1],
]
B=[[inc[r][x]*math.sqrt(centers[r]*outer[x])
    for x in range(3)] for r in range(3)]
lhs=s4_fourth(B)
D=max(
    sum(inc[r][x]*inc[r][y] for r in range(3))
    for x in range(3) for y in range(3) if x!=y
)
diag=sum(
    outer[x]**2 *
    sum(centers[r]*inc[r][x] for r in range(3))**2
    for x in range(3)
)
off=D*sum(
    centers[r]**2 *
    sum(outer[x]*inc[r][x] for x in range(3))**2
    for r in range(3)
)
assert lhs <= diag+off+1e-9

print("weighted_center_codegree_S4=PASS")
print("one_center_pencil_sharpness=PASS")
