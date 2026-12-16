"""Finite exact checks for the one-window ratio-lattice interpolation note."""
from collections import Counter
from fractions import Fraction
from itertools import combinations_with_replacement, product
from math import comb, gcd, lcm, prod


def valuation(z):
    out = Counter()
    for sign, n in ((1, z.numerator), (-1, z.denominator)):
        p = 2
        while p*p <= n:
            while n % p == 0:
                out[p] += sign
                n //= p
            p += 1
        if n > 1:
            out[n] += sign
    return {p: e for p, e in out.items() if e}


def monomials(records, r):
    for degree in range(r):
        for J in combinations_with_replacement(range(len(records[0])), degree):
            yield degree, [prod(x[j] for j in J) for x in records]


def check_grid(h, r):
    ratios = [Fraction(x, h-x) for x in range(1, h) if gcd(x, h) == 1]
    assert len(ratios) >= 8
    A, B = ratios[-4:], ratios[:4]
    # Q negative; each increment uses signed multiplicities summing to one
    # on either shore. A fixed rational unit twists the common residue.
    twist = Fraction(h+1, 2*h-1) if h % 2 else Fraction(h-1, h+1)
    Q = -2
    start = twist * (A[0]/B[0])**Q
    steps = [A[i % 4]**2/A[(i+1) % 4] * B[(2*i+1) % 4]/B[i % 4]**2
             for i in range(r)]
    assert len(set(steps)) > 1
    grid = Counter()
    for mask in product(range(2), repeat=r):
        z = start * prod(s**u for u, s in zip(mask, steps))
        n = sum(mask)
        grid[(z, n)] += (-1)**n
    assert sum(n == 1 for z, n in grid) >= 2
    assert [sum(c for (_, j), c in grid.items() if j == n) for n in range(r+1)] == [
        (-1)**n * comb(r, n) for n in range(r+1)]
    assert {z.numerator * pow(z.denominator, -1, h) % h for z, _ in grid} == {h-1}
    vals = [valuation(z) for z, _ in grid]
    primes = sorted({p for v in vals for p in v})
    records = [tuple(v.get(p, 0) for p in primes) + (n,)
               for v, (_, n) in zip(vals, grid)]
    D = lcm(*((c*z).denominator for (z, n), c in grid.items()))
    assert gcd(D, h) == 1
    entries = [D*c*z for (z, n), c in grid.items()]
    assert all(u.denominator == 1 for u in entries)
    counts = Counter()
    for degree, f in monomials(records, r):
        assert sum(c*a for c, a in zip(grid.values(), f)) == 0
        val = sum(u.numerator*a for u, a in zip(entries, f))
        assert val % h**(r-degree) == 0
        counts[degree] += 1
    # Constant weighted moment factors; unlike a general rule it is nonzero.
    assert sum(entries) == D * start * prod(1-s for s in steps) != 0
    assert sum(abs(u) for u in entries) >= h**r
    return len(grid), sum(counts.values())


def affine(h, r):
    units = [Fraction(x, h-x) for x in range(1, h) if gcd(x, h) == 1]
    count = 0
    for a, b in product(units[:5], units[-5:]):
        step = a/b
        if step == 1:
            continue
        U, V = step.numerator, step.denominator
        assert (U-V) % h == 0
        for Q in (-r, -1, 0, r+1):
            terms = [(-1)**n*comb(r, n)*step**(Q+n) for n in range(r+1)]
            D = Fraction(lcm(*(u.denominator for u in terms)))
            D /= gcd(*(int(D*u) for u in terms))
            assert gcd(D.numerator*D.denominator, h) == 1
            assert all((D*u).denominator == 1 for u in terms)
            assert D*sum(map(abs, terms)) >= max(U, V)**r >= h**r
            count += 1
    return count


def parity(r):
    A, B = ((0, 0), (1, 1)), ((1, 0), (0, 1))
    assert tuple(map(sum, zip(*A))) == tuple(map(sum, zip(*B)))
    # Q=1, signed cross increments. Clip to at most r distinct clock values.
    steps = {(a[0]-b[0], a[1]-b[1]) for a, b in product(A, B)}
    layer = {(0, 0)}
    cutoff = (r-1)//2
    data = []
    for q in range(1, r+2):
        layer = {(x+dx, y+dy) for (x, y), (dx, dy) in product(layer, steps)}
        for x, y in layer:
            if abs(x+y) <= cutoff:
                data.append((x, y, q-1))
    assert {n for x, y, n in data} == set(range(r+1))
    clocks = {x+y-1 for x, y, n in data}
    assert len(clocks) <= r
    # Explicit rational polynomial of degree <r matching (-1)^n.
    def interp(t):
        return sum((1 if c % 2 == 0 else -1) *
                   prod(Fraction(t-d, c-d) for d in clocks if d != c) for c in clocks)
    assert all(interp(x+y-1) == (-1)**n for x, y, n in data)
    assert sum((-1)**n * comb(r, n) * (-1)**n for n in range(r+1)) == 2**r
    return len(data)


if __name__ == "__main__":
    inputs = (16, 25, 31, 32, 42, 45, 48, 50, 60, 64, 72, 75, 90, 105)
    checks = [check_grid(h, r) for h in inputs for r in (2, 3, 4, 5)]
    print("signed grids, records, mixed jets:", len(checks), *map(sum, zip(*checks)))
    print("shifted affine lines:", sum(affine(h, r) for h in inputs for r in (2, 4, 7)))
    print("parity obstruction records:", sum(parity(r) for r in range(3, 16)))
