"""Finite exact checks for the normalized short-trade quotient."""
from itertools import combinations, combinations_with_replacement, product
from math import gcd, prod


def lattice(rows, d):
    """Integer row operations, retaining an echelon lattice basis."""
    a = [list(row) for row in rows if any(row)]
    b = 0
    for j in range(d):
        if b == len(a):
            break
        for i in range(b + 1, len(a)):
            while a[i][j]:
                q = a[b][j] // a[i][j]
                a[b], a[i] = a[i], [u - q*v for u, v in zip(a[b], a[i])]
        if not a[b][j]:
            continue
        if a[b][j] < 0:
            a[b] = [-u for u in a[b]]
        b += 1
    assert all(not any(row) for row in a[b:])
    return a[:b]


def coordinates(row, basis):
    """Only called on a full-rank ambient lattice in echelon form."""
    v = list(row)
    ans = []
    for i, u in enumerate(basis):
        q, r = divmod(v[i], u[i])
        assert not r
        ans.append(q)
        v = [a - q*b for a, b in zip(v, u)]
    assert not any(v)
    return ans


def det(a):
    if not a:
        return 1
    return sum((-1)**j * x * det([row[:j] + row[j+1:] for row in a[1:]])
               for j, x in enumerate(a[0]))


def smith(basis, d):
    """Determinantal divisors of the small matrix, largest first."""
    factors = []
    last = 1
    for j in range(1, len(basis)+1):
        g = 0
        for rows in combinations(basis, j):
            for cols in combinations(range(d), j):
                g = gcd(g, det([[row[k] for k in cols] for row in rows]))
        assert g and g % last == 0
        factors.append(g // last)
        last = g
    factors += [0] * (d - len(factors))
    assert all(not b or b % a == 0 for a, b in zip(factors, factors[1:]))
    return tuple(reversed(factors))


def quotient(xs, tags, d, s):
    nu = [tuple(x**j for j in range(1, d+1)) for x in xs]
    ambient = lattice(([u-v for u, v in zip(row, nu[0])] for row in nu), d)
    assert len(ambient) == d
    trades, first = [], {}
    for t in combinations_with_replacement(range(len(xs)), s):
        key = tuple(prod(tags[i][j] for i in t) for j in range(len(tags[0])))
        row = tuple(sum(nu[i][j] for i in t) for j in range(d))
        other = first.setdefault(key, row)
        if other != row:
            trades.append([u - v for u, v in zip(row, other)])
    # Padding both shores by repeated copies of one book gives all shorter trades.
    gamma = lattice(trades, d)
    relative = lattice((coordinates(row, ambient) for row in gamma), d)
    return det(ambient), smith(gamma, d), smith(relative, d), len(first)


def peak(xs, q):
    counts = {}
    for x in xs:
        counts[x % q] = counts.get(x % q, 0) + 1
    return max(counts.values())


def progression(xs, h, k):
    # k = 1 / kappa.  All comparisons, including the maximizing choice, are exact.
    assert len(xs)**k > h*h
    best, g, a = 0, 0, 0
    for step in range(1, h+1):
        counts = {}
        for x in xs:
            b = x % step
            counts[b] = counts.get(b, 0) + 1
            score = counts[b]**k * step
            if score > best:
                best, g, a = score, step, b
    keep = [x for x in xs if x % g == a]
    zs = [(x-a)//g for x in keep]
    assert len(keep)**k * g >= len(xs)**k
    for q in range(1, h+5):
        assert min(q, h) * peak(zs, q)**k <= len(zs)**k
    return keep, zs, g


def stocks():
    cases = changes = caps = 0
    for h, xs in ((67, list(range(1, 34))),
                  (211, [3+7*i for i in range(27)] + [1, 2, 11]),
                  (307, [5*i for i in range(1, 43)] + [6, 14, 21])):
        keep, zs, g = progression(xs, h, 7)
        caps += h+4
        if h != 67:
            assert g > 1
        for tags in ([(x,) for x in keep], [(x, h-x) for x in keep]):
            for d in (3, 4):
                old = (0,) * d
                for s in (1, 2, 3):
                    raw = quotient(keep, tags, d, s)
                    norm = quotient(zs, tags, d, s)
                    assert raw[0] == norm[0] * g**(d*(d+1)//2)
                    assert raw[2:] == norm[2:]
                    assert all(not a or a % b == 0 for a, b in zip(old, raw[2]))
                    old = raw[2]
                    cases += 1
                    changes += raw[1] != norm[1]
    assert changes
    return cases, changes, caps


def prime_power_cells():
    # The two primes use different polynomial systems.  The same pair must be
    # regular for both.  Duplicate CRT classes test the multiplicity term.
    qs = ((7, 2), (11, 1))
    modulus = prod(q**e for q, e in qs)
    zs = [i + j*modulus for i in range(40) for j in (0, 1)]
    d, s = 3, 2

    def features(x):
        return (x % 49, (x**3-3*x) % 49, x % 11, x*x % 11)

    cells, regular, lifts = {}, 0, 0
    first, rows = {}, []
    for x, y in product(zs, repeat=s):
        key = tuple(a+b for a, b in zip(features(x), features(y)))
        vector = tuple(x**j + y**j for j in range(1, d+1))
        base = first.setdefault(key, vector)
        rows.append([a-b for a, b in zip(vector, base)])
        crt, local = cells.setdefault(key, (set(), {q: {} for q, _ in qs}))
        if (3*(y*y-x*x)) % 7 == 0 or (2*(y-x)) % 11 == 0:
            continue
        regular += 1
        crt.add((x % modulus, y % modulus))
        for q, e in qs:
            residue = (x % q, y % q)
            lift = (x % q**e, y % q**e)
            assert local[q].setdefault(residue, lift) == lift
            lifts += 1
    assert 2*regular >= len(zs)**s
    for crt, local in cells.values():
        assert all(len(a) <= (d+1)**s for a in local.values())
        assert len(crt) <= prod(len(a) for a in local.values())
    assert regular <= len(cells)*(d+1)**(s*len(qs))*peak(zs, modulus)**s
    ambient = lattice(([x**j for j in range(1, d+1)] for x in zs), d)
    gamma = lattice(rows, d)
    rel = lattice((coordinates(row, ambient) for row in gamma), d)
    factors = smith(rel, d)
    assert factors[s-1] and factors[s-1] % modulus == 0
    return len(cells), regular, lifts, factors


if __name__ == "__main__":
    print("relative quotient cases, absolute changes, residue caps:", stocks())
    print("record cells, simultaneous regular pairs, lift checks, factors:", prime_power_cells())
