"""Exact finite arithmetic for the profile continuation, not a power fit."""
from collections import Counter
from functools import lru_cache
from itertools import combinations, product
from math import comb, gcd, prod


@lru_cache(maxsize=None)
def valuations(n):
    ans, d = [], 2
    while d * d <= n:
        e = 0
        while n % d == 0:
            e += 1
            n //= d
        if e:
            ans.append((d, e))
        d += 1
    if n > 1:
        ans.append((n, 1))
    return tuple(ans)


def matrix_checks():
    # Literal positive books. The identities here do not require the
    # squarefree private palettes used for the asymptotic deletion.
    h = 29
    x = [z for a in range(1, 8) for z in (a, h-a)]
    y = [h-a for a in x]
    k, m = len(x), len(x) // 2
    assert all(gcd(a, b) == 1 for a, b in zip(x, y))
    # Three disjoint switches between reciprocal pairs, plus one free slot.
    c = {}
    for bits in product([0, 1], repeat=4):
        S = {4*j + 2*bits[j] + t for j in range(3) for t in range(2)}
        S.add(12 + bits[3])
        c[frozenset(S)] = (-1) ** sum(bits[:3])
    assert all(len(S) == m for S in c)
    common = prod(y)
    M = {S: prod(x[i] if i in S else y[i] for i in range(k)) for S in c}
    assert len(set(M.values())) == 2
    A = gcd(*M.values())
    assert A > 1 and gcd(h, A) == 1
    profiles = {}
    for S in c:
        v = Counter()
        for i in S:
            v.update(dict(valuations(x[i])))
            v.subtract(dict(valuations(y[i])))
        key = tuple((p, e) for p, e in sorted(v.items()) if e)
        assert profiles.setdefault(key, M[S]) == M[S]
        n = common * prod(p ** e for p, e in key if e > 0)
        assert n == M[S] * prod(p ** (-e) for p, e in key if e < 0)
    assert len(profiles) == len(set(M.values()))

    def pinned(I, power):
        return sum(w * M[S] ** power for S, w in c.items() if I <= S)

    stats = Counter()
    for j in range(5):
        for ix in combinations(range(k), j):
            I = frozenset(ix)
            if j <= 2:
                assert not pinned(I, 0) and not pinned(I, 1)
                for value in set(M.values()):
                    assert sum(w for S, w in c.items() if I <= S and M[S] == value) == 0
                stats["zero profile pins"] += 1
            coeff = [0] * (m + 1)
            for S, w in c.items():
                if not I <= S:
                    continue
                for t in range(m+1):
                    for J in combinations(S, t):
                        coeff[t] += (-1) ** (m-t) * w * (common // prod(y[i] for i in J))
            assert sum(a*h**t for t, a in enumerate(coeff)) == pinned(I, 1)
            if j <= 2:
                assert not any(coeff[:3-j])
                assert pinned(I, 1) % (A*h**(3-j)) == 0
            if j <= 3:
                for n in range(4):
                    ext = sum(pinned(I | {i}, n) for i in range(k) if i not in I)
                    assert ext == (m-j)*pinned(I, n)
                    stats["pin extensions"] += 1
            stats["arithmetic expansions"] += 1
            stats["nonzero evaluations"] += int(pinned(I, 1) != 0)
    assert stats["nonzero evaluations"]
    return dict(stats)


def recover_products():
    h = 23
    xs = [1, 2, 4, 6, 9, 10, 13, 14]
    weights = Counter()
    for i, S in enumerate(combinations(range(len(xs)), 4)):
        n = prod(x if j in S else h-x for j, x in enumerate(xs))
        weights[n] += (i % 5) - 2
    values = list(weights)
    moments = [sum(w*n**j for n, w in weights.items()) for j in range(len(values))]
    for n in values:
        # Integer-scaled row of the inverse Vandermonde matrix.
        poly = [1]
        scale = 1
        for m in values:
            if n == m:
                continue
            scale *= n-m
            poly = [b-m*a for a, b in zip(poly + [0], [0] + poly)]
        assert scale and sum(a*b for a, b in zip(poly, moments)) == scale * weights[n]
    return len(values)


def newton():
    checked = 0
    for p, a, E in [(2, 1, 9), (2, 3, 6), (3, 2, 5), (5, 1, 6), (7, 1, 3)]:
        q = p ** a
        mod = p ** E
        for u in range(q):
            values = [int(x == u) for x in range(q)]
            coeffs = []
            for d in range(q * E):
                coeffs.append(values[0])
                values = [(values[(i+1) % q] - v) % mod for i, v in enumerate(values)]
                if not (d+1) % q:
                    assert all(v % (p ** ((d+1)//q)) == 0 for v in values)
            assert not any(values)
            for n in list(range(4*q*E)) + [10**12, 10**30+113]:
                val = sum(v*comb(n, j) for j, v in enumerate(coeffs))
                assert val % mod == int(n % q == u)
                checked += 1
    return checked


if __name__ == "__main__":
    print(matrix_checks())
    print("integer Vandermonde rows:", recover_products())
    print("prime-power Newton filters:", newton())
