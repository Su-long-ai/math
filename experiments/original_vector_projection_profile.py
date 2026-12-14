"""Exact finite checks of the profile, thinning, and true raw-zero fibres."""
from collections import Counter, defaultdict
from itertools import product, combinations
from math import gcd


def add(A, B):
    return {(x+u, y+v) for x, y in A for u, v in B}


def diff(A):
    return {(x-u, y-v) for x, y in A for u, v in A}


def mod(A, p):
    return {(x % p, y % p) for x, y in A}


def line_counts(A):
    D = diff(A)
    directions = set()
    for x, y in D:
        if x < 0 or (x == 0 and y <= 0):
            continue
        g = gcd(x, y)
        directions.add((x//g, y//g))
    out = {}
    for a, b in directions:
        keys = {a*y-b*x for x, y in A}
        K = {(x, y) for x, y in D if a*y == b*x}
        assert len(A) <= len(keys)*len(K)
        out[a, b] = len(keys)
    return out


def profile(A):
    lines = line_counts(A)
    m = min(lines.values(), default=len(A))
    DA = diff(A)
    big = add(A, DA)
    counts = []
    for p in [2, 3, 4, 5, 7, 9, 11, 13, 17, 19]:
        bound = min(len(A), m*p, p*p)
        assert len(mod(A, p)) <= bound
        for a, b in lines:
            img = {(a*y-b*x) % p for x, y in A}
            K = {(x, y) for x, y in DA if a*y == b*x}
            assert len(img)*len(mod(K, p)) <= len(mod(big, p))
            assert len(K)*lines[a, b] <= len(big)
        counts.append((p, len(mod(A, p)), bound))
    return counts


def thin(A):
    big = add(A, diff(A))
    for q in (5, 7, 11, 13, 17):
        cell = defaultdict(set)
        for x, y in A:
            cell[(x+499*y) % q].add((x, y))
        A1 = max(cell.values(), key=len)
        assert len(A1)*len(cell) >= len(A)
        assert len(diff(A1))*len(cell) <= len(big)
        assert diff(A1) <= diff(A)
    return len(A), len(big)


def synthetic(B):
    A = {(i+B*j, i) for i, j in product(range(B), repeat=2)}
    for p in (5, 7, 11, 13, 17, 19, 25, 49, 121):
        if gcd(B, p) == 1:
            assert len(mod(A, p)) == min(B, p)**2
    assert len({x for x, y in A}) == B*B
    for t in (1, 2, 3):
        T = t*(B-1)
        assert len([i for i in range(-T, T+1) if i % B == 0]) <= 2*t+1
    return len(A)


def actual(X, s):
    table = defaultdict(set)
    f = lambda x: 3*x**3 - 7*x*x + 13*x - 5
    for word in product(X, repeat=s):
        table[sum(word)].add((sum(x*x for x in word), sum(f(x) for x in word)))
    H = set().union(*(diff(row) for row in table.values()))
    assert all((z+7*y) % 3 == 0 for y, z in H)
    out = []
    for p in (5, 7, 11, 13, 17, 19, 23):
        R = mod(H, p)
        supports = []
        for a, b in [(1, l) for l in range(p)]+[(0, 1)]:
            cells = defaultdict(list)
            for y, z in H:
                cells[(a*y+b*z) % p].append((y, z))
            assert len(cells)*p >= len(R)
            supports.append(len(cells))
        rows = defaultdict(dict)
        for y, z in H:
            rows[y % p][z % p] = (y, z)
        row = max(rows.values(), key=len)
        y0, z0 = next(iter(row.values()))
        recovered = set()
        for y, z in row.values():
            assert (y-y0) % p == 0
            recovered.add((z-z0) % p)
        assert len(recovered)*p >= len(R)
        out.append((p, len(R), min(supports), len(recovered)))
    return len(H), out


def fifth():
    n = 16
    def energy(t):
        pair = Counter((t*i)**3+(t*j)**3 for i, j in product(range(1, n+1), repeat=2))
        r = Counter()
        for a, x in pair.items():
            for b, y in pair.items():
                r[a+b] += x*y
        return sum(v*v for v in r.values())
    T = energy(1)
    assert T == energy(n) and 4*T >= n**5
    return n, T


if __name__ == '__main__':
    A = {(x, 3*x+y) for x in range(-8, 9) for y in (0, 1, 4)}
    print('PASS rational profile, all splitting inequalities', profile(A))
    print('PASS actual fibre thinning and mixed carry graph', thin(A), synthetic(12))
    print('PASS fifth-scale dilation', fifth())
    for X in (list(range(1, 14)), [2, 5, 6, 13, 27, 30, 31, 33, 41, 53, 80, 91, 121]):
        print('PASS raw zero, simultaneous slopes and pinned residue', actual(X, 3))
