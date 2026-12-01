#!/usr/bin/env python3
"""Finite checks for A04 cubic-core modulus additive energies."""

from collections import defaultdict


R = list(range(10, 45))
M = [r ** 3 for r in R]
K = len(M)

# Zero-shift additive energy.
sum_mult = defaultdict(int)
for a in M:
    for b in M:
        sum_mult[a + b] += 1

E0 = sum(v * v for v in sum_mult.values())
max_sum_mult = max(sum_mult.values())

# Shifted energies over all shifts occurring in this finite test.
diff_mult = defaultdict(int)
pairs = list(sum_mult.items())

# E_h = sum_s nu(s) nu(s-h).
# Compute from pair-sum multiplicities.
for s1, v1 in pairs:
    for s2, v2 in pairs:
        h = s1 - s2
        if h != 0:
            diff_mult[h] += v1 * v2

E_star = max(diff_mult.values()) if diff_mult else 0

# Elementary divisor-thin check: multiplicity is tiny in practice and both
# energies are at the K^2 scale up to a modest finite constant.
assert max_sum_mult <= 20
assert E0 <= 20 * K * K
assert E_star <= 20 * K * K

print(f"K={K}")
print(f"max_two_cube_sum_multiplicity={max_sum_mult}")
print(f"E_plus={E0}, E_plus/K^2={E0/(K*K):.6f}")
print(f"E_star={E_star}, E_star/K^2={E_star/(K*K):.6f}")
print("cube_moduli_energy=PASS")
