#!/usr/bin/env python3
"""Exact finite checks, not verification of a near-sixth asymptotic hypothesis."""
from collections import defaultdict
from fractions import Fraction
from itertools import product
import cmath
import math


def grid(x, pitch, width, origin):
    return x % pitch, (x - origin) // width


def run(f, X, params):
    layers = []
    for d, width, origin in params:
        cells = defaultdict(list)
        for x in X:
            cells[grid(x, d, width, origin)].append(x)
        chords = [(x, y) for cell in cells.values() for x, y in product(cell, repeat=2) if x != y]
        data = defaultdict(list)
        for (x, y), (z, w) in product(chords, repeat=2):
            v = f(x) - f(y) + f(z) - f(w)
            t = (y - x) ** 3 + (w - z) ** 3
            assert v % d == t % d**3 == 0
            data[v].append((x, y, z, w, t))
        layers.append(data)
        for theta in (0, 0.0123, 0.343):
            U = sum(abs(sum(cmath.exp(2j * math.pi * theta * f(x)) for x in cell)) ** 2
                    for cell in cells.values())
            pred = sum(len(T) * cmath.exp(2j * math.pi * theta * v) for v, T in data.items())
            assert abs(pred - (U - len(X)) ** 2) < 1e-6 * (1 + abs(pred))
    proper = nonzero = 0
    D = math.lcm(params[0][0], params[1][0])
    for v in layers[0].keys() & layers[1].keys():
        assert v % D == 0
        for u, w in product(layers[0][v], layers[1][v]):
            if len(set(u[:4] + w[:4])) < 8:
                continue
            proper += 1
            nonzero += bool(v)
    assert proper > 0 and nonzero > 0

    # Exactly diagonal-clipped true score fibres, separately for every theta.
    matched = true_nonzero = 0
    for p in (5, 7, 11, 17):
        for v, layer in layers[0].items():
            c = defaultdict(int)
            for *_, t in layer:
                c[t % p] += 1
            C = sum(z*z for z in c.values())
            a = Fraction(len(layer)**2, p*C)
            assert 0 < a <= 1
            assert p*a*C == len(layer)**2
            matched += C
            if p == 7:
                true_nonzero += sum(
                    (A[4]-B[4]) % p == 0 and A[4] != B[4] and len(set(A[:4]+B[:4])) == 8
                    for A, B in product(layer, repeat=2))
    return proper, nonzero, matched, true_nonzero


def product_decoder(f, X):
    stats = defaultdict(list)
    for a, b, c, d in product(X, repeat=4):
        t0 = (b-a)**3 + (d-c)**3
        t1 = (d-a)**3 + (b-c)**3
        Delta = 3*(a-c)*(b-d)*(b+d-a-c)
        assert t1-t0 == Delta
        v = f(a)-f(b)+f(c)-f(d)
        if Delta or (a != c and b != d and v):
            key = v, Delta
            stats[key].append((a,b,c,d))
    translated = 0
    for (v, Delta), V in stats.items():
        if not Delta:
            assert all(a+c == b+d for a,b,c,d in V)
            continue
        shapes = defaultdict(list)
        for a,b,c,d in V:
            shapes[(a-c,b-d,b+d-a-c)].append((a,b,c,d))
        assert all(len(L) <= 2 for L in shapes.values())
        for L in shapes.values():
            w = L[0]
            assert all(len({x-y for x,y in zip(u,w)}) == 1 for u in L)
            translated += len(L) > 1
    assert translated > 0
    print("exact orientation-product fibres", len(stats), "two-translation shapes", translated)


def modular_product_gram():
    for p in (5, 7, 11, 17):
        rows = [(r, A) for r in range(1,p) for A in range(p)]
        columns = rows
        roots = [cmath.exp(2j*math.pi*u/p) for u in range(p)]
        for u in (1, 2):
            c = 3*u
            for i, (r, A) in enumerate(rows):
                for s, B in rows[max(0, i-3):i+4] + rows[:3]:
                    hist = [0]*p
                    for v, C in columns:
                        hist[(c*v*((r-s)*C - r*A+s*B)) % p] += 1
                    if r != s:
                        assert len(set(hist)) == 1
                    else:
                        expect = p*(p-1) if A == B else -p
                        assert abs(sum(h*z for h,z in zip(hist,roots)) - expect) < 1e-6
        print("true field product Gram rows", p, len(rows))


if __name__ == "__main__":
    X = (1, 2, 4, 6, 7, 9, 10, 12, 14, 17, 18, 19, 20, 22, 24, 26, 28)
    # Genuine nonzero true lag 6552: (12,10),(24,20) vs (9,1),(18,2).
    records = run(lambda x: x**3, X, ((2, 30, 0), (4, 32, -1)))
    print("pure: proper, nonzero v, native matched, proper native nonzero A3 =", records)
    # A genuine nonzero linear term after depressing the cubic.
    X = tuple(range(1, 31))
    records = run(lambda x: x**3 + x, X, ((1, 30, 1), (1, 30, 1)))
    assert records[-1] > 0
    print("nonpure: proper, nonzero v, native matched, proper native nonzero A3 =", records)

    product_decoder(lambda x: 2*x**3+3*x**2-5*x+1, tuple(range(-9, 9)))

    modular_product_gram()
