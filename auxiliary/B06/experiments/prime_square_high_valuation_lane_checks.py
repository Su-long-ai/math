#!/usr/bin/env python3
"""Exact checks for the B06 high-valuation prime-square theorem and lower family."""
from math import isqrt, ceil


def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    for d in range(3, isqrt(n) + 1, 2):
        if n % d == 0:
            return False
    return True


def next_prime(n):
    n = max(2, int(ceil(n)))
    while not is_prime(n):
        n += 1
    return n


def max_T(n):
    t = 0
    while 3 * (t + 1) * (t + 2) <= n - 1:
        t += 1
    return t


def check_lower_family(n):
    assert n >= 17 and n % 2 == 1
    p = next_prime(n ** 1.5)
    assert n ** 1.5 < p <= 2 * n ** 1.5
    assert p > 4 * n
    s = p * p
    assert s > n ** (11 / 5)
    assert s <= 4 * n**3 <= n**4

    y0 = (p - n) // 2
    x0 = y0 + n
    b = (x0**3 - y0**3) // n
    assert x0 + y0 == p
    assert 4 * b == 3 * s + n * n
    assert (4 * b - n * n) % s == 0

    T = max_T(n)
    endpoints = []
    for t in range(T + 1):
        y = y0 + p * t
        x = y + n
        d = (x**3 - y**3) // n
        j = 3 * t * (t + 1)
        assert x - y == n
        assert d == b + s * j
        assert 0 <= j < n
        assert x <= 2 * n * n and y <= 2 * n * n
        endpoints.extend((x, y))

    assert len(set(endpoints)) == 2 * (T + 1)
    assert T + 1 >= 0.4 * (n ** 0.5)
    return p, s, b, T + 1


def check_hensel_root_cap(n, p):
    # Test several offsets, including the constructed high-valuation offset.
    s = p * p
    y0 = (p - n) // 2
    x0 = y0 + n
    b0 = (x0**3 - y0**3) // n
    for b in (0, 1, b0, 3 * s, 7 * n**5):
        roots = [
            m for m in range(-4 * n, 4 * n + 1)
            if m and (4 * b - n * n * m**3) % s == 0
        ]
        assert len(roots) <= 3, (n, p, b, roots)


def check_high_lane_count(n, p, b):
    s = p * p
    high_m = [
        m for m in range(-4 * n, 4 * n + 1)
        if m and (4 * b - n * n * m**3) % s == 0
    ]
    assert len(high_m) <= 3
    pairs = []
    for m in high_m:
        for j in range(n):
            numerator = 4 * (b + s * j) - n * n * m**3
            denominator = 3 * m
            if numerator % denominator:
                continue
            r2 = numerator // denominator
            if r2 < 0:
                continue
            r = isqrt(r2)
            if r * r == r2:
                for rr in ({r, -r} if r else {0}):
                    assert rr % p == 0
                    pairs.append((m, rr, j))
    # A deliberately loose absolute-constant check for the proven O(sqrt(n)).
    assert len(pairs) <= 20 * (n ** 0.5 + 1)
    return len(high_m), len(pairs)


if __name__ == "__main__":
    print("n,p,step,AP_chords,high_m,high_lane_pairs")
    for n in (17, 19, 23, 31, 51, 101, 201, 501):
        p, s, b, count = check_lower_family(n)
        check_hensel_root_cap(n, p)
        high_m, high_pairs = check_high_lane_count(n, p, b)
        assert count <= high_pairs
        print(n, p, s, count, high_m, high_pairs, sep=",")
    print("PASS: prime-square high-valuation upper-lane checks and sharp lower family")
