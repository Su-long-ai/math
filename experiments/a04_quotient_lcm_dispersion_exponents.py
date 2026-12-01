#!/usr/bin/env python3
"""Exponent and arithmetic checks for A04 quotient LCM dispersion."""

from math import gcd, lcm
from fractions import Fraction


def common_gcd_lower(a, b, c):
    m = min(a, b, c)
    L = lcm(a, b, c)
    Q = Fraction(L, m)
    G = gcd(gcd(a, b), c)
    # G >= m / Q^2  <=> G*L^2 >= m^3
    assert G * L * L >= m * m * m


fixtures = [
    (6, 10, 15),
    (12, 18, 24),
    (35, 70, 105),
    (101, 202, 303),
    (84, 126, 210),
]
for f in fixtures:
    common_gcd_lower(*f)

# Reduced primitive triple under LCM ratio Q:
# min(h)<=Q^2 and each h<=Q^3.
for a, b, c in fixtures:
    D = gcd(gcd(a, b), c)
    h = [a // D, b // D, c // D]
    assert gcd(gcd(h[0], h[1]), h[2]) == 1
    m = min(h)
    L = lcm(*h)
    Q = Fraction(L, m)
    assert m <= Q * Q
    assert all(x <= Q * Q * Q for x in h)

# Exponent threshold:
# fixed-k fibre n^(5/3), possible k values R^3.
eps = Fraction(1, 30)
R_exp = Fraction(1, 9) - eps
low_lcm_count_exp = Fraction(5, 3) + 3 * R_exp
assert low_lcm_count_exp == 2 - 3 * eps
assert low_lcm_count_exp < 2

# After Q>=n^(1/9-o), CRT fixed-triple fibre is n^(2-1/9+o).
crt_fibre_exp = 2 - Fraction(1, 9)
assert crt_fibre_exp == Fraction(17, 9)

print(f"R_threshold_exponent={R_exp}")
print(f"low_lcm_count_exponent={low_lcm_count_exp}")
print(f"surviving_fixed_triple_fibre_exponent={crt_fibre_exp}")
print("quotient_lcm_dispersion=PASS")
