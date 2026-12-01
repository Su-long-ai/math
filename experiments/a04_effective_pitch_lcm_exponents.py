#!/usr/bin/env python3
"""Exponent regression for A04 effective-pitch LCM dispersion."""

from fractions import Fraction


def alpha(sigma):
    return max(Fraction(1), Fraction(5, 3) - sigma)


def rho(sigma):
    return (Fraction(2) - alpha(sigma)) / 3


tests = [
    (Fraction(0), Fraction(1, 9)),
    (Fraction(1, 3), Fraction(2, 9)),
    (Fraction(2, 3), Fraction(1, 3)),
    (Fraction(3, 4), Fraction(1, 3)),
]

for sigma, expected in tests:
    assert rho(sigma) == expected

# Low-LCM count is n^alpha R^3; at R=n^(rho-eps) it is below n^2.
eps = Fraction(1, 100)
for sigma, _ in tests:
    r = rho(sigma) - eps
    count_exp = alpha(sigma) + 3 * r
    assert count_exp == 2 - 3 * eps
    assert count_exp < 2

print("sigma -> forced relative LCM exponent")
for sigma, expected in tests:
    print(f"{sigma} -> {expected}")
print("effective_pitch_lcm_dispersion=PASS")
