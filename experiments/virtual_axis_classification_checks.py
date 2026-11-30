"""Exhaustive geometric group checks, small-prime specializations (SymPy)."""
from collections import Counter
from itertools import combinations, permutations, product
from sympy import Poly, symbols

cells = tuple(product(range(3), repeat=2))
orders = tuple(permutations(range(3)))


def parity(pi):
    return sum(pi[i] > pi[j] for i, j in combinations(range(3), 2)) % 2


def perm(x, y, w):
    return tuple((y[j], x[i]) if w else (x[i], y[j]) for i, j in cells)


group = [(perm(x, y, w), (w, parity(x)^parity(y))) for
         x, y, w in product(orders, orders, range(2))]
assert len({g for g, _ in group}) == 72
for mask in range(1, 512):
    ids = [i for i in range(9) if (mask >> i) & 1]
    rows = set(cells[i][0] for i in ids)
    cols = set(cells[i][1] for i in ids)
    stab = [ch for g, ch in group if all(g[i] == cells[i] for i in ids)]
    if len(ids) == 1:
        assert len(stab) == 8 and len(set(stab)) == 4
    elif min(len(rows), len(cols)) == 1:
        assert sorted(stab) == [(0, 0), (0, 1)]
    elif len(rows) == len(cols) == len(ids):
        assert sorted(stab) == [(0, 0), (1, 0)]
    else:
        assert stab == [(0, 0)]

# Arithmetic pure stabilizers after fixing the first named cell;
# bits are (side swap, conjugation of zeta_3).
for i, j in cells[1:]:
    st = {(w, v) for w, v in product(range(2), repeat=2)
          if tuple(((-1)**v*c) % 3 for c in ((j, i) if w else (i, j))) == (i, j)}
    expected = {(0, 0)}
    if i == j:
        expected.add((1, 0))
    elif i and j:
        expected.add((1, 1))
    assert st == expected

x = symbols('x')
d = 3
k = 2
summary = Counter()
for p in (13, 17, 19, 23, 29, 31, 37):
    f = x**3+k*x
    W = x**3+k*x-d
    numerator = W*((W-3*k*x)**2 + 9*k*x**4)
    values = {}
    rows = {}
    for h in range(1, p):
        ww = ((h**3+k*h-d)*pow(3*h, -1, p)) % p
        j = ww*((ww-k)**2+k*h*h) % p
        values.setdefault(j, []).append(h)
        n = h*(4*d-h**3-4*k*h)*pow(3, -1, p) % p
        zs = [z for z in range(p) if (z**3+k*z+(h-z)**3+k*(h-z)-d) % p == 0]
        assert len(zs) == (1 if not n else
                           2 if pow(n, (p-1)//2, p) == 1 else 0)
        rows[h] = (j, n)
    # All raw sign classes including -/+, not just the final square profile.
    anchors = [a for a in (0, 1, 2) if (d*d-4*a) % p]
    hist = Counter(tuple(pow((j-a)%p, (p-1)//2, p) for a in anchors)
                   for j, n in rows.values() if n and pow(n,(p-1)//2,p)==1
                   and all((j-a) % p for a in anchors))
    assert sum(hist.values()) <= (p-1)
    for j, hs in values.items():
        if len(hs) < 2 or ((d*d-4*j)*(16*k**6+108*k**3*(d*d-2*j)+729*j*j)) % p == 0:
            continue
        poly = Poly(numerator-27*x**3*j, x, modulus=p)
        if poly.gcd(poly.diff()).degree() != 0:
            continue
        sex = Poly(f*f-d*f+j, x, modulus=p)
        typ = tuple(sorted(g.degree() for g, e in sex.factor_list()[1] for _ in range(e)))
        modes = {}
        for a, b in combinations(hs, 2):
            D = (a*b)**2*(a*a+b*b-a*b+3*k)-a*b*(a+b)*d+d*d
            L = (a*b*(a+b)+d)*(a*a+a*b+b*b)+3*k*a*b*(a+b)
            assert (D%p==0) != (L%p==0)
            edge = 'D' if D % p == 0 else 'L'
            assert typ in ((1,)*6, ((1,1,1,1,2) if edge=='D' else (2,2,2)))
            modes[a,b] = edge
            summary[edge, typ] += 1
        for trip in combinations(hs, 3):
            modes3 = {modes[pair] for pair in combinations(trip, 2)}
            if len(modes3) == 2:
                assert typ==(1,)*6
                summary['mixed triple', typ] += 1
print('511 generic stabilizers and all pure arithmetic pair types; local checks:', dict(summary))
