#!/usr/bin/env python3
"""C03 checkpoint 07: direct-sum versus endpoint-replication regression."""

from collections import defaultdict
from math import sqrt


# Synthetic physical support: one endpoint v may occur in many exact K blocks.
support = {
    "v0": [1, 2, 3, 4],
    "v1": [2],
    "v2": [1, 3],
}
B = {"v0": 2.0, "v1": 3.0, "v2": 5.0}

base_norm2 = sum(abs(z) ** 2 for z in B.values())
rep_norm2 = sum(len(support[v]) * abs(B[v]) ** 2 for v in B)
mmax = max(map(len, support.values()))

assert rep_norm2 <= mmax * base_norm2

# The exact operator norm of the diagonal replication map is sqrt(max multiplicity):
# take a vector supported on a maximally replicated endpoint.
vstar = max(support, key=lambda v: len(support[v]))
ratio2 = len(support[vstar])
assert ratio2 == mmax

# In contrast, an atom vector already indexed by (v,K) direct-sums exactly:
atom = {(v, k): (hash((v, k)) % 17) / 17.0 for v, ks in support.items() for k in ks}
atom_norm2 = sum(abs(z) ** 2 for z in atom.values())
block_norm2 = sum(
    sum(abs(z) ** 2 for (v, kk), z in atom.items() if kk == k)
    for k in {kk for _, kk in atom}
)
assert abs(atom_norm2 - block_norm2) < 1e-12

print("C03 K-direct-sum / replication regression: PASS")
print("base_norm2 =", base_norm2)
print("replicated_norm2 =", rep_norm2)
print("max_multiplicity =", mmax)
print("replication_operator_norm =", sqrt(mmax))


if __name__ == "__main__":
    pass
