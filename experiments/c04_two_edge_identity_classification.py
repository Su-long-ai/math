#!/usr/bin/env python3
"""Exact symbolic regression for C04 checkpoint 62."""

import sympy as sp

B,C,L,M,K,Dc=sp.symbols("B C L M K Dc", nonzero=True)

A1=lambda X,Y: X*(X+2)+2*(X+1)*Y

c1=K/B
c2=-K/C
f1=-A1(B,L)*K**2/B**3
f2=-A1(C,M)*K**2/C**3

# Identity at W^-2.
ctot=sp.factor(c1+c2)
assert sp.factor(ctot * B*C / K) == C-B

# After C=B, exact W^-5 composition coefficient.
ftot=sp.factor((f1+f2-2*c1*c2).subs(C,B))
expected=-2*K**2*(B+1)*(B+L+M)/B**3
assert sp.factor(ftot-expected)==0

# Hence live B+1 !=0 gives M=-B-L.
assert sp.factor(ftot.subs(M,-B-L))==0

print("PASS: opposite-level two-edge identity iff shape-inverse at c2/c5")
