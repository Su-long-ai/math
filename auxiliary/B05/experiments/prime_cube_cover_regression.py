#!/usr/bin/env python3
"""Exact collision and sampled Fourier regression for the B05 prime-cube cover."""

from collections import Counter
import cmath
import math
import random


def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def first_primes_in_interval(lo, hi, count):
    out = []
    for p in range(lo + 1, hi):
        if is_prime(p):
            out.append(p)
            if len(out) == count:
                return out
    raise RuntimeError("not enough primes in the test interval")


def run(m=40, J=4, samples=5000, seed=20261202):
    primes = first_primes_in_interval(2 * m, 4 * m, J)
    n = J * m
    M = n * n
    roots = [p * r for p in primes for r in range(1, m + 1)]

    assert len(roots) == n
    assert len(set(roots)) == n
    assert max(roots) <= M

    rng = random.Random(seed)
    report = []
    for j, p_j in enumerate(primes):
        q = p_j ** 3
        cross_y = [
            p_i * r
            for i, p_i in enumerate(primes)
            if i != j
            for r in range(1, m + 1)
        ]

        assert len(cross_y) == (J - 1) * m
        assert len(set(cross_y)) == len(cross_y)
        assert max(cross_y) < q
        assert all(y % p_j for y in cross_y)

        residues = [pow(y, 3, q) for y in cross_y]
        multiplicities = Counter(residues)
        max_multiplicity = max(multiplicities.values(), default=0)
        collision_square_sum = sum(v * v for v in multiplicities.values())

        assert max_multiplicity <= 3
        assert collision_square_sum <= 3 * len(cross_y)

        tested = 0
        good = 0
        max_abs = 0.0
        square_sum = 0.0
        for _ in range(samples):
            a = rng.randrange(1, q)
            if math.gcd(a, q) != 1:
                continue
            value = sum(
                cmath.exp(2j * math.pi * ((a * residue) % q) / q)
                for residue in residues
            )
            magnitude = abs(value)
            tested += 1
            good += magnitude <= m / 2
            max_abs = max(max_abs, magnitude)
            square_sum += magnitude * magnitude

        report.append({
            "p": p_j,
            "q": q,
            "cross_roots": len(cross_y),
            "max_cube_residue_multiplicity": max_multiplicity,
            "collision_square_sum": collision_square_sum,
            "parseval_upper": 3 * len(cross_y),
            "primitive_samples": tested,
            "good_samples": good,
            "good_fraction": good / tested,
            "sampled_max_abs_G": max_abs,
            "sampled_mean_square_G": square_sum / tested,
        })

    print({
        "m": m,
        "J": J,
        "n": n,
        "M": M,
        "primes": primes,
        "max_root": max(roots),
    })
    for row in report:
        print(row)


if __name__ == "__main__":
    run()
