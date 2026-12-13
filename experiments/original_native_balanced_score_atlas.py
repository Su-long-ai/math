"""Exact finite diagnostics, not a proof of the asymptotic extraction."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product, permutations


def proper(p, h, a, b):
    return all((a * i + b * j) % p
               for i, j in product(range(-2*h, 2*h + 1), repeat=2) if i or j)


def rects(table):
    r = range(len(table))
    for i, k in permutations(r, 2):
        for j, l in permutations(r, 2):
            yield table[i][j], table[k][j], table[k][l], table[i][l]


def lag(v):
    a, b, c, d = v
    return a - b + c - d


def exhaustive():
    p, h = 29, 2
    # One root in [p+1, 2p] for each score.  Count actual incidence
    # and compare with the score-step / origin count independently.
    roots = {x**3 % p: x for x in range(p+1, 2*p+1)}
    assert len(roots) == p
    prob, expected = Counter(), Counter()
    shifts = range(-h+1, h)
    for a, b in product(range(1, p), repeat=2):
        if not proper(p, h, a, b):
            continue
        for c in range(p):
            table = [[roots[(c+a*i+b*j) % p] for j in range(h)] for i in range(h)]
            for book in rects(table):
                x, y, z, w = book
                v = lag([r**3 for r in book])
                assert v % p == 0 and len(set(book)) == 4
                prob[(x, (x**3-y**3) % p, (x**3-w**3) % p)] += 1
        for s, t in product(shifts, repeat=2):
            if not s or not t:
                continue
            for x in roots.values():
                expected[(x, (a*s) % p, (b*t) % p)] += (h-abs(s))*(h-abs(t))
    assert prob and prob == expected
    ratios = {r*pow(t, -1, p) % p for r, t in product(range(-2*h, 2*h+1), repeat=2) if r*t}
    assert 0 < len(ratios) < p-1
    for x, u, v in product(roots.values(), range(1, p), range(1, p)):
        if v*pow(u, -1, p) % p not in ratios:
            assert prob[(x, u, v)] > 0
    count = min(prob.values())
    for m in set(prob.values()):
        assert m * Fraction(count, m) == count
    for x, c, k in product(range(1, 15), range(1, 15), (1, 2, 5)):
        r = Fraction(x, 100)
        z = min(1, c/(k*p*r))
        assert 0 <= r*c - k*p*z*r*r <= Fraction(c*c, 4*k*p)
    print("PASS exhaustive chart coverage", p, h, len(prob), count)


def positive():
    # Full comparable interval, T >= p^8/(28p^3+1) by Cauchy.
    # The nonzero test shift 1/(100p^3) has positive cosine on every lag.
    p, h = 509, 10
    roots = {x**3 % p: x for x in range(p+1, 2*p+1)}
    assert len(roots) == p
    a, b = 1, 2*h+1
    assert proper(p, h, a, b)
    small = {u*pow(v, -1, p) % p for u, v in
             product(range(-2, 3), repeat=2) if u*v}
    for c in range(p):
        t = [[roots[(c+a*i+b*j) % p] for j in range(h)] for i in range(h)]
        cell = {x: (i, j) for i, row in enumerate(t) for j, x in enumerate(row)}
        lifts = {x: (x**3-c-a*i-b*j)//p for x, (i, j) in cell.items()}
        assert len(cell) == h*h
        stock = defaultdict(list)
        for book in rects(t):
            x, y, z, w = book
            v = lag([r**3 for r in book])
            assert v == p * lag([lifts[r] for r in book])
            assert 4 * abs(v) < 100*p**3
            if not v or lag(book) % p == 0:
                continue
            if (x**3-w**3) * pow((x**3-y**3) % p, -1, p) % p in small:
                continue
            for old in stock[v]:
                if len(set(book+old)) != 8:
                    continue
                def recover(x0, z0):
                    i, j = cell[x0]
                    k, l = cell[z0]
                    return t[k][j], t[i][l]
                assert recover(x, z) == (y, w)
                assert recover(old[1], old[3]) == (old[0], old[2])
                assert lag([r**3 for r in old]) == v
                print("PASS fifth-scale true interval", p, h, a, b, c, v, book, old)
                return
            stock[v].append(book)
    raise AssertionError("No two disjoint true rectangles")


def sidon_warning():
    h, p, k = 9, 1009, 4*9**2+1
    assert proper(p, h, 1, 4*h)
    table = [[i+4*h*j+p*(k*(i*i+2*j*j)+i*j)
              for j in range(1, h+1)] for i in range(1, h+1)]
    s = sum(table, [])
    assert len({a-b for a, b in permutations(s, 2)}) == len(s)*(len(s)-1)
    mixed = Counter(lag(book)//p for book in rects(table))
    assert 0 not in mixed and sum(mixed.values()) == h*h*(h-1)**2
    energy = sum(c*c for c in mixed.values())
    assert energy >= h**6//8
    print("PASS artificial Sidon caution", h, len(mixed), energy)


if __name__ == "__main__":
    exhaustive()
    positive()
    sidon_warning()
