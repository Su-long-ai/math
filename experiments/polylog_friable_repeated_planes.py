#!/usr/bin/env python3
"""Finite true-cofactor, Smith projection, and sixth-minor regressions."""
from itertools import combinations, product
from math import gcd, log
from random import Random

PAIRS = tuple(combinations(range(4), 2))


def minors(u, v):
    return tuple(u[i] * v[j] - u[j] * v[i] for i, j in PAIRS)


def smooth(n, y):
    if n < 1:
        return False
    for p in range(2, y + 1):
        while n % p == 0:
            n //= p
    return n == 1


def exercise(u, v, check_projection):
    a = minors(u, v)
    L = max(map(abs, a))
    if not L:
        return 0, 0, 0
    h = max(range(6), key=lambda m: abs(a[m]))
    i, j = PAIRS[h]
    k, ell = (p for p in range(4) if p not in (i, j))
    d = gcd(*a)
    B = L // d
    assert d > 0 and 1 <= B <= L
    gp = gcd(d, u[i], u[j])
    P = d // gp
    rk, rl = v[k] % P, v[ell] % P
    c0 = u[k] * rl - u[ell] * rk
    assert c0 % P == 0 and gcd(gp, u[k], u[ell]) == 1
    strict = 0
    for dk, dl in product(range(-2, 3), repeat=2):
        w = list(v)
        w[k] += dk * P
        w[ell] += dl * P
        mm = minors(u, w)
        assert all(m % d == 0 for p, m in zip(PAIRS, mm)
                   if p != (k, ell))
        zk, zl = (w[k] - rk) // P, (w[ell] - rl) // P
        cross = (u[k] * zl - u[ell] * zk + c0 // P) % gp == 0
        assert cross == all(m % d == 0 for m in mm)
        strict += not cross
    if check_projection and L <= 70:
        hits = 0
        for qk, ql in product(range(L), repeat=2):
            su = u[k] * qk + u[ell] * ql
            sv = v[k] * qk + v[ell] * ql
            qi_num = -su * v[j] + u[j] * sv
            qj_num = -u[i] * sv + su * v[i]
            hits += qi_num % L == qj_num % L == 0
        assert hits * B == L * L, (u, v, hits, B, L)
        return 1, strict, 1
    return 1, strict, 0


def true_fibre(q):
    T = 7 * max(q)
    y = int(log(T) ** 1.5)
    if gcd(*q) != 1 or len(set(q)) != 4 or not all(smooth(v, y) for v in q):
        return ()
    words = []
    for u in product(range(4, 8), repeat=4):
        if gcd(*u) != 1:
            continue
        x = tuple(qi * ui for qi, ui in zip(q, u))
        if min(x) * 2 <= T or x[0] + x[1] != x[2] + x[3]:
            continue
        assert all(smooth(v, y) for v in x)
        if gcd(*x) == 1 and len(set(x)) == 4:
            words.append(u)
    return words


def main():
    rng = Random(20151215)
    count = strict = projections = 0
    known = ((4, 8, 5, 5), (8, 4, 5, 5))
    for i in range(401):
        if i == 0:
            u, v = known
        else:
            bank = [4, 5, 6, 7, 8, 9, 10, 12, 14, 15, 16]
            u = tuple(rng.choice(bank) for _ in range(4))
            v = tuple(rng.choice(bank) for _ in range(4))
            if gcd(*u) != 1 or gcd(*v) != 1:
                continue
            assert all(smooth(n, 7) for n in u + v)
        a, b, c = exercise(u, v, True)
        count += a
        strict += b
        projections += c
    assert count > 120 and strict > 0 and projections > 30
    repeated, singleton = None, None
    for m in range(3000, 7000):
        for step in range(1, 19):
            q = (m, m + 3 * step, m + step, m + 2 * step)
            us = true_fibre(q)
            if (5, 6, 4, 7) in us and (6, 5, 7, 4) in us:
                assert min(q) > 6 * 7 ** 3
                exercise(us[0], us[-1], True)
                repeated = (q, len(us))
                break
        if repeated:
            break
    for _ in range(160000):
        m = rng.randrange(3000, 15000)
        a, b, c = (rng.randrange(m // 11) for _ in range(3))
        num = 4 * a + 7 * b - 5 * c
        if num % 6 or not 0 <= num // 6 < m // 11:
            continue
        q = (m + a, m + b, m + c, m + num // 6)
        us = true_fibre(q)
        if len(us) == 1:
            singleton = (q, len(us))
            break
    assert repeated and singleton, (repeated, singleton)
    print(f"sixth_minor: {count} true independent pairs; "
          f"{strict} strict six-minus-five decisions; "
          f"{projections} exact projected lattice indices")
    print(f"genuine finite primitive fibres: repeated={repeated}, "
          f"singleton={singleton}; literal cofactor stock [4,7]")


if __name__ == "__main__":
    main()
