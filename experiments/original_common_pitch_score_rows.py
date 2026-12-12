#!/usr/bin/env python3
"""Finite integer calibration of the common score-pitch -> raw row transfer."""
from collections import defaultdict
from math import prod


def factor(n):
    out = {}
    q = 2
    while q * q <= n:
        while n % q == 0:
            out[q] = out.get(q, 0) + 1
            n //= q
        q += 1
    if n > 1:
        out[n] = 1
    return out


def val(n, q):
    s = 0
    while n % q == 0:
        n //= q
        s += 1
    return s


def floor_cuberoot_ratio(a, b):
    lo, hi = 0, 1
    while hi**3 * b <= a:
        hi *= 2
    while lo + 1 < hi:
        m = (lo + hi) // 2
        if m**3 * b <= a:
            lo = m
        else:
            hi = m
    return lo


def cover_count(ordered, diameter):
    count, stop = 0, None
    for x in ordered:
        if stop is None or x > stop:
            count += 1
            stop = x + diameter
    return count


def main():
    polynomials = (
        (1, 0, 0, 0), (1, 0, -3, 0), (3, 1, -100, -7),
        (12, -4, 78, 19), (72, 30, 12, 6), (-18, 7, 0, -8),
    )
    steps = (1, 2, 8, 27, 64, 81, 125, 225, 343, 512, 972, 1728, 4096)
    checked_residue = checked_rows = 0
    for a, b, c, e in polynomials:
        score = lambda x: ((a*x + b)*x + c)*x + e
        for d in steps:
            primes = factor(d)
            D = prod(q**((max(0, v-val(abs(a), q))+2)//3) for q, v in primes.items())
            assert D**3*abs(a) >= d and d % D == 0
            fibres = defaultdict(set)
            for x in range(d):
                fibres[score(x) % d].add(x % D)
            assert all(len(rs) <= 3**len(primes) for rs in fibres.values())
            checked_residue += len(fibres)
            for x0 in range(-45, 46, 3):
                for K in (1, 2, 3, 8, 27, 64, 729):
                    v = score(x0)-d*(K//3)
                    xs = [
                        x for x in range(-90, 91)
                        if 0 <= score(x)-v <= d*(K-1) and (score(x)-v) % d == 0
                    ]
                    diameter = floor_cuberoot_ratio(8*d*(K-1), abs(a))
                    assert cover_count(xs, diameter) <= 3
                    assert diameter//D <= floor_cuberoot_ratio(8*(K-1), 1)
                    assert len({x % D for x in xs}) <= 3**len(primes)
                    checked_rows += 1
    print(f"common score-pitch cube-root cover: {checked_residue} residue fibres, {checked_rows} true windows")


if __name__ == "__main__":
    main()
