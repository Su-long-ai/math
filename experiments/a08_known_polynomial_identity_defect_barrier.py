#!/usr/bin/env python3
"""Symbolic regression for the Choudhry defect-divisor barrier."""

import sympy as sp

P,Q,r = sp.symbols("P Q r")

A1 = 2*(P+Q)*r**2 + 4*Q*r + Q
A2 = 2*(P+Q)*r**2 + 4*Q*r - P + 2*Q
A3 = -2*(P+Q)*r**2 + (P-3*Q)*r + P
A4 = -2*(P+Q)*r**2 - (P+5*Q)*r + P - 2*Q

assert sp.expand(A1**3+A2**3+A3**3+A4**3) == P**3+Q**3
assert sp.expand(A1+A2+A3+A4) == P+Q
assert sp.factor(P**3+Q**3) == (P+Q)*(P**2-P*Q+Q**2)

B1 = P*r-Q**2
B2 = -P*r-Q**2
B3 = Q*r+P**2
B4 = -Q*r+P**2

assert sp.expand(B1**3+B2**3+B3**3+B4**3) == 2*(P**6-Q**6)
assert sp.expand(B1+B2+B3+B4) == 2*(P**2-Q**2)
assert sp.factor(P**6-Q**6) == (P-Q)*(P+Q)*(P**2-P*Q+Q**2)*(P**2+P*Q+Q**2)

# Fixed t and h=P+Q determine PQ.
t,h = sp.symbols("t h", nonzero=True)
pq = (h**3-t)/(3*h)
assert sp.simplify(h**3-3*h*pq-t) == 0

print("PASS: both general polynomial families have defect dividing level")
