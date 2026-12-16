"""Exact finite identities for centered ordinary scores and lattice ranks."""

from collections import Counter, defaultdict
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, product
from math import factorial, gcd, prod


def differences(words):
    items = list(words.items())
    return counter_sum((n - m, x * y) for n, x in items for m, y in items)


def counter_sum(pairs):
    out = Counter()
    for key, count in pairs:
        out[key] += count
    return out


def sq(v):
    return sum(x * x for x in v)


def centered(D, U):
    r = differences(Counter(D))
    n, W = len(D), sq(r.values())
    scores = Counter(d * q for d in D for q in range(1, U + 1))
    s = differences(scores)
    M = sq(s.values())
    gram = counter_sum((q * h, c) for h, c in r.items() for q in range(1, U + 1))
    assert gram.pop(0) == U * n
    lhs = sq(gram.values())
    rhs = 0
    W_a = {a: sum(c * c for h, c in r.items() if h and h % a == 0)
           for a in range(1, U + 1)}
    for q, t in product(range(1, U + 1), repeat=2):
        g = gcd(q, t)
        a, b = q // g, t // g
        joint = sum(c * r[a * (h // b)] for h, c in r.items() if h and h % b == 0)
        assert joint * joint <= W_a[a] * W_a[b]
        rhs += joint
    assert lhs == rhs
    assert rhs <= sum((U // g) * sum(W_a[a] for a in range(1, U // g + 1))
                      for g in range(1, U + 1))
    assert sum(W_a.values()) == sum(c * c * sum(h % a == 0 for a in range(1, U + 1))
                                    for h, c in r.items() if h)
    constant = U * U * n * s[0]
    cross = sum(c * s[h] for h, c in gram.items())
    assert M <= constant + U * cross
    assert cross * cross <= M * lhs
    assert W >= n * n and s[0] == sq(scores.values())
    return M, lhs


def weighted(D, weights):
    n, r = len(D), differences(Counter(D))
    W = sq(r.values())
    G = counter_sum((d * q, w) for d in D for q, w in weights.items())
    S = counter_sum((h * q, c * abs(w)) for h, c in r.items() for q, w in weights.items())
    A, B = sum(map(abs, weights.values())), sq(weights.values())
    g = differences(G)
    M = sq(g.values())
    assert S.pop(0) == A * n
    gram = sq(S.values())
    pairs = counter_sum((h * q, c ** 2 * w ** 2)
                        for h, c in r.items() if h for q, w in weights.items())
    assert sum(pairs.values()) == B * (W - n ** 2)
    for m, coeff in S.items():
        assert coeff ** 2 <= sum(m % q == 0 for q in weights) * pairs[m]
    cross = sum(c * g[h] for h, c in S.items())
    assert M <= A ** 2 * n * g[0] + A * cross
    assert cross ** 2 <= M * gram
    return M, gram


@lru_cache(None)
def ball(U):
    radius = 2 * U
    return sorted((sq(v), v) for v in product(range(-radius, radius + 1), repeat=4)
                  if sq(v) <= radius * radius and any(v))


def minor(v, w, i, j):
    return v[i] * w[j] - v[j] * w[i]


def independent(basis, v):
    if not basis:
        return True
    if len(basis) == 1:
        return any(minor(basis[0], v, i, j) for i, j in combinations(range(4), 2))
    if len(basis) == 2:
        a, b = basis
        return any(v[i] * minor(a, b, j, k) - v[j] * minor(a, b, i, k)
                   + v[k] * minor(a, b, i, j) for i, j, k in combinations(range(4), 3))
    return False


def dot(v, w):
    return sum(x * y for x, y in zip(v, w))


def classify(d, U, vectors, stats):
    basis = []
    points = 1
    for _, v in ball(U):
        if not dot(d, v):
            points += 1
            if independent(basis, v):
                basis.append(v)
    j = len(basis)
    assert j in (1, 2, 3)
    shortest = basis[0]
    support = [i for i, x in enumerate(shortest) if x]
    assert gcd(*shortest) == 1 and len(support) >= 2
    stats[j, len(support)] += len(vectors)
    minima2 = prod(sq(v) for v in basis)
    assert len(vectors) < points
    assert points ** 2 * minima2 <= ((8 * U) ** j * factorial(j)) ** 2
    if j == 3:
        g = gcd(*d)
        assert minima2 * g * g >= sq(d)
        normal = []
        for i in range(4):
            cols = [z for z in range(4) if z != i]
            a, b, c = basis
            e, f, k = cols
            normal.append((-1) ** i * (a[e] * minor(b, c, f, k)
                                       - a[f] * minor(b, c, e, k)
                                       + a[k] * minor(b, c, e, f)))
        assert all(normal[i] * d[0] == normal[0] * d[i] for i in range(4))
        assert normal[0] % (d[0] // g) == 0 and normal[0] != 0
    if j == 1:
        assert len(support) == 4
        assert all(not independent(basis, v) for v in vectors)
    if j == 2:
        assert sq(shortest) ** 2 <= minima2
        if len(support) == 2:
            i, k = support
            t = gcd(d[i], d[k])
            a, b = d[k] // t, d[i] // t
            assert gcd(a, b) == 1
            assert (a, b) == (abs(shortest[i]), abs(shortest[k]))
            seen = defaultdict(set)
            for v in vectors:
                w = b * v[i] + a * v[k]
                rest = [d[z] * v[z] for z in range(4) if z not in support]
                assert t * w + sum(rest) == 0
                if not w:
                    assert rest[0] == -rest[1] and d[i] * v[i] == -d[k] * v[k]
                    stats["zero merge"] += 1
                else:
                    stats["proper merge"] += 1
                seen[w].add((v[i], v[k]))
            assert max(map(len, seen.values())) <= 1 + (U - 1) // max(a, b)


def check(D, U, stats):
    M, lhs = centered(D, U)
    solutions = defaultdict(list)
    for d in product(D, repeat=4):
        for a, b, c, e in product(range(1, U + 1), repeat=4):
            v = (a, b, -c, -e)
            if dot(d, v) == 0:
                solutions[d].append(v)
    assert sum(map(len, solutions.values())) == M
    for d, vectors in solutions.items():
        classify(d, U, vectors, stats)
    return M, lhs


def exponents():
    beta = F(".7498")
    out = []
    for nu in [F(".75"), F(".754")]:
        c3 = 3 - F(8, 3) * nu
        c1 = 1 + (beta / 3 - F(1, 9)) * nu
        c2 = 2 - (F(14, 9) - 2 * beta / 3) * nu
        assert c2 > max(c1, c3)
        assert c2 < 3 * (1 - nu) + beta * nu
        mixed = (beta + c2) / 2
        heavy = mixed - F(1, 3)
        assert mixed < F(".9791")
        if nu == F(".754"):
            assert heavy < F(".6436")
        out.append((nu, c2, mixed, heavy))
    return out


if __name__ == "__main__":
    results = Counter()
    for labels, height in [((2, 3, 4, 5), 3), ((9, 11, 17, 20, 31), 2),
                           ((41, 49, 80, 88), 2), ((15, 20, 25, 30, 37), 2),
                           ((40, 23, 20, 43), 2), ((48, 54, 45, 57), 2)]:
        print(labels, height, check(labels, height, results),
              weighted(labels, {1: -3, 2: 1, 5: 7, 9: -2, 16: 1}))
    print(results)
    assert all(results[key] for key in [(1, 4), (2, 2), (2, 3), (2, 4),
                                        "zero merge", "proper merge"])
    assert sum(results[3, s] for s in range(2, 5))
    print(exponents())
