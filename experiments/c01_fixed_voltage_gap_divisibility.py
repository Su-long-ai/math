#!/usr/bin/env python3
"""Regression for fixed-voltage gap-scale divisibility."""

from math import gcd
from random import Random

rng = Random(20261203)

for _ in range(10000):
    # Reduced exact ratio beta=m/n.
    m = rng.choice([x for x in range(-20, 21) if x])
    n = rng.choice([x for x in range(1, 21)])
    g = gcd(abs(m), n)
    m //= g
    n //= g

    s = rng.choice([x for x in range(-50, 51) if x])
    j = m * s
    r = n * s

    q = rng.randrange(-100, 101)
    qp = rng.randrange(-100, 101)
    t = j * q - r * qp

    assert t == s * (m * q - n * qp)
    if t != 0:
        assert t % s == 0

print("fixed_voltage_gap_scale_divides_carry=PASS")
