#!/usr/bin/env python3
"""Exact checks for C04 checkpoint 78.

Verifies the cubic difference factorization and the A08 upper-score leading
coefficient.
"""

import sympy as sp

r,d,a,b,c,e=sp.symbols("r d a b c e")
S=lambda x:a*x**3+b*x**2+c*x+e
fac=sp.expand((S(r+d)-S(r))/d)
expected=3*a*r**2+(3*a*d+2*b)*r+a*d**2+b*d+c
assert sp.expand(fac-expected)==0

lead=289**3+2808**3
assert lead>0

# Exact A08 taxicab identity.
assert 289**3+2808**3 == 78**3+2809**3

print("PASS: cubic score difference factorization and A08 leading term")
