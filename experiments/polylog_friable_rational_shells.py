"""Reduced arc packing, Ramanujan ledgers and prime-power diagonal splits."""

from cmath import exp, pi
from collections import defaultdict
from fractions import Fraction as F
from itertools import product
from math import gcd, lcm, prod
from functools import lru_cache


@lru_cache(None)
def divisors(n):
    return [d for d in range(1, n + 1) if n % d == 0]


@lru_cache(None)
def mobius(n):
    return int(n == 1) - sum(mobius(d) for d in divisors(n) if d < n)


def arc_checks():
    arcs = ramanujan = 0
    for R in (1, 2, 4, 8, 16, 32):
        X = 64 * R**2
        points = [(F(a, q), q) for q in range(1, R + 1)
                  for a in range(q) if gcd(a, q) == 1]
        ordered = sorted(points) + [(F(1), 1)]
        for (a, q), (b, r) in zip(ordered, ordered[1:]):
            assert b - a > F(2 * R, X) * (F(1, q) + F(1, r))
            arcs += 1
        for j in range(1, 101):
            cost = F(0)
            for q in range(1, R + 1):
                c = sum(d * mobius(q // d) for d in divisors(gcd(q, j)))
                physical = sum(exp(2j * pi * a * j / q) for a in range(q)
                               if gcd(a, q) == 1)
                assert abs(c - physical) < 1e-9
                cost += F(abs(c), q)
                ramanujan += 1
            assert cost <= len(divisors(j)) * sum(F(1, q) for q in range(1, R + 1))
    return arcs, ramanujan


def diagonal():
    word_count = split_count = singular = tests = 0
    for X, roots in ((12, [1, 2, 3, 4, 6, 8, 9, 12]), (18, [1, 2, 3, 4, 6, 8, 9, 12, 16, 18])):
        for D in (1, 4, 5, 7, 9, 11, 12, 16, 20, 25, 27, 32, 35, 49, 77, 100, 121, 125):
            units = [a for a in roots if gcd(a, D) == 1]
            pairs = defaultdict(list)
            for u, v in product(units, repeat=2):
                pairs[u + v, u * v % D].append((u, v))
            for s in (2, 3):
                total = 0
                for first in product(units, repeat=s - 1):
                    for second in product(units, repeat=s - 2):
                        m = sum(first) - sum(second)
                        b = prod(first) * pow(prod(second), -1, D) % D
                        discs = defaultdict(set)
                        for z in units:
                            M = z + m
                            last = pairs[M, b * z % D]
                            if not last:
                                continue
                            u0, v0 = last[0]
                            total += len(last)
                            for u, v in last:
                                if s == 2:
                                    a = first[0]
                                    assert a * z - u * v == (a - u) * (z - u)
                                    if a != u and z != u:
                                        d = gcd(a - u, D)
                                        assert (z - u) % (D // d) == 0
                                        assert max(d, D // d) <= X
                                possibilities = 0
                                for d in divisors(D):
                                    e = D // d
                                    if (u - u0) % d or (u - v0) % e:
                                        continue
                                    g = gcd(d, e)
                                    assert (u0 - v0) % g == 0
                                    assert (M * M - 4 * b * z) % (g * g) == 0
                                    assert lcm(d, e) == D // g
                                    discs[g].add(z)
                                    split_count += 1
                                    singular += int(g > 1)
                                    possibilities += 1
                                assert possibilities
                        for g, values in discs.items():
                            z0 = min(values)
                            for z in values:
                                a = gcd(z - z0, g * g)
                                e = g * g // a
                                assert (z + z0 + 2 * m - 4 * b) % e == 0
                                assert max(a, e) >= g
                direct = defaultdict(int)
                for xs in product(units, repeat=s):
                    direct[sum(xs), prod(xs) % D] += 1
                assert total == sum(v * v for v in direct.values())
                word_count += total
                tests += 1
    assert singular
    return tests, word_count, split_count, singular


def denominator_checks():
    denominator = ledger = 0
    for q in range(1, 36):
        for m in range(1, 36):
            for b in range(1, m + 1):
                if gcd(b, m) != 1:
                    continue
                new = (F(1, q) + F(b, m)).denominator
                assert new * gcd(q, m) ** 2 >= q * m
                denominator += 1
    for beta in (F(741, 1000), F(749, 1000), F(3, 4)):
        for d in map(lambda i: F(i, 300), range(101)):
            for s in map(lambda i: F(i, 300), range(26)):
                if d < (beta - F(1, 3)) / 2 + s or d + s > F(1, 3):
                    continue
                a = 3 * d - s - (beta - F(1, 3))
                assert 6 * (d + s) - a - 1 >= F(5, 2) * beta - F(11, 6) > 0
                ledger += 1
    return denominator, ledger


if __name__ == "__main__":
    print("PASS: reduced gaps and Ramanujan sums", arc_checks())
    print("PASS: inventories, words, splits, singular splits", diagonal())
    print("PASS: reduced denominator and exponent tests", denominator_checks())
