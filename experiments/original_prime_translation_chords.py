"""Exact finite controls for the prime-translation argument. No exponent fit."""
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from math import comb, prod


def add(x, y):
    return x[0] + y[0], x[1] + y[1]


def sub(x, y):
    return x[0] - y[0], x[1] - y[1]


def cross(x, y):
    return x[0] * y[1] - x[1] * y[0]


def sumset(X, Y):
    return {add(x, y) for x, y in product(X, Y)}


def diffset(X, Y):
    return {sub(x, y) for x, y in product(X, Y)}


def poly_sample(B):
    V = diffset(B, B)
    W = sumset(V, B)
    m, N, L, K = len(B), len(V), len(W), 2
    assert N >= m and L <= len(diffset(V, V))
    assert len({x[0] for x in B}) == m
    assert all(y % p == 0 for p, y in B)
    # Exhaust all size-2 subsets of W. Use a genuine interpolation
    # using both coordinates (the affine line through two distinct points).
    hist = {x: Counter() for x in V}
    match, nonzero = 0, 0
    for a, b in combinations(W, K):
        direction = sub(a, b)
        assert direction != (0, 0)
        for x in V:
            keys = [v[0] for v in B if add(x, v) in (a, b)]
            hist[x][len(keys)] += 1
            val = cross(direction, sub(x, b))
            div = prod(keys)
            assert val % div == 0
            if abs(val) < div:
                assert val == 0
            if len(keys) == K:
                match += 1
                nonzero += val != 0
    mean = Q(K*m, L)
    for h in hist.values():
        assert sum(h.values()) == comb(L, K)
        assert all(h[i] == comb(m, i)*comb(L-m, K-i) for i in range(K+1))
        assert sum(Q(i*c, comb(L, K)) for i, c in h.items()) == mean
        var = sum(Q(c, comb(L, K))*(i-mean)**2 for i, c in h.items())
        assert var == mean*(1-Q(m, L))*Q(L-K, L-1) <= mean
    # At tiny sizes having divisibilities need not force exact zero.
    assert match == N*comb(m, 2) and nonzero
    for v in diffset(V, V) - {(0, 0)}:
        by_line = Counter(cross(v, x) for x in B)
        rows = Counter(cross(v, x) for x in V)
        assert max(rows.values()) * len(by_line) <= L
        assert max(rows.values()) * m <= max(by_line.values()) * L
    # On a quadratic translate the common-points bound is visible directly.
    anchor = min(B)
    parabola = {x for x in V if x[1]+anchor[1] == (x[0]+anchor[0])**2}
    if all(g == p*p for p, g in B):
        assert len(parabola) >= m
    mult = Counter(sub(x, y) for x, y in combinations(sorted(parabola), 2))
    assert max(mult.values(), default=0) <= 1
    return m, N, L, match, nonzero


def raw_chords(X, f):
    C = [(x-y, f(x)-f(y)) for y, x in combinations(sorted(X), 2)]
    mult = Counter(u for u, _ in C)
    G = set(C)
    GG = sumset(G, G)
    L = defaultdict(set)
    for h, v in GG:
        L[h].add(v)
    Z = {a-b for row in L.values() for a, b in product(row, repeat=2)}
    assert 0 in Z
    good, discarded, conflicts = 0, 0, 0
    for D in range(1, max(mult)+1):
        B = {}
        for h, v in C:
            if h % D == 0 and h//D in (5, 7, 11, 13, 17, 19):
                assert v % h == 0
                B.setdefault(h//D, v//D)
        if len(B) < 2:
            continue
        bad = any(z and 2*z % D == 0 for z in Z)
        if bad:
            discarded += 1
        else:
            good += 1
        for (p, g), (q, j) in combinations(B.items(), 2):
            assert (q*g-p*j) % (p*q) == 0
        rows = {}
        for (p, g), (q, j) in product(B.items(), repeat=2):
            v = g+j-rows.setdefault(p+q, g+j)
            if v:
                assert D*v in Z and bad
                conflicts += 1
    return len(C), len(G), len(Z), good, discarded, conflicts


def energy(X):
    sums = Counter(sum(x**3 for x in v) for v in product(X, repeat=4))
    return sum(x*x for x in sums.values())


def square_companion():
    # Compare the positive pairs, not just the oriented chords.
    for D in (3, 5, 6):
        tab = []
        for p in (11, 13, 17, 19):
            x, y = D*(41+p)//2, D*(41-p)//2
            tab.append((p, x, y))
        for (p, x, y), (q, z, w) in combinations(tab, 2):
            assert x+y == z+w
            v = x*x+y*y-z*z-w*w
            assert 2*v == D*D*(p*p-q*q) != 0 and 2*v % D == 0


if __name__ == "__main__":
    square_companion()
    n = 12
    X, Y = range(1, n+1), range(n, n*n+1, n)
    T = energy(X)
    assert T == energy(Y) and 4*T >= n**5
    keys = (11, 13, 17, 19)
    f = lambda x: 2*x**3 - 7*x*x + 3*x + 1
    S = [poly_sample({(p, f(3+D*p)-f(3)) for p in keys}) for D in (1, 3)]
    S += [poly_sample({(p, p*p) for p in keys})]
    teeth = [3] + [3+17*p for p in keys]
    cols = [raw_chords(A, f) for A in (range(1, 23), teeth, [1, 11, 100, 114], [1, 8, 17, 27, 43, 75, 122])]
    assert any(x[-1] for x in cols)
    assert any(x[-2] for x in cols)
    assert any(x[-3] for x in cols)
    print("PASS prime shift V/W exact matches, mean, variance, parallel rows", S)
    print("PASS true chords and dilated fifth scale", n, T, cols)
