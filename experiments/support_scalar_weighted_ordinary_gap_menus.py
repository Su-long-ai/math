#!/usr/bin/env python3
"""Exact, finite checks of the original scalar weighted ordinary-gap lemma."""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import isqrt
from random import Random


def divisors(n):
    n = abs(n)
    assert n
    ans = set()
    for u in range(1, isqrt(n) + 1):
        if n % u == 0:
            ans.update((u, -u, n // u, -n // u))
    return ans


def decode(d, sign, kap, rows, limit):
    out = set()
    if sign == -1:
        if d % 3:
            return out
        for h in divisors(d // 3) & rows.keys():
            d1 = d // (3 * h)
            for k in divisors(d1):
                s = d1 // k
                if (s - h + k) % 2 == 0:
                    x = (s - h + k) // 2
                    y = x - k
                    if x in rows[h] and y in rows[h]:
                        out.add((h, x, y))
    else:
        for k in divisors(2 * d):
            n3 = (2 * d) // k - k * k - 4 * kap
            if n3 < 0 or n3 % 3:
                continue
            n = n3 // 3
            for h in rows:
                s2 = n - h * h
                if s2 < 0:
                    continue
                s0 = isqrt(s2)
                if s0 * s0 != s2:
                    continue
                for s in {s0, -s0}:
                    if abs(s) <= 2 * limit and (s - h + k) % 2 == 0:
                        x = (s - h + k) // 2
                        y = x - k
                        if x in rows[h] and y in rows[h]:
                            out.add((h, x, y))
    return out


def convolve(x, y):
    a = Counter()
    for u, c in x.items():
        for v, d in y.items():
            a[u + v] += c * d
    return a


def masked_fourier(A, kap, rng):
    f = lambda x: x**3 + kap * x
    marks = {(x1 - x, x): complex(rng.randrange(-2, 3), rng.randrange(-2, 3))
             for x1, x in product(A, repeat=2) if x1 != x and rng.random() < .73}
    rows = defaultdict(dict)
    for (h, x), w in marks.items():
        if w:
            rows[h][x] = w
    stats = []
    for sign in (-1, 1):
        diffs = defaultdict(set)
        C, V = Counter(), Counter()
        diag = 0
        coef_squares = 0
        for h, row in rows.items():
            for x, w in row.items():
                C[f(x + h) + sign * f(x)] += w
                for y, z in row.items():
                    d = f(x + h) + sign * f(x) - f(y + h) - sign * f(y)
                    k, s = x - y, x + y + h
                    assert (d == 3 * h * k * s if sign == -1 else
                            2 * d == k * (3 * (s * s + h * h) + k * k + 4 * kap))
                    assert (d == 0) == (x == y)
                    if x != y:
                        diffs[d].add((h, x, y))
                        V[d] += w * z.conjugate()
                        coef_squares += int(abs(w * z.conjugate())**2 + .5)
                    else:
                        diag += int(abs(w)**2 + .5)
        for d, tuples in diffs.items():
            assert decode(d, sign, kap, rows, max(map(abs, A))) == tuples
        assert sum(int(abs(c)**2 + .5) for c in V.values()) <= (
            max(map(len, diffs.values())) * coef_squares)
        assert diag == sum(int(abs(w)**2 + .5) for row in rows.values() for w in row.values())
        # Check the exact L4 Fourier identity by two ways of squaring C:
        # absolute square vs analytic square, both with complex static weights.
        cor = convolve(C, {-d: w.conjugate() for d, w in C.items()})
        sq = convolve(C, C)
        norm = lambda vec: sum(int(abs(w)**2 + .5) for w in vec.values())
        assert norm(cor) == norm(sq)
        stats.append((len(diffs), max(map(len, diffs.values()))))
    return stats


def private_fixture(kap):
    f = lambda x: x**3 + kap * x
    by = defaultdict(list)
    for q in combinations(range(3, 46), 4):
        s = sum(map(f, q))
        for r in by[s]:
            if not set(q).intersection(r):
                return sorted(q + r)
        by[s].append(q)
    raise AssertionError("missing literal all-private seed")


def octet_ledger(A, kap):
    f = {x: x**3 + kap * x for x in A}
    T4 = defaultdict(list)
    for Q in product(A, repeat=4):
        T4[sum(f[x] for x in Q)].append(Q)
    m = Counter(x - y for x in A for y in A)
    signed = (1, 1, 1, 1, -1, -1, -1, -1)
    slots = tuple(combinations(range(8), 2))
    by_slot = Counter()
    count = union = private = passed = 0
    for pairs in T4.values():
        for E, F in product(pairs, repeat=2):
            X = E + F
            assert sum(a * f[x] for a, x in zip(signed, X)) == 0
            changes = set()
            for ij in slots:
                i, j = ij
                h = X[i] - X[j]
                if h and m[h] > 2:
                    by_slot[ij] += 1
                    changes.add(ij)
            count += 1
            union += bool(changes)
            private += (len(set(X)) == 8)
            passed += not changes and len(set(X)) == 8
    assert count == sum(len(q)**2 for q in T4.values()) and private > 0 and union > 0
    assert union <= sum(by_slot.values())
    v = Counter({f[x]: 1 for x in A})
    cv = Counter({-f[x]: 1 for x in A})
    for i, j in slots:
        C = Counter()
        for x, y in product(A, repeat=2):
            if x != y and m[x - y] > 2:
                C[signed[i] * f[x] + signed[j] * f[y]] += 1
        for a in range(8):
            if a not in (i, j):
                C = convolve(C, v if signed[a] > 0 else cv)
        assert C[0] == by_slot[i, j]
    return count, union, private, passed


if __name__ == "__main__":
    rng = Random(20261209)
    stats = []
    for k in (0, 7, -5, 13, -11, 24):
        A = sorted(rng.sample(range(5, 23), 10))
        stats.extend(masked_fourier(A, k, rng))
        stats.extend(masked_fourier([-x for x in A], k, rng))
    ledgers = []
    for k in (0, 7, -5):
        roots = private_fixture(k)
        # Include the literal 8-root witness and build a nonempty repeated-gap mask.
        A = sorted(set(roots + [roots[0] + 1, roots[1] + 1]))
        ledgers.append(octet_ledger(A, k))
    print(f"PASS {len(stats)} signed weighted masks; {sum(a for a,b in stats)} nonzero frequency fibres")
    print(f"PASS 84 one-mark counts on literal octets: {ledgers}")
