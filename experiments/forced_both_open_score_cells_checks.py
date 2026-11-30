"""True complementary CRT score transport without a permutation polynomial."""
from collections import Counter, defaultdict
from itertools import product


def verify(f):
    p, q, s = 5, 7, 11
    g = q * s
    assert len({f(x) % q for x in range(q)}) < q
    marked = Counter()
    for offset in range(16):
        A, used_score, used_squared = [], set(), set()
        for x in range(1+offset, 150+offset):
            score_cell, squared_cell = f(x) % g, x*x % g
            if score_cell in used_score or squared_cell in used_squared:
                continue
            A.append(x)
            used_score.add(score_cell)
            used_squared.add(squared_cell)
        lookup = {f(x) % g: x for x in A}
        # Cross contact groups of actual nonzero ordinary chords.
        banks = defaultdict(list)
        for x, y in product(A, repeat=2):
            if x != y and (x-y) % p == 0:
                banks[x % q, y % s].append((x, y))
        for bank in banks.values():
            for (x, y), (xp, yp) in product(bank, repeat=2):
                if len({x, y, xp, yp}) != 4:
                    continue
                d = f(x)+f(yp)-f(y)-f(xp)
                assert d % p == 0 and d % q and d % s
                assert ((x-xp)+(yp-y)) % q
                assert ((x-xp)+(yp-y)) % s
                top = [r for r in range(g) if (r-f(x)) % q == 0
                       and (r-f(x)+d) % s == 0]
                bottom = [r for r in range(g) if (r-f(y)-d) % q == 0
                          and (r-f(y)) % s == 0]
                assert len(top) == len(bottom) == 1
                assert lookup[top[0]] == xp and lookup[bottom[0]] == yp
                marked[d] += 1
    assert marked
    return sum(marked.values()), len(marked)


if __name__ == "__main__":
    print("True distinct both-open score transports with cubic x^3+x:", verify(lambda x: x**3+x))
