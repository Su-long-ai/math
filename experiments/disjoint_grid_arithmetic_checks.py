#!/usr/bin/env python3
"""Finite regressions for several disjoint-grid arithmetic lemmas, not proofs."""
from collections import defaultdict
from itertools import combinations, product
from math import gcd, lcm


def check_effective_cube_classes():
    count = 0
    for p in (2, 3, 5, 7, 13):
        for e in range(1, 14):
            q = p**e
            if q > 12_000:
                break
            preimages = defaultdict(set)
            for b in range(q):
                preimages[pow(b, 3, q)].add(b)
            for t, roots in preimages.items():
                if not t:
                    e_eff = (e + 2) // 3
                    assert roots == set(range(0, q, p**e_eff))
                else:
                    v, u = 0, t
                    while u % p == 0:
                        v, u = v + 1, u // p
                    assert v % 3 == 0
                    e_eff = e - 2 * (v // 3)
                    q_eff = p**e_eff
                    kernel = {b % q_eff for b in roots}
                    assert len(kernel) <= 3
                    assert len(roots) == len(kernel) * (q // q_eff)
                assert e_eff * 3 >= e and e_eff >= 1
                count += 1
    return count


def check_masks_and_lengths():
    count = 0
    for x1, x2 in combinations(range(1, 9), 2):
        for y1, y2 in combinations([y for y in range(1, 9) if y not in (x1, x2)], 2):
            a = [y**3 - x**3 for x, y in product((x1, x2), (y1, y2))]
            if len(set(a)) != 4:
                continue
            for f in (-19, -7, 1, 5, 28, 81):
                v = [f + ai for ai in a]
                if 0 in v:
                    continue
                congruences = []
                for i, j in combinations(range(4), 2):
                    g = gcd(v[i], v[j])
                    assert (a[i] - a[j]) % g == 0
                    congruences.append((-a[i], g))
                # Unequal normalized margins: masks (2,0,1,0), (0,1,0,1).
                U, V = 3, 2
                Tu, Tv = 2 * a[0] + a[2], a[1] + a[3]
                R = V * Tu - U * Tv
                if R:
                    g = gcd(U * f + Tu, V * f + Tv)
                    assert R % g == 0
                    m = g // gcd(U, g)
                    congruences.append((f % m, m))
                G = lcm(*(m for _, m in congruences))
                assert all((f - b) % m == 0 for b, m in congruences)
                assert all(G % m == 0 for _, m in congruences)
                count += 1
    # Directly check outer–inner ordinary lengths even with nontrivial overlap.
    for x, y, c, d in product(range(1, 9), repeat=4):
        if len({x, y, c, d}) < 4:
            continue
        f = x**3 - y**3 + c**3 - d**3
        assert f % gcd(x - y, c - d) == 0
    return count


def check_known_length_ratios():
    count = resonant = 0
    for c1, d1, c2, d2 in product(range(1, 14), repeat=4):
        if len({c1, d1, c2, d2}) < 4:
            continue
        delta = c1**3 - d1**3 - c2**3 + d2**3
        if not delta:
            continue
        h1, h2 = c1 - d1, c2 - d2
        g = gcd(h1, h2)
        r, s = h1 // g, h2 // g
        q = 4 * delta - g**3 * (r**3 - s**3)
        assert delta % g == 0
        assert 3 * g * (r * (c1 + d1)**2 - s * (c2 + d2)**2) == q
        if abs(h1) == abs(h2):
            assert q
        resonant += q == 0
        count += 1
    assert resonant > 0
    return count, resonant


if __name__ == "__main__":
    print("effective cube-root cases PASS:", check_effective_cube_classes())
    print("mask and length CRT cases PASS:", check_masks_and_lengths())
    print("length ratio cases PASS (total, resonance):", check_known_length_ratios())
