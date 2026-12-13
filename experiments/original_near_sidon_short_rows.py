"""Exact raw row, composite bank, and short cubic Taylor accounting."""
from collections import Counter, defaultdict
from itertools import combinations_with_replacement, product
import random

rng = random.Random(915)
partition_checks = bank_checks = row_checks = taylor_checks = 0


def gaps(values):
    return Counter(y - x for x in values for y in values if x != y)


def run_partition(xs, pitch, width, q, f):
    global partition_checks, bank_checks, row_checks
    cells = defaultdict(list)
    for x in xs:
        idx, r = x // (pitch * width), x % pitch
        origin = (idx * width) * pitch + r
        t = (x - origin) // pitch
        assert 0 <= t < width and x == origin + pitch * t
        cells[(idx, r, f(x) % q)].append(t)
    full = gaps(xs)
    merged = Counter()
    squared = Counter()
    diagonal = 0
    for row in cells.values():
        gr = gaps(row)
        merged.update(gr)
        squared.update({h: v*v for h, v in gr.items()})
        diagonal += len(row)**2
        assert len(row)**2 == len(row) + sum(gr.values())
        for d in [2, 3, 4, 5, 6, 8, 13]:
            raw = sum(1 for a in row for b in row if a != b and (a-b) % d == 0)
            bound = sum(v*v for h, v in gr.items() if h % d == 0)
            distinct_mod_d = len(set(t % d for t in row))
            assert len(row) - distinct_mod_d <= raw <= bound
            row_checks += 1
    assert diagonal == len(xs) + sum(merged.values())
    for width2 in (1, width // 3 + 1, width):
        lhs = sum(v for h, v in squared.items() if abs(h) <= width2)
        rhs = sum(full[pitch*h]**2 for h in range(-width2, width2+1) if h)
        assert lhs <= rhs
        for d0 in [2, 3, 4, 7, 10]:
            actual = sum(sum(v for h, v in squared.items() if abs(h) <= width2 and h % d == 0)
                         for d in range(d0, 2*d0+1))
            charged = sum(v * sum(h % d == 0 for d in range(d0, 2*d0+1))
                          for h, v in squared.items() if abs(h) <= width2)
            assert actual == charged
            bank_checks += 1
        partition_checks += 1


def run_taylor(p, q, coeff, origin):
    global taylor_checks
    a, b, c, e = coeff
    f = lambda x: a*x**3 + b*x*x + c*x + e
    rows = defaultdict(list)
    for t in range(18):
        rows[f(origin+p*t) % q].append(t)
    for row in rows.values():
        labels = defaultdict(list)
        for vals in combinations_with_replacement(row, 4):
            labels[(sum(vals), sum(t*t for t in vals) % p)].append(vals)
        for same in labels.values():
            for v, w in zip(same, same[1:]):
                d2 = sum(t*t for t in v) - sum(t*t for t in w)
                d3 = sum(t**3 for t in v) - sum(t**3 for t in w)
                score = sum(f(origin+p*t) for t in v) - sum(f(origin+p*t) for t in w)
                assert d2 % p == 0
                assert score == p*p*(3*a*origin+b)*d2 + a*p**3*d3
                assert score % (q*p**3) == 0
                assert abs(score) <= (p*p*abs(3*a*origin+b)*4*17**2 + abs(a)*p**3*4*17**3)
                # Ordinary finite inputs need not satisfy the extra low-fold
                # short-kernel hash, so do not assert that score == 0 here.
                taylor_checks += 1


for j in range(24):
    xs = sorted(rng.sample(range(-180, 221), 65))
    for pitch, width in product([1, 2, 5, 11, 17], [6, 13, 22]):
        run_partition(xs, pitch, width, q=[2, 3, 5][j % 3], f=lambda x: (j+1)*x**3-4*x*x+5*x+3)

for p, q, coeff, origin in product([3, 5, 7, 11], [2, 13],
                                   [(1, 0, 0, 0), (-2, 3, -5, 7)], [-31, 14, 59]):
    run_taylor(p, q, coeff, origin)

assert partition_checks > 1000 and bank_checks > 5000 and row_checks > 10000 and taylor_checks > 500
print(f"{partition_checks=} {bank_checks=} {row_checks=} {taylor_checks=}")
