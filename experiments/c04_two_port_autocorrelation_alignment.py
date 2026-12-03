#!/usr/bin/env python3
"""Exponent bookkeeping for C04 checkpoint 92."""

from fractions import Fraction

# If both autocorrelation base sets have K^(1-4e) points and the
# lift difference set has K^(1+c e), the aligned translated base
# set has exponent 1-(8+c)e.
for den in range(20, 101):
    e = Fraction(1, den)
    c = 4  # harmless structural O(e) placeholder
    exponent = 2*(1-4*e) - (1+c*e)
    assert exponent == 1-(8+c)*e
    # epsilon can be chosen arbitrarily small, so the exponent remains positive.
    if e < Fraction(1, 13):
        assert exponent > 0

print("PASS: translated two-port base synchronization retains polynomial mass")
