#!/usr/bin/env python3
"""Finite algebra checks for the A04 Ramanujan cube-modulus projector."""

from cmath import exp, pi
from math import gcd, isclose


def e(x):
    return exp(2j * pi * x)


def ramanujan_sum(d, x):
    return sum(e(a * x / d) for a in range(d) if gcd(a, d) == 1)


# Exact Ramanujan decomposition 1_{m|x} = 1/m sum_{d|m} c_d(x).
for r in range(2, 9):
    m = r ** 3
    divisors = [d for d in range(1, m + 1) if m % d == 0]
    for x in range(-2 * m, 2 * m + 1):
        lhs = 1 if x % m == 0 else 0
        rhs = sum(ramanujan_sum(d, x) for d in divisors) / m
        assert abs(rhs.real - lhs) < 1e-8
        assert abs(rhs.imag) < 1e-8


# Reciprocal divisor weight is uniformly tiny/subpower in finite examples.
for r in range(2, 50):
    m = r ** 3
    rec = sum(1 / q for q in range(1, m + 1) if m % q == 0)
    # Very crude finite sanity bound.
    assert rec < 20


print("ramanujan_projector_identity=PASS")
print("reciprocal_divisor_weight=PASS")
