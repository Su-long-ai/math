#!/usr/bin/env python3
"""C04 checkpoint 31: fixed-boundary multilevel-voltage quartic regression."""

import sympy as sp

J3,H0,a3=sp.symbols("J3 H0 a3", nonzero=True)
X1,X2,J1,J2,W1,W2,z=sp.symbols("X1 X2 J1 J2 W1 W2 z")

# Generic cubic-in-J3 form for W3 at fixed X3=z.
b2,b1,b0=sp.symbols("b2 b1 b0")
W3=a3*J3**3+b2*J3**2+b1*J3+b0

A=sp.det(sp.Matrix([
    [X1,J1,1],
    [X2,J2,1],
    [z,J3,1],
]))
B=sp.det(sp.Matrix([
    [J1,W1,1],
    [J2,W2,1],
    [J3,W3,1],
]))

poly=sp.expand(
    A*B
    - H0*(J1-J2)*(J2-J3)*(J3-J1)
)

P=sp.Poly(poly,J3)
assert P.degree()==4
assert sp.factor(P.LC()-a3*(X2-X1)*(J2-J1))==0

print("fixed_boundary_holonomy_polynomial_degree=4")
print("leading_coefficient=a3*(X2-X1)*(J2-J1)")
print("C04 checkpoint 31 regression: PASS")
