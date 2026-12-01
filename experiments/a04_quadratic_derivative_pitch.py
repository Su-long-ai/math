#!/usr/bin/env python3
"""Finite checks for the A04 quadratic derivative congruence pitch."""

from math import gcd


def roots_mod(poly, m):
    return [x for x in range(m) if poly(x) % m == 0]


# Nonsingular quadratic Q=x^2-1: exactly two branches at every odd prime power.
for p in [5, 7, 11]:
    for e in [1, 2, 3]:
        m = p ** e
        rs = roots_mod(lambda x: x * x - 1, m)
        assert len(rs) == 2
        assert set(rs) == {1, m - 1}


# Bad discriminant prime but nonzero discriminant:
# Q=x^2-9 has Delta=36.  At powers 3^e, the initial bad digits grow only
# by a fixed amount; once e is large, solution branches have near-full pitch.
counts = []
for e in range(1, 8):
    m = 3 ** e
    rs = roots_mod(lambda x: x * x - 9, m)
    counts.append((e, len(rs)))
    # Number of roots is bounded independently once the fixed valuation
    # of 9 has been passed up to a harmless fixed factor.
    assert len(rs) <= 18


# Singular comparison Q=x^2: roots mod p^e have square-root pitch.
for p in [5, 7]:
    for e in [2, 3, 4]:
        m = p ** e
        rs = roots_mod(lambda x: x * x, m)
        pitch = p ** ((e + 1) // 2)
        # Every solution is 0 modulo p^ceil(e/2).
        assert all(x % pitch == 0 for x in rs)


print("nonsingular_simple_branches=PASS")
print("bad_discriminant_prime_counts=", counts)
print("singular_square_root_pitch=PASS")
