#!/usr/bin/env python3
"""Exact finite checks for the private-quotient collision note (stdlib only)."""

from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations
from math import comb, gcd, lcm, prod


def prime_powers(n):
    out = {}
    p = 2
    while p * p <= n:
        while n % p == 0:
            out[p] = out.get(p, 0) + 1
            n //= p
        p += 1
    if n != 1:
        out[n] = 1
    return out


def large_part(n, cutoff):
    return prod(p**a for p, a in prime_powers(n).items() if p > cutoff)


def pole_gap(ks, cutoff):
    ks = list(ks)
    assert len(ks) >= 2
    values = [prime_powers(k) for k in ks]
    primes = {p for row in values for p in row if p > cutoff}
    ans = 1
    for p in primes:
        first, second = sorted((row.get(p, 0) for row in values), reverse=True)[:2]
        ans *= p ** (first - second)
    return ans


def vp_nonzero(n, p):
    n = abs(n)
    ans = 0
    while n % p == 0:
        ans += 1
        n //= p
    return ans


def vp(val, p):
    assert val
    return vp_nonzero(val.numerator, p) - vp_nonzero(val.denominator, p)


def z(book):
    _x, y, k = book
    return F(y, k)


def product_key(books):
    return prod(x for x, _y, _k in books), prod(y for _x, y, _k in books)


def curve(books):
    coeffs = [1]
    for _x, y, k in books:
        new = [0] * (len(coeffs) + 1)
        for j, a in enumerate(coeffs):
            new[j] += a * y
            new[j + 1] += a * k
        coeffs = new
    return tuple(coeffs)


def at(coeffs, t):
    v = 0
    for a in reversed(coeffs):
        v = v * t + a
    return v


def rank(rows):
    reduced = [list(map(F, row)) for row in rows]
    if not reduced:
        return 0
    r = 0
    for j in range(len(reduced[0])):
        p = next((i for i in range(r, len(reduced)) if reduced[i][j]), None)
        if p is None:
            continue
        reduced[r], reduced[p] = reduced[p], reduced[r]
        pivot = reduced[r][j]
        reduced[r] = [x / pivot for x in reduced[r]]
        for i in range(r + 1, len(reduced)):
            q = reduced[i][j]
            if q:
                reduced[i] = [x - q * a for x, a in zip(reduced[i], reduced[r])]
        r += 1
        if r == len(reduced):
            break
    return r


def authentic_collision():
    d, smooth_cutoff, ordinary_cutoff = 3, 13, 13
    left = ((4, 1, 1), (91, 1, 30))
    right = ((7, 1, 2), (52, 1, 17))
    for x, y, k in (*left, *right):
        assert x - y == d * k and gcd(x, y) == 1
        assert all(p <= smooth_cutoff for p in prime_powers(x * y))
    assert len({k for _x, _y, k in (*left, *right)}) == 4
    assert product_key(left) == product_key(right) == (364, 1)
    p = 17
    assert p > ordinary_cutoff
    gap = pole_gap((k for _x, _y, k in (*left, *right)), ordinary_cutoff)
    assert gap == p
    for degree in range(1, 9):
        def score(book):
            t = z(book)
            return 2 * t**degree + 3 * t**(degree - 1)

        values = [score(book) for book in (*left, *right)]
        vals = [vp(v, p) for v in values]
        assert vals[-1] == -degree and vals.count(min(vals)) == 1
        diff = sum(values[:2]) - sum(values[2:])
        assert diff and diff.denominator % gap**degree == 0
    f, g = curve(left), curve(right)
    assert f != g and at(f, 0) == at(g, 0) and at(f, d) == at(g, d)
    assert tuple(a - b for a, b in zip(f, g)) == (0, 12, -4)
    return product_key(left)


def ordinary_overlap():
    p, q, cutoff = 17, 19, 13
    left = [F(1, p), F(1, 2 * p)]
    right = [F(1, 3 * p), F(7, 6 * p)]
    assert sum(left) == sum(right)
    assert len({v.denominator for v in (*left, *right)}) == 4
    for powers in [(1, 1, 1, 1), (3, 2, 3, 1), (5, 5, 2, 4), (7, 2, 1, 0)]:
        large_parts = [p**a * q**b for a, b in zip(powers, (2, 1, 2, 0))]
        ks = [n * h for n, h in zip(large_parts, (2, 3, 7, 11))]
        assert [large_part(k, cutoff) for k in ks] == large_parts
        for order in (ks, ks[::-1], ks[1:] + ks[:1]):
            union, overlaps = 1, 1
            for k in order:
                overlaps *= gcd(large_part(k, cutoff), union)
                union = lcm(union, k)
            assert overlaps * large_part(union, cutoff) == prod(large_parts)
            gap = pole_gap(order, cutoff)
            assert overlaps**2 * gap >= prod(large_parts)
            if powers == (7, 2, 1, 0):
                assert gap == p**5
            else:
                assert gap == 1


