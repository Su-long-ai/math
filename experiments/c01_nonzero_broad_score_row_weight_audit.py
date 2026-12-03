#!/usr/bin/env python3
"""Exact row-weight audit for the nonzero broad-score carrier."""

from collections import Counter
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


def build_selected(p):
    assert is_prime(p)
    assert p % 12 == 11
    cube_inv = pow(3, -1, p - 1)

    pot_to_pairs = {}
    for x in range(p):
        w = pow((1 - pow(x, 3, p)) % p, cube_inv, p)
        pot = (3 * (x * x + w * w)) % p
        pot_to_pairs.setdefault(pot, []).append((x, w))

    m = isqrt(p)
    best_vals = []
    for t in range(p):
        vals = [(t + i) % p for i in range(m)
                if (t + i) % p in pot_to_pairs]
        if len(vals) > len(best_vals):
            best_vals = vals

    chosen = []
    used = set()
    for y in best_vals:
        candidates = [(x, w) for (x, w) in pot_to_pairs[y] if x != w]
        if not candidates:
            continue
        x, w = candidates[0]
        assert x not in used and w not in used
        chosen.append((y, x, w))
        used.add(x)
        used.add(w)

    return chosen


def audit(p):
    chosen = build_selected(p)
    r = len(chosen)
    n = 2 * r

    X = [pow(x, 3, p) for _, x, _ in chosen]
    assert len(set(X)) == r

    score_set = X + [(1 - a) % p for a in X]
    assert len(set(score_set)) == n

    diffX = Counter((a - b) % p for a in X for b in X)
    sumX = Counter((a + b) % p for a in X for b in X)
    diffB = Counter((a - b) % p for a in score_set for b in score_set)

    E = sum(v * v for v in diffX.values())

    selected_mass_numerator = 0.0
    H = 0
    maxN = 0

    for g, m_g in diffX.items():
        if g == 0:
            continue

        N_formula = (
            2 * diffX[g]
            + sumX[(g + 1) % p]
            + sumX[(1 - g) % p]
        )
        N_direct = diffB[g]
        assert N_formula == N_direct

        maxN = max(maxN, N_direct)
        selected_mass_numerator += m_g / N_direct
        H += m_g * N_direct

    carrier_mass = selected_mass_numerator / (n * n)
    lower = ((r - 1) ** 2) / (16 * E)

    assert H <= 4 * E
    assert carrier_mass + 1e-15 >= lower

    return {
        "p": p,
        "r": r,
        "n": n,
        "Eplus_X": E,
        "energy_factor": E / (r * r),
        "max_row_population": maxN,
        "carrier_mass": carrier_mass,
        "proved_lower": lower,
    }


for p in PRIMES:
    print(audit(p))

print("row_weight_audit=PASS")
