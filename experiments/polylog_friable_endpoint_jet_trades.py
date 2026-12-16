#!/usr/bin/env python3
"""Small exact endpoint-jet trade checks; no external packages."""

from fractions import Fraction as Q
from itertools import product
from math import comb, gcd

from polylog_friable_private_quotient_collisions import (
    at, curve, prime_powers, product_key, rank,
)


def make_blocks():
    bank = []
    for k in range(1, 49):
        for y in range(1, 18):
            x = y + 2 * k
            if gcd(x, y) == 1 and max(prime_powers(x * y)) <= 11:
                bank.append((x, y, k))
                break
    blocks = [
        ((1, 8, 15, 21, 22), (0, 5, 19, 25, 32), (0, 5, 22, 25, 29),
         (0, 6, 14, 28, 31), (0, 6, 15, 28, 29)),
        ((2, 12, 14, 15, 17), (0, 5, 23, 25, 27), (0, 6, 17, 25, 29),
         (0, 6, 21, 23, 25), (0, 7, 14, 23, 32)),
        ((0, 7, 14, 27, 30), (0, 7, 17, 19, 32), (0, 7, 17, 22, 29),
         (0, 8, 14, 25, 32), (1, 2, 22, 28, 31)),
        ((0, 7, 17, 23, 27), (0, 7, 21, 22, 23), (0, 8, 15, 27, 28),
         (0, 8, 17, 25, 27), (1, 2, 23, 25, 32)),
    ]
    assert len({ids for block in blocks for ids in block}) == 20
    out = []
    for block in blocks:
        rows = []
        for ids in block:
            books = [bank[i] for i in ids]
            assert product_key(books) == (16372125, 35)
            rows.append(curve(books))
        assert rank(rows) == 5
        out.append(rows)
    return out


def jet(f, center, j):
    return sum(comb(i, j) * c * center**(i-j) for i, c in enumerate(f) if i >= j)


def divide(f, center):
    """Divide exactly by t-center."""
    assert len(f) >= 2
    reduced = [f[-1]]
    for v in reversed(f[1:-1]):
        reduced.append(v + center * reduced[-1])
    assert f[0] + center * reduced[-1] == 0
    return tuple(reversed(reduced))


def check_sums():
    blocks = make_blocks()
    zero = (0,) * 6
    sums = set()
    for selection in product(*[[zero] + block for block in blocks]):
        f = tuple(map(sum, zip(*selection)))
        m = sum(g != zero for g in selection)
        assert at(f, 0) == 35 * m and at(f, 2) == 16372125 * m
        sums.add((m, f))
    assert len({f for m, f in sums}) >= comb(4 + 5, 5)
    checks = 0
    for order in ((0, 2, 0, 2), (2, 2, 0, 0), (0, 0, 2, 2)):
        powers = {0: 0, 2: 0}
        active = [((m,), f) for m, f in sums]
        for j, center in enumerate(order):
            seen = {}
            new = []
            for key, f in active:
                anchor = seen.setdefault(key, f)
                diff = tuple(a - b for a, b in zip(f, anchor))
                residual = diff
                for step in order[:j]:
                    residual = divide(residual, step)
                correction = (center - (2 - center)) ** powers[2 - center]
                assert jet(diff, center, powers[center]) == correction * at(residual, center)
                new.append((key + (jet(f, center, powers[center]),), f))
                checks += 1
            powers[center] += 1
            active = new
        first = {}
        differences = set()
        for key, f in active:
            base = first.setdefault(key, f)
            if base != f:
                diff = tuple(a - b for a, b in zip(f, base))
                residual = diff
                for center in order:
                    residual = divide(residual, center)
                assert any(residual) and len(residual) == 2
                differences.add(diff)
        w = rank(differences)
        assert w > 0
        assert len(first) >= comb(4 + 5 - w, 5 - w)
    return len(sums), checks, w


def ledger():
    def cost(nu, b, tau, xi):
        return (1 + b) * tau - nu * tau**2 / 2 + (1 - nu + b) * xi + nu * xi**2 / 2
    b = Q(".245")
    assert cost(Q(".75"), b, Q(".20"), 0) == Q(".234") < b
    b = Q(".08")
    assert cost(1, b, Q(".075"), Q(0)) == Q(".0781875") < b
    assert cost(1, b, Q(".05"), Q(".16")) == Q(".07835") < b


if __name__ == "__main__":
    sums, tests, w = check_sums()
    ledger()
    print(f"PASS: {sums} block sums, {tests} sequential jet checks, double-endpoint difference rank {w}, three exponent ledgers")
