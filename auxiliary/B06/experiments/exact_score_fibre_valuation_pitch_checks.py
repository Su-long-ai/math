#!/usr/bin/env python3
"""B06 exact-score, p-adic pitch, and finite AP stress tests.

Standard library only. Finite checks are regressions, not proofs of
uniform asymptotic bounds.
"""
from collections import defaultdict
from math import gcd, ceil


def factorint(n):
    out = {}
    p = 2
    while p * p <= n:
        if n % p == 0:
            e = 0
            while n % p == 0:
                n //= p
                e += 1
            out[p] = e
        p = 3 if p == 2 else p + 2
    if n > 1:
        out[n] = out.get(n, 0) + 1
    return out


def tau(n):
    if n == 0:
        raise ValueError("tau(0) is undefined")
    out = 1
    for e in factorint(abs(n)).values():
        out *= e + 1
    return out


def poly(coeffs, x):
    a, b, c, d = coeffs
    return ((a * x + b) * x + c) * x + d


def fixed_score_pairs(coeffs, score, lo, hi):
    count = 0
    for x in range(lo, hi + 1):
        for y in range(lo, hi + 1):
            if x != y and poly(coeffs, x) - poly(coeffs, y) == score:
                count += 1
    return count


def check_exact_score_fibres():
    polys = (
        (1, 0, 0, 0),
        (1, 2, -3, 5),
        (2, -1, 4, 7),
        (-1, 3, 2, -2),
        (3, 0, -1, 0),
    )
    for a, b, c, d in polys:
        norm_level = 3 * b * b - 9 * a * c
        for score in range(-200, 201):
            if score:
                cap = 4 * tau(score)
            else:
                cap = 6 * tau(norm_level) if norm_level > 0 else 0
            observed = fixed_score_pairs((a, b, c, d), score, -20, 20)
            assert observed <= cap, ((a, b, c, d), score, observed, cap)
    return "PASS: fixed-score divisor fibres and zero-score Eisenstein norm"


def valuation(n, p):
    if n == 0:
        return 10**9
    v = 0
    while n % p == 0:
        n //= p
        v += 1
    return v


def exact_pitch_exponent(e, v):
    if v >= e:
        return (e + 1) // 2
    if v & 1:
        return None
    return e - v // 2


def check_valuation_pitches():
    for p in (2, 3, 5, 7, 11):
        cap = 4 if p == 2 else 2
        for e in range(1, 6):
            modulus = p ** e
            classes_by_target = {}
            for z in range(modulus):
                target = z * z % modulus
                v = valuation(target, p)
                exponent = exact_pitch_exponent(e, v)
                assert exponent is not None
                pitch = p ** exponent
                classes_by_target.setdefault(target, set()).add(z % pitch)
            assert max(map(len, classes_by_target.values())) <= cap
    return "PASS: valuation-dependent square-root pitches for p<=11, e<=5"


def check_coprime_lift_counterexample():
    m, s, b, j = 5, 4, 1, 1
    assert gcd(m, s) == 1
    assert (b + s * j) % m == 0
    assert b % m != 0
    return "PASS: gcd(m,s)=1 does not imply m|b"


def max_ap_occupancy(n, step, high_roots=False, coprime_m=False):
    """Max count in any length-n AP of the given step, over all offsets."""
    height = 2 * n * n
    q = n
    buckets = defaultdict(list)
    for y in range(1, height + 1):
        for m in range(1, (height - y) // q + 1):
            x = y + q * m
            if high_roots and (x < n * n // 2 or y < n * n // 2):
                continue
            if coprime_m and gcd(m, step) != 1:
                continue
            score = (x ** 3 - y ** 3) // q
            buckets[score % step].append(score // step)

    best = 0
    for indices in buckets.values():
        indices.sort()
        left = 0
        for right, value in enumerate(indices):
            while value - indices[left] >= n:
                left += 1
            best = max(best, right - left + 1)
    return best


def scan_actual_ap_stress():
    rows = []
    for n in (24, 30, 40, 50, 60, 80, 100):
        for step in sorted(set((ceil(n ** 2.2), n ** 3, n ** 4))):
            rows.append((
                n, step,
                max_ap_occupancy(n, step),
                max_ap_occupancy(n, step, coprime_m=True),
                max_ap_occupancy(n, step, high_roots=True),
                max_ap_occupancy(n, step, high_roots=True, coprime_m=True),
            ))
    return rows


if __name__ == "__main__":
    print(check_exact_score_fibres())
    print(check_valuation_pitches())
    print(check_coprime_lift_counterexample())
    print("n, step, all, coprime-m, high-root, high-root/coprime-m")
    for row in scan_actual_ap_stress():
        print(*row)
