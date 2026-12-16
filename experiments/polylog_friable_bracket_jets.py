"""Exact finite replay for the balanced bracket jet note, not an energy proof."""
from itertools import combinations, product
from math import comb, gcd, prod


def factors(n):
    p = 2
    while p * p <= n:
        if n % p == 0:
            yield p
            while n % p == 0:
                n //= p
        p += 1
    if n > 1:
        yield n


def bracket_basis(k):
    m = k // 2
    for s in combinations(range(k), m):
        t = tuple(i for i in range(k) if i not in s)
        if any(i > j for i, j in zip(s, t)):
            continue
        pairs = tuple(zip(s, t))
        c = {}
        for flags in product(range(2), repeat=m):
            subset = frozenset(pair[flag] for pair, flag in zip(pairs, flags))
            c[subset] = (-1) ** sum(flags)
        assert tuple(sorted(min(c, key=lambda v: tuple(sorted(v))))) == s
        yield pairs, c


def evaluate(c, z, pinned):
    return sum(w * prod(x if i in s else y for i, (x, y) in enumerate(z))
               for s, w in c.items() if pinned <= s)


def direct(pairs, z, pinned):
    def x(i):
        return z[i][0]

    def y(i):
        return 0 if i in pinned else z[i][1]

    return prod(x(i) * y(j) - y(i) * x(j) for i, j in pairs)


def common_divisor(c, xy, powers):
    bank = set(p for x, y in xy for p in factors(x * y))
    total = 1
    for p in bank:
        acquired = []
        for s, w in c.items():
            if w:
                acquired.append(sum(powers[i] for i, (x, y) in enumerate(xy)
                                    if (x if i in s else y) % p == 0))
        total *= p ** min(acquired)
    return total


def replay():
    k = 8
    m = k // 2
    basis = list(bracket_basis(k))
    assert len(basis) == comb(k, m) // (m + 1) == 14
    omega = [frozenset(s) for s in combinations(range(k), m)]
    deleted = [frozenset(range(m)), frozenset(range(m, k)), omega[8]]
    # Find a large fibre of the deleted coordinates among 0/1 combinations.
    fibres = {}
    for active in product(range(2), repeat=len(basis)):
        key = tuple(sum(a * c.get(s, 0) for a, (_, c) in zip(active, basis))
                    for s in deleted)
        fibres.setdefault(key, []).append(active)
    fibre = max(fibres.values(), key=len)
    delta = tuple(a - b for a, b in zip(fibre[-1], fibre[0]))
    w = {s: sum(a * c.get(s, 0) for a, (_, c) in zip(delta, basis))
         for s in omega}
    assert any(w.values()) and all(not w[s] for s in deleted)
    assert max(map(abs, w.values())) <= len(basis)

    checks = nonzero = powered = both = 0
    for h in (23, 41, 47):
        for step in (1, 2):
            xs = [i * step for i in range(1, k + 1)]
            xy = [(x, h - x) for x in xs]
            assert all(gcd(x, y) == 1 and x + y == h for x, y in xy)
            for powers in ((0,) * k, (1,) * k, (2,) * k, (3,) * k,
                           tuple(i % 4 for i in range(k))):
                z = [(x ** r, -(-y) ** r) for (x, y), r in zip(xy, powers)]
                assert all((x + y) % h == 0 for x, y in z)
                divs = [common_divisor(c, xy, powers) for _, c in basis]
                divs.append(common_divisor(w, xy, powers))
                assert all(gcd(d, h) == 1 for d in divs)
                for j in range(m + 1):
                    for it in combinations(range(k), j):
                        pinned = frozenset(it)
                        values = [direct(pairs, z, pinned) for pairs, _ in basis]
                        total = sum(a * v for a, v in zip(delta, values))
                        for (_, c), v, d in zip(basis + [(None, w)], values + [total], divs):
                            assert evaluate(c, z, pinned) == v
                            assert v % (d * h ** (m - j)) == 0
                            checks += 1
                            nonzero += int(bool(v))
                            powered += int(max(powers) > 1)
                            both += int(bool(v) and d > 1 and j < m)
    assert both and powered and nonzero
    print(f"basis={len(basis)} largest_fibre={len(fibre)} checks={checks}"
          f" nonzero={nonzero} powered={powered} nontrivial_both={both}")


if __name__ == "__main__":
    replay()
