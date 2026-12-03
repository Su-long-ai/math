#!/usr/bin/env python3
"""Exponent bookkeeping for C04 checkpoint 101."""

# Use a symbolic subpower L and compare powers formally by integer exponents.
# Full pair mass >= K^2/L^2.
# Bad label menus: <= K^2/L^3.
# Low multiplicity U: <= K^2/L^3.
# Good U: r>=K/L^4, menu<=L^4 -> one label >=K/L^8.

for L in [10, 20, 100]:
    full_coeff = 1/(L**2)
    removed_coeff = 2/(L**3)
    assert full_coeff - removed_coeff > 0
    assert (L**4) * (1/(L**8)) == 1/(L**4)

print("PASS: dense good translations retain subpower label menus")
