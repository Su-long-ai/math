#!/usr/bin/env python3
"""Exact affine-margin and finite genuine-divisor replay.

This does not test the assumed strict-energy upper bound. It checks its use
in the exponent arithmetic and checks the elementary recovery and extension
ledgers on small genuine integer stocks.
"""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations, product
from math import gcd

BETA, BETA_PRIME, GAMMA = F(".7498"), F(".7496"), F(".334")
NU_MIN, NU_MAX = F(".62"), F(".76")
ZETA_MAX = F(".003")


def gap(nu):
    return 1 - 2 * BETA_PRIME + BETA + (GAMMA - F(2, 3)) * nu


def bound(a, omega, delta, zeta, t, c):
    r = omega + delta + zeta
    theta = (a - r + t) / 3 - 2 * c
    b = (BETA * r - omega - (GAMMA + F(1, 3)) * delta) / 2
    b += (BETA + 1) * t / 2
    assert t > 3 * c and r + t < a
    return r, b, theta - max(t, b)


def margin(s, nu):
    return min(s, s - gap(nu))


def check_parameters():
    # After verifying which affine term is max(t,B), both s and s-g are
    # affine: on each parameter polytope the two minima occur at vertices.
    mins = []
    native = []
    for nu, zeta in product((NU_MIN, NU_MAX), (0, ZETA_MAX)):
        r, b, s = bound(1, 0, nu, zeta, F(".037"), F(".011"))
        assert r >= F(1, 2) and b > F(".037")
        native.append(margin(s, nu))
    assert min(native) > F(".0035")
    mins.append(min(native))

    ordinary, joint = [], []
    for nu, zeta in product((NU_MIN, NU_MAX), (0, ZETA_MAX)):
        for omega in (F(".24"), 1 - nu):
            r, b, s = bound(F(".54"), omega, 0, zeta, F(".005"), F(".001"))
            assert b < F(".005")
            ordinary.append(margin(s, nu))
            # Checking the entire polytope is stronger than restricting
            # this margin check to r>=.27, where the average lemma is used.
            delta = F(".43") - omega
            assert 0 < delta < nu
            r, b, s = bound(F(".60"), omega, delta, zeta, F(".007"), F(".002"))
            assert r > F(".30") and b < F(".007")
            joint.append(margin(s, nu))
    assert min(ordinary) > F(".0026")
    assert min(joint) > F(".0026")
    mins.extend((min(ordinary), min(joint)))
    return mins


PRIMES = (2, 3, 5, 7, 11, 13)
Y = PRIMES[-1]


def smooths(limit):
    values = {1}
    for p in PRIMES:
        new = set()
        for v in values:
            while v <= limit:
                new.add(v)
                v *= p
        values = new
    return sorted(values)


def greedy_mark(n, lo):
    l = 1
    for p in PRIMES:
        while n % p == 0:
            n //= p
            l *= p
            if l >= lo:
                assert lo <= l <= Y * lo
                return l
    raise AssertionError("root too small or not smooth")


def check_recovery_and_gcd():
    v_height, w, mark_lo = 12000, 2, 15
    interval_hi = v_height + v_height // w
    stocks = [n for n in smooths(interval_hi) if n >= v_height]
    counts = []
    for q, d0 in ((1, 11), (17, 1), (17, 7)):
        m = q * d0
        assert gcd(q, d0) == 1
        source = defaultdict(list)
        for n in stocks:
            if gcd(n, m) == 1:
                l = greedy_mark(n, mark_lo)
                source[n % m, l].append(n // l)

        ledger = Counter()
        witness_count = 0
        for (address, l), roots in source.items():
            assert l % m == address * pow(roots[0], -1, m) % m
            for u, up in combinations(roots, 2):
                assert u != up and (u - up) % m == 0
                g = gcd(u, up)
                assert gcd(g, m) == 1
                assert ((u - up) // m) % g == 0
                score = (u - up) // g
                assert score % m == 0 and score % d0 == 0
                assert gcd(d0, u // g) == gcd(d0, up // g) == 1
                assert gcd(u // g, up // g) == 1
                ledger[address, u, up] += 1
                witness_count += 1

        for (address, u, up), multiplicity in ledger.items():
            recovered = [
                l
                for l in range(mark_lo, Y * mark_lo + 1)
                if (l * u) % m == address
                and v_height <= l * u <= interval_hi
                and v_height <= l * up <= interval_hi
            ]
            assert multiplicity <= len(recovered)
            assert len(recovered) <= 1 + F(Y * mark_lo, w * m)
        assert witness_count > 0
        counts.append(witness_count)
    return counts


def check_actual_scope_extension():
    bad = ((1, 11), (17, 1), (17, 7), (19, 5), (23, 13))
    labels = [d for d in smooths(400) if d >= 50]
    scopes = set()
    allocation_count = 0
    for q, d0 in bad:
        complements = [d // d0 for d in labels if d % d0 == 0]
        for comp, j in product(complements, range(1, 81 // q + 1)):
            d, k = d0 * comp, q * j
            assert gcd(q, d) == 1
            scopes.add((d, d * k))
            allocation_count += 1
    assert 0 < len(scopes) <= allocation_count
    return len(scopes), allocation_count



def check_primitive_ratios():
    lo, hi, mark_lo = 500, 4000, 2
    stock = [n for n in smooths(hi) if n >= lo]
    totals = []
    for q, d0 in ((1, 1001), (1009, 1), (101, 11)):
        m = q * d0
        assert gcd(q, d0) == 1 and (Y * mark_lo) ** 2 < m
        units = [n for n in stock if gcd(n, m) == 1]
        inverse = {n: pow(n, -1, m) for n in units}
        marks = {n: greedy_mark(n, mark_lo) for n in units}
        source = defaultdict(list)
        for x, y in product(units, repeat=2):
            if gcd(x, y) != 1:
                continue
            l1, l2 = marks[x], marks[y]
            source[x * inverse[y] % m, l1, l2].append((x // l1, y // l2))

        count = 0
        seen = defaultdict(set)
        for (address, l1, l2), books in source.items():
            assert gcd(l1, l2) == 1
            for (u1, v1), (u2, v2) in combinations(books, 2):
                left, right = u1 * v2, u2 * v1
                assert left != right and (left - right) % m == 0
                g = gcd(left, right)
                assert gcd(g, m) == 1 and ((left - right) // m) % g == 0
                assert ((left - right) // g) % d0 == 0
                assert gcd(d0, left // g) == gcd(d0, right // g) == 1
                seen[address, u1, v1, u2, v2].add((l1, l2))
                count += 1
        assert count > 0
        for (address, u1, v1, _, _), mark_pairs in seen.items():
            assert len(mark_pairs) == 1
            target = address * v1 * pow(u1, -1, m) % m
            recovered = [
                (l1, l2)
                for l1, l2 in product(range(mark_lo, Y * mark_lo + 1), repeat=2)
                if gcd(l1, l2) == gcd(l1 * l2, m) == 1
                and (l1 - target * l2) % m == 0
            ]
            assert len(recovered) == 1 and mark_pairs == set(recovered)
        totals.append(count)
    return totals


if __name__ == "__main__":
    margins = check_parameters()
    print("exact native, ordinary, joint exponent margins:", *margins)
    print("same-mark genuine pair counts:", *check_recovery_and_gcd())
    print("actual scopes and allocation count:", *check_actual_scope_extension())
    print("primitive crossed-product counts:", *check_primitive_ratios())
