#!/usr/bin/env python3
"""Finite C01 negative control for the A08 cubic row-color family.

This is a regression only, not an asymptotic theorem.
Scaling every row color by a nonzero constant does not change
additive difference multiplicities, so we use g_r = r^3 mod p.
"""
from collections import Counter

P = 10007
R = 100

values = [pow(r, 3, P) for r in range(1, R + 1)]
assert len(set(values)) == R  # p == 2 mod 3, cube map injective

diff = Counter((a - b) % P for a in values for b in values)
nonzero = {d: m for d, m in diff.items() if d != 0}

max_nonzero = max(nonzero.values())
nonzero_energy = sum(m * m for m in nonzero.values())
total_energy = sum(m * m for m in diff.values())

assert diff[0] == R
assert max_nonzero == 6
assert nonzero_energy == 19604
assert total_energy == 29604
assert nonzero_energy < 2 * R * R
assert total_energy < 3 * R * R

print(
    "PASS",
    {
        "p": P,
        "R": R,
        "max_nonzero_difference_multiplicity": max_nonzero,
        "nonzero_difference_energy": nonzero_energy,
        "total_difference_energy": total_energy,
    },
)
