"""Finite arithmetic only; no asymptotic claims are inferred from this."""
from collections import Counter, defaultdict
from itertools import product
from math import gcd, isqrt


def sub(v, w):
    return tuple(a-b for a, b in zip(v, w))


def word_triples(Y, s):
    return {tuple(sum(y**j for y in word) for j in (1, 2, 3))
            for word in product(Y, repeat=s)}


def test_jet(q, a, b, c):
    assert a % q and q > 3
    regular = defaultdict(set)
    total = 0
    inventory = defaultdict(set)
    counts = Counter()
    for r in range(q):
        P = word_triples(range(-3, 5), 2)
        D = {sub(s, t) for s, t in product(P, repeat=2)}
        for h, U, V in D:
            if h % q:
                continue
            k = h//q
            u = 2*r*k+U
            v = (3*a*r*r+2*b*r+c)*k + (3*a*r+b)*U+a*q*V
            # Independent transformation of the three power sums.
            raw = q*h
            square = 2*r*q*h+q*q*U
            cube = 3*r*r*q*h+3*r*q*q*U+q**3*V
            assert (raw, square, a*cube+b*square+c*raw) == (q*q*k, q*q*u, q*q*v)
            assert (v-(3*a*r+b)*u-(c-3*a*r*r)*k) % q == 0
            assert U == u-2*r*k
            assert V == (v-(3*a*r*r+2*b*r+c)*k-(3*a*r+b)*U)//(a*q)
            regular[k, u, v].add(r)
            inventory[k].add((u, v))
            counts[k] += 1
            total += 1
    assert total == sum(map(len, regular.values()))
    for (k, u, v), rows in regular.items():
        assert len(rows) <= (2 if k % q else 1 if u % q or v % q else q)
    assert len(regular[0, 0, 0]) == q
    for k, points in inventory.items():
        extra = {(u, v) for u, v in points if not (k % q or u % q or v % q)}
        assert counts[k] <= (2 if k % q else 1)*len(points) + q*len(extra)
        for S, scale in ((points, q*q), (extra, q**3)):
            if not S:
                continue
            x, y = next(iter(S))
            moved = {(q*q*(u-x), q*q*(v-y)) for u, v in S}
            assert len(moved) == len(S)
            assert all(not (u % scale or v % scale) for u, v in moved)
    # All possible modular tangent roots including the quadratic extremum.
    seen = set()
    for k, u, v in product(range(q), repeat=3):
        roots = [r for r in range(q) if (v-(3*a*r+b)*u-(c-3*a*r*r)*k) % q == 0]
        seen.add(len(roots))
        assert len(roots) <= (2 if k else 1 if u or v else q)
    assert seen == {0, 1, 2, q}
    return q, total, len(regular), sorted(seen)


def thin(q, modular):
    Y = [1, 2, 3, 4, 6, 7, 8, 11, 13, 14, 21, 28]
    P = word_triples(Y, 2)
    def bad(P):
        return {sub(x, y) for x, y in product(P, repeat=2)
                if x != y and (x[0]-y[0]) % q == 0 and (modular or x[0] == y[0])}
    defects = bad(P)
    assert defects
    for ell in range(2, 20000):
        if any(ell % p == 0 for p in range(2, isqrt(ell)+1)) or ell == q:
            continue
        if all(gcd(*t) % ell for t in defects):
            break
    else:
        raise AssertionError("missing prime")
    cells = defaultdict(list)
    for y in Y:
        cells[y % ell].append(y)
    for row in cells.values():
        assert not bad(word_triples(row, 2))
    return modular, len(defects), ell, max(map(len, cells.values()))


def endpoint(q, A):
    # Finite model of the exact implication, not of the density quantifiers.
    table = {}
    for triple in product(A, repeat=3):
        key = sum(triple) % q
        s = tuple(sum(x**j for x in triple) % q for j in (1, 2, 3))
        a, b, c = s
        e2 = (a*a-b)*pow(2, -1, q) % q
        e3 = (c-a*b+a*e2)*pow(3, -1, q) % q
        assert all((x**3-a*x*x+e2*x-e3) % q == 0 for x in triple)
        if key in table:
            old, u = table[key]
            assert u == s and old == sorted(triple)
        table[key] = sorted(triple), s
    return q, len(A), len(table)


def tangent_box(q):
    R = isqrt(q)
    A = list(product(range(R), repeat=3))
    floor = R**3/q
    minimum = len(A)
    for r in range(q):
        f = lambda P: (P[2]-r*P[1]+r*r*P[0]) % q
        fibres = defaultdict(list)
        for P in A:
            fibres[f(P)].append(P)
        cell = max(fibres.values(), key=len)
        D = {sub(P, cell[0]) for P in cell}
        assert len(D) == len(cell) >= floor and all(f(P) == 0 for P in D)
        minimum = min(minimum, len(D))
    return q, R, minimum


def fifth(n):
    def count(d):
        r = Counter(sum((d*x)**3 for x in word)
                    for word in product(range(1, n+1), repeat=4))
        return sum(t*t for t in r.values())
    T = count(1)
    assert T == count(n) and 4*T >= n**5
    return n, T


if __name__ == "__main__":
    print("PASS genuine jet + one/two/alias", [test_jet(q, *coef)
          for q in (5, 7, 11, 13) for coef in [(1, 0, 0), (-2, 3, -5)]])
    print("PASS exact thinning", [thin(11, m) for m in [False, True]])
    print("PASS Newton endpoint", endpoint(257, [0, 1, 4, 16, 64]))
    print("PASS tangent box", [tangent_box(q) for q in [53, 101, 211]])
    print("PASS true fifth", fifth(15))
