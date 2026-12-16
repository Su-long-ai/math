#!/usr/bin/env python3
"""Exact checks for local bracket ideals and GL2 multilinear substitution.

Tiny literal rows do not have the asymptotic concentration of the argument.
"""
from itertools import combinations, permutations, product
from math import gcd, lcm, prod


def factors(n):
    ps = set()
    for p in range(2, n + 1):
        if p*p > n:
            break
        if n % p == 0:
            n //= p
            assert n % p
            ps.add(p)
    if n > 1:
        ps.add(n)
    return ps


def matchings(slots):
    if not slots:
        yield ()
        return
    first, *rest = slots
    for j in rest:
        for other in matchings([s for s in rest if s != j]):
            yield ((first, j),) + other


def expand(matching):
    out = {}
    for bits in product((0, 1), repeat=len(matching)):
        s = frozenset(pair[b] for pair, b in zip(matching, bits))
        out[s] = (-1)**sum(bits)
    return out


def det(a, b):
    return a[0]*b[1] - a[1]*b[0]


def pair_lift(matching, moduli):
    coeff = expand(matching)
    return lcm(*(moduli[s] for s in coeff))


def run(h, xs):
    slots = frozenset(range(len(xs)))
    k = len(xs)
    m = k // 2
    top = frozenset(range(m, k))
    xy = [(x, h-x) for x in xs]
    a = [factors(x) for x, _ in xy]
    b = [factors(y) for _, y in xy]
    assert not set.union(*a) & set.union(*b)
    assert all(gcd(x, y) == 1 for x, y in xy)
    scopes = {p: frozenset(i for i in slots if p in a[i] | b[i])
              for p in set.union(*a, *b)}
    common = prod(p**(len(j)//2) for p, j in scopes.items())
    assert gcd(common, h) == 1
    masks = [frozenset(s) for s in combinations(slots, m)]
    mon = {s: prod(x if i in s else y for i, (x, y) in enumerate(xy))
           for s in masks}
    d = {s: common // gcd(common, mon[s]) for s in masks}
    sym = {s: lcm(d[s], d[slots-s]) for s in masks}
    residual = {s: sym[s] // gcd(sym[s], sym[top]) for s in masks}
    assert residual[top] == 1
    nproj = nmatch = njet = nnonzero = 0
    for s in masks:
        assert sym[s] == prod(p**(abs(2*len(s & j)-len(j))//2)
                              for p, j in scopes.items())
        for moduli in (sym, residual):
            attained = [pair_lift(tuple(zip(sorted(s), z)), moduli)
                        for z in permutations(slots-s)]
            assert gcd(*attained) == moduli[s]
            nproj += 1

    # Scale the inverse anchor chart by det(A+, A-); no fractions needed.
    plus, minus = xy[-1], xy[0]
    scale = det(plus, minus)
    chart = lambda z: (det(z, minus), det(plus, z))
    basis = [(scale, 0) if i in top else (0, scale) for i in slots]
    zz = [chart(z) for z in xy]
    errors = [(v[0]-w[0], v[1]-w[1]) for v, w in zip(basis, zz)]
    for matching in matchings(sorted(slots)):
        c = expand(matching)
        mul = pair_lift(matching, sym)
        assert all(c[s] == (-1)**m*c[slots-s] for s in c)
        assert all((mul*mon[s]) % common == 0 for s in c)
        nmatch += 1
        snapped = 0
        for bits in product((0, 1), repeat=k):
            # Replace slots by the anchor-minus-original vectors,
            # then check both determinant and untouched-bracket ledgers.
            inputs = [errors[i] if bits[i] else zz[i] for i in slots]
            original = [tuple((plus if i in top else minus)[t] - xy[i][t]
                              for t in (0, 1)) if bits[i] else xy[i]
                        for i in slots]
            raw = prod(det(original[i], original[j]) for i, j in matching)
            value = prod(det(inputs[i], inputs[j]) for i, j in matching)
            assert value == scale**m * raw
            assert raw % h**max(0, m-sum(bits)) == 0
            snapped += value
            njet += 1
            nnonzero += int(value != 0)
        assert snapped == c.get(top, 0)*scale**k
    return nproj, nmatch, njet, nnonzero, sym[top], max(sym.values()), max(residual.values())


def main():
    rows = [(106, (17, 19, 35, 37, 47, 65, 77, 83)),
            (118, (21, 29, 33, 39, 47, 57, 77, 87))]
    totals = [0]*4
    for h, xs in rows:
        result = run(h, xs)
        totals = [u+v for u, v in zip(totals, result[:4])]
        print("h, D0, Dmax, max residual", h, *result[4:])
    print("projection ideals, matchings, chart tests, nonzero", totals)


if __name__ == "__main__":
    main()
