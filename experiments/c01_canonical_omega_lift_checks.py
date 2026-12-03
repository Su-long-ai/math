#!/usr/bin/env python3
"""Exact arithmetic regression for the C01 canonical Omega/lift identity."""
from random import Random

rng = Random(20261203)

for _ in range(10000):
    p = rng.choice([101, 103, 107, 109])
    a = rng.randrange(2, p - 1)
    if a == p - 1:
        continue
    U = rng.choice([u for u in range(-20, 21) if u])
    jp = rng.choice([u for u in range(-100, 101) if u])
    q = rng.choice([u for u in range(-100, 101) if u])
    V = rng.randrange(-20, 21)

    j = a * jp + p * U
    qp = a * q + p * V
    h = j - jp
    T = U * q - jp * V
    Omega = j * qp - jp * q

    # t = pT is the exact carry induced by the two lift equations.
    assert j * q - jp * qp == p * T

    den = U * (a - 1)
    num = (
        T * ((a + 1) * h - p * U) * (a - 1)
        + V * h * ((a + 1) * h - 2 * p * U)
    )
    assert Omega * den == num

    coeff_num = h * ((a + 1) * h - 2 * p * U)
    if coeff_num == 0:
        # On the p-unit chart the two possibilities are the identity/reflection slopes.
        if h == 0:
            assert (j - jp) == 0
            assert (j - jp) % p == 0
        else:
            assert j == -jp
            assert (a + 1) % p == 0

print("canonical_omega_identity=PASS")
print("v_coefficient_split_slope_audit=PASS")
