#!/usr/bin/env python3
"""Exact finite Parseval/switching regression for A04 row covariance."""

from collections import defaultdict
import cmath
import random


def make_correlations(rows, weights):
    C = {}
    B = {}
    for g, chords in rows.items():
        for c, kc in chords:
            for cp, kcp in chords:
                K = kc - kcp
                C[g, K] = C.get((g, K), 0j) + weights[c] * weights[cp].conjugate()

    row_ids = list(rows)
    for g in row_ids:
        for h in row_ids:
            for c, kc in rows[g]:
                for d, kd in rows[h]:
                    m = kc - kd
                    B[g, h, m] = B.get((g, h, m), 0j) + weights[c] * weights[d].conjugate()
    return C, B


def check(rows, weights):
    C, B = make_correlations(rows, weights)
    for g in rows:
        for h in rows:
            carries = {k for gg, k in C if gg == g or gg == h}
            left = sum(
                C.get((g, K), 0j) * C.get((h, K), 0j).conjugate()
                for K in carries
            )
            right = sum(abs(v) ** 2 for (gg, hh, _), v in B.items()
                        if gg == g and hh == h)
            assert abs(left - right) < 1e-9


def run():
    random.seed(7)
    rows = {
        2: [("a", -3), ("b", 1), ("c", 4), ("d", 8)],
        5: [("e", -2), ("f", 2), ("g", 6)],
        -4: [("h", -5), ("i", 0), ("j", 3), ("k", 7)],
    }
    weights = {}
    for chord in "abcdefghijk":
        theta = random.random() * 6.283185307179586
        weights[chord] = cmath.exp(1j * theta)
    check(rows, weights)
    print("row_covariance_parseval=PASS")
    print("cross_row_transition_energy=PASS")


if __name__ == "__main__":
    run()
