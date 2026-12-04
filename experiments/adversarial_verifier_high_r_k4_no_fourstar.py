#!/usr/bin/env python3
"""Pairwise high-R K4 with zero coherent fourfold translate."""

from collections import defaultdict

Q = (0, 1, 3, 7)
K = 20
B = 1000

support = set()
idx = 1
for i in range(4):
    for j in range(i + 1, 4):
        for _ in range(K):
            z = B * idx
            idx += 1
            support.add(z - Q[i])
            support.add(z - Q[j])

# Symmetric difference support.
support |= {-x for x in list(support)}

def r(x):
    return 1 if x in support else 0

def R(delta):
    return sum(1 for x in support if x - delta in support)

diffs = {}
for i in range(4):
    for j in range(i + 1, 4):
        d = Q[j] - Q[i]
        diffs[d] = R(d)
        assert diffs[d] >= K
        assert R(-d) == R(d)

# A candidate coherent translate z must have z-q in support for all q.
# It is enough to test z=x+q for all support x and q.
candidates = {x + q for x in support for q in Q}
fourfold = sum(
    1
    for z in candidates
    if all(r(z - q) for q in Q)
)
assert fourfold == 0

print({
    "K": K,
    "support_size": len(support),
    "pairwise_R": diffs,
    "fourfold_translate_count": fourfold,
})
print("high_R_K4_without_fourstar=PASS")
