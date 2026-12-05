#!/usr/bin/env python3
"""Exact old-p tests for the adaptive signed-score hyperplane."""
from itertools import product

P = 32503
FIXTURES = [
    (0, -227521, [
        (13, 69, 19, 82), (78, 79, 58, 100), (12, 134, 40, 137),
        (130, 167, 144, 160), (57, 149, 95, 142), (103, 173, 138, 157),
        (15, 110, 10, 116), (30, 180, 108, 169),
    ]),
    (-3, 130012, [
        (28, 124, 30, 121), (184, 195, 32, 238), (47, 190, 93, 182),
        (25, 78, 13, 71), (29, 55, 11, 39), (69, 133, 101, 115),
        (174, 205, 165, 210), (74, 103, 5, 111),
    ]),
]


def main():
    assert all(P % d for d in range(2, 181))
    checked = 0
    for w in product(range(-4, 5), repeat=4):
        if sum(w) or not (0 < sum(abs(a) for a in w) <= 4):
            continue
        repeats = [a for a in set(w) if w.count(a) >= 2]
        assert repeats
        for a in repeats:
            reduced = [b-a for b in w]
            assert 1 <= sum(bool(b) for b in reduced) <= 2
        checked += 1
    for k, t, rows in FIXTURES:
        assert t and t % P == 0
        assert len({x for row in rows for x in row}) == 32
        srows = [tuple((1 if i < 2 else -1) * (x**3+k*x)
                       for i, x in enumerate(row)) for row in rows]
        assert all(sum(row) == t for row in srows)
        B = [a % P for row in srows for a in row]
        assert B.count(0) == 0 and len(set(B + [(-x) % P for x in B])) == 64
        diffs = [(x-y) % P for x in B for y in B if x != y]
        assert len(set(diffs)) == len(diffs) == 992
        C = set(B)
        for shift in {(x+y) % P for x in B for y in B}:
            assert sum((shift-x) % P in C for x in B) <= 2
        assert all(sum(row) % P == 0 and -sum(row) % P == 0 for row in srows)
        print("PASS old prime", P, "kappa", k, "exact t", t,
              "private roots 32, Sidon directed differences", len(diffs))
    print("PASS actual difference coefficient patterns", checked)


if __name__ == "__main__":
    main()
