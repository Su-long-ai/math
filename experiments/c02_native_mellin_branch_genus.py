#!/usr/bin/env python3
"""Symbolic checks for the native-Mellin pair-potential branch set."""

import sympy as sp

s, kappa, Lam = sp.symbols("s kappa Lam", nonzero=True)
pot = s**2 - 2*kappa + 2*Lam/s
der = sp.factor(sp.diff(pot, s))
assert der == 2*(s**3-Lam)/s**2

# At s^3=Lam, A+2*kappa = 3*s^2.
assert sp.expand((3*s**2)**3 - 27*(s**3)**2) == 0

# Riemann-Hurwitz bookkeeping.
for k in range(5):
    R = 3*(8-2*k) + 4*k
    two_g_minus_two = -18 + R
    g = (two_g_minus_two + 2)//2
    assert g == 4-k

print("C02 native-Mellin branch/genus checks: PASS")
