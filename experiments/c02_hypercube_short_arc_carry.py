#!/usr/bin/env python3
"""Finite regression for the C02 hypercube short-arc carry no-go."""

from collections import Counter, defaultdict
from itertools import product


def cube_scores(m, B):
    return [
        sum(bit * (B ** i) for i, bit in enumerate(bits))
        for bits in product((0, 1), repeat=m)
    ]


def additive_energy(S):
    cnt = Counter(a + b for a in S for b in S)
    return sum(v * v for v in cnt.values())


def check_no_3ap(S):
    Sset = set(S)
    for x in S:
        for z in S:
            if x == z:
                continue
            s = x + z
            if s % 2 == 0 and s // 2 in Sset:
                raise AssertionError((x, s // 2, z))


def difference_graph_components(S, d):
    Sset = set(S)
    adj = defaultdict(set)
    for s in S:
        if s - d in Sset:
            adj[s].add(s - d)
            adj[s - d].add(s)
    assert all(len(v) <= 1 for v in adj.values())
    return sum(len(v) for v in adj.values()) // 2


def main():
    for B in (3, 5, 11):
        for m in range(1, 8):
            S = cube_scores(m, B)
            N = 2 ** m
            assert len(S) == len(set(S)) == N
            check_no_3ap(S)

            E = additive_energy(S)
            assert E == 6 ** m

            for j in range(m):
                d = B ** j
                edges = difference_graph_components(S, d)
                assert edges == N // 2

            # Multi-plane realization at one common exact level.
            p = 101
            L = min(7, p)
            j = m - 1
            d = B ** j
            t = p * d
            total_vertices = 0
            total_records = 0
            seen = set()
            for C in range(L):
                SC = [C + p * s for s in S]
                assert all(x % p == C for x in SC)
                assert not (set(SC) & seen)
                seen.update(SC)
                total_vertices += len(SC)
                total_records += difference_graph_components(SC, t)
            assert total_vertices == L * N
            assert total_records == L * N // 2

    print("C02 hypercube short-arc carry no-go checks: PASS")


if __name__ == "__main__":
    main()
