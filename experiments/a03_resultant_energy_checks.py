#!/usr/bin/env python3
"""Exact finite checks for A03 resultant-energy identities.

No asymptotic claim is tested here. The script verifies:
  * 36 a^2 R = X^2 + C_t(h);
  * the row-pair difference factorization;
  * the nonresonant divisor-fibre envelope on small exact data;
  * equality of weighted multiplicative and quotient energies.
"""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import permutations


def tau(n: int) -> int:
    n = abs(n)
    if n == 0:
        raise ValueError("tau(0)")
    ans = 1
    p = 2
    while p * p <= n:
        if n % p:
            p += 1
            continue
        e = 0
        while n % p == 0:
            n //= p
            e += 1
        ans *= e + 1
        p += 1
    if n > 1:
        ans *= 2
    return ans


def record(a, b, c, x, y, z, w):
    t = a * (x**3 - y**3 - z**3 + w**3)
    t += b * (x**2 - y**2 - z**2 + w**2)
    t += c * (x - y - z + w)
    h = x - y - z + w
    q = x**2 - y**2 - z**2 + w**2
    R = (x - y) * (x - z) * (w - y) * (w - z)
    X = 3 * a * q + 2 * b * h
    C = 3 * a * a * h**4 + (12 * a * c - 4 * b * b) * h**2 - 12 * a * t * h
    assert 36 * a * a * R == X * X + C
    return (t, h, q, R, X, C)


def energy_checks(weights):
    prod = Counter()
    quot = Counter()
    items = list(weights.items())
    for r, wr in items:
        for s, ws in items:
            prod[r * s] += wr * ws
            quot[Fraction(r, s)] += wr * ws

    e_prod = sum(v * v for v in prod.values())
    e_quot = sum(v * v for v in quot.values())
    assert e_prod == e_quot

    D = max(weights.values(), default=0)
    for N, coeff in prod.items():
        assert coeff <= 2 * tau(N) * D * D


def run_fixture(coeffs, A):
    a, b, c = coeffs
    assert a != 0

    by_t = defaultdict(list)
    cell_mult = Counter()

    for x, y, z, w in permutations(A, 4):
        rec = record(a, b, c, x, y, z, w)
        t, h, q, R, X, C = rec
        if R == 0:
            continue
        by_t[t].append(rec)
        cell_mult[(t, h, q)] += 1

    D = max(cell_mult.values(), default=1)

    for t, recs in by_t.items():
        weights = Counter(r[3] for r in recs)
        energy_checks(weights)

    fibres = Counter()
    fibre_N = {}
    for t, recs in by_t.items():
        for r1 in recs:
            _, h1, q1, R1, X1, C1 = r1
            for r2 in recs:
                _, h2, q2, R2, X2, C2 = r2
                delta = R1 - R2
                N = 36 * a * a * delta - C1 + C2
                assert N == (X1 - X2) * (X1 + X2)
                if N == 0:
                    assert X1 == X2 or X1 == -X2
                    continue
                key = (t, h1, h2, delta)
                fibres[key] += 1
                fibre_N[key] = N

    for key, count in fibres.items():
        N = fibre_N[key]
        assert count <= 2 * tau(N) * D * D

    return {
        "coeffs": coeffs,
        "A_size": len(A),
        "records": sum(len(v) for v in by_t.values()),
        "levels": len(by_t),
        "max_cell_mult": D,
        "nonresonant_fibres": len(fibres),
    }


def main():
    fixtures = [
        ((1, 0, 0), range(1, 7)),
        ((2, -3, 5), range(1, 7)),
        ((-1, 4, 2), range(1, 7)),
    ]
    for coeffs, A in fixtures:
        print(run_fixture(coeffs, list(A)))
    print("A03 resultant-energy exact checks: PASS")


if __name__ == "__main__":
    main()
