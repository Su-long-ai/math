#!/usr/bin/env python3
"""Finite regression for the literal same-prime four-column proof.

Tests actual 8-tester Sidon/forced-resonance configurations and the exact
one-dimensional Fourier rewrite of the complete cubic four-slot sum.
Does not numerically claim a monodromy proof or an eighth-moment bound.
"""
from cmath import exp, pi
from collections import defaultdict
from itertools import combinations_with_replacement, product


def f(x, k):
    return x**3 + k*x


def score(row, k):
    return (f(row[0], k), f(row[1], k), -f(row[2], k), -f(row[3], k))


def resonance_regression(p, k, t, rows, critical):
    assert len({x for row in rows for x in row}) == 4 * len(rows)
    scores = [score(row, k) for row in rows]
    assert all(sum(ss) == t for ss in scores)
    B = [s % p for ss in scores for s in ss]
    signed_pool = B + [(-b) % p for b in B]
    assert len(set(signed_pool)) == len(signed_pool)
    critical = set(c % p for c in critical)
    assert not (set(signed_pool) & (critical | {0}))
    differences = [(a - b) % p for a in B for b in B if a != b]
    assert len(set(differences)) == len(differences)
    points = sorted(set(signed_pool) | critical)
    pair_sums = defaultdict(list)
    for a, b in combinations_with_replacement(points, 2):
        pair_sums[(a+b) % p].append((a, b))
    actual = {
        tuple(sorted(ab + cd))
        for s, edges in pair_sums.items()
        for ab in edges for cd in pair_sums.get((t-s) % p, ())
    }
    expected = {tuple(sorted(s % p for s in ss)) for ss in scores}
    assert actual == expected, (actual - expected, expected - actual)
    # Each branch set may have a different root count. A reflected set of
    # three roots already violates the shared true Sidon pool.
    S = set(B)
    for c in {(a+b) % p for a in B for b in B}:
        assert sum((c-a) % p in S for a in B) <= 2
    return len(differences), len(actual)


def four_column_regression(p, k, t, testers):
    table = [f(x, k) % p for x in range(p)]
    raw_scores = [
        [((-1 if j >= 2 else 1) * table[x]) % p for x in range(p)]
        for j in range(4)
    ]
    last_index = defaultdict(list)
    for x, s in enumerate(raw_scores[-1]):
        last_index[s].append(x)
    root = [exp(2j*pi*a/p) for a in range(p)]
    U = [pow(2, x, p) for x in range(p-1)]
    assert len(set(U)) == p-1
    chi = {a: exp(2j*pi*b/(p-1)) for b, a in enumerate(U)}

    for pattern in ("score-matching", "raw-matching", "twenty-four-mixed"):
        data = [[1.0+0.0j for _ in range(p)] for _ in range(4)]
        for j in range(4):
            for y in range(p):
                for b, test in enumerate(testers):
                    i = j if b % 2 else (j+1) % 4
                    z = test[i] % p
                    ee = -1 if b >= len(testers)//2 else 1
                    terms = []
                    if pattern == "score-matching":
                        terms.append((raw_scores[j][y]-raw_scores[j][z], ee*(j+1)))
                    elif pattern == "raw-matching":
                        terms.append((y-z, ee*(j+1)))
                    else:
                        terms.extend((
                            (y-z, ee*(j+1)),
                            (y+test[j], ee*(b+1)),
                            (table[y]+table[z], ee*(j+b+2)),
                            (table[y]-table[test[(j+2) % 4] % p], ee)
                        ))
                    for value, exponent in terms:
                        data[j][y] *= chi.get(value % p, 0j)**exponent if value % p else 0j
        direct = 0j
        for x, y, z in product(range(p), repeat=3):
            s = (t - raw_scores[0][x] - raw_scores[1][y] - raw_scores[2][z]) % p
            direct += data[0][x] * data[1][y] * data[2][z] * sum(
                data[3][w] for w in last_index[s])
        fft = [
            [sum(data[j][x]*root[(a*raw_scores[j][x]) % p] for x in range(p))
             for j in range(4)] for a in range(p)
        ]
        expanded = sum(root[(-a*t) % p]*r[0]*r[1]*r[2]*r[3]
                       for a, r in enumerate(fft))/p
        assert abs(direct-expanded) < 1e-7, (k, pattern, direct, expanded)
        # Change one actual literal hole. The Fourier correction agrees
        # with changing only that single raw coordinate in the direct sum.
        h = next((x for x in range(p) if abs(data[0][x]) < 1e-13), None)
        assert h is not None
        delta = 0j
        for y, z in product(range(p), repeat=2):
            s = (t - raw_scores[0][h] - raw_scores[1][y] - raw_scores[2][z]) % p
            delta += data[1][y]*data[2][z]*sum(data[3][w] for w in last_index[s])
        delta_fft = sum(root[(a*(raw_scores[0][h]-t)) % p]*r[1]*r[2]*r[3]
                        for a, r in enumerate(fft))/p
        assert abs(delta-delta_fft) < 1e-7, (k, pattern, delta, delta_fft)
    return 3


def main():
    pure = [(85, 104, 38, 119), (35, 55, 17, 59), (28, 36, 9, 41),
            (58, 93, 39, 98), (7, 188, 68, 185), (10, 88, 61, 77),
            (57, 69, 14, 80), (34, 43, 21, 48)]
    mixed = [(97, 109, 23, 130), (141, 205, 114, 215), (3, 15, 5, 17),
             (37, 143, 74, 137), (19, 127, 85, 113), (44, 169, 8, 170),
             (30, 94, 66, 83), (16, 192, 122, 174)]
    b = resonance_regression(157437013, 0, -1042, pure, (0,))
    c = resonance_regression(168952379, -3, -1624, mixed, (-2, 2))
    # Here 2 is primitive at p=61; the small field checks Fourier
    # normalization and raw hole provenance, not the generic architecture.
    s1 = four_column_regression(61, 0, -1042, pure[:4])
    s2 = four_column_regression(61, -3, -1624, mixed[:4])
    print("PASS", b, c, f"{s1+s2} four-column expansions + hole deltas")


if __name__ == "__main__":
    main()
