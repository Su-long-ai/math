#!/usr/bin/env python3
"""Combinatorial exponent checks for C04 checkpoint 88."""

from fractions import Fraction

# If E=K and Reff<K^eps, max bucket >= K^(1-eps).
# If >=K^(1-eps) distinct popular shifts each have multiplicity K^(1-eps),
# global energy exponent is >=3-3eps.
for den in range(20, 101):
    eps = Fraction(1, den)
    assert (1 - eps) + 2*(1 - eps) == 3 - 3*eps
    # If fewer than K^(1-eps) values cover K partners,
    # one value is used by at least K^eps partners.
    assert 1 - (1 - eps) == eps

print("PASS: exact-shift trichotomy exponent ledger")
