#!/usr/bin/env python3
"""Dimension ledger for C04 checkpoint 91."""

# one record at fixed h: 4 variables - 1 equation
dim_record = 4 - 1
assert dim_record == 3

# two records, then fix one exact upper-score translation
dim_pair_fixed_translation = 2 * dim_record - 1
assert dim_pair_fixed_translation == 5

# one G_a x G_m relative label
one_port_fibre_lower = dim_pair_fixed_translation - 2
assert one_port_fibre_lower == 3

# companion-complete two-port relative labels
two_port_fibre_lower = dim_pair_fixed_translation - 4
assert two_port_fibre_lower == 1

print("PASS: one-port >=3D; companion-complete pair can reach curve dimension")
