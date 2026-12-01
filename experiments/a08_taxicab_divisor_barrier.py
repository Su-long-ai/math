#!/usr/bin/env python3
"""Regression for the A08 taxicab divisor barrier."""

T = 24153319581254312065344
REPS = [
    (582162, 28906206),
    (3064173, 28894803),
    (8519281, 28657487),
    (16218068, 27093208),
    (17492496, 26590452),
    (18289922, 26224366),
]

FACTORS = {
    2: 6,
    3: 3,
    7: 4,
    13: 1,
    19: 1,
    43: 1,
    73: 1,
    79: 3,
    97: 1,
    157: 1,
}

product = 1
tau = 1
for p, e in FACTORS.items():
    product *= p**e
    tau *= e + 1

assert product == T
assert tau == 35840

assert all(u**3 + v**3 == T for u, v in REPS)

sums = [u + v for u, v in REPS]
assert len(set(sums)) == len(REPS)
assert all(T % r == 0 for r in sums)

# Same sum + same T forces the product uv and hence the unordered pair.
for u, v in REPS:
    r = u + v
    forced_uv_num = r*r - T // r
    assert forced_uv_num % 3 == 0
    assert forced_uv_num // 3 == u*v

k = len(REPS)
n = 4*k
common_level_records = k*(k-1)
assert k == 6
assert n == 24
assert common_level_records == 30
assert common_level_records == (k-1)*n // 4

print("PASS")
print("T factorization divisor count:", tau)
print("representation sums:", sums)
print("k:", k, "n:", n, "common-level records:", common_level_records)
