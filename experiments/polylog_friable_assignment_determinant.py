"""Exact finite checks for the assignment determinant note. Standard library only."""
from fractions import Fraction as Q
from functools import lru_cache
from itertools import permutations, product
from math import comb, gcd, prod


def hilbert(masks):
    """Degree list of the Newton filtration, via rational row reduction."""
    pivots = {}
    degrees = []
    for e in sorted(product(*(range(max(v) + 1) for v in zip(*masks))), key=sum):
        v = [Q(prod(comb(u, k) for u, k in zip(s, e))) for s in masks]
        for i in range(len(v)):
            if not v[i]:
                continue
            if i not in pivots:
                pivots[i] = [x / v[i] for x in v]
                degrees.append(sum(e))
                break
            v = [x - v[i] * y for x, y in zip(v, pivots[i])]
    assert len(degrees) == len(masks)
    return degrees


def determinant(mat):
    a = [list(row) for row in mat]
    d = Q(1)
    for i in range(len(a)):
        j = next((j for j in range(i, len(a)) if a[j][i]), None)
        if j is None:
            return Q(0)
        if i != j:
            d = -d
            a[i], a[j] = a[j], a[i]
        d *= a[i][i]
        for j in range(i + 1, len(a)):
            t = a[j][i] / a[i][i]
            a[j] = [x - t * y for x, y in zip(a[j], a[i])]
    return d


def minimum(weights):
    """Minimum total permutation weight by subset DP."""
    level = {0: 0}
    for row in weights:
        nxt = {}
        for used, base in level.items():
            for j, w in enumerate(row):
                if not (used >> j) & 1:
                    key = used | (1 << j)
                    nxt[key] = min(nxt.get(key, base + w), base + w)
        level = nxt
    return level[(1 << len(weights)) - 1]


def overlap(masks, degree):
    """Compute det(z^|S intersect T|) by signed subset DP."""
    weights = [[dot(s, t) for t in masks] for s in masks]
    level = {(0, 0): 1}
    for row in weights:
        nxt = {}
        for (used, k), c in level.items():
            for j, w in enumerate(row):
                if not (used >> j) & 1:
                    key = used | (1 << j), k + w
                    sign = (-1) ** ((used >> j).bit_count())
                    nxt[key] = nxt.get(key, 0) + sign * c
        level = nxt
    poly = {k: c for (_, k), c in level.items() if c}
    total = sum(map(sum, masks))
    ord_one = next(j for j in range(total + 1)
                   if sum(c * comb(k, j) for k, c in poly.items()))
    assert ord_one == degree
    assert minimum(weights) <= min(poly) <= max(poly) - degree <= total - degree


@lru_cache(None)
def factors(n):
    assert n > 0
    result = set()
    i = 2
    while i * i <= n:
        while n % i == 0:
            result.add(i)
            n //= i
        i += 1
    if n > 1:
        result.add(n)
    return result


@lru_cache(None)
def valuation(x, p):
    assert x
    num, den = x.numerator, x.denominator
    v = 0
    while num % p == 0:
        num //= p
        v += 1
    while den % p == 0:
        den //= p
        v -= 1
    return v


def dot(s, t):
    return sum(x * y for x, y in zip(s, t))


def check(h, rows, masks, edges=None):
    r = len(rows)
    assert len(masks) == r
    primes = factors(h).copy()
    for row in rows:
        for x in row:
            assert x and gcd(h, x.numerator * x.denominator) == 1
            primes |= factors(abs(x.numerator)) | factors(x.denominator)
    degree = sum(hilbert(masks))
    a = [[prod(x**i for x, i in zip(row, s)) for s in masks] for row in rows]
    for row in a:
        assert all((x - row[0]).numerator % h == 0 for x in row)
    det = determinant(a)
    assert det
    total = Q(1)
    clearance = Q(1)
    for p in primes:
        vals = [[valuation(x, p) for x in row] for row in rows]
        weights = [[dot(b, s) for s in masks] for b in vals]
        mn = minimum(weights)
        cost = sum(map(sum, weights)) - r * mn  # r times the local cost
        assert cost >= 0
        assert valuation(det, p) >= mn + degree * valuation(h, p)
        if edges:
            for matching in permutations(range(len(edges))):
                norm = sum(abs(valuation(edges[i][j], p))
                           for i, j in enumerate(matching))
                assert 4 * cost >= r * r * norm
        clearance *= Q(p)**(-mn)
        total *= p**cost
    # Exact form of (2), exponentiated to avoid fractional powers.
    centered_det_power = abs(det)**r / prod(abs(x) for row in a for x in row)
    assert total * centered_det_power >= h**(degree * r)
    assert (det * clearance / h**degree).denominator == 1
    return degree


def main():
    n = 3
    cube = list(product(range(2), repeat=n))
    h = 31
    pairs = [(Q(-5 - i, 26 - i), Q(-15 - i, 16 - i)) for i in range(n)]
    count = 0
    for bits in range(1, 1 << len(cube)):
        masks = [t for j, t in enumerate(cube) if bits >> j & 1]
        rows = [[pairs[i][b] for i, b in enumerate(t)] for t in masks]
        degree = check(h, rows, masks)
        overlap(masks, degree)
        count += 1
    # Degree filtration on non-Boolean masks and composite h.
    grid = [(0, 0), (1, 0), (2, 0), (1, 1), (0, 2), (2, 2)]
    for h in (35, 49, 60):
        rows = [[Q(1 + h * (i + 1))**t[i] for i in range(2)] for t in grid]
        assert check(h, rows, grid) == 8
    # Mixed valuation signs, with diagonal and off-diagonal interactions.
    hall = 0
    for dim in (2, 3):
        masks = list(product(range(2), repeat=dim))
        for seed in range(1, 9):
            edges = [[Q(1 + 35 * (seed + i + 2 * j))**((-1)**(i + j + seed))
                      for j in range(dim)] for i in range(dim)]
            rows = [[prod(edges[i][j]**t[i] for i in range(dim))
                     for j in range(dim)] for t in masks]
            assert check(35, rows, masks, edges) == dim * 2**(dim - 1)
            hall += 1
    # Bases far from 1 mod h; only the mask products share a residue.
    fibres = 0
    for h in (2, 6, 8, 12, 18, 25, 27, 40, 45, 72, 75, 105):
        bases = [p for p in (3, 5, 7, 11, 13, 17, 19, 23, 29) if h % p][:5]
        cells = {}
        for t in product(range(3), repeat=len(bases)):
            residue = prod(p**e for p, e in zip(bases, t)) % h
            cells.setdefault(residue, []).append(t)
        masks = max(cells.values(), key=len)[:8]
        assert len(masks) >= 4 and any(p % h != 1 for p in bases) == (h > 2)
        rows = [[Q(p)**j for p in bases] for j in range(len(masks))]
        check(h, rows, masks)
        fibres += 1
    print(f"passed: {count} principal families and overlap polynomials, "
          f"3 composite grids, {hall} full bilinear assignments, "
          f"{fibres} residue fibres")


if __name__ == "__main__":
    main()
