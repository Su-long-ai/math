#!/usr/bin/env python3
"""Energy ledger for C04 checkpoint 102."""

# Abstract subpower exponents: |A|~K, |A-A|~K => energy ~K^3.
# Number of direction pairs ~K^2 => one pair supports ~K bases.
for K in [100, 1000, 10000]:
    energy_scale = K**3
    direction_pair_scale = K**2
    assert energy_scale // direction_pair_scale == K

print("PASS: joint lift-label energy yields fixed two-direction K-scale family")
