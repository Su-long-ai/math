#!/usr/bin/env python3
"""Exact nested valuation and exchange tests on cancelling bracket products."""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, product
from math import gcd, prod


def det(a, b):
    return a[0]*b[1]-a[1]*b[0]


def factor(row, start):
    # [02][13](Z) [01][23] - [01][23](Z) [02][13].
    a, b, c, d = row[start:start+4]
    u, v = det(a, c)*det(b, d), -det(a, b)*det(c, d)
    g = gcd(u, v)
    out = Counter()
    for weight, first, second in ((u//g, (0, 1), (2, 3)),
                                  (v//g, (0, 2), (1, 3))):
        for s, t in product(range(2), repeat=2):
            key = frozenset((first[s]+start, second[t]+start))
            out[key] += (-1)**(s+t)*weight
    return out


def coeff(row):
    out = {frozenset(): 1}
    for i in range(0, len(row), 4):
        out = {s | t: v*w for s, v in out.items()
               for t, w in factor(row, i).items() if v*w}
    g = gcd(*out.values())
    return {s: v//g for s, v in out.items()}


def val(x, p):
    assert x
    n, a = abs(x), 0
    while n % p == 0:
        n //= p
        a += 1
    return a


def weight(z, p):
    return val(z.numerator, p)-val(z.denominator, p)


def chi(s, a, defect):
    return max(abs(2*len(s & a)-len(a))-defect, 0)


def replay(row, stats):
    assert all(gcd(x, y) == 1 for x, y in row)
    assert len({x+y for x, y in row}) == 1 and len(set(row)) == len(row)
    c = coeff(row)
    k = len(row)
    d, m = k//4, k//2
    slots = frozenset(range(k))
    masks = [frozenset(s) for s in combinations(slots, m)]
    height = max(map(abs, c.values()))
    primes = (2, 3, 5, 7, 11, 13, 17, 19, 23)
    for j in range(m-d):
        for js in combinations(slots, j):
            for vs in product(((1, 0), (0, 1)), repeat=j):
                pinned = dict(zip(js, vs))
                inputs = [pinned.get(i, row[i]) for i in range(k)]
                assert sum(v*prod(vec[int(i not in s)] for i, vec in enumerate(inputs))
                           for s, v in c.items()) == 0
                stats['jets'] += 1
    for chart in (lambda x, y: F(x, y), lambda x, y: F(x+2*y, x+y),
                  lambda x, y: F(3*x+y, 2*x+3*y), lambda x, y: F(x-2*y, x+3*y)):
        z = [chart(*pair) for pair in row]
        assert all(z)
        for p in (*primes, None):
            w = [weight(v, p) if p else 1/abs(v) for v in z]
            order = sorted(slots, key=lambda i: -w[i])
            cuts = [(frozenset(order[:a]), w[i]-w[j] if p else w[i]/w[j])
                    for a, (i, j) in enumerate(zip(order, order[1:]), 1)]
            for s in masks:
                if p:
                    cost = sum(g*chi(s, a, d) for a, g in cuts)
                    if s in c:
                        assert 2*val(c[s], p) >= cost
                        stats['p_nontrivial'] += int(cost > 0)
                        stats['p_multilevel'] += int(
                            sum(g for a, g in cuts if chi(s, a, d)) > 1)
                        stats['p_rounding'] += cost % 2
                else:
                    cost = prod(max(1, g/(4*k*k))**chi(s, a, d) for a, g in cuts)
                    assert c.get(s, 0)**2*cost <= height**2
                    stats['real_nontrivial'] += int(s in c and cost > 1)
                for a, g in cuts:
                    if not chi(s, a, d) or g <= (0 if p else 1):
                        continue
                    up = 2*len(s & a) > len(a)
                    anchor = a if up else slots-a
                    assert len(s ^ anchor) < m-d
                    total = F(c.get(s, 0))
                    for j in range(1, min(len(s & anchor), len(slots-s-anchor))+1):
                        for i in combinations(s & anchor, j):
                            for l in combinations(slots-s-anchor, j):
                                t = (s-set(i)) | set(l)
                                ratio = prod(z[b] for b in i)/prod(z[b] for b in l)
                                if not up:
                                    ratio = 1/ratio
                                total += c.get(t, 0)*ratio
                                b = [(abs(len(s & f)-len(t & f)), gap) for f, gap in cuts]
                                if p:
                                    assert sum(r*q for r, q in b) == weight(ratio, p)
                                else:
                                    assert prod(q**r for r, q in b) == 1/abs(ratio)
                                stats['terms'] += 1
                    assert total == 0
                    stats['forward' if up else 'reverse'] += 1

    for p in primes:
        sides = [[val(v[t], p) for v in row] for t in (0, 1)]
        for s, value in c.items():
            gains, root = [], 0
            for side in sides:
                scopes = [frozenset(i for i in slots if side[i] >= a)
                          for a in range(1, max(side)+1)]
                gains.append(sum(chi(s, a, d) for a in scopes))
                root += sum(max(0, len(a)-d) for a in scopes)
            mon = prod(v[int(i not in s)] for i, v in enumerate(row))
            assert 2*val(value, p) >= sum(gains)
            assert 2*val(value*mon, p) >= root
            stats['paired'] += int(min(gains) > 0)
            stats['literal'] += 1


def main():
    stats = Counter()
    for h, small in ((1000000007, (12, 24, 36, 48, 60, 72, 96, 144)),
                     (1000000009, (8, 16, 20, 40, 24, 32, 100, 200)),
                     (211, (15, 30, 45, 60, 75, 90, 120, 150))):
        row = [(x, h-x) if i % 4 < 2 else (h-x, x)
               for i, x in enumerate(small)]
        replay(row, stats)
        replay(row[:4], stats)
    print(dict(sorted(stats.items())))
    for k in ('jets', 'forward', 'reverse', 'terms', 'p_nontrivial',
              'p_multilevel', 'p_rounding', 'real_nontrivial', 'paired'):
        assert stats[k] > 0


if __name__ == '__main__':
    main()
