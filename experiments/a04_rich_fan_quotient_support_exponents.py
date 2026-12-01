#!/usr/bin/env python3
"""Exponent checks for A04 rich-fan quotient support."""

from fractions import Fraction

eps = Fraction(1, 10)

# P0 ~ n^2.  One fixed quotient => progression length L~n^2.
L_exp = Fraction(2)
per_y = L_exp / 3
pair_fibre = Fraction(1) + per_y
assert pair_fibre == Fraction(5, 3)

# Rich fan size n^2 therefore forces quotient support n^(1/3).
support = Fraction(2) - pair_fibre
assert support == Fraction(1, 3)

# |k| <= K with K=n^(1-eps):
# interval width exponent = 2 + (1-eps), then one-root preimage is /3,
# and multiply by n choices of first root.
K_exp = Fraction(1) - eps
small_k_count = Fraction(1) + (Fraction(2) + K_exp) / 3
assert small_k_count == Fraction(2) - eps / 3
assert small_k_count < 2

print(f"fixed_quotient_pair_fibre_exponent={pair_fibre}")
print(f"forced_quotient_support_exponent={support}")
print(f"small_k_threshold_exponent={K_exp}")
print(f"small_k_neighbor_count_exponent={small_k_count}")
print("rich_fan_quotient_support=PASS")
