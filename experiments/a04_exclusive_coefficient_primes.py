#!/usr/bin/env python3
"""Exact local regression for the A04 coefficient-prime dichotomy."""


def vp(n, ell):
    n = abs(n)
    if n == 0:
        return 10**9
    out = 0
    while n % ell == 0:
        n //= ell
        out += 1
    return out


def check(ell, e, a, units):
    assert len(e) == len(a) == len(units) == 3
    assert all(0 <= x <= 2 for x in e)
    assert all(u % ell for u in units)

    X = [ell ** (e[i] + 3 * a[i]) * units[i] for i in range(3)]
    D = {(0, 1): X[0] - X[1],
         (0, 2): X[0] - X[2],
         (1, 2): X[1] - X[2]}

    shared = [i for i in range(3) if e[i] > 0]
    if len(shared) >= 2:
        for i in shared:
            for j in shared:
                if i < j:
                    assert vp(D[(i, j)], ell) >= 1

    if len(shared) == 1:
        i = shared[0]
        j, k = [x for x in range(3) if x != i]
        dij = D[tuple(sorted((i, j)))]
        dik = D[tuple(sorted((i, k)))]
        if dij % ell and dik % ell:
            assert a[j] == 0 and a[k] == 0


def run():
    cases = 0
    for ell in (2, 3, 5, 7):
        units = [u for u in range(1, ell) if u % ell]
        for e0 in range(3):
            for e1 in range(3):
                for e2 in range(3):
                    e = (e0, e1, e2)
                    for a0 in range(3):
                        for a1 in range(3):
                            for a2 in range(3):
                                a = (a0, a1, a2)
                                for u0 in units:
                                    for u1 in units:
                                        for u2 in units:
                                            check(ell, e, a, (u0, u1, u2))
                                            cases += 1
    print(f"valuation_configurations={cases}")
    print("exclusive_coefficient_prime_dichotomy=PASS")


if __name__ == "__main__":
    run()
