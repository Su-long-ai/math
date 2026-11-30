"""Finite exact checks for crossed resultant residue banks and unit centering."""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product


def score(pair, k):
    x, y = pair
    h = x-y
    c = x*x+x*y+y*y+k
    return h, c, h*c


def resultant(pair1, pair2):
    x, y = pair1
    u, v = pair2
    return (x-y)*(x-u)*(v-y)*(v-u)


for q, k in product((5, 7, 11), (0, 2)):
    pairs = list(product(range(q), repeat=2))
    scores = {e: score(e, k)[2] % q for e in pairs}
    compatibility = {
        e: Counter((scores[f], resultant(e, f) % q) for f in pairs)
        for e in pairs}
    for first, third in product(pairs, repeat=2):
        target = (scores[first]+scores[third]) % q
        actual_count = sum(compatibility[third][
            ((target-scores[second]) % q, resultant(first, second) % q)]
            for second in pairs)
        if first[0] != first[1] or third[0] != third[1]:
            assert actual_count <= 12*q*q
        else:
            assert target == 0 and actual_count <= 3*q**3

q, p = 5, 13
iota = next(i for i in range(1, p) if i*i % p == p-1)
roots = (1, 2, 4, 7, 9)
pairs = list(product(roots, repeat=2))
left = defaultdict(list)
right = defaultdict(list)
for e, f in product(pairs, repeat=2):
    he, ce, ve = score(e, 2)
    hf, cf, vf = score(f, 2)
    d = ve+vf
    if d % p and he:
        left[d].append((e, f, (ce+cf+iota*he) % p))
        right[d].append((e, f, he % p))
bank = lambda e, f: tuple(x % q for x in e+f)
for d in left:
    u = defaultdict(Counter)
    v = defaultdict(Counter)
    for e, f, label in left[d]:
        if label:
            u[bank(e, f)][label] += 1
    for e, f, label in right[d]:
        if label:
            v[bank(e, f)][label] += 1
    principal = Fraction(0)
    centered = Fraction(0)
    for a, b in product(u, v):
        if (resultant(a[:2], b[:2])-resultant(a[2:], b[2:])) % q:
            continue
        mu = Fraction(sum(u[a].values()), p-1)
        mv = Fraction(sum(v[b].values()), p-1)
        principal += (p-1)*mu*mv
        centered += sum((u[a][r]-mu)*(v[b][d*pow(r, -1, p) % p]-mv)
                        for r in range(1, p))
    reference = sum(
        aa and bb and (aa*bb-d) % p == 0 and
        (resultant(e, g)-resultant(f, h)) % q == 0
        for (e, f, aa), (g, h, bb) in product(left[d], right[d]))
    assert principal+centered == reference

print("verified crossed compatibility row bounds and actual bank unit centering")
