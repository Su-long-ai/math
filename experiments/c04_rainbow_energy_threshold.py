#!/usr/bin/env python3
"""Exponent regression for C04 checkpoint 85.

Checks that for rho in (0,1/2] and integer k > 1/rho,
rho*(2k-1) > 1+rho, i.e. the near-maximal k-energy exponent
strictly exceeds the rainbow packing exponent.
"""

from fractions import Fraction

for den in range(2, 101):
    for num in range(1, den // 2 + 1):
        rho = Fraction(num, den)
        if rho > Fraction(1, 2):
            continue
        k = int(1 / float(rho)) + 1
        while Fraction(k, 1) <= 1 / rho:
            k += 1
        assert rho * (2*k - 1) > 1 + rho, (rho, k)

print("PASS: rainbow packing exponent is below near-maximal k-energy threshold")
