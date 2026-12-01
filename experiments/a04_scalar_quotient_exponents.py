#!/usr/bin/env python3
"""Exponent ledger checks for A04 physical scalar-quotient dispersion."""

from fractions import Fraction


# Use symbolic rational exponents in n.
delta = Fraction(1, 5)
eps = Fraction(1, 20)

# First-prime scale P0 = n^(2-o(1)).
p_exp = Fraction(2)

# Colored reservoir exponent.
T_col = Fraction(5) + delta / 2

# Short-quotient threshold K=n^(3 delta /2 - eps).
K_exp = 3 * delta / 2 - eps

# Fixed-score interval width H ~ K n^2.
H_exp = p_exp + K_exp

# Physical interval square mean second term:
# n^(13/3) H^(1/3).
interval_cost = Fraction(13, 3) + H_exp / 3

assert interval_cost == Fraction(5) + delta / 2 - eps / 3
assert interval_cost < T_col

# One squarefree quotient uses a progression of L~n^2 terms:
# n^(13/3) * L^(1/3) = n^5.
progression_cost = Fraction(13, 3) + Fraction(2, 3)
assert progression_cost == 5

# A menu of n^(delta/2-eps) squarefree quotients stays below T_col.
menu_cost = progression_cost + delta / 2 - eps
assert menu_cost < T_col

print(f"delta={delta}, eps={eps}")
print(f"colored_reservoir_exponent={T_col}")
print(f"short_quotient_K_exponent={K_exp}")
print(f"short_quotient_cost_exponent={interval_cost}")
print(f"squarefree_quotient_cost_exponent={progression_cost}")
print(f"squarefree_menu_cost_exponent={menu_cost}")
print("scalar_quotient_exponents=PASS")
