#!/usr/bin/env python3
"""Weighted Young ratio of the nonzero broad-score physical carrier."""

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


def selected_pairs(p):
    assert is_prime(p) and p % 12 == 11
    cube_inv = pow(3, -1, p - 1)

    pot_to_pairs = {}
    for x in range(p):
        w = pow((1 - pow(x, 3, p)) % p, cube_inv, p)
        y = (3 * (x * x + w * w)) % p
        pot_to_pairs.setdefault(y, []).append((x, w))

    m = isqrt(p)
    best = []
    for t in range(p):
        vals = [(t + i) % p for i in range(m)
                if (t + i) % p in pot_to_pairs]
        if len(vals) > len(best):
            best = vals

    out = []
    used = set()
    for y in best:
        cand = [(x, w) for x, w in pot_to_pairs[y] if x != w]
        if not cand:
            continue
        x, w = cand[0]
        assert x not in used and w not in used
        out.append((y, x, w))
        used.add(x)
        used.add(w)
    return out


def audit(p):
    chosen = selected_pairs(p)
    r = len(chosen)
    n = 2 * r

    X = [pow(x, 3, p) for _, x, _ in chosen]
    root_scores = X + [(1 - a) % p for a in X]

    row_pop = Counter(
        (a - b) % p
        for a in root_scores
        for b in root_scores
    )

    diffX = Counter(
        (a - b) % p
        for a in X
        for b in X
    )
    Eplus = sum(v * v for v in diffX.values())

    f = {}
    for i, (A, x, w) in enumerate(chosen):
        for j, (B, y, z) in enumerate(chosen):
            if i == j:
                continue
            g = (pow(x, 3, p) - pow(y, 3, p)) % p
            weight = 1.0 / (n * n * row_pop[g])
            f[(1, A, B)] = weight

    mu = sum(f.values())
    l2 = sum(v * v for v in f.values())

    conv = defaultdict(float)
    items = list(f.items())
    for z1, w1 in items:
        for z2, w2 in items:
            d = tuple((z1[k] - z2[k]) % p for k in range(3))
            conv[d] += w1 * w2

    conv_l2 = sum(v * v for v in conv.values())
    young_ratio = conv_l2 / (mu * mu * l2)

    support_bound = (2 * isqrt(p) - 1) ** 2
    assert len(conv) <= support_bound

    lower_from_support = mu / ((1 / (n * n)) * support_bound)
    lower_from_energy_scale = (
        ((r - 1) / r) ** 2
        / (16 * (Eplus / (r * r)))
        * (n * n / support_bound)
    )

    assert young_ratio + 1e-12 >= lower_from_support

    return {
        "p": p,
        "r": r,
        "n": n,
        "mass": mu,
        "Eplus_factor": Eplus / (r * r),
        "difference_support": len(conv),
        "young_ratio": young_ratio,
        "proved_support_lower": lower_from_support,
        "combined_energy_lower": lower_from_energy_scale,
    }


for p in PRIMES:
    print(audit(p))

print("weighted_young_broad_score=PASS")
