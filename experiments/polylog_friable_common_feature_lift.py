#!/usr/bin/env python3
"""Exact finite fixtures for common weighted images and their angular test."""

from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from math import comb, gcd, lcm, prod

from polylog_friable_private_quotient_collisions import prime_powers, rank


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def projection(rows):
    basis = []
    for row in rows:
        f = list(map(Q, row))
        for old in basis:
            factor = dot(f, old) / dot(old, old)
            f = [a - factor * b for a, b in zip(f, old)]
        if any(f):
            basis.append(f)
    n = len(rows[0])
    return [[sum(v[i] * v[j] / dot(v, v) for v in basis)
             for j in range(n)] for i in range(n)]


def projection_checks():
    h = 170
    xs = [57, 61, 67, 69, 73, 79, 87, 93, 111]
    ys = [h - x for x in xs]
    assert all(gcd(x, y) == 1 for x, y in zip(xs, ys))
    assert all(max(prime_powers(z).values()) == 1 for z in xs + ys)
    assert gcd(prod(xs), prod(ys)) == 1
    n = len(xs)
    d = [[1] * n, [i % 2 for i in range(n)], [(i // 2) % 2 for i in range(n)]]
    pmat = projection(d)
    assert all(pmat[i][i] <= Q(1, 2) for i in range(n))
    r = rank(d)
    assert sum(pmat[i][i] for i in range(n)) == r
    cols = list(zip(*d))
    pivots = next(ids for ids in combinations(range(n), r)
                  if rank([cols[i] for i in ids]) == r)
    primes = sorted({p for z in xs + ys for p in prime_powers(z)})
    excess = 0
    for p in primes:
        marked = {i for i in range(n) if xs[i] * ys[i] % p == 0}
        deficit = r - rank([cols[i] for i in range(n) if i not in marked])
        m = len(marked.intersection(pivots))
        assert m >= deficit
        excess += m - deficit
        tr = sum(pmat[i][i] for i in marked)
        tr2 = sum(pmat[i][j] ** 2 for i in marked for j in marked)
        crossing = sum(pmat[i][j] ** 2 for i in marked for j in range(n) if j not in marked)
        assert tr - deficit >= tr - tr2 == crossing
    for i, j in combinations(range(n), 2):
        a, b = xs[i] * ys[i], xs[j] * ys[j]
        g = gcd(xs[i], xs[j]) * gcd(ys[i], ys[j])
        distance = prod(p for p in primes if (a % p == 0) != (b % p == 0))
        assert distance * g * g == a * b and (xs[i] - xs[j]) % g == 0
    assert excess > 0
    return len(primes)


def image_mod(cols, modulus):
    subgroup = {(0,) * len(cols[0])}
    for v in cols:
        subgroup = {tuple((a + k * b) % modulus for a, b in zip(u, v))
                    for u in subgroup for k in range(modulus)}
    return subgroup


def torsion_check():
    # Off columns (1,0), (1,1-e_j) have determinant -3. One extra
    # marked column (1,e_1) gives a unit pivot set before weighting.
    off = [(1, 0, 0, 0, 0)] + [
        (1,) + tuple(int(i != j) for j in range(4)) for i in range(4)]
    marked = (1, 1, 0, 0, 0)
    pivots = off[:-1] + [marked]
    assert rank(off) == rank(pivots) == 5
    for modulus in (3, 9):
        pivot_image = image_mod(off[:-1] + [(0,) * 5], modulus)
        full_image = image_mod(off, modulus)
        assert len(full_image) * 3 == modulus**5
        assert len(pivot_image) == modulus**4
        assert len(full_image) // len(pivot_image) == modulus // 3
        # Exact equal sizes of the coset fibres in a complete interval.
        counts = Counter()
        for t in range(2 * modulus):
            c = tuple(t * z % modulus for z in off[-1])
            counts[min(tuple((a + b) % modulus for a, b in zip(c, z))
                       for z in pivot_image)] += 1
        assert set(counts.values()) == {6}


def box_checks():
    h = 31
    xs = [11, 12, 13, 14, 15, 16]
    ys = [h - x for x in xs]
    # Enumerate distinct images first, not all pairs of formal expressions.
    def images(weights):
        out = {}
        for v in product(range(3), repeat=len(weights)):
            im = dot(weights, v), dot(weights[::2], v[::2])
            out.setdefault(im, v)
        return out

    left, right = images(xs), images(ys)
    fibers = defaultdict(list)
    for a in left:
        for b in right:
            fibers[(a[0] - b[0], a[1] - b[1])].append((a, b))
    pairs = max(fibers.values(), key=len)
    base_a, base_b = pairs[0]
    common = set()
    for a, b in pairs:
        u = [c - d for c, d in zip(left[a], left[base_a])]
        v = [c - d for c, d in zip(right[b], right[base_b])]
        assert max(map(abs, u + v)) <= 2
        im = dot(xs, u), dot(xs[::2], u[::2])
        assert im == (dot(ys, v), dot(ys[::2], v[::2]))
        common.add(im)
    assert len(common) == len(pairs) and rank(common) == 2
    return len(common)


def dependency(cols):
    """First rational dependence, cleared into an integer vector."""
    pivots = {}
    for i, col in enumerate(cols):
        c = list(map(Q, col))
        w = [Q(j == i) for j in range(len(cols))]
        for j in sorted(pivots):
            if c[j]:
                a, b = pivots[j]
                scale = c[j]
                c = [x - scale * y for x, y in zip(c, a)]
                w = [x - scale * y for x, y in zip(w, b)]
        if not any(c):
            scale = lcm(*(x.denominator for x in w))
            return [int(x * scale) for x in w]
        j = next(j for j, x in enumerate(c) if x)
        den = c[j]
        pivots[j] = [x / den for x in c], [x / den for x in w]
    raise ValueError("No dependency")


def signed_powers():
    h, k = 101, 2
    ys = list(range(1, h))
    xs = [h - y for y in ys]
    cols = []
    for y in ys:
        col = [1]
        for j in range(1, 2 * k):
            modulus = h ** (2 * k - j)
            a = pow(y, -j, modulus)
            col.extend((a >> s) & 1 for s in range(modulus.bit_length()))
        cols.append(col)
    diff = dependency(cols)
    assert any(diff) and all(dot(diff, row) == 0 for row in zip(*cols))
    a, b = [], []
    for x, y, e in zip(xs, ys, diff):
        u = pow(x**k, -1, y**k) * e % (y**k)
        a.append(x**k * u)
        b.append(a[-1] - e)
        assert b[-1] % (y**k) == 0
    assert sum(a) == sum(b) != 0
    modulus = h ** (2 * k)
    for q in range(-11, 12):
        assert sum(c * pow(-x * pow(y, -1, modulus), q, modulus)
                   for x, y, c in zip(xs, ys, diff)) % modulus == 0
    for j in range(2 * k + 1):
        val = Q(0)
        for q in range(-k, k + 1):
            w = a if q < 0 else b
            inner = sum(c * Q(-x, y)**q for x, y, c in zip(xs, ys, w))
            assert inner.denominator == 1
            val += (-1)**(q % 2) * comb(2 * k, k + q) * q**j * inner
        assert val.denominator == 1 and val % (h ** (2 * k - j)) == 0
    # No small-height hypothesis for this fixture; divisibility is all we test.


def sign_tests():
    count = 0
    for k in range(2, 7):
        for left, right in product(product((-1, 0, 1), repeat=2), repeat=2):
            vals = {}
            for q in range(-k, k + 1):
                a, b = left if q < 0 else right
                vals[q] = 1 + a * q + b * q * q
            active = [q for q in vals if vals[q]]
            roots = [a + Q(1, 2) for a, b in zip(active, active[1:]) if vals[a] * vals[b] < 0]
            assert len(roots) <= 4
            sign = -1 if prod(-r for r in roots) < 0 else 1
            for q, value in vals.items():
                pval = sign * prod(q - r for r in roots)
                assert pval * value >= 0
                if not q:
                    assert pval >= Q(1, 2**4)
            count += 1
    return count


if __name__ == "__main__":
    primes = projection_checks()
    torsion_check()
    images = box_checks()
    signed_powers()
    signs = sign_tests()
    print(f"PASS: {primes} scopes, torsion at 3 and 9, {images} distinct common images, 23 signed powers, 5 jet divisibilities, {signs} sign polynomials")
