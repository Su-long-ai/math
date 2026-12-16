#!/usr/bin/env python3
"""Rational replay of the finite-bank prescribed-coordinate estimates."""

from fractions import Fraction as F
from itertools import combinations
from math import comb, gcd, prod


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def det(matrix):
    n = len(matrix)
    if not n:
        return 1
    d = [list(map(F, row)) for row in matrix]
    ans = 1
    for i in range(n):
        j = next((k for k in range(i, n) if d[k][i]), None)
        if j is None:
            return 0
        if i != j:
            d[i], d[j] = d[j], d[i]
            ans = -ans
        pivot = d[i][i]
        ans *= pivot
        for k in range(i + 1, n):
            f = d[k][i] / pivot
            for j in range(i, n):
                d[k][j] -= f * d[i][j]
    return ans


def gram2(rows, weights=None):
    if weights is not None:
        rows = [[x * w for x, w in zip(row, weights)] for row in rows]
    return det([[dot(a, b) for b in rows] for a in rows])


def complement_checks():
    checks = 0
    for m in (4, 5, 6, 7):
        weights = [F((i + 2)**2, i + 1) for i in range(m)]
        for r in range(1, m):
            tail = [[(i + j)**2 - 3*i + j for j in range(m-r)] for i in range(r)]
            w = [[int(i == j) for j in range(r)] + tail[i] for i in range(r)]
            perp = [[-tail[j][i] for j in range(r)] + [int(i == j) for j in range(m-r)]
                    for i in range(m-r)]
            assert all(not dot(a, b) for a in w for b in perp)
            assert gram2(w) == gram2(perp)
            assert gram2(w, weights) == prod(weights)**2 * gram2(perp, [1 / a for a in weights])
            checks += 1
    return checks


def paired_volume():
    h = 17
    xs = [9, 10, 11, 12]
    ys = [h - x for x in xs]
    n = len(xs)
    c = [1] * n
    steps = [[int(i == j) for i in range(n)] for j in range(n - 1)]
    checks = 0
    for k in range(1, 6):
        x = [a**k for a in xs]
        y = [b**k for b in ys]
        weights = y + x

        def graph(v):
            return [a * b for a, b in zip(x, v)] + [-a * b for a, b in zip(y, v)]

        def image(q):
            return [q[i] * y[i] + q[i+n] * x[i] for i in range(n)]

        def lift(v):
            a = [pow(p, -1, q) * t % q for p, q, t in zip(y, x, v)]
            b = [(v[i] - a[i] * y[i]) // x[i] for i in range(n)]
            assert image(a + b) == v
            return a + b

        for t0 in range(3):
            w = [c] + steps[:t0]
            kernel = [graph(a) for a in w]
            assert all(not any(image(b)) for b in kernel)
            expansion = gram2(kernel, weights) / gram2([graph(c)], weights)
            assert expansion >= (2 * min(p*q for p, q in zip(x, y))**2)**t0 * gram2(w) / gram2([c])
            for d in range(1, 4):
                e = [c] + steps[:d-1]
                extended = kernel + [lift(a) for a in e]
                assert 2**d * gram2(extended, weights) >= gram2(kernel, weights) * gram2(e)
                checks += 1
    return checks


def minors_and_dominance():
    # The first d+1 positions need not have rank d.
    matrices = [
        [[1, 1, 1, 1, 1]],
        [[1, 1, 1, 1, 1], [0, 0, 0, 1, 1]],
        [[1, 1, 1, 1, 1], [0, 0, 0, 1, 1], [0, 0, 1, 1, 2]],
        [[1, 1, 1, 1, 1], [1, 0, 2, 0, 1], [0, 1, 0, 0, 1]],
    ]
    bases = [72, 70, 66, 60, 52]
    for e in matrices:
        d, n = len(e), len(e[0])
        best = max((idx for idx in combinations(range(n), d)
                    if det([[row[j] for j in idx] for row in e])),
                   key=lambda idx: sum(j <= d for j in idx))
        missing = next(j for j in range(d+1) if j not in best)
        augmented = list(best) + [missing]
        coeff = [0] * n
        for j, col in enumerate(augmented):
            block = [[row[jj] for jj in augmented if jj != col] for row in e]
            coeff[col] = (-1)**j * det(block)
        assert any(coeff) and not any(coeff[d+1:])
        assert all(dot(coeff, row) == 0 for row in e)
        assert max(coeff, key=abs)**2 <= gram2(e)
        k = 200
        lead = next(j for j, v in enumerate(coeff) if v)
        assert abs(dot(coeff, [x**k for x in bases])) * 2 >= bases[lead]**k
    return len(matrices)


def finite_designated():
    # Illustration only, at smaller n than the asymptotic theorem assumes.
    h, k = 17, 2
    xs = list(range(9, 16))
    ys = [h - x for x in xs]
    u = [-2, 0, 2, 2, -1, 0, -1]
    v = [-2, 1, 0, 2, 1, -1, -1]
    a = [w * x**k for x, w in zip(xs, u)]
    b = [w * y**k for y, w in zip(ys, v)]
    assert sum(a) == sum(b) == -26
    norm2 = sum(F(w, y**k)**2 + F(z, x**k)**2 for x, y, w, z in zip(xs, ys, u, v))
    assert norm2 < F(1, 4)
    mod = h ** (2*k)
    left, right, test = [], [], []
    for x, y in zip(xs, ys):
        assert gcd(x, y) == 1
        z = F(-x, y)
        terms = [(-1)**(q % 2) * comb(2*k, k+q) * z**q for q in range(-k, k+1)]
        assert all(t > 0 for t in terms)
        l, r = sum(terms[:k]), sum(terms[k:])
        assert (x*y)**k * (l+r) == mod
        assert (x**k*l).denominator == (y**k*r).denominator == 1
        left.append(l)
        right.append(r)
        test.append(l.numerator * pow(l.denominator, -1, mod) % mod)
    assert dot(test, a) == dot(test, b) == -5094703
    assert dot(a, left) + dot(b, right) == 0
    return sum(a)


if __name__ == "__main__":
    c = complement_checks()
    p = paired_volume()
    d = minors_and_dominance()
    b = finite_designated()
    print(f"PASS: {c} complementary volumes, {p} paired inequalities, {d} dominant minors, designated coordinate {b}, half-window identity")
