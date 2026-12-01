#!/usr/bin/env python3
"""Exponent ledger for the A04 commensurate quotient root-lane inverse."""

from fractions import Fraction

eps = Fraction(1, 20)

# Critical root height M=n^2.
M_exp = Fraction(2)

# Near-full congruence fan H=n^(2-eps).
H_exp = Fraction(2) - eps

# Root population forced in one score residue: H/n.
score_residue_root_exp = H_exp - 1
assert score_residue_root_exp == 1 - eps

# After subpower many congruence lanes, same exponent remains on one lane.
lane_root_exp = score_residue_root_exp

# A lane of step Q0=n^q has capacity ~n^(2-q).
# To hold n^(1-eps), need 2-q >= 1-eps, hence q <= 1+eps.
Q0_max_exp = M_exp - lane_root_exp
assert Q0_max_exp == 1 + eps

# In the near-full eps->0 regime:
# d >= n^(1-o(1)), Q0(d) <= n^(1+o(1)).
print(f"fan_exponent={H_exp}")
print(f"forced_root_lane_population_exponent={lane_root_exp}")
print(f"effective_pitch_upper_exponent={Q0_max_exp}")
print("near_full_limit: d>=n^(1-o(1)), Q0(d)<=n^(1+o(1))")
print("commensurate_root_lane_exponents=PASS")
