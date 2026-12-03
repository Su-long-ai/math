#!/usr/bin/env python3
"""Dimension/overlap ledger for C04 checkpoint 93."""

# fixed-level record = 3D
record_dim = 3
# two records with one exact translation
pair_dim = 2 * record_dim - 1
assert pair_dim == 5

# one center derivative label has two scalar outputs
assert pair_dim - 2 == 3

# two center derivative labels on the SAME physical pair can be curve-scale
assert pair_dim - 4 == 1

# Near-linear exponent alone does not imply set intersection.
# Example: for K=1000 and density 0.1, two 100-element subsets can be disjoint.
K = 1000
m = 100
assert 2*m <= K

print("PASS: one-center fibre >=3D; same-pair two-center fibre can reach 1D; heavy sets need not intersect")
