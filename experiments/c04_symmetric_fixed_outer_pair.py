#!/usr/bin/env python3
"""Combinatorial regression for C04 checkpoint 83.

Construct synthetic bounded-degree left/right correspondence supports with
near-linear partner-output support, then verify the averaging lower bound for
a fixed partner-side output pair.

This is a bookkeeping regression, not an arithmetic model.
"""

from collections import Counter
import random


def trial(K=40, partners=35, degree=2):
    universe = list(range(K))
    triples = Counter()

    for f in range(partners):
        # Use unions of a few random permutations, giving degree <= degree
        # and full output supports on both ports.
        left_edges = set()
        right_edges = set()
        for _ in range(degree):
            p = universe[:]
            q = universe[:]
            random.shuffle(p)
            random.shuffle(q)
            left_edges.update(zip(universe, p))
            right_edges.update(zip(universe, q))

        Lout = {b for _, b in left_edges}
        Rout = {b for _, b in right_edges}

        for s in Lout:
            for u in Rout:
                triples[(s, u)] += 1

    total = sum(triples.values())
    assert total >= partners * K * K
    maxload = max(triples.values())
    # Pigeonhole: max load >= total / K^2 >= partners.
    assert maxload * K * K >= total
    assert maxload >= partners


if __name__ == "__main__":
    random.seed(20261203)
    for _ in range(50):
        trial()
    print("PASS: symmetric fixed partner-output extraction")
