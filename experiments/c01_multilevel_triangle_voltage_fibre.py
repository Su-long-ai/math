#!/usr/bin/env python3
"""Symbolic regression for the C01 multi-level triangle voltage quartic fibre."""
import sympy as sp

A,B,C = sp.symbols("A B C", nonzero=True)
X1,X2,X3 = sp.symbols("X1 X2 X3")
J1,J2,J3 = sp.symbols("J1 J2 J3")
H = sp.symbols("H")

def P(x):
    return A*x**3+B*x**2+C*x

def W(X,J):
    return sp.expand(P(X)-P(X-J))

W1,W2,W3 = W(X1,J1),W(X2,J2),W(X3,J3)

DXJ = sp.det(sp.Matrix([
    [X1,J1,1],
    [X2,J2,1],
    [X3,J3,1],
]))
DJW = sp.det(sp.Matrix([
    [J1,W1,1],
    [J2,W2,1],
    [J3,W3,1],
]))
den = (J1-J2)*(J2-J3)*(J3-J1)
F = sp.expand(DXJ*DJW-H*den)

poly = sp.Poly(F,J1)
assert poly.degree() == 4
assert sp.factor(poly.LC()-A*(X2-X3)*(J2-J3)) == 0
print("PASS", {"degree": poly.degree(), "leading_coefficient": sp.factor(poly.LC())})
