#!/usr/bin/env python3
"""Exact CRT regression for A02 two-prime numerator-density obstruction."""

from math import gcd


def inv(a, m):
    return pow(a, -1, m)


def crt(c0, p0, c1, p1):
    q = p0 * p1
    return (c0 * p1 * inv(p1, p0) + c1 * p0 * inv(p0, p1)) % q


def check(p0, p1, c0, c1):
    assert gcd(p0, p1) == 1
    q = p0 * p1
    cstar = crt(c0, p0, c1, p1)
    assert cstar % p0 == c0 % p0
    assert cstar % p1 == c1 % p1

    seen = {}
    seen_units = {}
    for a0 in range(p0):
        for a1 in range(p1):
            A = (a0 * p1 + a1 * p0) % q
            assert A not in seen
            seen[A] = (a0, a1)
            if a0 and a1:
                assert gcd(A, q) == 1
                seen_units[A] = (a0, a1)

    assert len(seen) == q
    assert set(seen) == set(range(q))
    units = {A for A in range(q) if gcd(A, q) == 1}
    assert set(seen_units) == units

    # Every physical lift N=C_*+kq has constant Fourier phase:
    # A(N-C_*) == 0 mod q for every numerator A.
    for k in range(-5, 6):
        N = cstar + k * q
        for A in range(q):
            assert (A * (N - cstar)) % q == 0


def main():
    for p0, p1 in [(5, 7), (7, 11), (11, 13), (13, 17)]:
        for c0 in range(min(p0, 4)):
            for c1 in range(min(p1, 4)):
                check(p0, p1, c0, c1)
    print("A02 two-prime numerator-density regression: PASS")


if __name__ == "__main__":
    main()
