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
