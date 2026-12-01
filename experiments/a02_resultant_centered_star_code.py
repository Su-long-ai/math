#!/usr/bin/env python3
"""Finite regression for the A02 resultant / centered-potential star code."""

from collections import defaultdict
from itertools import permutations


def pair_inv(u, v):
    s = u + v
    r = u * v
    q = u*u + v*v
    return s, r, q


def resultant(U, V):
    u, v = U
    y, z = V
    return (u-y)*(u-z)*(v-y)*(v-z)


def phi_pair(V, a, b):
    y, z = V
    return 3*a*(y*y + z*z) + 2*b*(y+z)


def check(A, a, b):
    pairs = [(x, y) for x in A for y in A if x != y]
    for U0 in pairs:
        for U1 in pairs:
            if U0 == U1:
                continue
            s0, _, _ = pair_inv(*U0)
            s1, _, _ = pair_inv(*U1)
            if s0 == s1:
                continue

            buckets = defaultdict(int)
            for V in pairs:
                D = resultant(U0, V) - resultant(U1, V)
                Phi = phi_pair(V, a, b)
                buckets[(D, Phi)] += 1
            assert max(buckets.values(), default=0) <= 6

            xi = phi_pair(U1, a, b) - phi_pair(U0, a, b)
            if xi == 0:
                continue
            V0 = pairs[0]
            base_phi = phi_pair(V0, a, b)
            star = defaultdict(int)
            for V in pairs:
                D = resultant(U0, V) - resultant(U1, V)
                W = -xi * (phi_pair(V, a, b) - base_phi)
                star[(D, W)] += 1
            assert max(star.values(), default=0) <= 6


def main():
    A = list(range(1, 7))
    for a, b in [(1, 0), (1, 2), (2, -1), (-1, 3)]:
        check(A, a, b)
    print("A02 resultant/centered star-code regression: PASS")


if __name__ == "__main__":
    main()
