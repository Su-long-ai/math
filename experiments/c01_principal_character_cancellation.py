#!/usr/bin/env python3
"""Exact symbolic arithmetic check of the principal-character coefficient in A01 eq. (18)."""

import sympy as sp

p = sp.symbols("p")
coef = sp.simplify(
    1/(p**3*(p-1))
    - (p+1)/p**5
)
target = 1/(p**5*(p-1))

print("principal coefficient =", sp.factor(coef))
assert sp.simplify(coef-target) == 0
print("principal_extra_factor_p^-2=PASS")
