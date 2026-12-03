#!/usr/bin/env python3
"""Finite Singer-difference-set regression for the C4 scalar-clique no-go."""


def cyclic_counts(S, mod):
    r = [0] * mod
    for a in S:
        for b in S:
            r[(a - b) % mod] += 1
    return r


def cyclic_autocorrelation(r):
    mod = len(r)
    return [
        sum(r[d] * r[(d - t) % mod] for d in range(mod))
        for t in range(mod)
    ]


def check_z13_singer():
    mod = 13
    S = [0, 1, 3, 9]
    n = len(S)

    r = cyclic_counts(S, mod)
    assert r[0] == n
    assert all(r[d] == 1 for d in range(1, mod))

    R = cyclic_autocorrelation(r)
    assert R[0] == n * n + (mod - 1)
    assert all(R[t] == 19 for t in range(1, mod))

    # Every four distinct scalar vertices have six high nonzero differences.
    vertices = [0, 1, 4, 10]
    diffs = {
        (vertices[i] - vertices[j]) % mod
        for i in range(4)
        for j in range(i)
    }
    assert len(diffs) == 6
    assert all(R[d] == 19 for d in diffs)

    print("c4-singer-scalar-clique: PASS")


if __name__ == "__main__":
    check_z13_singer()
