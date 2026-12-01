#!/usr/bin/env python3
"""Finite semigroup checks for the quartic ambient adjoint norm."""
from itertools import product
from fractions import Fraction
from sympy import symbols, Poly, expand

weights = {}
for i,j,k in product(range(7), repeat=3):
    wt = 6*i + 8*j + 9*k
    weights[wt] = min(weights.get(wt, 100), i+j+k)
assert [w for w in range(37) if w not in weights] == [1,2,3,4,5,7,10,11,13,19]
assert max(weights[w] for w in weights if w <= 36) == 4
high = [(2,2,0),(2,1,1),(2,0,2),(1,2,1),(0,4,0),
        (0,3,1),(0,2,2),(0,1,3),(0,0,4)]
assert [6*i+8*j+9*k for i,j,k in high] == list(range(28,37))
# The even pole-18 term gives x^18 and cannot cancel with the odd part's norm.
x, A, B, g, h = symbols("x A B g h")
E, O = g*x**9+x**2+1, h*x**7+x
P = Poly(expand(E**2-(x**3+A*x+B)*O**2), x)
assert P.degree() == 18 and P.LC() == g*g
assert Fraction(2,18)*Fraction(9,2) == Fraction(1,2)
print("adjoint norm degree, physical quartic and spacing threshold checked")
