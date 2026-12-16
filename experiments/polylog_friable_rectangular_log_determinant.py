"""Finite exact checks of the exponential-rectangle bound."""

from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from math import comb, factorial, gcd, prod

from polylog_friable_scalar_log_lift import bareiss, residue, valuation


def confluent(b, s):
    n = b * s
    matrix = [[comb(i, j) * r ** (i - j) if i >= j else 0
               for r in range(b) for j in range(s)] for i in range(n)]
    target = prod((v - u) ** (s ** 2) for u, v in combinations(range(b), 2))
    assert abs(bareiss(matrix)) == target
    assert comb(n, 2) - b * comb(s, 2) - s * comb(b, 2) == n * (s - 1) * (b - 1) // 2
    return target


def addresses(h, roots, modulus, K):
    d, eta = (2, h + 1) if h % 4 == 2 else (1, 1)
    # Only the needed CRT component is evaluated.
    coef = [residue(F((d * h) ** (j - 1), j), modulus) for j in range(1, 2 * K + 3)]
    out = []
    for x in roots:
        z = F(x - h, x)
        t = residue((1 - eta * z) / (d * h), modulus)
        U, term = 0, 1
        for c in coef:
            term = term * t % modulus
            U = (U + c * term) % modulus
        if d == 1:
            first = gcd(modulus, h)
            # When 4 | h the quadratic logarithm term can cost one bit.
            if first % 2 == 0:
                first //= 2
            assert (U - pow(x, -1, h)) % first == 0
        out.append(U)
    return out


def selection(roots, addresses, components, n, K, stats):
    N = len(roots)
    assert N == 2 * n
    candidates = []
    for p, e in components:
        costs = [sum(valuation(abs(x - y), p) for y in roots if x != y) for x in roots]
        candidates.append((F(sum(costs), e), p, e, costs))
    _, p, e, costs = min(candidates)
    keep = sorted(range(N), key=costs.__getitem__)[:n]
    for i in keep:
        assert costs[i] * (n + 1) <= sum(costs)
        assert costs[i] < (K - n) * e
        x = roots[i]
        for j in keep:
            if j == i:
                continue
            v = valuation(abs(addresses[i] - addresses[j]), p)
            assert v == valuation(abs(x - roots[j]), p)
            stats["positive differences"] += int(v > 0)
            stats["local isometries"] += 1
    return keep, p, e


def trial(h, components, b, s, K, g, stats):
    H = prod(p ** e for p, e in components)
    assert h % H == 0 and gcd(H, h // H) == 1
    n = b * s
    roots = []
    # Some roots coincide at low precision in a prime component.
    step = components[0][0] if h // components[0][0] > 10 * n else 1
    x = 1
    while len(roots) < 2 * n:
        if gcd(x, h) == 1:
            roots.append(x)
        x += step
    assert x < h
    modulus = H ** K
    a, c = g * (h + 1), 13 - h * g
    raw_mod = g * modulus
    U = addresses(h, roots, modulus, K)
    raw = [(a * z + c) % raw_mod for z in U]
    assert all((u - c) % g == 0 for u in raw)
    u = [(v - c) // g for v in raw]
    assert all((w - (a // g) * z) % modulus == 0 for w, z in zip(u, U))
    assert max(raw) - min(raw) == g * (max(u) - min(u))
    keep, p, e = selection(roots, u, components, n, K, stats)
    X = [roots[i] for i in keep]
    V = [u[i] for i in keep]
    V = [v - min(V) for v in V]
    cols = list((r, j) for r in range(b) for j in range(s))
    ordinary = [[v ** j * x ** (b - 1 - r) for r, j in cols] for v, x in zip(V, X)]
    translated = [[v ** j * (x - min(X)) ** (b - 1 - r) for r, j in cols]
                  for v, x in zip(V, X)]
    exponential = [[v ** j * (x - h) ** r * x ** (b - 1 - r) for r, j in cols]
                   for v, x in zip(V, X)]
    det = abs(bareiss(ordinary))
    assert det and det == abs(bareiss(translated))
    assert abs(bareiss(exponential)) == det * h ** (s * comb(b, 2))
    VDM = prod(abs(a - b_) for a, b_ in combinations(V, 2))
    leading = confluent(b, s)
    expected = (n * (s - 1) * (b - 1) // 2) * e + valuation(VDM, p)
    expected += valuation(leading, p) + b * sum(valuation(factorial(j), p) for j in range(s))
    expected -= sum(valuation(factorial(i), p) for i in range(n))
    assert valuation(det, p) == expected
    top = factorial(n) * (max(X) - min(X)) ** (s * comb(b, 2)) * max(V) ** (b * comb(s, 2))
    assert det <= top
    stats["exact leading valuations"] += 1
    stats["nonunit scalings"] += int(g > 1)
    stats["partial components"] += int(H != h)
    stats["2-adic sign twists"] += int(h % 4 == 2)


if __name__ == "__main__":
    tally = Counter()
    for a in range(2, 9):
        for size in range(2, 7):
            confluent(a, size)
            tally["confluent systems"] += 1
    for b, s in [(2, 2), (2, 3), (3, 2), (3, 3), (4, 3)]:
        N = b * s
        for h, components, nt, g in [
            (65537, [(65537, 1)], 6, 1),
            (2 * 65537, [(65537, 1)], 7, 65537),
            (2 ** 18, [(2, 18)], 6, 1),
            (3 ** 14, [(3, 14)], 6, 3),
            (2 ** 14 * 3 ** 12, [(2, 14), (3, 12)], 6, 1),
        ]:
            trial(h, components, b, s, nt * N, g, tally)
    for A in range(1, 501):
        s, b = 3, 2 * A + 2
        assert F((b - 1) * (s - 2), s - 1) == A + F(1, 2)
        assert 6 * b * s == 36 * (A + 1)
        assert 2 * b * s == 12 * (A + 1)
    print(dict(tally))
