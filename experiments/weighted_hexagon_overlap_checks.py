#!/usr/bin/env python3
"""Exact Fourier/Gram expansion on the existing real depth-two hexagon."""
from collections import Counter, defaultdict
from itertools import product

# Same genuine p=5 family as actual_depth_two_hexagon_checks.py.
s, p, w = 103, 5, 103**2*7
T = next(t for t in range(2000*w, 2100*w+1) if (t-4*w)%p == 0 and t%s)
plus = (4*T-654*w, 29*T+75*w, 13*T-260*w)
minus = (4*T-680*w, 29*T-29*w, 13*T+260*w)
roots = plus + minus
f = lambda x: x**3
assert len(set(roots)) == 6 and min(roots) > 0
assert sum(map(f, plus)) == sum(map(f, minus))
assert all((plus[i]-minus[i])%s**2 == 0 for i in range(3))
assert all((plus[i]-minus[(i-1)%3])%p == 0 for i in range(3))
assert len({3*x*x%s for x in plus}) == 3 and all(x%s for x in roots)

G = [[Counter() for _ in range(p)] for _ in range(p)]
for u, v in product(roots, repeat=2):
    if u != v and (u-v)%s**2 == 0:
        G[u%p][v%p][f(u)-f(v)] += 1
for i, j in product(range(p), repeat=2):
    assert G[i][j] == Counter({-k: a for k, a in G[j][i].items()})
    assert G[i][j][0] == 0

def K(x, y):
    if (x-y)%s**2:
        return 0
    shift = f(y)-f(x)
    return sum(a*G[h][x%p][shift-k]
               for h in range(p) for k, a in G[y%p][h].items())

assert all(K(x,y) == K(y,x) for x,y in product(roots, repeat=2))
assert all(K(x,y) > 0 for x,y in zip(plus, minus))
assert all(K(x,x) == sum(a*a for C in G[x%p] for a in C.values())
           for x in roots)

# Exact Parseval proof of PSD for this fixture (no floating quadrature).
cells = defaultdict(list)
for x in roots:
    cells[x%s**2].append(x)
for coeffs in [(1,1,1,1,1,1), (2,-3,0,5,-7,11), (-5,0,3,-2,9,-4)]:
    c = dict(zip(roots, coeffs))
    quadratic = sum(c[x]*K(x,y)*c[y] for x,y in product(roots,repeat=2))
    gram_norm = 0
    for bank in cells.values():
        for h in range(p):
            C = defaultdict(int)
            for x in bank:
                for k, a in G[h][x%p].items():
                    C[k+f(x)] += c[x]*a
            gram_norm += sum(a*a for a in C.values())
    assert quadratic == gram_norm >= 0

print("exact nonzero chord kernel, cyclic orientation and cell Gram: PASS")
