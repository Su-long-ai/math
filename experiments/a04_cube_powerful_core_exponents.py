#!/usr/bin/env python3
"""Checks for A04 cube-powerful quotient core decomposition."""

from math import gcd, lcm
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


def cube_decompose(k):
    r = 1
    c = 1
    for p, e in factor(k).items():
        q, b = divmod(e, 3)
        r *= p ** q
        c *= p ** b
    return r, c


def Q0_monic(k):
    q = 1
    for p, e in factor(k).items():
        q *= p ** ((e + 2) // 3)
    return q


for k in [2, 4, 8, 12, 72, 2**7 * 3**5 * 5, 7**9 * 11**2]:
    r, c = cube_decompose(k)
    assert k == r**3 * c
    assert all(e <= 2 for e in factor(c).values())
    # In the monic model c <= E^6, checked after clearing denominators:
    # E^6 = Q0^6 / k^2.
    q = Q0_monic(k)
    assert c * k * k <= q**6


# LCM core inequality Q <= R_core^3 * c0*c1*c2.
ks = [2**6 * 3, 5**6 * 7**2, 11**3 * 13]
rs = []
cs = []
for k in ks:
    r, c = cube_decompose(k)
    rs.append(r)
    cs.append(c)

Q = Fraction(lcm(*ks), min(ks))
Rcore = Fraction(lcm(*rs), min(rs))
assert Q <= Rcore**3 * (cs[0] * cs[1] * cs[2])


sigma = Fraction(1, 324)
core_size_exp = Fraction(1, 3) - 2 * sigma
core_lcm_exp = Fraction(1, 27) - 6 * sigma
assert core_lcm_exp == Fraction(1, 54)
assert core_size_exp == Fraction(53, 162)

print(f"sigma={sigma}")
print(f"core_size_exponent={core_size_exp}")
print(f"core_relative_lcm_exponent={core_lcm_exp}")
print("cube_powerful_core=PASS")
