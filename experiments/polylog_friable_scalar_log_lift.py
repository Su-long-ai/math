"""Exact small replays of the scalar logarithmic address and two-pole test."""

from collections import Counter
from fractions import Fraction as F
from math import comb, factorial, gcd, lcm


def residue(v, H):
    assert gcd(v.denominator, H) == 1, (v, H)
    return (v.numerator % H) * pow(v.denominator, -1, H) % H


def power(poly, l, modulus):
    out = [1] + [0] * (len(poly) - 1)
    for _ in range(l):
        out = [sum(out[u] * poly[j-u] for u in range(j+1)) % modulus
               for j in range(len(poly))]
    return out


def horner(coefs, x, modulus):
    v = 0
    for c in reversed(coefs):
        v = (v * x + c) % modulus
    return v


def log_data(h, R, J, stats):
    d, eta = (2, 1 + h) if h % 4 == 2 else (1, 1)
    D = 2 * (R + J)
    H = h ** R
    a, b = h + 1, 7 - 3*h
    bank = []
    for s, weight in ((-1, F(1, eta)), (1, F(eta))):
        poly = [residue((1 - weight)/h, H)]
        poly += [residue(-weight * (s * d * h)**j / (h * factorial(j)), H)
                 for j in range(1, D + 1)]
        bank.append([power(poly, l, H) for l in range(1, J+1)])
    pairs = []
    for x in range(1, h):
        if gcd(x, h) != 1:
            continue
        y = h - x
        z = F(-y, x)
        t = (1 - eta * z) / (d * h)
        t0 = residue(t, H)
        U = sum(residue(F((d*h)**(j-1), j), H) * pow(t0, j, H)
                for j in range(1, D+1)) % H
        u = (a * U + b) % H
        if 2*u > H:
            u -= H
        assert (u - b) * pow(a, -1, H) % H == U
        for v, row in zip((x, y), bank):
            for l, poly in enumerate(row, 1):
                assert horner(poly, U, H) == pow(v, -l, H)
                stats["power lifts"] += 1
                stats["h = 2 mod 4"] += int(d == 2)
        pairs.append((u, x))
    assert len({u % h for u, x in pairs}) == len(pairs)
    return pairs


def bareiss(matrix):
    A = [list(row) for row in matrix]
    n = len(A)
    sign = last = 1
    for j in range(n - 1):
        p = next((r for r in range(j, n) if A[r][j]), None)
        if p is None:
            return 0
        if p != j:
            A[j], A[p] = A[p], A[j]
            sign = -sign
        a = A[j][j]
        for i in range(j+1, n):
            for k in range(j+1, n):
                new = a * A[i][k] - A[i][j] * A[j][k]
                assert new % last == 0
                A[i][k] = new // last
        last = a
    return sign * A[-1][-1]


def independent_rows(rows):
    basis, chosen = {}, []
    for source in rows:
        v = [F(x) for x in source]
        for j in sorted(basis):
            if v[j]:
                v = [a - v[j]*b for a, b in zip(v, basis[j])]
        pivot = next((i for i, x in enumerate(v) if x), None)
        if pivot is None:
            continue
        basis[pivot] = [x / v[pivot] for x in v]
        chosen.append(source)
        if len(chosen) == len(source):
            break
    return chosen


