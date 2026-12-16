"""Exact CRT and exponent ledgers for simultaneous smooth shifts."""

from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations
from math import gcd, lcm, prod

from polylog_friable_smooth_shell_window import greedy, smooth_part


PRIMES = (2, 3, 5, 7, 11, 13)


def crt_check(shifts, scales, start, J, stats):
    r = len(shifts)
    assert r >= 2 and len(set(shifts)) == r == len(scales)
    records = defaultdict(set)
    for h in range(start, start + J + 1):
        terms = [h + shift for shift in shifts]
        if min(terms) < 1:
            continue
        smooth = [smooth_part(s, PRIMES) for s in terms]
        if any(n < d for n, d in zip(smooth, scales)):
            continue
        labels = [greedy(n, d, PRIMES) for n, d in zip(smooth, scales)]
        e = {(i, j): gcd(labels[i], labels[j]) for i, j in combinations(range(r), 2)}
        for (i, j), g in e.items():
            assert (shifts[i] - shifts[j]) % g == 0
        G = lcm(*e.values())
        g = [gcd(G, d) for d in labels]
        assert g == [lcm(*(v for edge, v in e.items() if i in edge)) for i in range(r)]
        b = [d // v for d, v in zip(labels, g)]
        assert all(gcd(u, v) == 1 for u, v in combinations(b, 2))
        M = lcm(*labels)
        assert M == G * prod(b)
        if G >= J:
            kind = "large overlap"
            small = [1] * r
        elif M >= J:
            kind = "partial CRT"
            remaining = greedy(prod(b), F(J, G), PRIMES)
            small = [gcd(v, remaining) for v in b]
            assert prod(small) == remaining
            assert J <= G * remaining <= PRIMES[-1] * J
        else:
            kind = "short modulus"
            small = b
        stats[kind] += 1
        stats["noncoprime residuals"] += int(gcd(G, prod(b)) > 1)
        stats["collective overlap"] += int(G > max(e.values()))
        moduli = [v * w for v, w in zip(g, small)]
        assert lcm(*moduli) == G * prod(small)
        assert all(s % v == 0 for s, v in zip(terms, moduli))
        key = (kind, tuple(e.values()), tuple(small), lcm(*moduli))
        records[key].add(h)
    for (kind, _, _, modulus), hits in records.items():
        assert len({v % modulus for v in hits}) == 1
        assert len(hits) <= 1 + J // modulus
        if kind != "short modulus":
            assert len(hits) <= 2
        stats["CRT classes"] += 1


def shifted_sum(V):
    # Integer upper approximations to cube roots; double counting is exact.
    smooth = {d for d in range(1, V + 1) if smooth_part(d, PRIMES) == d}
    a = Counter(smooth_part(v, PRIMES) for v in range(1, V + 1))
    b = Counter(d for v in range(1, V + 1) for d in smooth if not v % d)
    assert all(a[d] <= b[d] == V // d for d in smooth)
    w = {d: next(r for r in range(1, V + 1) if r ** 3 >= d) for d in smooth}
    assert sum(w[d] * a[d] for d in smooth) <= sum(w[d] * b[d] for d in smooth)
    return len(smooth), sum(b.values())


def energy(T, D):
    scores = [n for n in range(1, T + 1) if smooth_part(n, PRIMES) >= D]
    gaps = Counter(s - t for s in scores for t in scores)
    sums = Counter(s + t for s in scores for t in scores)
    total = sum(c * c for c in gaps.values())
    assert total == sum(c * c for c in sums.values())
    assert gaps.pop(0) == len(scores)
    assert total <= len(scores) ** 2 * (1 + max(gaps.values()))
    return len(scores), total


def margins():
    results = {}
    left, right = F(".62"), F(".754")
    for lam, sigma, margin in ((F(".27"), F(".001"), F(".0005")),
                               (F(".30"), F(".006"), F(".002")),
                               (F(".47"), F(".048"), F(".002"))):
        checks = []
        for nu in {left, right, min(right, max(left, 1 - lam))}:
            q = F(1, 3) + F(2, 3) * max(0, 1 - lam - nu)
            e = F(".7496") - F(".334") * nu
            width = sigma + F(".0001")
            low = e - width - q
            high = e - (q + F(".7498") - F(".334") * lam) / 2 - 2 * width / 3
            assert low > margin and high > margin
            checks.extend([low, high])
        results[str(lam)] = str(min(checks))
    return results


if __name__ == "__main__":
    stats = Counter()
    for offsets, gates in (((0, 1), (6, 22)),
                           ((0, -60), (5, 10)),
                           ((12, 72, -48), (18, 17, 19)),
                           ((0, 8, 27, 35), (13, 16, 9, 12)),
                           ((0, 6, 12, 18, 24), (6,) * 5)):
        for window in (4, 35, 210, 840):
            for begin in (1, 80, 1024):
                crt_check(offsets, gates, begin, window, stats)
    assert all(stats[z] for z in ("large overlap", "partial CRT", "short modulus",
                                   "noncoprime residuals", "collective overlap"))
    print(dict(stats))
    print("smooth divisors and incidences:", shifted_sum(512))
    print("score support and energy:", energy(600, 88))
    print("minimum exact margins including enlargement:", margins())
