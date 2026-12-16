#!/usr/bin/env python3
"""Exact small block tests for the marker-span and Boolean isolation argument."""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations
from math import comb, prod


def rank(cols, n):
    basis = {}
    for col in cols:
        v = [F((col >> i) & 1) for i in range(n)]
        for i, pivot in sorted(basis.items()):
            a = v[i]
            v = [x-a*y for x, y in zip(v, pivot)]
        first = next((i for i, x in enumerate(v) if x), None)
        if first is not None:
            basis[first] = [x/v[first] for x in v]
    return len(basis)


def balanced(g):
    n = 2*g
    half = (1 << g)-1
    out = [s for s in range(1 << n)
           if (s & half).bit_count() == (s >> g).bit_count()]
    assert len(out) == comb(n, g)
    assert rank(out, n) == n-1
    return out


def block_mask(word, g, b):
    return sum(((1 << b)-1) << (j*b) for j in range(2*g) if (word >> j) & 1)


def check(g, b, stats):
    k, m = 2*g*b, g*b
    anchor = (1 << m)-1
    cols = balanced(g)
    basis = []
    for col in sorted(cols, key=lambda t: (-t.bit_count(), t)):
        if rank(basis+[col], 2*g) > len(basis):
            basis.append(col)
    assert len(basis) == 2*g-1
    scopes = [block_mask(z, g, b) for z in basis]
    assert all(2*(anchor & j).bit_count() == j.bit_count() for j in scopes)
    first = (1 << b)-1
    # Mix exact and relaxed counts. Test the full cube, not only its middle.
    for radii in ([0]*len(scopes), [2]+[0]*(len(scopes)-1)):
        vals = [[u for u in range(j.bit_count()+1) if abs(2*u-j.bit_count()) <= r]
                for j, r in zip(scopes, radii)]
        allowed = [t for t in range(1 << k) if all(
            (t & j).bit_count() in v for j, v in zip(scopes, vals))]
        assert anchor in allowed
        stats['survivors'] += len(allowed)
        for t in allowed:
            diff = t ^ anchor
            counts = [(t & j).bit_count() for j in scopes]
            degree = diff.bit_count()+b+sum(len(v)-1 for v in vals)
            assert degree <= diff.bit_count()+b+sum(radii)
            # On each count fibre the last pins must select a unique mask.
            assert sum(1 for s in allowed if not ((t ^ s) & diff) and
                       (s & first).bit_count() == (t & first).bit_count() and
                       all((s & j).bit_count() == u
                           for j, u in zip(scopes, counts))) == 1
            stats['isolations'] += 1
        if k > 12:
            continue
        for t in (anchor, allowed[len(allowed)//2], allowed[-1]):
            diff = t ^ anchor
            cuts = [*scopes, first]
            rows = [*vals, range(b+1)]
            want = [(t & j).bit_count() for j in cuts]
            coeff = [0 if (s ^ t) & diff else prod(
                (s & j).bit_count()-u for j, row, v in zip(cuts, rows, want)
                for u in row if u != v) for s in range(1 << k)]
            assert coeff[t] and all(coeff[s] == 0 for s in allowed if s != t)
            for i in range(k):
                for s in range(1 << k):
                    if (s >> i) & 1:
                        coeff[s] -= coeff[s ^ (1 << i)]
            actual = max(s.bit_count() for s, v in enumerate(coeff) if v)
            assert actual <= diff.bit_count()+b+sum(radii)
            stats['exact_degrees'] += 1


def main():
    stats = Counter()
    for g in range(2, 5):
        cols = balanced(g)
        for lost in combinations(range(len(cols)), 1):
            assert rank([x for i, x in enumerate(cols) if i not in lost], 2*g) == 2*g-1
            stats['single_deletions'] += 1
        for i in range(g):
            for j in range(i):
                diff = sum(((x >> i) ^ (x >> j)) & 1 for x in cols)
                assert diff == 2*comb(2*g-2, g-1)
                stats['swap_counts'] += 1
    check(2, 3, stats)
    check(3, 2, stats)
    check(2, 4, stats)
    print(dict(sorted(stats.items())))


if __name__ == '__main__':
    main()
