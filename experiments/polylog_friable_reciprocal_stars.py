"""Two-spoke divisor identities and entropy covers on actual reciprocals."""

from collections import Counter, defaultdict
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, product
from math import lcm, prod

from polylog_friable_reciprocal_entropy import coordinates, entropy


def solutions(c, top, target):
    left = len(c) // 2
    bank = defaultdict(list)
    for xs in product(range(1, top + 1), repeat=left):
        bank[sum(F(a, x) for a, x in zip(c, xs))].append(xs)
    for ys in product(range(1, top + 1), repeat=len(c) - left):
        key = target - sum(F(a, y) for a, y in zip(c[left:], ys))
        for xs in bank.get(key, ()):
            yield xs + ys


def star_recovery(q, z, terms, rho, stats):
    for center in range(len(q)):
        leaves = sorted(set(range(len(q))) - {center})
        for i, j in combinations(leaves, 2):
            a = z.get(tuple(sorted((center, i))), 1)
            b = z.get(tuple(sorted((center, j))), 1)
            A, B, C = terms[center] * a * b, terms[i] * a, terms[j] * b
            R = rho - sum(terms[u] for u in leaves if u not in (i, j))
            scale = lcm(*(v.denominator for v in (A, B, C, R)))
            A, B, C, R = (int(v * scale) for v in (A, B, C, R))
            assert R and R * A + B * C
            assert (R * a - B) * (R * b - C) == R * A + B * C
            assert (R * A + B * C) % (R * a - B) == 0
            stats["factorizations"] += 1
            stats["both spokes nonunit"] += int(min(a, b) > 1)


def star_entropies(group, n, stats):
    labels = sorted({I for z, _ in group for I in z})
    data = [(tuple(z.get(I, 1) for I in labels), w) for z, w in group]
    all_ids = frozenset(range(len(labels)))
    stars = [frozenset(k for k, I in enumerate(labels) if i in I)
             for i in range(n)]

    @lru_cache(None)
    def H(ids):
        hist = Counter()
        for line, w in data:
            hist[tuple(line[u] for u in sorted(ids))] += w
        return entropy(hist)

    total = H(all_ids)
    for l in range(n):
        others = sorted(set(range(n)) - {l})
        common = [stars[l] & stars[i] for i in others]
        assert set().union(*common) == stars[l]
        assert sum(H(K) for K in common) >= H(stars[l]) - 1e-8
        for i, K in zip(others, common):
            assert H(stars[i]) + H(stars[l]) >= H(stars[l] | stars[i]) + H(K) - 1e-8
        stats["mutual information covers"] += 1
        if n > 5:
            continue
        E = frozenset(k for k, I in enumerate(labels) if len(I) == 2 and l in I)
        S = all_ids - E
        assert all(sum(k in stars[i] for i in others) >= 2 for k in S)
        assert sum(H(stars[i] & S) for i in others) >= 2 * H(S) - 1e-8
        costs = []
        for J in combinations(others, n - 3):
            keep = S | set().union(*(stars[i] for i in J))
            costs.append(total - H(keep))
            stats["recovery menus"] += 1
        loss = sum(costs) / len(costs)
        rate = (n - 1) / (n - 3)
        given = sum(H(S | stars[i]) - H(S) for i in others)
        assert given >= rate * (total - H(S) - loss) - 1e-8
        assert sum(H(stars[i]) for i in others) >= 2 * total - rate * loss - 1e-8
        stats["leaf covers"] += 1


def test(c, top, rho, stats):
    n = len(c)
    groups = defaultdict(list)
    for q in solutions(c, top, rho):
        ts = tuple(F(a, v) for a, v in zip(c, q))
        assert sum(ts) == rho
        if any(u + v == 0 for u, v in combinations(ts, 2)):
            stats["excluded pairs"] += 1
            continue
        if n <= 5 and any(u + v + w == 0 for u, v, w in combinations(ts, 3)):
            stats["zero triples"] += 1
            for tri in combinations(range(n), 3):
                if sum(ts[u] for u in tri):
                    continue
                rest = sorted(set(range(n)) - set(tri))
                assert sum(ts[r] for r in rest) == rho != 0
                for i in tri:
                    j, k = sorted(set(tri) - {i})
                    r = -ts[i]
                    assert (r * q[j] - c[j]) * (r * q[k] - c[k]) == c[j] * c[k]
                if len(rest) == 2:
                    j, k = rest
                    assert (rho * q[j] - c[j]) * (rho * q[k] - c[k]) == c[j] * c[k]
            continue
        fixed, z = coordinates(q, tuple(a * rho.denominator for a in c))
        if n <= 5:
            star_recovery(q, z, ts, rho, stats)
        groups[fixed].append((z, prod(1 + v % 7 for v in q)))
        stats["regular " + str(n)] += 1
    for group in groups.values():
        star_entropies(group, n, stats)


if __name__ == "__main__":
    stats = Counter()
    for args in (((1, 1, -1, -1), 64, F(0)),
                 ((2, 3, -1, -2), 24, F(1, 2)),
                 ((1, 1, -1, -1, -1), 19, F(0)),
                 ((1, 1, -1, 1, 1), 16, F(1, 2)),
                 ((1, 1, 1, -1, -1, -1), 13, F(0))):
        test(*args, stats)
    assert all(stats[key] for key in ("regular 4", "regular 5", "regular 6",
                                      "zero triples", "both spokes nonunit"))
    for n in range(6, 40):
        old = F(1, 2) - F(2, (n - 1) * (n - 2))
        assert (1 + (n - 2) * old) / n == F(1, 2) - F(2, n * (n - 1))
    print(dict(stats))
