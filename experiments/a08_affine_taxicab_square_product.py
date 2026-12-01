#!/usr/bin/env python3
"""A08 regression for the affine taxicab-line reduction."""

from collections import defaultdict
from math import isqrt

LIMIT = 700

pairs = defaultdict(list)
for a in range(1, LIMIT + 1):
    for d in range(a + 1, LIMIT + 1):
        pairs[a**3 + d**3].append((a, d))

collisions = 0
square_product_hits = []

for total, reps in pairs.items():
    if len(reps) < 2:
        continue
    for i in range(len(reps)):
        for j in range(i + 1, len(reps)):
            a, d = reps[i]
            b, c = reps[j]
            # orient as a^3 + d^3 = b^3 + c^3
            assert a**3 - b**3 - c**3 + d**3 == 0
            collisions += 1

            # Binary quadratic obtained from the two polar line conditions
            # after quotienting the radial solution.
            A = b**3 * (b**3 - a**3)
            B = 2 * b**3 * c**3
            C = c**3 * (c**3 - a**3)
            disc = B*B - 4*A*C
            assert disc == 4 * (a*b*c*d)**3

            prod = a*b*c*d
            if isqrt(prod)**2 == prod:
                square_product_hits.append((a, b, c, d, total))

assert collisions == 949
assert square_product_hits == []

# The first standard examples are included automatically.
assert (1, 12) in pairs[1729]
assert (9, 10) in pairs[1729]
assert (2, 16) in pairs[4104]
assert (9, 15) in pairs[4104]

print("PASS")
print("nontrivial taxicab pair-pairs checked:", collisions)
print("square-product hits:", len(square_product_hits))
print("search bound:", LIMIT)
