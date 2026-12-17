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


def mixed_precision_cells():
    # Three guesses are made at three different stages. Residues at a
    # previously activated prime must survive several changes of precision.
    levels = {11: (3, 2, 1), 13: (2, 1), 17: (1,)}
    d = t = 3
    qs = [prod(q**e[j] for q, e in levels.items() if len(e) > j) for j in range(t)]
    base = prod(levels)
    zs = [i + delta for i in range(10) for delta in (0, base, qs[0])]
    assert any(x != y and x % qs[0] == y % qs[0] for x, y in product(zs, repeat=2))

    def features(x):
        return tuple(pow(x, j, q**a)
                     for q, e in levels.items() for j, a in enumerate(e, 1))

    def regular(v):
        # Jacobian for the first j power sums: j! times the Vandermonde.
        return all(len({x % q for x in v[:len(e)]}) == len(e)
                   for q, e in levels.items())

    tags = {x: features(x) for x in zs}
    cells = {}
    for v in product(zs, repeat=t):
        if regular(v):
            key = tuple(map(sum, zip(*(tags[x] for x in v))))
            cells.setdefault(key, []).append(v)
    total = sum(map(len, cells.values()))
    assert 2 * total >= len(zs)**t
    peaks = [peak(zs, m) for m in qs]
    observed = [0] * t
    guesses = [0] * t
    partial_lifts = [0] * t

    def visit(vectors, j):
        if not j:
            assert len(vectors) == 1
            return
        assert len({v[j:] for v in vectors}) == 1
        new = [q for q, e in levels.items() if len(e) == j]
        branches = {}
        for v in vectors:
            key = tuple(tuple(x % q for x in v[:j]) for q in new)
            branches.setdefault(key, []).append(v)
        guesses[j-1] = max(guesses[j-1], len(branches))
        assert len(branches) <= (d+1)**(j * len(new))
        for branch in branches.values():
            for q, e in levels.items():
                if len(e) < j:
                    continue
                assert len({tuple(x % q for x in v[:j]) for v in branch}) == 1
                m = q**e[j-1]
                assert len({tuple(x % m for x in v[:j]) for v in branch}) == 1
                if len(e) > j:
                    partial_lifts[j-1] += 1
            children = {}
            for v in branch:
                children.setdefault(v[j-1], []).append(v)
            assert len({z % qs[j-1] for z in children}) == 1
            assert len(children) <= peaks[j-1]
            observed[j-1] = max(observed[j-1], len(children))
            for child in children.values():
                visit(child, j-1)

    bound = prod(peaks) * (d+1)**sum(map(len, levels.values()))
    for vs in cells.values():
        assert len(vs) <= bound
        visit(vs, t)
    assert total <= len(cells) * bound
    assert guesses[-1] > 1 and min(observed) > 1
    assert min(partial_lifts[:t-1]) > 0
    return len(cells), total, guesses, observed, partial_lifts


def clipped_products():
    # Positive entries are finite factors; zero denotes a free direction.
    # The direct sum coordinates supplied here are already in Smith order.
    examples = [
        ((24, 4, 2), ((6, 2, 1), (2, 1, 0), (1, 0, 0), (0, 0, 1))),
        ((30, 6), ((10, 3), (6, 1), (15, 0), (1, 0))),
        ((0, 12), ((4, 0), (2, 1), (1, 0), (0, 1))),
        ((0, 0, 6), ((3, 0, 2), (0, 5, 1), (1, 0, 0), (0, 1, 0), (0, 0, 1))),
    ]
    cases = crossed = free = 0
    for factors, gens in examples:
        # Presentation rows of the subgroup generated by the finite relations
        # and the added elements. Successive index quotients give the orders
        # when the rank stays fixed.
        n = len(factors)
        rows = [[int(i == j)*f for j in range(n)] for i, f in enumerate(factors) if f]
        rows = lattice(rows, n)
        orders = []
        for g in gens:
            new = lattice(rows + [g], n)
            if len(rows) < len(new):
                orders.append(0)
            else:
                before = prod(f for f in smith(rows, n) if f)
                after = prod(f for f in smith(new, n) if f)
                assert before % after == 0
                orders.append(before // after)
            rows = new
        assert smith(rows, n) == (1,)*n
        assert orders.count(0) == factors.count(0)
        free += int(0 in orders)
        sums = {(0,)*n}
        for t in range(1, 19):
            sums |= {tuple((x+y) % f if f else x+y for x, y, f in zip(u, g, factors))
                     for u in sums for g in gens}
            for cap in (2, 3, 5, 9, 13):
                left = prod(min(a or cap, cap) for a in orders)
                right = prod(min(a or cap, cap) for a in factors)
                assert left >= right
                crossed += int(left > right)
                # No logarithmic rounding in either branch of (9).
                assert len(sums)**(cap-1) >= min(right**(cap-1), cap**t)
                cases += 1
    assert crossed and free
    return cases, crossed, free


if __name__ == "__main__":
    print("relative quotient cases, absolute changes, residue caps:", stocks())
    print("record cells, simultaneous regular pairs, lift checks, factors:", prime_power_cells())
    print("mixed cells, regular triples, guesses, occupancies, partial lifts:", mixed_precision_cells())
    print("clipped products, strict comparisons, groups with free part:", clipped_products())
