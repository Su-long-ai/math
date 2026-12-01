#!/usr/bin/env python3
"""Finite arithmetic checks for the A04 quotient-triple CRT fibre."""

from math import gcd, lcm


P0 = 101
P1 = 199

# Choose a compatible synthetic outer triple generated from one exact S.
S = 12345
k = (30, 42, 70)
p = (103, 107, 109)
T = tuple(S + p[i] * k[i] for i in range(3))

# All three congruences hold.
for i in range(3):
    assert (S - T[i]) % abs(k[i]) == 0

L = lcm(abs(k[0]), abs(k[1]), abs(k[2]))
kmin = min(map(abs, k))
Q = L // kmin

# Pairwise gcd lower bound from L <= Q*kmin.
for i in range(3):
    for j in range(i + 1, 3):
        lhs = gcd(abs(k[i]), abs(k[j]))
        rhs_num = max(abs(k[i]), abs(k[j]))
        assert lhs * Q >= rhs_num
        # The pairwise gcd divides the fixed outer score difference.
        assert (T[i] - T[j]) % lhs == 0


# Enumerate exact S-values satisfying all quotient congruences and the
# dyadic prime-interval relaxation p_i in [P0,P1].  We do not require
# primality, matching the proof's upper bound.
intervals = []
for i in range(3):
    vals = [T[i] - q * k[i] for q in range(P0, P1 + 1)]
    intervals.append((min(vals), max(vals)))

lo = max(a for a, _ in intervals)
hi = min(b for _, b in intervals)

candidates = []
if lo <= hi:
    for x in range(lo, hi + 1):
        if all((x - T[i]) % abs(k[i]) == 0 for i in range(3)):
            candidates.append(x)

interval_length = max(0, hi - lo)
upper = 1 + interval_length // L + 1
assert len(candidates) <= upper

# The theoretical interval length is at most (P1-P0)*kmin.
assert interval_length <= (P1 - P0) * kmin

print(f"k={k}")
print(f"L={L}, kmin={kmin}, Q={Q}")
print(f"compatible_score_candidates={len(candidates)}")
print(f"intersection_length={interval_length}")
print("rich_fan_quotient_crt=PASS")
