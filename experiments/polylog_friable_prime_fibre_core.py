#!/usr/bin/env python3
"""Finite-group checks (numerical waves and exact path counts) of the real prime fibre core argument."""

from cmath import exp, pi
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product
from math import factorial, prod


def smooth(n):
    for p in (2, 3, 5, 7):
        while n % p == 0:
            n //= p
    return n == 1


def waves(stock, q):
    roots = [exp(2j*pi*a/q) for a in range(q)]
    return [sum(roots[t*n % q] for n in stock) for t in range(q)]


def close(x, y):
    return abs(x-y) < 1e-7 * (1 + abs(y))


def shell(x):
    if x < 2**-18:
        return None
    a = 1.0
    while x < a:
        a /= 2
    while x >= 2*a:
        a *= 2
    return a


def projections():
    primes = [2, 3, 5, 7]
    q, t = prod(primes), 83
    stock = [n for n in range(1, t+1) if smooth(n)]
    r = Counter(a-b for a in stock for b in stock)
    f = waves(stock, q)
    e = sum(c*c for c in r.values())
    assert q > 2*t
    assert close(sum(abs(z)**4 for z in f)/q, e)
    bins = count = 0
    for p in primes:
        g = waves([n//p for n in stock if n % p == 0], q)
        b = [g[p*a % q] for a in range(q)]
        moment2 = moment4 = mark = 0
        for base in range(q//p):
            orbit = list(range(base, q, q//p))
            assert len(orbit) == p
            assert close(sum(f[x] for x in orbit)/p, b[base])
            assert all(close(b[x], b[base]) for x in orbit)
            a2 = sum(abs(f[x])**2 for x in orbit)/p
            moment2 += p*a2*a2
            moment4 += p*abs(b[base])**4
            chosen = defaultdict(list)
            for x in orbit:
                z = f[x]
                v = shell(abs(z))
                pairing = (z.conjugate()*b[x]).real
                mark += pairing*abs(z)**2
                if v is None or abs(b[x]) < 2**-18 or pairing <= 0:
                    continue
                ratio, cosine = shell(abs(b[x])/abs(z)), shell(pairing/abs(z*b[x]))
                if ratio and cosine:
                    chosen[v, ratio, cosine].append(x)
            lower = 0
            for (v, ratio, cosine), pts in chosen.items():
                density = Q(len(pts), p)
                lower += v**4 * float(density)**2
                assert (v*ratio)**4 <= abs(b[base])**4 + 1e-6
                for x in pts:
                    assert (f[x].conjugate()*b[x]).real >= v*v*ratio*cosine-1e-6
                bins += 1
            assert lower <= a2*a2+1e-6
        assert close(moment2/q, sum(v*v for n, v in r.items() if n % p == 0))
        assert close(mark/q, sum(r[x-y] for x in stock for y in stock if x % p == 0))
        r2 = Counter(a-b for a in stock for b in stock if a % p == b % p == 0)
        assert close(moment4/q, sum(c*c for c in r2.values()))
        count += q//p
    for d in (169, 197, 210, 256):
        for offset in (Q(0), Q(7, 37), Q(3, 137)):
            vals = [sum(exp(2j*pi*float((offset + Q(j, d))*n % 1)) for n in stock) for j in range(d)]
            assert close(sum(abs(x)**4 for x in vals)/d, e)
    return count, bins


def peel_and_walk():
    primes = [3, 5, 7, 11]
    n = prod(primes)
    # Start with a dense induced set plus sparse vertex/fibre defects.
    universe = {a for a in range(n) if a % 13 not in (0, 1)}
    fibres = {}
    for p in primes:
        for a in range(n//p):
            block = set(range(a, n, n//p)) & universe
            if block:
                fibres[p, a] = block
    for a in range(26, 75):
        for key in fibres:
            if key[0] != 3:
                fibres[key].discard(a)
    original = {key: len(b) for key, b in fibres.items() if b}
    fibres = {key: b for key, b in fibres.items() if b}
    initial = sum(original.values())
    # A stronger point threshold here than required by the asymptotic lemma.
    low = Q(initial, 3*len(universe))
    while True:
        degree = Counter(x for b in fibres.values() for x in b)
        bad = {x for x in universe if degree[x] < low}
        thin = {key for key, b in fibres.items() if 4*len(b) < original[key]}
        if not bad and not thin:
            break
        universe -= bad
        fibres = {key: b-bad for key, b in fibres.items() if key not in thin}
    assert sum(map(len, fibres.values())) >= Q(5, 12)*initial
    assert all(degree[x] >= low for x in universe)
    edges = defaultdict(list)
    for (p, a), b in fibres.items():
        for x in b:
            edges[x].extend((p, y) for y in b if x != y)
    root = min(universe)
    paths = [(root, ())]
    count = 0
    for length in range(1, len(primes)+1):
        paths = [(y, labels+(p,)) for x, labels in paths for p, y in edges[x] if p not in labels]
        assert len(paths) == len(set(paths))
        for endpoint, labels in paths:
            assert Q(endpoint-root, n).denominator == prod(labels)
        assert len(paths) <= factorial(length)*len({x for x, _ in paths})
        count += len(paths)
    return count


def high_support():
    # Small unequal alphabets; check the vanishing and the centering estimate.
    sizes, t, q = (5, 7, 11, 13), (0, 1, 2, 0), 3
    m = len(sizes)
    k = max(Counter(t).values())
    raw, g = {}, {}
    budget = 0
    for i, p in enumerate(sizes):
        for a in range(q):
            z = [exp(2j*pi*((t[i]+a)*x % q)/q) for x in range(p)]
            b = sum(z)/p if (t[i]+a) % q else 0
            raw[i, a] = z
            g[i, a] = [u-b for u in z]
            budget += abs(b)**2
        assert sum(abs(sum(g[i, a])/p) for a in range(q) if (t[i]+a) % q) < 1e-8
    assert budget <= sum(q*q/(p*p) for p in sizes)
    for mask in product((0, 1), repeat=m):
        if sum(mask) <= k:
            continue
        for a in range(q):
            assert abs(prod(sum(g[i, a])/sizes[i] for i in range(m) if mask[i])) < 1e-8
    diff = 0
    for x in product(*(range(p) for p in sizes)):
        un = sum(prod(raw[i, a][x[i]] for i in range(m)) for a in range(q))
        centered = sum(prod(g[i, a][x[i]] for i in range(m)) for a in range(q))
        assert close(abs(un), q if sum(x) % q == 0 else 0)
        diff += abs(un-centered)**2
    assert diff/prod(sizes) <= q*budget+1e-7
    return prod(sizes)


if __name__ == "__main__":
    orbits, bins = projections()
    paths = peel_and_walk()
    pts = high_support()
    print(f"PASS: {orbits} prime fibres, {bins} positive bins, 12 whole-grid moments, "
          f"{paths} distinct-prime paths, {pts} unequal-alphabet inputs")
