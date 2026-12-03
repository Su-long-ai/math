#!/usr/bin/env python3
"""Exact kappa=0 completion of the coupled K4 curl Jacobian audit."""

import sympy as sp

kappa = 0
v = [0, -1395, -4123, 2728]
edges = [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]
pairs = [
    (4,-11),
    (3,-16),
    (-12,10),
    (12,-10),
    (-3,16),
    (-19,-2),
]


def P(x):
    return x**3


roots = [z for pair in pairs for z in pair]
assert len(set(roots)) == 12

rows = []
for (i,j),(x,y) in zip(edges,pairs):
    d = v[j]-v[i]
    assert P(y)-P(x) == d

    J = y-x
    Q = y*y-x*x
    assert J**4 + 3*Q**2 - 4*d*J == 0

    A = -12*J*x*y
    B = 6*Q

    row = [0]*6
    if j:
        row[j-1] += A
        row[3+j-1] += B
    if i:
        row[i-1] -= A
        row[3+i-1] -= B
    rows.append(row)

M = sp.Matrix(rows)
det = int(M.det())

assert det == 26528795751659930910720
assert det != 0

print("coupled K4 curl-gradient kappa=0 determinant:", det)
print("coupled-k4-kappa-zero: PASS")
