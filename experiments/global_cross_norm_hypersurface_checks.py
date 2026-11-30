"""Finite exact arithmetic checks for the global crossed label formulas."""

from collections import defaultdict, Counter
from fractions import Fraction
from itertools import product


def chord(x, y, k):
    h, s = x-y, x+y
    c = x*x+x*y+y*y+k
    return x, y, h, s, c, h*c


def check_tuple(first, second, third, last, k):
    x1, y1, l, s1, c1, v1 = first
    x, z, h, s2, c2, v2 = second
    _, _, hs, ss, cs, vs = third
    _, _, g, y, gcof, v4 = last
    d = v1+vs
    assert d == v2+v4
    c = c1+cs
    u, w = d-h*c, l*h
    n = u*u+w*w
    r = (x-x1)*(z-y1)
    assert 4*w*r == l*h*((s2-s1)**2-(l-h)**2)
    r_prime = Fraction(hs*g*((y-ss)**2-(hs-g)**2), 4)
    assert r_prime.denominator == 1 and r_prime % g == 0
    pt = Fraction(v4)-Fraction(g**3, 4)-k*g
    assert y*y == 4*pt/(3*g)
    a = Fraction(hs*g, 4)*(4*pt/(3*g)+ss*ss-(hs-g)**2)
    bb = -Fraction(hs*g*ss, 2)
    assert r_prime == a+bb*y
    # One actual mixed fixed-degree relation giving both divisibility faces.
    fixed = n+w*r+r_prime
    assert (n+w*r-fixed) % g == 0 and (d-v2) % g == 0
    # The new finite-row relation after exact N,D are both supplied.
    assert d-u == h*(c1+cs) and (d-l*(c1+cs)) % cs == 0
    an, bn = (s2-s1)**2, (y-ss)**2
    norm_k = Fraction(4*d-h**3-g**3-4*k*(h+g), 3)
    ell = h*(an+s1*s1)+g*(bn+ss*ss)-norm_k
    pp, qq = (2*h*s1)**2*an, (2*g*ss)**2*bn
    assert (ell*ell-pp-qq)**2 == 4*pp*qq


for k in (0, 2):
    observed = 0
    pairs = [chord(x, y, k) for x, y in product(range(1, 26), repeat=2) if x != y]
    scores = defaultdict(list)
    for pair in pairs:
        scores[pair[-1]].append(pair)
    for e1, e2, es in product(pairs[:50], pairs[90:200], pairs[180:250]):
        for e4 in scores[e1[-1]+es[-1]-e2[-1]]:
            roots = e1[:2]+e2[:2]+es[:2]+e4[:2]
            if len(set(roots)) != 8:
                continue
            check_tuple(e1, e2, es, e4, k)
            observed += 1
            if observed >= 40:
                break
        if observed >= 40:
            break
    assert observed == 40

# The two literal shared banks have equal weights at every exact D.
pairs = [chord(x, y, 2) for x, y in product((1, 2, 3, 5, 8), repeat=2)]
for a1, a2 in product((1, 2), repeat=2):
    keys = lambda e, f: (tuple(w % 3 for w in e[:a1]), tuple(w % 5 for w in f[:a2]))
    profile = Counter((e[-1]+f[-1], keys(e, f)) for e, f in product(pairs, repeat=2)
                      if e[2] != 0 and e[-1]+f[-1] != 0)
    reference = 0
    for e1, e2, es, e4 in product(pairs, repeat=4):
        d = e1[-1]+es[-1]
        if (d and e1[2] and e2[2] and d == e2[-1]+e4[-1]
                and keys(e1, es) == keys(e2, e4)):
            reference += 1
    assert reference == sum(m*m for m in profile.values())

print("verified 80 actual global labels, finite row norm, and exact shared-bank totals")
