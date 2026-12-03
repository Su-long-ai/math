#!/usr/bin/env python3
"""Dimension/rank sanity regression for C04 checkpoint 59.

Checks the one-edge map (B,L,K)->(c2,c5,c8,A10) has rank 3 at a generic
non-pure point.  C03 already supplies the independent rank-4 three-edge
path witness; the contrast certifies a proper one-edge algebraic locus.
"""

import sympy as sp

B,L,K,D = sp.symbols("B L K D")

A1 = (L+B+1)**2 - L**2 - 1
A2 = (L+B+1)**3 - L**3 - 1

c2 = K/B
c5 = -A1*K**2/B**3
c8 = K*(6*A1**2*K**2 - A2*B*K**2 - 3*B**4*D**3)/(3*B**5)

P10 = (
    39*B**4*D**3
    -2*B**4*K**2
    -12*B**3*K**2*L
    -6*B**3*K**2
    -12*B**2*K**2*L**2
    -36*B**2*K**2*L
    -4*B**2*K**2
    -36*B*K**2*L**2
    -24*B*K**2*L
    -24*K**2*L**2
)
A10 = -D*K*P10/(9*B**5)

J = sp.Matrix([c2,c5,c8,A10]).jacobian([B,L,K])
J0 = J.subs({B:2,L:1,K:3,D:1})
assert J0.rank() == 3

# The first three coordinates alone are already generically finite/rank 3.
J3 = sp.Matrix([c2,c5,c8]).jacobian([B,L,K]).subs({B:2,L:1,K:3,D:1})
assert J3.det() != 0

print("PASS: one-edge active-coordinate image has generic dimension 3")
