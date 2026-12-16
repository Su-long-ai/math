"""Finite algebra replay for adaptive native digit packets; no asymptotic claim."""

from cmath import exp
from collections import Counter, defaultdict
from itertools import combinations, product
from math import gcd, log, pi, prod


def smooth(T, forbidden):
    roots = [1]
    for p in range(2, 112):
        if forbidden % p == 0 or any(p % i == 0 for i in range(2, p)):
            continue
        for x in roots:  # append successive powers during this prime's turn
            if x * p <= T:
                roots.append(x * p)
    return set(roots)


def entropy(xs):
    counts = Counter(xs)
    n = sum(counts.values())
    return sum((m / n) * log(n / m) for m in counts.values())


def split(xs, key):
    groups = defaultdict(list)
    for x in xs:
        groups[key(x)].append(x)
    return list(groups.values())


def conditional(xs, key, digit):
    return sum(len(g) * entropy(map(digit, g)) for g in split(xs, key)) / len(xs)


def run(S, blocks, offset, schedule):
    assert prod(b for b, _ in blocks) == S
    assert all(S % r == 0 and r % b == 0 for b, r in blocks)
    universe = tuple(range(len(blocks)))

    def cells(x, ids):
        return tuple((x % blocks[i][1]) * blocks[i][0] // blocks[i][1] for i in ids)

    assert len({cells(x, universe) for x in range(S)}) == S
    roots = smooth(260000, S)
    books = sorted(x for x in roots if x - S in roots)
    assert books and all(gcd(x, x - S) == 1 for x in books)

    def color(x):
        a = next((p for p in (5, 7, 11, 13, 17) if x % p == 0), 1)
        b = next((p for p in (7, 13, 17, 19) if (x - S) % p == 0), 1)
        assert a * (x // a) - b * ((x - S) // b) == S
        return a, b

    before = Counter(map(color, books))
    kept = books
    chosen = ()
    alpha = 0.02
    tests = 0
    for j in schedule:
        unused = tuple(i for i in universe if i not in chosen)
        total = conditional(kept, lambda x: (color(x), cells(x, chosen)),
                            lambda x: cells(x, unused))
        menus = list(combinations(unused, j))
        test = {}
        for P in menus:
            H = conditional(kept, lambda x: (color(x), cells(x, chosen)),
                            lambda x: cells(x, P))
            test[P] = H
            tests += 1
        assert sum(test.values()) / len(menus) + 1e-11 >= j * total / len(unused)
        P = max(menus, key=test.get)
        M0 = prod(blocks[i][0] for i in P)
        assert test[P] >= 2 * alpha * log(M0)
        take = []
        for g in split(kept, lambda x: (color(x), cells(x, chosen))):
            H = entropy(cells(x, P) for x in g)
            if H < 2 * alpha * log(M0):
                continue
            counts = Counter(cells(x, P) for x in g)
            keep_g = [x for x in g if counts[cells(x, P)] <= len(g) * M0 ** -alpha]
            v = len(keep_g) / len(g)
            assert H <= log(2) + ((1 - v) * alpha + v) * log(M0) + 1e-11
            take.extend(keep_g)
        kept = take
        assert kept
        chosen += P
        M = prod(blocks[i][0] for i in chosen)
        joint = Counter((color(x), cells(x, chosen)) for x in kept)
        for (c, _), size in joint.items():
            assert size <= before[c] * M ** -alpha + 1e-10

    fraction = len(kept) / len(books)
    after = Counter(map(color, kept))
    rows = [x for x in kept if after[color(x)] >= fraction * before[color(x)] / 2]
    assert len(rows) >= len(kept) / 2
    freq = [(offset + sum(u * (S // blocks[i][1]) for u, i in zip(us, chosen))) % S
            for us in product(*(range(blocks[i][0]) for i in chosen))]
    assert len(set(freq)) == len(freq) == M
    unit = [a for a in freq if gcd(a, S) == 1]
    assert unit and len(unit) * S >= M * sum(gcd(a, S) == 1 for a in range(S))
    phase = [exp(2j * pi * a / S) for a in range(S)]
    loss = 1
    for i in chosen:
        b, r = blocks[i]
        kernel = [abs(sum(phase[(u * t * (S // r)) % S] for u in range(b))) / b
                  for t in range(r)]
        major = [1 if min(d, b - d) <= 1 else 1 / (2 * (min(d, b - d) - 1))
                 for d in range(b)]
        for t, value in enumerate(kernel):
            # Every bin of t + x' relative to the bin of x' is floor or ceil.
            assert value <= major[(t * b // r) % b] + 1e-10
            assert value <= major[((t * b + r - 1) // r) % b] + 1e-10
        loss *= sum(major)

    def moment(g, fs):
        return sum(abs(sum(phase[(x * a + x * x) % S] for x in g) / len(g)) ** 2
                   for a in fs) / len(fs)

    groups = split(rows, color)
    total_bound = 0
    for g in groups:
        peak = max(Counter(cells(x, chosen) for x in g).values()) / len(g)
        assert peak <= 2 * M ** -alpha / fraction + 1e-11
        m = moment(g, freq)
        assert m <= peak * loss + 1e-10
        assert moment(g, unit) * len(unit) <= m * M + 1e-8
        if all(blocks[i][0] == blocks[i][1] for i in chosen):
            assert m <= peak + 1e-10
        total_bound += len(g) * m / len(rows)
    assert moment(rows, freq) <= total_bound + 1e-10
    return len(books), len(rows), tests, len(groups), M, len(unit)


if __name__ == "__main__":
    for fixture in (
        (2592, ((4, 4), (8, 32), (9, 9), (9, 81)), 1, (1, 1, 1)),
        (2592, ((4, 4), (8, 32), (9, 9), (9, 81)), 1, (2, 2)),
        (5005, ((5, 5), (7, 7), (11, 11), (13, 13)), 1, (2, 1)),
        (1512, ((8, 8), (27, 27), (7, 7)), 1, (1, 1)),
    ):
        print("books, kept, packets tested, colors, frequencies, units:", run(*fixture))
