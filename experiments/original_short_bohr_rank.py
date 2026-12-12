"""Finite exact-count checks for the entropy fibres and no-wrap rank packing.

This does not verify the asymptotic constants, solve the entropy minimization,
or assert a numerical exponent saving. All input polynomials are genuine.
"""

from collections import Counter, defaultdict
from itertools import combinations, product
from math import fsum, log, pi, sin


def add(a, b, sign=1):
    c = Counter()
    for x, u in a.items():
        for y, v in b.items():
            c[x + sign * y] += u * v
    return c


def entropy(a):
    total = sum(a.values())
    return fsum((v / total) * log(total / v) for v in a.values())


def dist(a, b):
    return entropy(add(a, b, -1)) - (entropy(a) + entropy(b)) / 2


def fibres(first, rest):
    result = defaultdict(Counter)
    for x, u in first.items():
        for y, v in rest.items():
            result[x + y][x] += u * v
    return result


def check_entropy(x, y):
    b = Counter({t: 1 for t in set(x) | set(y)})
    tol = 1e-9
    assert entropy(add(x, x)) - entropy(x) <= 2 * dist(x, y) + tol
    assert entropy(add(y, y)) - entropy(y) <= 2 * dist(x, y) + tol
    xx, yy = x, y
    count = 0
    for j in range(2, 7):
        next_x, next_y = add(x, xx), add(y, yy)
        fx, fy = fibres(x, xx), fibres(y, yy)
        assert all(next_x[t] == sum(v.values()) for t, v in fx.items())
        assert all(next_y[t] == sum(v.values()) for t, v in fy.items())
        sx, sy = sum(next_x.values()), sum(next_y.values())
        cond = fsum(next_x[t] * next_y[u] * dist(a, c)
                    for t, a in fx.items() for u, c in fy.items()) / (sx * sy)
        count += len(fx) * len(fy)
        assert dist(next_x, next_y) + cond <= dist(x, y) + dist(xx, yy) + tol
        for summed, prev, base, groups in ((next_x, xx, x, fx), (next_y, yy, y, fy)):
            pen = fsum(summed[t] * dist(c, b) for t, c in groups.items()) / sum(summed.values())
            assert pen - dist(base, b) <= (entropy(summed) - entropy(prev)) / 2 + tol
        xx, yy = next_x, next_y
    print("ordered sum-fibre comparisons", count, "support", len(b))


def determinant(a):
    if len(a) == 1:
        return a[0][0]
    if len(a) == 2:
        return a[0][0]*a[1][1]-a[0][1]*a[1][0]
    return sum((-1)**j * v * determinant([r[:j]+r[j+1:] for r in a[1:]])
               for j, v in enumerate(a[0]) if v)


def centered(a, m):
    return (a + m // 2) % m - m // 2


def check_packing(rank):
    # Frequencies 1/q, b/q, ..., b^(rank-1)/q. P is cut out by
    # ||theta*t|| <= beta = 3/(2*b) on the centered representatives.
    b = 1009
    q = b ** rank
    n = 9 * rank + 1
    assert 2 * sin(pi * n * 3 / (2*b)) < 0.5 and 3 * n < b
    p = {0}
    step = 1
    for j in range(rank):
        step *= b
        p = {centered(t + k * (step // b), step)
             for t in p for k in range(b)
             if 2*b*abs(centered(t + k * (step // b), step)) <= 3*step}
    assert len(p) == 3**rank
    lift = lambda t: tuple(centered(t*b**j, q) for j in range(rank))
    assert all(lift(t)[0] == t and max(map(abs, lift(t))) * 2*b <= 3*q for t in p)
    candidates = [lift(t) for t in sorted(p) if t > 0]
    basis = max(combinations(candidates, rank), key=lambda m: abs(determinant(m)))
    denom = abs(determinant(basis))
    assert denom > 0
    for t in p:
        for j in range(rank):
            changed = list(basis)
            changed[j] = lift(t)
            assert abs(determinant(changed)) <= denom
    used = set()
    for a in product(range(4), repeat=rank):
        assert 1 + 3*sum(a) <= n
        offset = tuple(3 * sum(k * v[j] for k, v in zip(a, basis)) for j in range(rank))
        for t in p:
            new = tuple(v+w for v, w in zip(lift(t), offset))
            reading = new[0]
            assert reading not in used
            assert lift(reading) == new
            assert 2*max(map(abs, new)) < q
            used.add(reading)
    assert len(used) == len(p) * 4**rank
    # Letting unlimited sums through would not be injective on lifts.
    assert lift(q) == (0,) * rank and q * lift(1)[0] == q
    print("rank", rank, "Bohr readings", len(p), "no-wrap packed readings", len(used))


if __name__ == "__main__":
    check_entropy(Counter({0: 1}), Counter({1: 9}))
    for a, b, c in ((1, 0, 0), (1, 0, 2), (-2, 3, 1)):
        f = lambda i: a*i**3+b*i**2+c*i
        check_entropy(Counter({f(i): i+4 for i in (-2, -1, 1, 2)}),
                      Counter({f(i): 7-i for i in (-1, 0, 2, 3)}))
    for r in range(1, 5):
        check_packing(r)
