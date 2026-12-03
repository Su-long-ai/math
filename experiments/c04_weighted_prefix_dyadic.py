#!/usr/bin/env python3
"""Regression for C04 checkpoint 56.

Builds random weighted distinct jets, performs:
- terminal-cell collapse (with synthetic bounded multiplicity);
- adaptive dyadic regularization;
- prefix-node extraction;
and checks the stated weighted prefix lower bound up to explicit constants.
"""

from collections import defaultdict
import math
import random


def collapse(cells):
    # cells: list of (jet_tuple, weight)
    by = defaultdict(list)
    for j, w in cells:
        by[j].append(w)
    reps = [(j, max(ws)) for j, ws in by.items()]
    return reps


def heavy_dyadic(reps):
    W0 = sum(w for _, w in reps)
    N0 = len(reps)
    tau = W0 / (2 * N0)
    bins = defaultdict(list)
    for j, w in reps:
        if w < tau:
            continue
        r = int(math.floor(math.log(w / tau, 2))) if w > tau else 0
        bins[r].append((j, w))
    assert bins
    best = max(bins.values(), key=lambda B: sum(w for _, w in B))
    return W0, best


def find_prefix_block(items, d):
    # items have distinct d-coordinate jet tuples.
    N = len(items)
    if N < 2:
        return None
    target = max(2, int(math.floor(N ** (1.0 / d))))

    for depth in range(d):
        groups = defaultdict(list)
        for jet, w in items:
            groups[jet[:depth]].append((jet, w))
        for prefix, G in groups.items():
            children = defaultdict(list)
            for jet, w in G:
                children[jet[depth]].append((jet, w))
            if len(children) >= target:
                chosen = []
                for key in list(children)[:target]:
                    chosen.append(children[key][0])
                return depth, chosen
    return None


random.seed(20261203)

for _ in range(200):
    d = 4
    # Create distinct terminal jets, then duplicate each cell at most Delta times.
    jets = set()
    while len(jets) < 256:
        jets.add(tuple(random.randrange(8) for _ in range(d)))

    cells = []
    Delta = 5
    for j in jets:
        mult = random.randint(1, Delta)
        base = 2.0 ** random.uniform(-20, 0)
        for _m in range(mult):
            cells.append((j, base * random.uniform(0.25, 1.0)))

    W = sum(w for _, w in cells)
    reps = collapse(cells)
    W0, B = heavy_dyadic(reps)

    # Collapse loses at most Delta.
    assert W0 + 1e-12 >= W / Delta

    N = len(B)
    WB = sum(w for _, w in B)
    R = 1 + math.ceil(math.log2(2 * len(reps)))
    assert WB + 1e-12 >= W0 / (2 * R)

    if N >= 16:
        out = find_prefix_block(B, d)
        assert out is not None
        depth, chosen = out
        Wsel = sum(w for _, w in chosen)

        # All weights in B lie in one dyadic class, so the selected mass has
        # the expected N^(-1+1/d) scale up to a safe absolute constant.
        lower = 0.20 * WB * (N ** (-1 + 1 / d))
        assert Wsel + 1e-12 >= lower

        prefixes = {j[:depth] for j, _ in chosen}
        nextvals = {j[depth] for j, _ in chosen}
        assert len(prefixes) == 1
        assert len(nextvals) == len(chosen)

print("PASS: weighted dyadic prefix extraction regression")
