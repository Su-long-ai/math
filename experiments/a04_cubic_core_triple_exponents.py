#!/usr/bin/env python3
"""Exponent regression for the A04 cubic-core triple CRT code."""

from fractions import Fraction


sigma = Fraction(1, 324)

c_exp = 6 * sigma
r_min_exp = Fraction(1, 3) - 2 * sigma
Rcore_exp = Fraction(1, 27) - 6 * sigma
Rcore3_exp = 3 * Rcore_exp

fibre_exp = Fraction(2) + c_exp - Rcore3_exp
support_exp = Fraction(2) - fibre_exp

assert c_exp == Fraction(1, 54)
assert r_min_exp == Fraction(53, 162)
assert Rcore_exp == Fraction(1, 54)
assert fibre_exp == Fraction(53, 27)
assert support_exp == Fraction(1, 27)

print(f"sigma={sigma}")
print(f"cube_free_coefficient_exponent={c_exp}")
print(f"core_minimum_exponent={r_min_exp}")
print(f"core_relative_lcm_exponent={Rcore_exp}")
print(f"fixed_core_triple_fibre_exponent={fibre_exp}")
print(f"core_triple_support_exponent={support_exp}")
print("cubic_core_triple_crt=PASS")
