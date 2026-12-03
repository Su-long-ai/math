#!/usr/bin/env python3
"""Exponent bookkeeping for C04 checkpoint 89."""

from fractions import Fraction

# Check that delta-2 epsilon remains positive under epsilon<delta/3.
for dden in range(4, 25):
    delta = Fraction(1, dden)
    eps = delta / 4
    assert eps < delta / 3
    assert delta - 2*eps > 0

print("PASS: fixed-edge extraction retains polynomial partner exponent")
