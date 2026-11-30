#!/usr/bin/env python3
"""Exact rescaling and finite coefficient checks, not tests of decoupling."""

from collections import Counter
from fractions import Fraction
from itertools import product
from math import isqrt


def score(x):
    return x**3 - 2*x*x + 5*x + 1


def convolution(a, b):
    result = Counter()
    for u, c in a.items():
        for v, d in b.items():
            result[u + v] += c*d
    return result


def reflected(a):
    return Counter({-t: count for t, count in a.items()})


def profile(edges, sign1=1, sign2=-1):
    return Counter(sign1*score(x) + sign2*score(y) for x, y in edges)


def score_bank(A, X, H, center, width):
    original = {(x, y) for x, y in product(A, repeat=2)
                if x != y and abs(score(x) - score(y) - center) <= width
                and (x + y) % 2 == 1}
    compatible = {((x-X)//H, (y-X)//H) for x, y in original}
    enlarged = {(x, y) for x, y in product(A, repeat=2)
                if x != y and ((x-X)//H, (y-X)//H) in compatible}
    assert original <= enlarged
    return profile(original), profile(enlarged)


def check_rescaling():
    r, d, L = 10000, 7, 15
    N = L*L
    xs = [score(r+d*j) for j in range(L)]
    first = xs[1] - xs[0]
    second = xs[2] - 2*xs[1] + xs[0]
    scale = N*first
    theta = Fraction(N*second, first)
    assert 0 < theta <= 1
    scaled = [Fraction(a, scale) for a in xs]
    assert scaled[1] - scaled[0] == Fraction(1, N)
    for a, b, c in zip(scaled, scaled[1:], scaled[2:]):
        assert theta/(4*N*N) <= c-2*b+a <= 4*theta/(N*N)
    final_time = N*N/theta
    assert final_time/scale == Fraction(1, second)


def check_relative_and_adaptive_coefficients():
    X, H = 100, 7
    A = [100, 102, 105, 109, 113, 118]
    edges = [(x, y) for x, y in product(A, repeat=2) if x != y]
    all_scores = profile(edges)
    differences = convolution(all_scores, reflected(all_scores))
    W = X**2*H
    bins = {}
    for t, count in all_scores.items():
        bins.setdefault(t//W, Counter())[t] += count
    neighbor = Counter()
    for j, counts in bins.items():
        for h in (-1, 0, 1):
            neighbor += convolution(counts, reflected(bins.get(j+h, {})))
    for t, count in differences.items():
        if abs(t) <= W:
            assert neighbor[t] == count
    relative = sum(count**2 for t, count in differences.items() if abs(t) <= W)
    direct = 0
    for a, multiplicity in all_scores.items():
        band = Counter({v: count for v, count in all_scores.items() if abs(v-a) <= W})
        direct += multiplicity*convolution(band, differences)[a]
        # Two moving banks; the actual masks depend on the exposed score.
        G1, E1 = score_bank(A, X, H, a//2, W)
        G2, E2 = score_bank(A, X, H, -a//3, W)
        exact = convolution(convolution(G1, reflected(G2)), all_scores)[a]
        enlarged = convolution(convolution(E1, reflected(E2)), all_scores)[a]
        assert exact <= enlarged
    assert direct == relative


def check_stride_repairing():
    X, g = 200, 4
    A = [200, 202, 204, 209, 212, 213, 220, 225, 228, 232]
    J = max(1, isqrt(X//g))  # index bins inside one true common residue
    gap0, width = -20, 8
    original = {(x, y) for x, y in product(A, repeat=2)
                if x != y and (x-y) % g == 0 and abs(x-y-gap0) <= width}

    def cell(x):
        return x % g, (x//g)//J

    compatible = {(cell(x), cell(y)) for x, y in original}
    enlarged = {(x, y) for x, y in product(A, repeat=2)
                if (cell(x), cell(y)) in compatible}
    assert original <= enlarged
    assert all((x-y) % g == 0 for x, y in enlarged)
    assert all(sum(1 for a, b in compatible if a == v) <= 4
               for v in {cell(x) for x in A})
    # A re-pairing need not assign opposite scalar signs within each pair.
    profiles = [profile(original, *signs) for signs in ((1, 1), (-1, -1), (1, -1))]
    big = [profile(enlarged, *signs) for signs in ((1, 1), (-1, -1), (1, -1))]
    q0 = convolution(convolution(*profiles[:2]), profiles[2])
    q1 = convolution(convolution(*big[:2]), big[2])
    assert all(q1[v] >= count for v, count in q0.items())


if __name__ == '__main__':
    check_rescaling()
    check_relative_and_adaptive_coefficients()
    check_stride_repairing()
    print('Exact frequency scaling, shifted band coefficients, and true stride re-pairing passed.')
