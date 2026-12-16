"""Exact reciprocal solution checks, plus numerical Shannon ledger checks."""

from collections import Counter, defaultdict
from fractions import Fraction as F
from functools import lru_cache
from itertools import combinations, product
from math import gcd, lcm, log, prod


@lru_cache(maxsize=None)
def factors(q):
    answer = []
    p = 2
    while p * p <= q:
        if q % p == 0:
            v = 0
            while q % p == 0:
                v += 1
                q //= p
            answer.append((p, v))
        p += 1
    if q > 1:
        answer.append((q, 1))
    return tuple(answer)


def matchings(n):
    r = n - 1
    bank = []
    for a in range(r):
        matching = [(a, r)]
        matching.extend(tuple(sorted(((a - j) % r, (a + j) % r)))
                        for j in range(1, n // 2))
        assert sorted(x for edge in matching for x in edge) == list(range(n))
        bank.append(matching)
    assert sorted(e for M in bank for e in M) == list(combinations(range(n), 2))
    return bank


def coordinates(qs, coeffs):
    special = abs(prod(coeffs))
    fixed = tuple(prod(p ** v for p, v in factors(q) if not special % p)
                  for q in qs)
    all_layers = defaultdict(list)
    for i, (q, s) in enumerate(zip(qs, fixed)):
        for p, v in factors(q // s):
            for j in range(1, v + 1):
                all_layers[p, j].append(i)
    d = defaultdict(lambda: 1)
    for (p, j), I in all_layers.items():
        assert len(I) >= 2
        d[tuple(I)] *= p
    for i, q in enumerate(qs):
        assert fixed[i] * prod(m for I, m in d.items() if i in I) == q
    for I, J in combinations(d, 2):
        if set(I).isdisjoint(J):
            assert gcd(d[I], d[J]) == 1
    return fixed, dict(d)


def check_recovery(qs, coeffs, rho, d, M, report):
    C = []
    for i, j in M:
        g = d.get((i, j), 1)
        z = F(coeffs[i], qs[i] // g) + F(coeffs[j], qs[j] // g)
        assert z
        C.append(z)
    common = lcm(rho.denominator, *(z.denominator for z in C))
    assert sum(z / d.get(e, 1) for z, e in zip(C, M)) == rho
    for e, z in zip(M, C):
        g = d.get(e, 1)
        assert (common * z).denominator == 1
        assert int(common * z) % g == 0
        report["matched divisibilities"] += 1
        report["nonunit recovered factors"] += g > 1


def entropy(hist):
    total = sum(hist.values())
    return log(total) - sum(v * log(v) for v in hist.values()) / total


def ledger(group, n, bank, report):
    # Only coordinates which actually vary away from 1 need to be kept.
    labels = sorted({I for d, _ in group for I in d})
    rows = [(tuple(d.get(I, 1) for I in labels), w) for d, w in group]
    full = frozenset(range(len(labels)))
    stars = [frozenset(j for j, I in enumerate(labels) if i in I) for i in range(n)]

    @lru_cache(maxsize=None)
    def H(ids):
        ix = sorted(ids)
        hist = Counter()
        for values, weight in rows:
            hist[tuple(values[i] for i in ix)] += weight
        return entropy(hist)

    h = H(full)
    defect = sum(H(star) for star in stars) - 2 * h
    assert defect > -1e-8
    costs = []
    for M in bank:
        remain = frozenset(i for i, I in enumerate(labels) if I not in M)
        union = [(stars[i] | stars[j]) & remain for i, j in M]
        common = [stars[i] & stars[j] for i, j in M]
        assert all(sum(r in block for block in union) >= 2 for r in remain)
        cost = h - H(remain)
        costs.append(cost)
        assert sum(H(block) for block in union) >= 2 * H(remain) - 1e-8
        assert sum(H(block) for block in common) <= defect + 2 * cost + 1e-8
        report["contracted covers"] += 1
    for i, omit in enumerate(bank):
        covered = set().union(*(stars[a] & stars[b] for j, M in enumerate(bank)
                                if j != i for a, b in M))
        assert all(j in covered or I in omit for j, I in enumerate(labels))
        assert h <= (n - 2) * defect + 2 * sum(costs) - costs[i] + 1e-8
        report["omitted matchings"] += 1


def exercise(n, qmax, coeffs, rho):
    s = n // 2
    A = range(1, qmax + 1)
    bank = matchings(n)
    lookup = defaultdict(list)
    for rhs in product(A, repeat=s):
        value = rho - sum(F(c, q) for c, q in zip(coeffs[s:], rhs))
        lookup[value].append(rhs)
    report = Counter()
    groups = defaultdict(list)
    for left in product(A, repeat=s):
        value = sum(F(c, q) for c, q in zip(coeffs[:s], left))
        for right in lookup.get(value, ()):
            qs = left + right
            report["all solutions"] += 1
            if coeffs == (1,) * s + (-1,) * s and not rho:
                if sorted(left) == sorted(right):
                    report["multiset diagonals"] += 1
                    continue
                assert sum((Counter(left) - Counter(right)).values()) >= 2
            if any(coeffs[i] * qs[j] == -coeffs[j] * qs[i]
                   for i, j in combinations(range(n), 2)):
                report["partial cancellations"] += 1
                continue
            report["no-pair solutions"] += 1
            fixed, d = coordinates(qs, coeffs)
            groups[fixed].append((d, prod(1 + q % 5 for q in qs)))
            for M in bank:
                check_recovery(qs, coeffs, rho, d, M, report)
    assert report["no-pair solutions"] > 0
    assert report["all solutions"] == (report["multiset diagonals"]
            + report["partial cancellations"] + report["no-pair solutions"])
    for group in groups.values():
        ledger(group, n, bank, report)
    return dict(report)


if __name__ == "__main__":
    for order, cap in ((4, 55), (6, 16)):
        signs = (1,) * (order // 2) + (-1,) * (order // 2)
        print(order, exercise(order, cap, signs, F(0)))
    print("affine", exercise(4, 22, (2, 3, -1, -2), F(1, 2)))
