"""Exact phase-coefficient and actual closure checks for two crossed axes."""
from collections import Counter, defaultdict
from itertools import product


def main():
    p, q, s = 5, 11, 17
    A = tuple(x for x in (*range(1, 105), 188, 193)
              if all(x % r for r in (p, q, s)))
    rows = defaultdict(list)
    direct = []
    for x, y in product(A, repeat=2):
        if x != y and (x-y) % p == 0:
            rows[x % q, y % s].append((x, y, x**3-y**3))
            direct.append((x, y, x**3-y**3))
    profile, physical = Counter(), Counter()
    patterns = Counter()
    for bank in rows.values():
        coefficient = Counter(score for _, _, score in bank)
        for u, v in product(coefficient, repeat=2):
            profile[u-v] += coefficient[u] * coefficient[v]
    for (x, y, u), (xp, yp, v) in product(direct, repeat=2):
        if (x-xp) % q or (yp-y) % s:
            continue
        d = u-v
        physical[d] += 1
        assert d % p == 0
        if len({x, y, xp, yp}) != 4 or not d:
            continue
        R = (x-y)*(yp-xp)*(x-xp)*(yp-y)
        assert R and R % (p*p*q*s) == 0
        assert (d % q == 0) == ((yp-y) % q == 0)
        assert (d % s == 0) == ((x-xp) % s == 0)
        patterns[d % q == 0, d % s == 0] += 1
    assert profile == physical
    assert all(patterns[key] > 0 for key in product((False, True), repeat=2))
    print("Verified exact nonzero-axis profiles and closure:", dict(patterns))


if __name__ == "__main__":
    main()
