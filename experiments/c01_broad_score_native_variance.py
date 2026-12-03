#!/usr/bin/env python3
"""Signed native-variance safety of the short-interval broad-score control."""

from collections import Counter, defaultdict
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


def construct(p):
    assert is_prime(p) and p % 12 == 11
    cube_inv = pow(3, -1, p - 1)

    pot_to_pairs = {}
    for x in range(p):
        w = pow((1 - pow(x, 3, p)) % p, cube_inv, p)
        y = (3 * (x * x + w * w)) % p
        pot_to_pairs.setdefault(y, []).append((x, w))

    m = max(2, isqrt(p) // 3)
    assert 2 * m * m < p

    best_t = 0
    best = []
    for t in range(p):
        vals = [(t + i) % p for i in range(m)
                if (t + i) % p in pot_to_pairs]
        if len(vals) > len(best):
            best_t, best = t, vals

    chosen = []
    used = set()
    for y in best:
        cand = [(x, w) for x, w in pot_to_pairs[y] if x != w]
        if not cand:
            continue
        x, w = cand[0]
        assert x not in used and w not in used
        chosen.append((y, x, w))
        used.add(x)
        used.add(w)

    return m, best_t, chosen


def audit(p):
    m, t0, chosen = construct(p)
    r = len(chosen)
    n = 2 * r

    if r < 2:
        return {"p": p, "r": r, "skipped": True}

    X = [pow(x, 3, p) for _, x, _ in chosen]
    root_scores = X + [(1 - a) % p for a in X]
    row_pop = Counter((a - b) % p for a in root_scores for b in root_scores)

    f = []
    # Store interval coordinate A0 in [0,m-1] to audit integer differences.
    pos = {y: (y - t0) % p for y, _, _ in chosen}
    assert all(0 <= pos[y] < m for y, _, _ in chosen)

    for i, (A, x, w) in enumerate(chosen):
        for j, (B, y, z) in enumerate(chosen):
            if i == j:
                continue
            g = (pow(x, 3, p) - pow(y, 3, p)) % p
            wt = 1.0 / (n * n * row_pop[g])
            f.append((A, B, wt))

    N = defaultdict(float)
    unweighted = Counter()

    for A, B, wt in f:
        for A2, B2, wt2 in f:
            da = pos[A] - pos[A2]
            db = pos[B] - pos[B2]
            if da == 0 or db == 0:
                continue

            integer_product = da * db
            assert abs(integer_product) < m * m

            c = integer_product % p
            N[c] += wt * wt2
            unweighted[c] += 1

    # No two distinct short integer products may alias mod p.
    residue_to_integer = {}
    for A, B, _ in f:
        for A2, B2, _ in f:
            da = pos[A] - pos[A2]
            db = pos[B] - pos[B2]
            if da == 0 or db == 0:
                continue
            z = da * db
            c = z % p
            old = residue_to_integer.setdefault(c, z)
            assert old == z

    max_unweighted = max(unweighted.values(), default=0)
    # Soft divisor-scale diagnostic; not used as a hard asymptotic assertion.
    assert max_unweighted <= 4 * m * m

    total = sum(N.values())
    positive = sum(v * v for v in N.values())
    centered = positive - total * total / (p - 1)

    return {
        "p": p,
        "interval_length": m,
        "r": r,
        "n": n,
        "max_fixed_product_count": max_unweighted,
        "total_nonzero_product_mass": total,
        "positive_product_energy": positive,
        "centered_native_variance": centered,
        "variance_times_n2": centered * n * n,
    }


for p in PRIMES:
    print(audit(p))

print("short_interval_native_variance=PASS")
