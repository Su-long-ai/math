#!/usr/bin/env python3
"""Regression for the nonzero broad-score constant-doubling carrier."""

from math import isqrt

PRIMES = [1019, 2039, 5003, 10007]


def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return n == d
        d += 1
    return True


def build(p):
    assert is_prime(p)
    assert p % 12 == 11

    cube_inv = pow(3, -1, p - 1)

    pot_to_pairs = {}
    for x in range(p):
        w = pow((1 - pow(x, 3, p)) % p, cube_inv, p)
        assert (pow(x, 3, p) + pow(w, 3, p)) % p == 1

        pot = (3 * (x * x + w * w)) % p
        pot_to_pairs.setdefault(pot, []).append((x, w))

    assert max(map(len, pot_to_pairs.values())) <= 6
    Yfull = set(pot_to_pairs)
    assert len(Yfull) * 6 >= p

    m = isqrt(p)
    best_t = None
    best_vals = []
    for t in range(p):
        vals = [(t + i) % p for i in range(m)
                if (t + i) % p in Yfull]
        if len(vals) > len(best_vals):
            best_t, best_vals = t, vals

    assert len(best_vals) * p >= m * len(Yfull)

    chosen = []
    used = set()
    for y in best_vals:
        candidates = [(x, w) for (x, w) in pot_to_pairs[y] if x != w]
        if not candidates:
            continue

        pair = candidates[0]
        x, w = pair
        assert x not in used and w not in used
        chosen.append((y, pair))
        used.add(x)
        used.add(w)

    r = len(chosen)
    assert r >= m // 7 - 2

    codes = set()
    for i, (a, (x, w)) in enumerate(chosen):
        for j, (b, (y, z)) in enumerate(chosen):
            if i == j:
                continue

            roots = (x, y, z, w)
            assert len(set(roots)) == 4

            gx = (pow(x, 3, p) - pow(y, 3, p)) % p
            gz = (pow(z, 3, p) - pow(w, 3, p)) % p
            assert gx == gz
            assert gx != 0

            C = (pow(x, 3, p) + pow(w, 3, p)) % p
            A = (3 * (x * x + w * w)) % p
            B = (3 * (y * y + z * z)) % p
            assert C == 1 and A == a and B == b
            codes.add((C, A, B))

    assert len(codes) == r * (r - 1)

    diffs = set()
    code_list = list(codes)
    for u in code_list:
        for v in code_list:
            diffs.add(tuple((u[k] - v[k]) % p for k in range(3)))

    assert len(diffs) <= (2 * m - 1) ** 2

    return {
        "p": p,
        "potential_image": len(Yfull),
        "interval_length": m,
        "interval_start": best_t,
        "selected_potentials": r,
        "selected_roots": 2 * r,
        "code_records": len(codes),
        "difference_set": len(diffs),
        "doubling_ratio": len(diffs) / len(codes),
    }


for p in PRIMES:
    print(build(p))

print("nonzero_broad_score_carrier=PASS")
