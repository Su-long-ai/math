#!/usr/bin/env python3
"""Exact finite ledgers for the signed quadratic transform, not an energy proof."""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import product
from math import isqrt


def divisors(n):
    assert n > 0
    for j in range(1, isqrt(n) + 1):
        if n % j == 0:
            yield j
            if j * j != n:
                yield n // j


def signed_factors(n):
    for d in divisors(abs(n)):
        yield d
        yield -d


def smooth(n):
    n = abs(n)
    if not n:
        return False
    for p in (2, 3, 5):
        while n % p == 0:
            n //= p
    return n == 1


def decode(a, b):
    """All possible integer preimages of a nonzero two-angle frequency."""
    assert b
    for s in signed_factors(b):
        delta = b // s
        if a % delta:
            continue
        total = a // delta
        h = delta + s
        if (total + h) % 2:
            continue
        yield (total + h) // 2, (total - h) // 2, s


def decode_one(n):
    for s in signed_factors(n):
        for delta in signed_factors(n // s):
            total = n // (s * delta)
            h = delta + s
            if (total + h) % 2 == 0:
                yield (total + h) // 2, (total - h) // 2, s


def frequency(x, y, s):
    delta = x - y - s
    return delta * (x + y), delta * s


def ledger(terms, weight, scalar=False):
    freq = defaultdict(list)
    for x, y, s in terms:
        assert s and (not scalar or x + y)
        a, b = frequency(x, y, s)
        index = (a * s,) if scalar else (a, b)
        assert (all(j == 0 for j in index)) == (x - y == s)
        freq[index].append(((x, y, s), weight(x, y, s)))
    zero = sum(v for _, v in freq.pop((0,) if scalar else (0, 0), []))
    total, sq, max_fibre = 0, 0, 0
    for idx, cells in freq.items():
        recovered = set(decode_one(*idx) if scalar else decode(*idx))
        assert {book for book, _ in cells} <= recovered
        assert len(cells) == len({book for book, _ in cells})
        max_fibre = max(max_fibre, len(cells))
        total += sum(v for _, v in cells)**2
        sq += sum(v*v for _, v in cells)
    assert total <= max_fibre * sq
    return zero, total, sq, max_fibre, len(freq)


def check_chirps(stock):
    checks = 0
    for x, y, s in product(stock, stock, (-13, -4, -1, 1, 4, 13)):
        for u, v, theta in ((2, -5, 3), (7, 11, -2), (-1, 0, 0)):
            a, b = frequency(x, y, s)
            left = u*a + v*b + (x-y-s)*theta
            right = (u*x*x + ((v-u)*s+theta)*x
                     -u*y*y - ((v+u)*s+theta)*y -v*s*s - theta*s)
            assert left == right
            checks += 1
            # Constant coefficients of the cyclic and real kernels.
            delta = x-y-s
            for m in (3, 6, 11):
                hist = Counter((j*delta) % m for j in range(m))
                assert (hist == {0: m}) == (delta % m == 0)
                assert len(set(hist.values())) == 1
            for height in (2, 7):
                assert sum(int(delta+j == 0) for j in range(-height, height+1)) == (
                    abs(delta) <= height)
    return checks


def check_energy(stock):
    r = Counter(x-y for x, y in product(stock, repeat=2))
    energy = sum(n*n for n in r.values())
    sums = Counter(x+y for x, y in product(stock, repeat=2))
    assert energy == sum(n*n for n in sums.values())
    result = ledger(product(stock, stock, sorted(set(r)-{0})), lambda x, y, s: r[s])
    assert result[0] == energy - len(stock)**2
    assert result[2] <= len(stock)**2 * energy
    return energy, result


def check_moduli(stock):
    scores = [k for k in range(-24, 25) if k]
    # Positive integral test weights, no rounded real powers.
    b = {s: sum(d for d in divisors(abs(s)) if smooth(d)) for s in scores}
    true = sum(b.get(x-y, 0) for x, y in product(stock, repeat=2))
    moduli = (4, 5, 6, 7, 8, 9)
    words = list(product(stock, stock, scores))
    inventory = sum(b[s]**2 for x, y, s in words if x-y != s)
    count = Counter({d: sum(d % m == 0 for m in moduli)
                     for d in {x-y-s for x, y, s in words}})
    assert count[0] == len(moduli)
    cap = max(k for d, k in count.items() if d)
    avg = ledger(words, lambda x, y, s: b[s]*F(count[x-y-s], len(moduli)))
    assert avg[0] == true
    assert avg[2] <= F(cap, len(moduli))**2 * inventory
    separate = [ledger(words, lambda x, y, s: b[s]*int((x-y-s) % m == 0))
                for m in moduli]
    assert all(r[0] == true for r in separate)
    assert sum(r[2] for r in separate) <= cap * inventory
    window = ledger(words, lambda x, y, s: b[s]*int(abs(x-y-s) <= 4))
    assert window[0] == true
    assert window[2] <= sum(b[s]**2 for x, y, s in words if abs(x-y-s) <= 4)
    return true, cap, avg[4], window[2]


def check_ordinary(stock):
    rows = Counter()
    for q in (7, 11, 13, 17):
        for x, y in product(stock, repeat=2):
            if (x-y) % q:
                continue
            assert x+y != 0
            for d, j, sign in product((1, 2, 3, 4, 5, 8), (1, 2, 4), (1, -1)):
                s = sign*q*d*j
                assert (x-y-s) % q == 0
                rows[x, y, s] += 1
    get = lambda x, y, s: rows[x, y, s]
    pair = ledger(rows, get)
    scalar = ledger(rows, get, True)
    assert pair[0] == scalar[0] == sum(n for (x, y, s), n in rows.items() if x-y == s)
    assert pair[2] == scalar[2]
    return len(rows), pair[0], pair[3], scalar[3]


def check_exponents():
    gamma = F('.334')
    beta_prime = F('.7496')
    one = F(1)
    assert F(1, 2)+gamma-F('.09') == F('.744') < beta_prime
    assert gamma+F(1, 3)+F('.48')/6 < beta_prime
    largest = F(0)
    # The changes of affine pieces plus a fine grid.
    nus = [F(i, 10000) for i in range(6200, 7541)]
    nus += [F('.2506')/(F(2, 3)-gamma), F(2, 3)]
    for nu in nus:
        g = max(0, F('.2506')+(gamma-F(2, 3))*nu)
        a = nu/3+g+F('.001')
        target = beta_prime-gamma*nu
        rms = (a+max(F(2, 3), F(1, 3)+one-nu))/2
        assert rms < F('.483') < F('.497764') <= target
        largest = max(largest, rms)
    return len(nus), largest


if __name__ == "__main__":
    roots = [n for n in range(-12, 13) if smooth(n)]
    print("separated chirp identities:", check_chirps(roots))
    print("unrestricted energy and true/error/weight/fibre inventory:", check_energy(roots))
    print("weighted truth, modulus cap, frequency count, window weight:", check_moduli(roots))
    print("ordinary triples, true matches, pair and scalar fibres:", check_ordinary(roots))
    print("exponent fixtures and maximum:", check_exponents())