def endpoint_rank():
    d, smooth_cutoff, s = 2, 11, 3
    bank = []
    for k in range(1, 49):
        for y in range(1, 18):
            x = y + d * k
            if gcd(x, y) == 1 and all(p <= smooth_cutoff for p in prime_powers(x * y)):
                bank.append((x, y, k))
                break
    fibers = defaultdict(list)
    for ids in combinations(range(len(bank)), s):
        books = [bank[i] for i in ids]
        fibers[product_key(books)].append((ids, curve(books)))
    repeated = sorted((v for v in fibers.values() if len(v) > 1), key=len, reverse=True)
    assert repeated
    for fiber in repeated[:30]:
        coefficient_rows = [f for ids, f in fiber]
        r = rank(coefficient_rows)
        assert len(fiber) <= comb(len(bank), r - 1)
        used = set()
        for ids, target in fiber:
            roots = [(i, -z(bank[i])) for i in ids]
            assert all(not at(target, t) for _, t in roots)
            # Coefficient rows as columns give the rank of root evaluation on span.
            assert rank([[at(f, t) for f in coefficient_rows] for _, t in roots]) == r - 1
            chosen = next(
                tuple(i for i, _t in sub)
                for sub in combinations(roots, r - 1)
                if rank([[at(f, t) for f in coefficient_rows] for _, t in sub]) == r - 1
            )
            assert chosen not in used
            used.add(chosen)
        base = coefficient_rows[0]
        differences = [tuple(a - b for a, b in zip(row, base)) for row in coefficient_rows]
        assert rank(differences) == r - 1  # Common endpoint is nonzero.
    return len(bank), len(repeated[0])


def exponent_ledger():
    a, c, rho, alpha = F(2, 5), 20, F(1, 5), F(2, 25)
    u, kappa = F(1, 4), F(2488, 10000)
    g, theta = u - kappa, (1 - 2 * a) / 3
    assert c * alpha > a
    assert (u - rho) / c > g
    assert kappa > 2 * theta
    assert (1 - alpha) * rho > 2 * g + 2 * theta
    gap = 2 * kappa - 2 * theta - max(kappa, 2 * u - (1 - alpha) * rho)
    assert gap > 0
    # In finite truncation a small fixed grid gives another strict margin.
    eta = F(1, 1000)
    assert 2 * kappa - 2 * theta > max(kappa, 2 * u - (1 - alpha) * (rho - 2 * eta))
    return gap


def medium_ledger():
    a, c, alpha = F(2, 5), F(8, 5), F(51, 200)
    beta, c0 = F(1, 250), F(2, 5)
    gamma, beta_prime, beta_old = F(167, 500), F(1874, 2500), F(3749, 5000)
    theta = (1 - 2 * a) / 3
    eps = F(1, 10000)
    nu_lo, nu_hi = F(31, 50), F(19, 25)
    # Feasible g >= 0 cuts the interval at nu = intercept/slope.
    slope = 1 - gamma - F(1, 3)
    intercept = 1 - 2 * beta_prime + beta_old + eps
    nu_end = min(nu_hi, intercept / slope)
    assert nu_lo < nu_end < nu_hi
    assert c > F(3, 2) and c * alpha > a
    assert -2 * slope < (1 - alpha) * (-1 + c * slope)  # Gap increases.
    pole_margins = []
    # Every quantity checked below is affine or constant in nu.
    for nu in (nu_lo, nu_end):
        u = 1 - nu
        kappa = 2 * beta_prime - beta_old - (gamma + F(1, 3)) * nu - eps
        g = u - kappa
        rho = u - c * g - F(1, 250)
        assert g >= 0 and 0 < beta < rho < u
        assert (u - rho) / c - g == F(1, 400)
        assert kappa * (1 - c0) > 2 * theta
        margin = (1 - alpha) * (rho - beta) - 2 * g - 2 * theta
        assert margin > 0
        pole_margins.append(margin)
    return min(pole_margins)


if __name__ == "__main__":
    key = authentic_collision()
    ordinary_overlap()
    bank, largest = endpoint_rank()
    print(f"PASS: product key {key}, private pole and overlap, rank on {bank} rows (fiber {largest}), fixed exponent gap {exponent_ledger()}, medium pole-gap margin {medium_ledger()}")
