#!/usr/bin/env python3
"""Exact integer checks for support-scalar-short-window-ap.md (stdlib only)."""

from fractions import Fraction
from math import gcd


def norm_identity():
    for a, b, c, e in [(1, 0, 0, 0), (2, -7, 5, 11), (-3, 8, -17, 1)]:
        def p_value(z):
            return ((a * z + b) * z + c) * z + e
        for p in [1, 2, 7, 11]:
            for h in range(1, 18):
                for y in range(1, 26):
                    x = y + p * h
                    k, rem = divmod(p_value(x) - p_value(y), p)
                    assert rem == 0 and k % h == 0
                    assert (3 * a * (x + y) + 2 * b) ** 2 == (
                        12 * a * (k // h) - 3 * a * a * p * p * h * h
                        - (12 * a * c - 4 * b * b)
                    )


def single_column():
    p, h, v, c, r = 101, 100, 594, 20, 17
    j = p * h
    assert (c * v - j) % 2 == 0
    y0 = (c * v - j) // 2
    assert y0 > 0 and gcd(v, p) == 1

    def k(y):
        return ((y + j) ** 3 - y ** 3) // p

    k0, step = k(y0), 3 * h * v * v
    roots, residue_rows, occupied = set(), set(), set()
    for t in range(1, r + 1):
        y, x = y0 + v * t, y0 + v * t + j
        assert (x - y) // p == h and x % p == y % p
        assert y % p not in residue_rows and y not in roots and x not in roots
        roots.update((x, y))
        residue_rows.add(y % p)
        index, rem = divmod(k(y) - k0, step)
        assert rem == 0 and index == t * t + c * t
        occupied.add(index)
    assert len(occupied) == r and min(occupied) == 21 and max(occupied) == 629
    assert {sum(z % p == row for z in roots) for row in residue_rows} == {2}
    print(f"{r} genuine matching chords, one column, {max(occupied) + 1} AP terms")


def coprime_reduction_and_integral_slope():
    # This subcheck tests only the congruence implication, not cubic representability.
    h0, a1, d1 = 1009, -(1009**2), 1
    cmax, imax = 15, 260
    f = lambda u, i: i - u * u
    assert d1 * (-(h0**2)) - a1 == 0
    for common in [1, 7, 27]:
        g0 = common
        for u in range(cmax + 1):
            h = common * (h0 + u)
            g = gcd(h, g0)
            assert g == common and gcd(h // g, d1) == 1
            for i in range(imax + 1):
                k = g0 * (a1 + d1 * i)
                assert abs(f(u, i)) < h0 + u
                if k % h == 0:
                    assert f(u, i) == 0
            assert g0 * (a1 + u * u) % h == 0


def nonmonic_prime_power_root_cover():
    cases = [
        (2, 8, [3, -1, 4, 4]),
        (2, 7, [0, 0, 0, 16]),
        (3, 5, [-18, 18, 9, -27]),
        (3, 5, [0, 1, 0, 18]),
        (5, 4, [0, -5, 0, 25]),
    ]
    for prime, e, f in cases:
        lead, v = abs(f[-1]), 0
        while lead % prime == 0:
            lead //= prime
            v += 1
        degree = len(f) - 1
        pitch = prime ** max(0, (e - v + degree - 1) // degree)
        modulus = prime**e
        roots = {
            x % pitch for x in range(modulus)
            if sum(a * x**i for i, a in enumerate(f)) % modulus == 0
        }
        assert len(roots) <= degree


def exponent_arithmetic():
    # The dimension D is fixed; the bank/window bounds remain strict.
    assert Fraction(9 - 4, 9 * 9 + 9 + 1) == Fraction(5, 91)
    assert max(Fraction(d - 4, d * d) for d in range(5, 100)) == Fraction(1, 16)
    d, sigma, ell = 8, Fraction(61, 1000), Fraction(1, 125)
    assert d * d * sigma + (d + 1) * ell < d - 4
    for i in range(11):
        gamma = sigma * Fraction(i, 10)
        volume = 2 * (d + 1) * (1 - gamma) - d * (d + 1) * (sigma - gamma) - (d + 1) * ell
        image = d + 6 - d * sigma - gamma
        assert volume - image == (
            d - 4 - d * d * sigma - (d + 1) * ell + (d * d - d - 1) * gamma
        ) > 0


if __name__ == "__main__":
    norm_identity()
    single_column()
    coprime_reduction_and_integral_slope()
    nonmonic_prime_power_root_cover()
    exponent_arithmetic()
    print("PASS: cubic norm, actual AP sharpness, congruence, root cover, and exponent checks")
