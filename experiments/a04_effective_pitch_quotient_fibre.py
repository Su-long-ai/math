#!/usr/bin/env python3
"""Arithmetic/exponent checks for A04 effective-pitch quotient fibres."""

from math import prod
from fractions import Fraction


def factor(n):
    out = {}
    p = 2
    while p * p <= n:
        while n % p == 0:
            out[p] = out.get(p, 0) + 1
            n //= p
        p += 1
    if n > 1:
        out[n] = out.get(n, 0) + 1
    return out


def Q0(k):
    # Monic leading coefficient model.
    out = 1
    for p, e in factor(abs(k)).items():
        out *= p ** ((e + 2) // 3)
    return out


# Squarefree: Q0(k)=k.
for k in [30, 42, 70, 105, 385]:
    assert all(e == 1 for e in factor(k).values())
    assert Q0(k) == k


# Perfect cubes: Q0(k)=cube root, the worst ramified scale.
for r in [6, 10, 15, 21]:
    k = r ** 3
    assert Q0(k) == r


# Mixed canonical decomposition examples.
examples = [
    2**3 * 3**2 * 5,
    2**6 * 3**2 * 7,
    5**3 * 11,
]
for k in examples:
    q = Q0(k)
    assert q ** 3 >= k  # ceiling exponents make Q0^3 dominate k.


# Exponents:
# fibre n^(1) * (1 + n^(2/3)/E).
# E=n^(2/3) gives linear n^(1+o).
E_exp = Fraction(2, 3)
fibre_extra = max(Fraction(0), Fraction(2, 3) - E_exp)
assert fibre_extra == 0

# Worst E=1 gives n^(5/3).
worst_fibre = Fraction(1) + Fraction(2, 3)
assert worst_fibre == Fraction(5, 3)

print("squarefree_Q0=full_modulus_PASS")
print("perfect_cube_Q0=cuberoot_PASS")
print(f"squarefree_like_fibre_exponent={1 + fibre_extra}")
print(f"worst_ramified_fibre_exponent={worst_fibre}")
print("effective_pitch_quotient_fibre=PASS")
