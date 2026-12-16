#!/usr/bin/env python3
"""All-coordinate p-adic checks on the full modular jet kernel."""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import combinations
from random import Random


@lru_cache(None)
def webs(a, b):
    if a == b:
        return ((),)
    return tuple(((a, i),)+u+v for i in range(a+1, b, 2)
                 for u in webs(a+1, i) for v in webs(i+1, b))


def terms(web):
    out = {0: 1}
    for i, j in web:
        out = {s | (1 << k): sign*v for s, v in out.items()
               for k, sign in ((i, 1), (j, -1))}
    return out


def masks(k, r):
    return [sum(1 << i for i in a) for a in combinations(range(k), r)]


def clusters(z, p):
    q = p
    cuts = []
    while q <= max(z)-min(z):
        level = defaultdict(int)
        for i, v in enumerate(z):
            level[v % q] |= 1 << i
        for s in level.values():
            if 1 < s.bit_count() < len(z):
                assert s.bit_count() == s.bit_length()-(s & -s).bit_length()+1
                cuts.append(s)
        q *= p
    return cuts


def smith(a, n, p, prec):
    """Return generators of the kernel over Z/p^prec by elementary operations."""
    mod = p**prec

    def val(x):
        x %= mod
        if not x:
            return prec
        v = 0
        while x % p == 0:
            v += 1
            x //= p
        return v

    b = [[v % mod for v in row] for row in a]
    columns = [[int(i == j) for j in range(n)] for i in range(n)]
    pivots = []
    for r in range(min(len(b), n)):
        # Every remaining entry is divisible by the last pivot.
        least = pivots[-1] if pivots else 0
        v = prec
        for ii in range(r, len(b)):
            for jj in range(r, n):
                vv = val(b[ii][jj])
                if vv < v:
                    v, i, j = vv, ii, jj
                    if v == least:
                        break
            if v == least:
                break
        if v == prec:
            break
        b[i], b[r] = b[r], b[i]
        for row in b:
            row[j], row[r] = row[r], row[j]
        columns[r], columns[j] = columns[j], columns[r]
        pv = p**v
        inv = pow(b[r][r]//pv, -1, mod)
        b[r] = [x*inv % mod for x in b[r]]
        assert b[r][r] == pv
        for i in range(r+1, len(b)):
            k = b[i][r]//pv
            if k:
                b[i] = [(x-k*y) % mod for x, y in zip(b[i], b[r])]
            assert b[i][r] == 0
        # The pivot column is zero outside row r, so column subtraction
        # only changes this one matrix entry and the saved change of basis.
        for j in range(r+1, n):
            k, remain = divmod(b[r][j], pv)
            assert remain == 0
            b[r][j] = 0
            if k:
                columns[j] = [(x-k*y) % mod for x, y in zip(columns[j], columns[r])]
        pivots.append(v)
    for i, row in enumerate(b):
        for j, x in enumerate(row):
            assert x == (p**pivots[i] if i == j and i < len(pivots) else 0)
    gens = []
    for j, col in enumerate(columns):
        v = pivots[j] if j < len(pivots) else prec
        if v:
            g = [(x*p**(prec-v)) % mod for x in col]
            assert all(sum(x*y for x, y in zip(row, g)) % mod == 0 for row in a)
            gens.append(g)
    assert gens
    return [min(val(g[j]) for g in gens) for j in range(n)]


def test(z, p, d, stats, prec=40):
    assert len(set(z)) == len(z)
    z = sorted(z, key=lambda n: tuple(n//p**r % p for r in range(24)))
    k = len(z)
    m = k//2
    arcs = webs(0, k)
    polys = [terms(web) for web in arcs]
    # Substitution V_i -> V_i + t z_i U_i: a target mask t contains
    # its input mask s and has coefficient product_{i in t-s} z_i.
    products = [1]
    for x in z:
        products += [a*x for a in products]
    jet = [[sum(v*products[t ^ s] for s, v in poly.items() if s & t == s)
            for poly in polys] for r in range(m+d+1, k+1) for t in masks(k, r)]
    got = smith(jet, len(arcs), p, prec)
    cuts = clusters(z, p)
    has_three = False
    for a, b, c in combinations(cuts, 3):
        if not (a & b or b & c or a & c):
            has_three = True
    stats['three_disjoint'] += int(has_three)
    for web, v, poly in zip(arcs, got, polys):
        gains = [max(0, sum(((a >> i) ^ (a >> j)) & 1 for i, j in web)-d)
                 for a in cuts]
        need = (sum(gains)+1)//2
        assert need < prec and v >= need, (z, p, d, web, need, v)
        stats['coordinates'] += 1
        stats['positive'] += int(need > 0)
        stats['sharp'] += int(v == need > 0)
        stats['max_bound'] = max(stats['max_bound'], need)
        for s in poly:
            amount = sum(max(0, abs(2*(a & s).bit_count()-a.bit_count())-d)
                         for a in cuts)
            assert amount <= sum(gains)
            stats['transversals'] += 1
    stats['cases'] += 1


def main():
    rng = Random(88001)
    stats = Counter()
    for p in (2, 3, 5, 7):
        stock = [0, p, p*p, p+p*p, 1, 1+p, 1+p*p, 1+p+p*p, 2, 2+p]
        if len(set(stock)) < 10:
            stock[-2:] = [1+2*p*p, 2*p*p]
        for d in (1, 2, 3):
            test(stock, p, d, stats)
            test([i+p**3*j for i in range(3) for j in range(4)], p, d, stats)
            for _ in range(3):
                z = rng.sample(range(p**6), 10)
                test([x*p+1 for x in z], p, d, stats)
    assert all(stats[k] for k in ('sharp', 'positive', 'three_disjoint'))
    print(dict(sorted(stats.items())))


if __name__ == '__main__':
    main()
