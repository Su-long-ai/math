"""Integer regression for physical wrap and opposite-color marked identities.

The tests run only under the repository workflow. Finite examples are not theorem proofs.
"""
from collections import Counter
from itertools import product
from random import Random


def conv_mod(a, b, m):
    out = Counter()
    for i, u in a.items():
        for j, v in b.items():
            out[(i + j) % m] += u * v
    return +out


def read_model(xs, a, b, c, e):
    f = lambda x: ((a * x + b) * x + c) * x + e
    return Counter(f(x) + f(y) for x, y in product(xs, repeat=2))


def check_old_shift():
    total = 0
    models = [
        read_model((1, 2, 4, 7, 11), 1, 0, 0, 0),
        read_model((-4, -1, 0, 1, 3, 6), 2, -3, 5, -1),
        read_model((1, 2, 3, 5, 8, 13), -2, 4, -2, 3),
    ]
    for r2 in models:
        c4 = Counter()
        for y, z in product(r2, repeat=2):
            c4[z - y] += r2[y] * r2[z]
        for q, m in product((3, 5, 7, 11), (11, 13, 17)):
            bump = [0] * m
            for i, a in enumerate((1, 4, 3, 1)):
                bump[i] = a
            corr = [sum(bump[t] * bump[(t - x) % m] for t in range(m)) for x in range(m)]
            ds = [v for v in c4 if v and v % q == 0]
            for beta_num, d_num in product((0, 1, 3, m - 1), (0, 2, 5)):
                physical = [Counter() for _ in range(m)]
                for y, z in product(r2, repeat=2):
                    v = z - y
                    if not v or v % q:
                        continue
                    w = q * r2[y] * r2[z] * c4[v]
                    for t, value in enumerate(corr):
                        if value:
                            xi = (t + beta_num * v) % m
                            physical[xi][(d_num * v) % m] += w * value
                for xi in range(m):
                    expected = Counter()
                    for v in ds:
                        val = corr[(xi - beta_num * v) % m]
                        if val:
                            expected[(d_num * v) % m] += q * c4[v] ** 2 * val
                    assert physical[xi] == expected
                    assert not physical[xi] or any(corr[(xi - beta_num * v) % m] for v in ds)
                    total += 1
                for j in range(m):
                    lhs = Counter()
                    for xi in range(m):
                        for exp, val in physical[xi].items():
                            lhs[(exp - j * xi) % m] += val
                    khat = Counter()
                    for s, val in enumerate(corr):
                        if val:
                            khat[(-j * s) % m] += val
                    centered = Counter()
                    for v in ds:
                        centered[((d_num - j * beta_num) * v) % m] += q * c4[v] ** 2
                    assert lhs == conv_mod(khat, centered, m)
                    total += 1
    assert total > 10_000
    print(f"{total} integral torus identities for the centered physical old-shift color mask")


def check_ap_defects_and_cocycle():
    n = 401
    a = tuple(range(5)) + tuple(range(31, 36))
    # In a six-sum, the number of points from the last block is determined
    # by the coarse integer sum; its within-block contributions range 0..24.
    residual = {v: (17 if v >= 31 else 0) + 2 * (v % 31) for v in a}
    width = min(n, (8 * n + len(a) - 1) // len(a))
    t = next(
        t for t in range(1, n)
        if len({(v + j * t) % n for v in a for j in range(width)}) > n // 2
    )
    address, read, index = {}, {}, {}
    for v in a:
        address[v], read[v], index[v] = v, residual[v], 0
    for j in range(1 - width, width):
        for x, y in product(a, repeat=2):
            h = (x - y + j * t) % n
            if h not in address:
                address[h], read[h], index[h] = x - y, residual[x] - residual[y], j
    assert len(address) == n
    table = {}
    defects = []
    for x in range(n):
        row = []
        for y in range(n):
            z = (x + y) % n
            key = (t * (index[z] - index[x] - index[y])) % n
            d = read[x] + read[y] - read[z]
            assert (address[x] + address[y] - address[z]) % n == key
            assert table.setdefault(key, d) == d
            row.append(d)
        defects.append(row)
    populations = [Counter(row) for row in defects]
    rng = Random(20261213)
    for _ in range(170):
        x, y = rng.randrange(n), rng.randrange(n)
        z = (x + y) % n
        rhs = Counter()
        for u in range(n):
            d = defects[x][y]
            assert d + defects[z][u] == defects[x][(y + u) % n] + defects[y][u]
            rhs[defects[x][(y + u) % n]] += 1
            rhs[defects[y][u]] += 1
            rhs[d] -= 1
            rhs[defects[z][u]] -= 1
        lhs = populations[x].copy()
        lhs.update(populations[y])
        lhs.subtract(populations[z])
        lhs[defects[x][y]] -= n
        assert set(lhs) == set(rhs) or all(lhs[k] == rhs[k] for k in set(lhs) | set(rhs))
        assert all(lhs[k] == rhs[k] for k in set(lhs) | set(rhs))
    print(f"{n*n} exact AP-index defects, 170 lifted averaging identities")


def check_true_wraps():
    rng = Random(41)
    checks = 0
    for n in (31, 37, 41, 43):
        k = n // 4
        for slope in (-7, 1, 11):
            widths = {a: [w for w in range(-3 * k, 3 * k + 1) if w % n == a]
                      for a in range(n)}
            assert all(widths.values())
            raw = [rng.choice(widths[a]) for a in range(n)]
            for a in range(4):
                raw[a] = a
            read = [slope * v for v in raw]
            seen = set()
            for x, y in product(range(n), repeat=2):
                z = (x + y) % n
                raw_def = raw[x] + raw[y] - raw[z]
                lift_def = read[x] + read[y] - read[z]
                assert raw_def % n == 0
                m = raw_def // n
                seen.add(m)
                assert lift_def == m * slope * n
                checks += 1
            assert set(range(-1, 2)) <= seen
    print(f"{checks} true nonzero and zero wrap identities")


if __name__ == "__main__":
    check_old_shift()
    check_ap_defects_and_cocycle()
    check_true_wraps()
