#!/usr/bin/env python3
"""Finite regression for C04 fixed-chord canonical carry identities.

Checks on small cubic records:
  T=t/p = U*q-j'*V;
  fixed (a,U) makes T an injective affine function of V;
  fixed central chord + (a,U,V) has at most two partner chords.
"""

from collections import defaultdict
from itertools import product


def secant(x, y, coeffs):
    A, B, C, _ = coeffs
    return A * (x * x + x * y + y * y) + B * (x + y) + C


def code_for_fixed_central(central, partner, p, coeffs):
    x, y = central
    z, w = partner
    if x == y or z == w:
        return None

    j = x - y
    jp = z - w
    if jp % p == 0:
        return None

    q = secant(x, y, coeffs)
    qp = secant(z, w, coeffs)
    t = j * q - jp * qp
    if t == 0 or t % p:
        return None

    a = (j * pow(jp % p, -1, p)) % p
    if a == 0:
        return None

    U = (j - a * jp) // p
    assert (qp - a * q) % p == 0
    V = (qp - a * q) // p
    T = t // p

    assert j == a * jp + p * U
    assert qp == a * q + p * V
    assert T == U * q - jp * V
    assert jp == (j - p * U) // a

    return (a, U, V, T, jp, qp)


def check(coeffs, p, lo=1, hi=12):
    central_seen = 0
    max_full_fibre = 0

    for x, y in product(range(lo, hi + 1), repeat=2):
        if x == y:
            continue
        central = (x, y)
        by_full = defaultdict(list)
        by_line = defaultdict(list)

        for z, w in product(range(lo, hi + 1), repeat=2):
            if z == w:
                continue
            out = code_for_fixed_central(central, (z, w), p, coeffs)
            if out is None:
                continue
            a, U, V, T, jp, qp = out
            by_full[(a, U, V)].append((z, w, T, jp, qp))
            by_line[(a, U)].append((V, T, jp))

        if not by_full:
            continue
        central_seen += 1

        for key, vals in by_full.items():
            # Fixed central chord + full canonical first label determines
            # (j',q'), hence at most two ordered cubic chord lifts.
            assert len(vals) <= 2, (coeffs, p, central, key, vals)
            max_full_fibre = max(max_full_fibre, len(vals))

        for (a, U), vals in by_line.items():
            # j' is fixed on one canonical exact line.
            jps = {jp for _, _, jp in vals}
            assert len(jps) == 1
            jp = next(iter(jps))
            # T = U*q-j'*V: V -> T is injective.
            mapping = defaultdict(set)
            for V, T, _ in vals:
                mapping[V].add(T)
            assert all(len(ts) == 1 for ts in mapping.values())
            pairs = {(V, T) for V, T, _ in vals}
            assert len({V for V, _ in pairs}) == len({T for _, T in pairs})

    return central_seen, max_full_fibre


if __name__ == "__main__":
    cubics = [
        (1, 0, 1, 0),
        (2, 3, -5, 7),
        (-1, 4, 2, -3),
    ]
    for coeffs in cubics:
        for p in (5, 7, 11, 13):
            seen, mx = check(coeffs, p)
            print(f"coeffs={coeffs} p={p}: central={seen} max_full_fibre={mx}")
    print("C04 fixed-chord canonical carry regression: PASS")
