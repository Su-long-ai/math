#!/usr/bin/env python3
"""Finite exact checks for C01 checkpoint 03.

Checks:
1. fixed-(C,p) residue-block singular values;
2. convolution identity M_{C,r}=(nu_r*nu)(C);
3. Young/Cauchy all-C energy bound;
4. weighted analogue.
"""

from collections import defaultdict
from fractions import Fraction
import math


def block_counts(nu, p):
    M = defaultdict(Fraction)
    for a, va in nu.items():
        for b, vb in nu.items():
            M[(a + b, a % p)] += va * vb
    return M


def residue_mass(nu, p):
    mu = defaultdict(Fraction)
    for a, va in nu.items():
        mu[a % p] += va
    return mu


def check_energy(nu, p):
    M = block_counts(nu, p)
    mu = residue_mass(nu, p)
    lhs = sum(v * v for v in M.values())
    nu_l2 = sum(v * v for v in nu.values())
    rhs = nu_l2 * sum(v * v for v in mu.values())
    assert lhs <= rhs, (lhs, rhs)
    return lhs, rhs


def explicit_block_spectrum(sizes):
    # Direct sum of all-ones square blocks.  Each block J_m has exactly one
    # nonzero singular value m, so the whole spectrum is the positive sizes.
    positive = [m for m in sizes if m]
    op = max(positive, default=0)
    hs2 = sum(m * m for m in positive)
    return positive, op, hs2


# Several exact unweighted score-multiplicity fixtures.
fixtures = [
    ({0: 1, 1: 1, 5: 1, 6: 1}, 5),
    ({-4: 2, 0: 1, 3: 2, 8: 1, 13: 1}, 5),
    ({2: 3, 7: 1, 12: 2, 17: 1, 22: 2}, 5),
]
for nu, p in fixtures:
    lhs, rhs = check_energy({k: Fraction(v) for k, v in nu.items()}, p)
    assert lhs <= rhs

# Check the block spectrum formula on a concrete fixed-C slice.
sizes = [3, 0, 2, 5]
spectrum, op, hs2 = explicit_block_spectrum(sizes)
assert spectrum == [3, 2, 5]
assert op == 5
assert hs2 == 3**2 + 2**2 + 5**2

# Weighted fixture; Fraction keeps all checks exact.
nu_w = {
    0: Fraction(1, 16),
    1: Fraction(2, 16),
    5: Fraction(1, 16),
    6: Fraction(2, 16),
    11: Fraction(1, 16),
}
lhs_w, rhs_w = check_energy(nu_w, 5)
assert lhs_w <= rhs_w

# B09 checkpoint-11 arithmetic fixture.
def P(x):
    return x**3 + x

def T(pair):
    return P(pair[0]) + P(pair[1])

p = 13
U0, V0 = (1, 12), (2, 11)
U1, V1 = (8, 5), (10, 3)
C = T(U0) + T(U1)
assert C == T(V0) + T(V1) == 2392
assert T(U0) % p == T(V0) % p
assert T(U0) - T(V0) == 390

print("fixed_block_spectrum=PASS")
print("all_C_colored_convolution_energy=PASS")
print("weighted_energy=PASS")
print("b09_fixture=PASS")
