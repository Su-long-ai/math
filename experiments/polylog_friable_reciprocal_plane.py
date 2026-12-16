"""Exact checks of the depth-R lifts, integer jets, and mixed minors."""

from fractions import Fraction
from itertools import combinations
from math import gcd, prod


def factor(x, ps):
    row = []
    for p in ps:
        count = 0
        while x % p == 0:
            x //= p
            count += 1
        row.append(count)
    return row if x == 1 else None


def row_basis(rows):
    """Elementary unimodular row operations, with a positive pivot."""
    a = [list(r) for r in rows]
    d = 0
    pivots = []
    for j in range(len(rows[0])):
        nonzero = next((i for i in range(d, len(a)) if a[i][j]), None)
        if nonzero is None:
            continue
        a[d], a[nonzero] = a[nonzero], a[d]
        for i in range(d + 1, len(a)):
            while a[i][j]:
                q = a[d][j] // a[i][j]
                a[d], a[i] = a[i], [x - q * y for x, y in zip(a[d], a[i])]
        if a[d][j] < 0:
            a[d] = [-x for x in a[d]]
        for i in range(d):
            q = a[i][j] // a[d][j]
            a[i] = [x - q * y for x, y in zip(a[i], a[d])]
        pivots.append(j)
        d += 1
    assert not any(any(r) for r in a[d:])
    return a[:d], pivots


def coords(row, basis, pivots):
    a = list(row)
    n = []
    for v, j in zip(basis, pivots):
        q, r = divmod(a[j], v[j])
        assert r == 0
        n.append(q)
        a = [x - q * y for x, y in zip(a, v)]
    assert not any(a)
    return n


def residue(q, m):
    return (q.numerator * pow(q.denominator, -1, m)) % m


def lift(n, v, h, R, x1, z1):
    m = h ** R
    p = [1] + [0] * R
    for t, u in zip(n, v):
        f, b = [1], 1
        for i in range(1, R + 1):
            b = b * (t - i + 1) // i
            f.append((b * pow(u, i, m)) % m)
        p = [sum(p[j] * f[i - j] for j in range(i + 1)) % m for i in range(R + 1)]
    c = sum(h ** (i - 1) * p[i] for i in range(1, R + 1))
    return (pow(x1, -1, m) - residue(z1, m) * c) % m


def determinant(rows):
    a = [list(row) for row in rows]
    n = len(a)
    assert all(len(row) == n for row in a)
    sign, previous = 1, 1
    for i in range(n - 1):
        pivot = next((j for j in range(i, n) if a[j][i]), None)
        if pivot is None:
            return 0
        if pivot != i:
            a[i], a[pivot] = a[pivot], a[i]
            sign *= -1
        for j in range(i + 1, n):
            for k in range(i + 1, n):
                t = a[i][i] * a[j][k] - a[j][i] * a[i][k]
                assert t % previous == 0
                a[j][k] = t // previous
        previous = a[i][i]
    return sign * a[-1][-1]


def real_books():
    ps = (2, 3, 5, 7, 11, 13, 17, 19)
    tests = negative = nonzero = minors = exact2 = 0
    for h in range(5, 125):
        xs = []
        a = []
        for x in range(1, h):
            fx, fy = factor(x, ps), factor(h - x, ps)
            if fx is not None and fy is not None and gcd(h, x) == 1:
                xs.append(x)
                a.append([u - v for u, v in zip(fy, fx)])
        if len(xs) < 3:
            continue
        rows = [[u - v for u, v in zip(r, a[0])] for r in a]
        basis, pivots = row_basis(rows)
        depth = h ** 8
        gs = [prod(pow(p, e, depth) for p, e in zip(ps, v)) % depth for v in basis]
        assert all(g % h == 1 for g in gs)
        z1 = Fraction(xs[0] - h, xs[0])
        for x, row in zip(xs, rows):
            n = coords(row, basis, pivots)
            negative += any(t < 0 for t in n)
            z = residue(z1, depth) * prod(pow(g, t, depth) for g, t in zip(gs, n))
            assert z % depth == residue(Fraction(x - h, x), depth)
            for R in range(1, 8):
                v = [(g - 1) // h for g in gs]
                w = lift(n, v, h, R, xs[0], z1)
                assert (x * w - 1) % (h ** R) == 0
                tests += 1
                exact2 += h % 4 == 2
        # A=(1, a_p) and B=(W, a_p W) in small genuine samples.
        A = [tuple([1] * len(xs)), tuple(row[pivots[0]] for row in a)]
        W = [A[0]] + list(zip(*a))
        B, _ = row_basis([[u * v for u, v in zip(b, t)] for b in W for t in A])
        r = len(B)
        for q in (1, 2):
            for count, I in enumerate(combinations(range(len(xs)), r + q)):
                if count >= 10:
                    break
                matrix = [[xs[i] * v[i] for v in B] + [v[i] for v in A[:q]] for i in I]
                m = determinant(matrix)
                assert m % h ** q == 0
                minors += 1
                nonzero += m != 0
    assert min(tests, negative, minors, nonzero, exact2)
    print("lifts, including h=2 mod 4, negative-index rows:", tests, exact2, negative)
    print("mixed minors, nonzero:", minors, nonzero)


def mul(f, g):
    h = [0] * (len(f) + len(g) - 1)
    for i, x in enumerate(f):
        for j, y in enumerate(g):
            h[i + j] += x * y
    return h


def symbolic_jets():
    # On w=(1,1+t,1+2t), 1/X_0 - 2/X_1 + 1/X_2=0.
    count = 0
    for h in (2, 6, 9, 15, 22, 24, 35):
        for R in range(1, 6):
            m = h ** R
            for t in range(1, 16):
                if gcd((1 + t) * (1 + 2 * t), m) != 1:
                    continue
                X = [[pow(1 + i * t, -1, m) + m * (i + 1), 2 - 3 * i] for i in range(3)]
                A, B, C = X
                q = [x - 2 * y + z for x, y, z in zip(mul(B, C), mul(A, C), mul(A, B))]
                f = [1]
                for b in range(1, 8):
                    f = mul(f, q)
                    for j in range(b):
                        assert f[j] % m ** (b - j) == 0
                        count += 1
    print("exact directional jet divisibilities:", count)


if __name__ == "__main__":
    real_books()
    symbolic_jets()
