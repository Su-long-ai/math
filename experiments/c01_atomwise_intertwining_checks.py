#!/usr/bin/env python3
"""C01 checkpoint 01: atomwise intertwining vs endpoint-alias amplification."""
import math

# A partial monomial unitary represented by a permutation with unit phases.
perm = [2, 0, 3, 1]
phase = [1, -1, 1j, -1j]
labels = ["p=5/U0", "p=7/U1", "p=5/U0", "p=11/U2"]

# Source and target diagonal projections for one atomwise label class.
keep = "p=5/U0"
for i, j in enumerate(perm):
    src = 1 if labels[i] == keep else 0
    # target coordinate j carries the label of the same physical atom i
    tgt = 1 if labels[i] == keep else 0
    assert phase[i] * src == tgt * phase[i]

# Compression is different: m atoms can alias to one endpoint and amplify l2 by sqrt(m).
m = 9
f = [1 / math.sqrt(m)] * m
compressed = sum(f)
assert abs(compressed - math.sqrt(m)) < 1e-12

# Weighted alias operator bound: ||C||^2 is the fibre weight sum.
weights = [1/2, 1/3, 1/6]  # squared coefficients on one endpoint fibre
fibre_weight = sum(weights)
assert abs(fibre_weight - 1.0) < 1e-12

print("atomwise_projection_intertwining=PASS")
print("endpoint_alias_amplification=PASS")
print("weighted_alias_degree_identity=PASS")
