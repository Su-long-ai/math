"""Finite exact regressions for cofactor + linear-gap slope identities."""

from collections import Counter, defaultdict
from itertools import product


def chord(x, y, k):
    h = x-y
    c = x*x+x*y+y*y+k
    return h, c, h*c


for roots, k in ((range(1, 6), 0), ((1, 2, 4, 5, 8), 21),
                 ((-3, -2, 1, 2, 7), -7)):
    chords = [chord(x, y, k) for x, y in product(roots, repeat=2)]
    exact = defaultdict(Counter)
    for (h1, c1, v1), (h2, c2, v2) in product(chords, repeat=2):
        d, c = v1-v2, c1-c2
        if d and h1:
            exact[d][c, h1] += 1
            assert d-h1*c == (h1-h2)*c2
    for p in (5, 7, 11):
        for table in exact.values():
            observed = Counter()
            for (c, l), w in table.items():
                observed[c % p, l % p] += w
            r = sum(observed.values())
            by_l = Counter()
            for (_, l), w in observed.items():
                by_l[l] += w
            all_projections = 0
            for lam in range(p):
                image = Counter()
                for (c, l), w in observed.items():
                    image[(c+lam*l) % p] += w
                all_projections += sum(w*w for w in image.values())
            assert all_projections-r*r == p*sum(w*w for w in observed.values()) - sum(
                w*w for w in by_l.values())

    # Same row and V4=0 are the two exact-tag exceptional branches.
    for (h1, c1, v1), (h2, c2, v2), (hs, cs, vs) in product(chords, repeat=3):
        if not h1 or not hs:
            continue
        d = v1-v2
        for lam in (-3, 0, 1, 4):
            t = d-hs*(c1-c2+lam*h1)
            assert t == (h1-hs)*c1-lam*hs*h1-(h2-hs)*c2
            if h2 == hs:
                assert t+lam*hs*hs == (h1-hs)*(c1-lam*hs)
            if d+vs == 0:
                assert hs*(c2-c1-cs-lam*h1) == t

# Bounded integer shears can have a large individual exact fibre.
# This checks only the displayed family, not an energy counterexample.
for k in (0, -7, 21):
    for h in range(19, 99, 2):
        e1 = ((3*h-13)//2, (h-13)//2)
        e2 = ((3*h-11)//2, (h+5)//2)
        h1, c1, v1 = chord(*e1, k)
        h2, c2, v2 = chord(*e2, k)
        assert len(set(e1+e2)) == 4 and min(e1+e2) > 0
        assert (h1, h2, v1-v2, c1-c2+26*h1) == (h, h-8, 182+8*k, 104)

print("verified modular slope identity, exact exceptional row algebra, and slope-26 family")
