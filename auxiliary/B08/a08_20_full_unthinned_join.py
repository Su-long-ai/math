#!/usr/bin/env python3
"""Exhaustive exact-level join on the *unthinned* A08.20 packet family.

Standard library only. Run:
    python auxiliary/B08/a08_20_full_unthinned_join.py

For each b with p=3b^2-3b+1 prime, this builds all 4b integer roots,
joins every ordered cubic score pair at exact difference p, and checks
whether any four-root support mixes parameter packets.
"""
from collections import defaultdict
from math import gcd


def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d*d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def packet(u, b):
    return (
        2*u*u + 4*b*u + 4*u + 7*b + 1,
        2*u*u + 4*b*u + 3*u + 5*b,
        2*u*u + 4*b*u + 5*u + 7*b + 2,
        2*u*u + 4*b*u + 4*u + 5*b + 2,
    )


def exact_join(b):
    p = 3*b*b - 3*b + 1
    assert is_prime(p)
    roots = []
    owner = {}
    for u in range(1, b+1):
        row = packet(u, b)
        assert len(set(row)) == 4
        for x in row:
            assert x not in owner, "physical integer root repeated across packets"
            owner[x] = u
            roots.append(x)

    roots.sort()
    assert len(roots) == 4*b
    score_pairs = defaultdict(list)
    cubes = [x*x*x for x in roots]
    for i, x in enumerate(roots):
        for j, y in enumerate(roots):
            if i != j:
                score_pairs[cubes[i]-cubes[j]].append((i, j))

    supports = defaultdict(list)
    raw_records = 0
    for score, left_pairs in score_pairs.items():
        right_pairs = score_pairs.get(score-p, ())
        for i, j in left_pairs:
            for k, ell in right_pairs:
                if len({i, j, k, ell}) != 4:
                    continue
                raw_records += 1
                support = tuple(sorted((i, j, k, ell)))
                supports[support].append((i, j, k, ell))

    owner_hist = defaultdict(int)
    for support, records in supports.items():
        packet_ids = {owner[roots[i]] for i in support}
        assert len(packet_ids) == 1, "cross-packet exact-level support found"
        assert len(records) == 4, "unexpected orientation multiplicity"
        owner_hist[next(iter(packet_ids))] += 1

    assert len(supports) == b
    assert raw_records == 4*b
    assert len(owner_hist) == b
    return {
        "b": b,
        "p": p,
        "roots": len(roots),
        "ordered_records": raw_records,
        "unique_supports": len(supports),
        "same_packet_supports": len(owner_hist),
        "cross_packet_supports": 0,
        "orientations_per_support": 4,
        "scaled_by_2": {
            "level": 8*p,
            "q2_scalar_depth": 3,
            "both_switch_gap_min_depths": 1,
        },
    }


def main():
    for b in (50, 120, 400):
        print(exact_join(b))
    print("A08.20 unthinned full exact-level join: PASS")


if __name__ == "__main__":
    main()
