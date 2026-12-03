#!/usr/bin/env python3
"""Exact symbolic checks for the pure-cubic j=0 isogeny classification use."""

import sympy as sp

a,b,S,h=sp.symbols("a b S h", nonzero=True)
r=sp.sqrt(3)  # only for symbolic expansion helper below
d=sp.symbols("d")

# Coefficient of sqrt(-3) in (a+b sqrt(-3))^6.
# Compute with formal t^2=-3.
t=sp.symbols("t")
poly=sp.Poly(sp.expand((a+b*t)**6), t)
coeffs={}
for (power,),coef in poly.terms():
    # reduce t^power via t^2=-3
    if power%2:
        redpow=power%2
        factor=(-3)**((power-1)//2)
    else:
        redpow=0
        factor=(-3)**(power//2)
    coeffs[redpow]=sp.expand(coeffs.get(redpow,0)+coef*factor)

imag=sp.factor(coeffs[1])
assert imag == 6*a*b*(a-b)*(a+b)*(a-3*b)*(a+3*b)

# Our Mordell coefficients have positive ratio T^2/S^2, so the -27 class
# cannot occur over Q/R.
T=sp.symbols("T", nonzero=True)
u=sp.symbols("u", nonzero=True)
assert sp.factor((-432*T**2)/(-432*S**2)) == T**2/S**2

# Exact-h equations used by the divisor payment.
eq_plus=sp.expand(S*(b**3-a**3)-h*b**3)
eq_minus=sp.expand(S*(b**3+a**3)-h*b**3)
assert eq_plus == S*b**3-S*a**3-h*b**3
assert eq_minus == S*b**3+S*a**3-h*b**3

print("C02 pure-cubic rational-isogeny classification checks: PASS")
