#!/usr/bin/env python3
"""Exact algebra regression for C04 checkpoint 75."""

import sympy as sp

S,h,T,c=sp.symbols("S h T c", nonzero=True)

eq_upper=sp.expand(S+T-c**3*S)
eq_lower=sp.expand(S+T-h-c**3*(S-h))

# Their difference is h*(c^3-1), so simultaneous vanishing with h!=0
# forces c^3=1, then upper equation forces T=0.
assert sp.factor(eq_upper-eq_lower)==-h*(c**3-1)
assert sp.expand(eq_upper.subs(c**3,1)) == T

print("PASS: common horizontal cubic scaling + fixed nonzero h forces T=0")
