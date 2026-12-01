#!/usr/bin/env python3
"""Exponent checks for A04 affine prime-cube matching reduction."""

from fractions import Fraction


sigma = Fraction(1, 324)

coefficient_pattern_loss = 18 * sigma
matching_exp = 2 - coefficient_pattern_loss

assert coefficient_pattern_loss == Fraction(1, 18)
assert matching_exp == Fraction(35, 18)

# Core lower exponent from the cube-powerful normal form.
core_exp = Fraction(1, 3) - 2 * sigma
assert core_exp == Fraction(53, 162)

print(f"sigma={sigma}")
print(f"small_coefficient_pattern_loss={coefficient_pattern_loss}")
print(f"affine_prime_cube_matching_exponent={matching_exp}")
print(f"core_minimum_exponent={core_exp}")
print("affine_prime_cube_matching=PASS")
