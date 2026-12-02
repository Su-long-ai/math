#!/usr/bin/env python3
"""Exact B06 regression: one real chord repeated across many prime-step AP labels.

This is a combinatorial incidence/positive-majorant obstruction. It does not
model cancellation between different endpoint pairs with the same score.
"""
from math import isqrt


def primes_in_interval(lo: int, hi: int):
    sieve = bytearray(b"\x01") * (hi + 1)
    sieve[0:2] = b"\x00\x00"
    for p in range(2, isqrt(hi) + 1):
        if sieve[p]:
            start = p * p
            sieve[start : hi + 1 : p] = b"\x00" * (
                (hi - start) // p + 1
            )
    return [p for p in range(lo, hi + 1) if sieve[p]]


def check_instance(n: int):
    assert n >= 11
    q = n
    y = n * n
    x = 2 * n * n
    score = (x**3 - y**3) // q

    assert x - y == q * n
    assert x <= 2 * n * n and y <= 2 * n * n
    assert score == 7 * n**5
    assert score > 0

    steps = primes_in_interval(n**3, n**4)
    assert steps
    assert len(set(steps)) == len(steps)
    assert all(s > n ** (11 / 5) and s <= n**4 for s in steps)

    # Each distinct AP has n terms, starts at the same noncentral score,
    # and contains the actual chord score at index zero.
    for s in steps:
        progression = [score + s * j for j in range(n)]
        assert progression[0] == score
        assert len(progression) == n
        assert progression[-1] <= 8 * n**5
        assert progression[0] >= 7 * n**5

    J = len(steps)
    # One marked unit-weight endpoint contributes J at score, hence J^4
    # to ||a*a||_2^2 through the output coordinate 2*score.
    positive_energy_lower = J**4
    old_scale = J**3 * n**3
    assert J > n**3
    assert positive_energy_lower > old_scale

    # A size-n root set containing the chord can be padded without collisions.
    roots = set(range(1, n - 1)) | {y, x}
    assert len(roots) == n
    assert max(roots) <= 2 * n * n

    return {
        "n": n,
        "q": q,
        "x": x,
        "y": y,
        "score": score,
        "prime_step_count_J": J,
        "J_over_n3": J / n**3,
        "positive_energy_lower": positive_energy_lower,
        "old_J3n3_scale": old_scale,
        "ratio": positive_energy_lower / old_scale,
    }


if __name__ == "__main__":
    print("n,q,x,y,score,J,J/n^3,E_lower/(J^3 n^3)")
    for n in (11, 13, 17, 19):
        row = check_instance(n)
        print(
            row["n"],
            row["q"],
            row["x"],
            row["y"],
            row["score"],
            row["prime_step_count_J"],
            f'{row["J_over_n3"]:.6f}',
            f'{row["ratio"]:.6f}',
            sep=",",
        )
    print("PASS: exact noncentral prime-step AP overlap obstruction")
