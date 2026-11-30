#!/usr/bin/env python3
"""Exact finite certificate; no sampled or floating-point comparisons."""

from collections import defaultdict
from itertools import combinations_with_replacement, product

P = 7


def coeff_cube(f):
    """Coefficients in F_7[T], not the polynomial function modulo T^7 - T."""
    out = [0] * (3 * (len(f) - 1) + 1)
    for i, a in enumerate(f):
        for j, b in enumerate(f):
            for k, c in enumerate(f):
                out[i + j + k] += a * b * c
    return tuple(x % P for x in out)


def value(f, t):
    acc = 0
    for a in reversed(f):
        acc = (acc * t + a) % P
    return acc


def exact_pairs(max_degree=3):
    groups = defaultdict(list)
    for c in product(range(P), repeat=max_degree):
        f = (1,) + c
        plus = zero = 0
        for t in range(1, P):
            v = value(f, t) ** 3 % P
            if v == 1:
                plus |= 1 << (t - 1)
            if v == 0:
                zero |= 1 << (t - 1)
        groups[plus].append((zero, coeff_cube(f)[1:], any(c)))

    count_pairs = nonconstant_matches = 0
    for plus, entries in groups.items():
        table = {}
        for (z1, c1, live1), (z2, c2, live2) in combinations_with_replacement(entries, 2):
            if z1 & z2:
                continue
            count_pairs += 1
            row = (z1 | z2, tuple((a + b) % P for a, b in zip(c1, c2)))
            # Do not overwrite the evidence of a nonconstant representative.
            table[row] = table.get(row, False) or live1 or live2
        for (zero, v), live in table.items():
            mask = (1 << (P - 1)) - 1
            assert not (plus & zero)
            target = (mask ^ plus ^ zero, tuple(-a % P for a in v))
            if target in table and (live or table[target]):
                nonconstant_matches += 1
    return count_pairs, nonconstant_matches


def cubic_congruences():
    S = (243, 1600, 484, 1587)
    K = 2 * 3 * 9 * 40 * 22 * 23
    sig = (1, 1, -1, -1)

    def segre(a, b, c, d, u, p):
        # Same integral normalization as four_exclusive_genuine_pointwise_checks.py.
        w = (
            K // 54 * (a * c + 3 * b * d),
            K // 80 * (b * c - a * d),
            K // 44 * (b * c + a * d),
            K // 138 * (3 * b * d - a * c),
        )
        assert sum(e * s**3 for e, s in zip(sig, S)) == 0
        assert sum(e * s * z**2 for e, s, z in zip(sig, S, w)) == 0
        return (
            tuple((s * u + z) % p for s, z in zip(S, w)),
            tuple((s * u - z) % p for s, z in zip(S, w)),
        )

    X, Y = segre(1, 4, 1, 0, 3, 7)
    assert X == (4, 4, 5, 5) and Y == (5, 6, 1, 4)
    assert tuple(e * x**3 % 7 for e, x in zip(sig, X)) == (1, 1, 1, 1)
    assert tuple(-e * y**3 % 7 for e, y in zip(sig, Y)) == (1, 1, 1, 1)

    X, Y = segre(1, 1, 1, 1, 1, 13)
    assert X == (5, 1, 10, 7) and Y == (0, 1, 9, 8)
    triple = (X[0] ** 3 + X[1] ** 3 + Y[0] ** 3) % 13
    assert triple == 9 and triple not in {a**3 % 13 for a in range(13)}


def main():
    assert {x**3 % P for x in range(P)} == {0, 1, 6}
    assert {tuple(sorted(v)) for v in product((0, 1, 6), repeat=4) if sum(v) % P == 4} == {
        (1, 1, 1, 1), (0, 6, 6, 6)
    }
    assert exact_pairs() == (809, 0)
    # Degree four genuinely survives the SAME finite field and base point test.
    quartics = (
        (1, 0, 1, 0, 1), (1, 0, 4, 0, 1),
        (1, 3, 6, 1, 3), (1, 4, 6, 6, 3),
    )
    assert tuple(sum(c) % P for c in zip(*(coeff_cube(f) for f in quartics))) == (4,) + (0,) * 12
    cubic_congruences()
    print("mod 7: 809 admissible cubic pairs, 0 nonconstant complements; quartic sharpness and CRT fixtures pass")


if __name__ == "__main__":
    main()