def minors(h, R, J, pairs, stats, arithmetic=True):
    D = 2 * (R + J)
    n = D + 1 + J
    assert len(pairs) > 2 * D * J
    lo = min(u for u, x in pairs)
    H = max(u for u, x in pairs) - lo
    successful = []
    for transform in (lambda x: x, lambda x: h - x):
        M = lcm(*(transform(x) for u, x in pairs))
        rows = [[(u - lo)**j for j in range(D+1)]
                + [(M // transform(x))**j for j in range(1, J+1)]
                for u, x in pairs]
        minor = independent_rows(rows)
        successful.append(len(minor) == n)
        if not successful[-1]:
            continue
        det = abs(bareiss(minor))
        assert 0 < det <= factorial(n) * H**(D*(D+1)//2) * M**(J*(J+1)//2)
        if arithmetic:
            assert det % (h ** (R*J)) == 0
            stats["nonzero divisible minors"] += 1
    assert any(successful)
    return successful


def valuation(t, p):
    assert t
    r = 0
    while not t % p:
        t //= p
        r += 1
    return r


def pade(stats):
    # Exact factorial scaling, including primes below the system size.
    for p, v in ((2, 7), (3, 4), (5, 2), (7, 1), (101, 1)):
        for s in range(1, 11):
            c = F(-(p ** v), 1 + p)
            B = [1 + j**2 for j in range(s)]
            rows = []
            for n in range(s, 2*s):
                row = [comb(n, j) for j in range(s)]
                coeff = sum(B[j] * c**(n-j) / factorial(n-j) for j in range(s))
                scaled = coeff * factorial(n) / (c**n)
                assert scaled == sum(row[j] * factorial(j) * B[j] / c**j
                                     for j in range(s))
                rows.append(row)
                stats["scaled exponential coefficients"] += 1
            assert bareiss(rows) == 1
            stats["unimodular Pade systems"] += 1


def interpolation(stats):
    # Recover polynomial coefficients from a high-congruence value set.
    for p in (2, 3, 7, 13):
        N, exp = 16, 40
        nodes = [i*i + 3*i + 1 for i in range(N)]
        costs = {t: sum(valuation(abs(t-u), p) for u in nodes if u != t)
                 for t in nodes}
        kept = sorted(nodes, key=costs.get)[:N//2]
        for t in kept:
            cost = sum(valuation(abs(t-u), p) for u in kept if u != t)
            assert N * cost <= 2 * sum(costs.values())
        source = [(1 + i) * (p**exp) for i in range(len(kept))]
        found = [F(0)] * len(kept)
        for t in kept:
            poly, denom = [1], 1
            for u in kept:
                if t == u:
                    continue
                poly = [a-u*b for a, b in zip([0]+poly, poly+[0])]
                denom *= t-u
            value = sum(a*t**i for i, a in enumerate(source))
            found = [x + F(value*z, denom) for x, z in zip(found, poly)]
            stats["Lagrange rows"] += 1
        assert found == source


def margins():
    assert (F(119, 100)**2 + F(1, 6)**2)/16 + F(1, 48) < F(99, 100)*F(16, 100)
    assert 4 * F(119, 100) / (8*F(99, 100)) < F(61, 100)
    assert F(39, 100) - F(1, 3) > F(5, 100)
    for R in range(512, 1500):
        K = (64*(R+1)+62)//63
        s = R//6
        assert 100*s >= 16*R
        assert 100*(K+s) < 119*R
        assert 100*(K+2*s) < 136*R
        assert 2*(K+s)+s <= 3*R


if __name__ == "__main__":
    stats = Counter()
    for h in (3, 4, 6, 8, 9, 10, 12, 16, 18, 25, 27, 31, 49, 53, 62, 71, 74, 79, 89):
        for R, J in ((1, 1), (2, 2), (3, 1), (5, 3)):
            pairs = log_data(h, R, J, stats)
            if len(pairs) > 4 * (R+J) * J:
                minors(h, R, J, pairs, stats)
                stats["rank tests"] += 1
    # A deliberate exceptional shore: u = M/x is itself polynomial.
    h = 43
    M = lcm(*range(1, h))
    pairs = [(M // x, x) for x in range(1, h)]
    assert minors(h, 2, 2, pairs, stats, False) == [False, True]
    assert minors(h, 2, 2, [(u, h-x) for u, x in pairs], stats, False) == [True, False]
    pade(stats)
    interpolation(stats)
    margins()
    print(dict(stats), "exceptional-shore tests: 2")
