#!/usr/bin/env python3
"""Exact p-adic regression for the A04 cube-free valuation tournament."""


def vp(n, ell):
    n = abs(n)
    if n == 0:
        return 10**9
    e = 0
    while n % ell == 0:
        n //= ell
        e += 1
    return e


def check(e, a, p, ell):
    assert len(e) == len(a) == len(p) == 3
    assert all(0 <= x <= 2 for x in e)
    assert all(x % ell for x in p)

    X = [ell**e[i] * p[i] * (ell**a[i])**3 for i in range(3)]
    D = {
        (0, 1): X[0] - X[1],
        (0, 2): X[0] - X[2],
        (1, 2): X[1] - X[2],
    }
    w = [e[i] + 3 * a[i] for i in range(3)]

    for (i, j), value in D.items():
        if e[i] != e[j]:
            assert vp(value, ell) == min(w[i], w[j])
        else:
            assert vp(value, ell) >= min(w[i], w[j])

    if sorted(e) == [0, 1, 2]:
        m = min(range(3), key=lambda i: w[i])
        other = [i for i in range(3) if i != m]
        vmi = vp(D[tuple(sorted((m, other[0])))], ell)
        vmj = vp(D[tuple(sorted((m, other[1])))], ell)
        vij = vp(D[tuple(sorted(other))], ell)
        assert vmi == vmj == w[m]
        assert vij > w[m]


def run():
    cases = [
        ((0, 1, 2), (0, 1, 0), (5, 7, 11), 2),
        ((2, 0, 1), (1, 0, 2), (5, 7, 11), 3),
        ((1, 2, 0), (2, 1, 0), (7, 11, 13), 2),
        ((0, 0, 1), (0, 0, 1), (5, 7, 11), 2),
        ((1, 1, 2), (0, 1, 0), (5, 7, 11), 3),
    ]
    for e, a, p, ell in cases:
        check(e, a, p, ell)
    print(f"valuation_cases={len(cases)}")
    print("cube_free_valuation_tournament=PASS")


if __name__ == "__main__":
    run()
