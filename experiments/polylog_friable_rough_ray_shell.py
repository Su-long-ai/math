#!/usr/bin/env python3
"""Exact finite checks for the rough-ray shell.  No asymptotic claim."""
from collections import Counter, defaultdict
from fractions import Fraction
from functools import lru_cache
from math import gcd
from itertools import product


def primes(y):
    return [p for p in range(2, y + 1)
            if all(p % j for j in range(2, int(p**0.5) + 1))]


def smooth_part(n, bank):
    smooth = 1
    for p in bank:
        while n % p == 0:
            smooth *= p
            n //= p
    return smooth


def prefix_below(n, cap, bank):
    assert cap >= 1
    z = 1
    for p in bank:
        while n % p == 0:
            if z * p > cap:
                assert z * max(bank) > cap
                return z
            n //= p
            z *= p
    assert n == 1
    return z


def floor_dyad(k):
    assert k > 0
    return 1 << (k.bit_length() - 1)


@lru_cache(None)
def lattice(a0, alpha1, alpha2, U):
    """All short points, including negative and zero coordinates."""
    assert gcd(alpha1, a0) == gcd(alpha2, a0) == 1
    c = (alpha1 * pow(alpha2, -1, a0)) % a0
    points = [(u, (c * u + U) % a0 - U + j * a0)
              for u in range(-U, U + 1) for j in range(1 + 2 * U // a0)
              if (c * u + U) % a0 + j * a0 <= 2 * U]
    assert all(abs(u) <= U and abs(v) <= U and
               (alpha1 * u - alpha2 * v) % a0 == 0
               for u, v in points)
    seed = next((p for p in points if p != (0, 0)), None)
    if seed is None:
        return points, 0
    u, v = seed
    rank = 1
    for x, z in points:
        det = u * z - v * x
        assert det % a0 == 0
        if det != 0:
            rank = 2
    if rank == 2:
        assert a0 <= 2 * U * U
        assert len(points) * a0 <= 25 * U * U
    return points, rank


def fixture(y, A, D, U):
    bank = primes(y)
    Dlist = [d for d in range(D, y * D + 1) if smooth_part(d, bank) == d]
    Alist = [a for a in range(A, y * A + 1) if smooth_part(a, bank) == a]
    ks = [k for k in range(1, U + 1) if smooth_part(k, bank) == 1]
    words = list(product(Dlist, ks))
    rows = defaultdict(list)
    anchor = {}
    for (d1, k1), (d2, k2) in product(words, repeat=2):
        gap = d1 * k1 - d2 * k2
        if gap == 0:
            continue
        if gap not in anchor:
            anchor[gap] = next((a for a in Alist if gap % a == 0), None)
        a = anchor[gap]
        if a is not None:
            rows[gap].append((a, d1, d2, k1, k2))
    split = defaultdict(Counter)
    prefix_completion = {}
    rays = {}
    steps = defaultdict(list)
    for gap, entries in rows.items():
        for a, d1, d2, k1, k2 in entries:
            g = gcd(a, gcd(d1, d2))
            a0, alpha1, alpha2 = a // g, d1 // g, d2 // g
            points, rank = lattice(a0, alpha1, alpha2, U)
            assert (k1, k2) in points
            G = floor_dyad(g)
            if rank == 2:
                b = gcd(alpha1, alpha2)
                assert gap % (g * b) == 0
                assert gcd(b, a0) == 1
                steps[gap, d1, d2, g, b].append((k1, k2))
                split['rank2', G, floor_dyad(b)][gap] += 1
                continue
            assert rank == 1
            t = gcd(k1, k2)
            b1, b2 = k1 // t, k2 // t
            assert smooth_part(t * b1 * b2, bank) == 1
            assert gcd(b1, b2) == 1
            assert gcd(b1 * b2, a0) == 1
            assert (alpha1 * b1 - alpha2 * b2) % a0 == 0
            key = (a, d1, d2)
            assert rays.setdefault(key, (b1, b2)) == (b1, b2)
            assert gap % (g * t) == 0
            assert gap // (g * t) == alpha1 * b1 - alpha2 * b2
            R = floor_dyad(max(b1, b2))
            if 16 * G * R * R <= A:
                z = prefix_below(alpha2, a0 // (8 * R * R), bank)
                c = alpha2 // z
                assert smooth_part(z, bank) == z
                assert z * max(b1, b2)**2 < a0
                assert gcd(c, a0) == 1
                j = (a, g, d1, R, c)
                assert prefix_completion.setdefault(j, (z, b1, b2)) == (
                    z, b1, b2)
                split['small ray', R][gap] += 1
            else:
                split['large ray', G, R][gap] += 1
    assert rows
    assert any(b > 1 for gap, d1, d2, g, b in steps)
    for (gap, d1, d2, g, b), solutions in steps.items():
        s1, s2 = d2 // (g*b), d1 // (g*b)
        assert gcd(s1, s2) == 1
        assert len(solutions) <= 1 + (U - 1) // max(s1, s2)
        k0, l0 = solutions[0]
        for k, l in solutions:
            assert (k-k0) % s1 == (l-l0) % s2 == 0
            assert (k-k0) // s1 == (l-l0) // s2
    for gap in rows:
        assert sum(group[gap] for group in split.values()) == len(rows[gap])
    counts = Counter()
    for kind, vals in split.items():
        counts[kind[0]] += sum(vals.values())
    return counts, sum(len(v)**2 for v in rows.values())


def test_smooth_rough_step():
    # This fixture tests the injectivity implication for distinct
    # smooth prefixes and rough primitive fractions independently
    # of whether a particular score stock realizes the fiber.
    y, modulus, R = 5, 625, 8
    bank = primes(y)
    bs = [b for b in range(1, 2 * R) if smooth_part(b, bank) == 1]
    zs = [z for z in range(1, modulus // (4 * R * R) + 1)
          if smooth_part(z, bank) == z]
    fibers = {}
    for z, b1, b2 in product(zs, bs, bs):
        if gcd(b1, b2) != 1:
            continue
        value = z * b2 * pow(b1, -1, modulus) % modulus
        assert fibers.setdefault(value, (z, b1, b2)) == (z, b1, b2)
    assert len(fibers) > 2


def whole_stock(y, T, A, D):
    """Two independent counts, signed and with unequal label heights."""
    bank = primes(y)
    stock = [m for m in range(-T, T+1)
             if m and smooth_part(abs(m), bank) >= D]
    direct = Counter(m-n for m, n in product(stock, repeat=2) if m != n)
    direct = {h: c for h, c in direct.items()
              if smooth_part(abs(h), bank) >= A}
    assert D == floor_dyad(D)
    marks = [a for a in range(A, y*A+1) if smooth_part(a, bank) == a]
    seen, steps = {}, defaultdict(list)
    counts, by_gap = Counter(), Counter()
    for m, n in product(stock, repeat=2):
        delta = m-n
        if not delta:
            continue
        a = next((a for a in marks if delta % a == 0), None)
        if not a:
            continue
        s1, s2 = (1 if m > 0 else -1), (1 if n > 0 else -1)
        d1, d2 = smooth_part(abs(m), bank), smooth_part(abs(n), bank)
        D1, D2 = floor_dyad(d1), floor_dyad(d2)
        by_gap[delta] += 1
        if D1 > D2:
            continue
        P = D1 * D2
        U1, U2 = T // D1, T // D2
        k, l = abs(m) // d1, abs(n) // d2
        g = gcd(a, gcd(d1, d2))
        G = floor_dyad(g)
        a0 = a // g
        p, q = s1 * (d1 // g), s2 * (d2 // g)
        assert gcd(p*q, a0) == 1
        assert (p*k - q*l) % a0 == 0
        # Rank two iff some short point is independent of (k,l).
        independent = any((p*u - q*v) % a0 == 0 and u*l != v*k
                          for u in range(-U1, U1+1)
                          for v in range(-U2, U2+1))
        if independent:
            assert a0 <= 2 * U1 * U2
            b = gcd(p, q)
            assert delta % (g*b) == 0
            steps[delta, d1, d2, g*b, s1, s2].append((k, l))
            kind = 'rank2'
        else:
            t = gcd(k, l)
            b1, b2 = k // t, l // t
            assert gcd(b1*b2*t, a0) == 1
            assert delta == g*t*(p*b1 - q*b2)
            M = floor_dyad(max(D1*b1, D2*b2))
            assert M >= D2 and t*M <= T
            if 16*G*M*M <= A*P:
                z = prefix_below(abs(q), (a0*P)//(8*M*M), bank)
                assert 4*z*M*M < a0 * P
                c = abs(q)//z
                key = D1, D2, s1, s2, a, g, d1, M, c
                assert seen.setdefault(key, (z, b1, b2)) == (z, b1, b2)
                kind = 'short'
            else:
                kind = 'large'
        counts[kind, D1 != D2, s1 != s2] += 1
    for (delta, d1, d2, gb, s1, s2), vals in steps.items():
        i, j = s2 * (d2 // gb), s1 * (d1 // gb)
        assert gcd(i, j) == 1
        k0, l0 = vals[0]
        for k, l in vals:
            assert (k-k0)*j == (l-l0)*i
            assert (k-k0) % i == (l-l0) % j == 0
    assert dict(by_gap) == direct
    assert all(any(k == kind and unequal and flipped
                   for k, unequal, flipped in counts) for kind in ('rank2', 'short'))
    assert {kind for kind, _, _ in counts} == {'rank2', 'short', 'large'}
    roots = [n for n in range(1, T+1) if smooth_part(n, bank) == n]
    rows = defaultdict(list)
    for x, z in product(roots, repeat=2):
        h = x - z
        if h and smooth_part(abs(h), bank) >= A:
            rows[h].append((x, z))
    direct_quads = 0
    for h, pairs in rows.items():
        for (x1, x3), (x4, x2) in product(pairs, repeat=2):
            assert x1 + x2 == x3 + x4
            m1, m2 = x1 - x2, x3 - x4
            if (m1 and m2 and smooth_part(abs(m1), bank) >= D
                    and smooth_part(abs(m2), bank) >= D):
                assert m1 - m2 == 2*h and 2*h in direct
                direct_quads += 1
    assert 0 < direct_quads <= sum(len(ps) * direct.get(2*h, 0)
                                  for h, ps in rows.items())
    print(f'whole signed stock: {sum(by_gap.values())} pairs, '
          f'{len(by_gap)} gaps, {direct_quads} physical words')


def test_exponents():
    for nu in (Fraction(3, 4), Fraction(751, 1000), Fraction(754, 1000)):
        lam, ups = nu, 1 - nu
        assert ups + nu == 1
        assert 8 * ups / 3 + 4 * nu / 3 - lam <= 1
        assert 3 * ups + nu / 3 <= 1
    beta, gamma, lam = Fraction(7498, 10000), Fraction(334, 1000), Fraction(3, 4)
    assert (1 + beta - gamma * lam) / 2 == Fraction(14993, 20000)
    assert 1 - lam / 3 == Fraction(3, 4)
    assert beta - gamma > Fraction(1, 3)


if __name__ == '__main__':
    test_smooth_rough_step()
    test_exponents()
    whole_stock(5, 880, 64, 64)
    everything = Counter()
    for f in [(5, 80, 90, 23), (5, 200, 210, 23), (7, 160, 180, 19)]:
        counts, sq = fixture(*f)
        everything.update(counts)
        print(f'{f}: {dict(counts)}, gated squared sum={sq}')
    assert set(everything) == {'small ray', 'large ray', 'rank2'}
    print('rough-ray shell: finite checks passed')
