"""Finite exact regression for the actual-gap profile identities (not asymptotic evidence)."""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product


def checks(roots, k, q):
    chords = [(x, y, x - y, (x - y) * (x*x + x*y + y*y + k))
              for x, y in product(roots, repeat=2)]
    q_chords = [e for e in chords if e[2] % q == 0]
    scores = Counter(e[3] for e in chords)
    q_scores = Counter(e[3] for e in q_chords)

    inner = defaultdict(Counter)
    outer = defaultdict(Counter)
    inner_pairs = defaultdict(list)
    outer_pairs = defaultdict(list)
    for a, b in product(q_chords, repeat=2):
        d = a[3] - b[3]
        if d and a[2]:
            inner[d][a[2]] += 1
            inner_pairs[d].append((a, b))
    for s, z in product(chords, repeat=2):
        d = z[3] - s[3]
        if d and s[2]:
            outer[d][s[2]] += 1
            outer_pairs[d].append((s, z))
    for d in inner:
        assert inner[d] == {ell: sum(q_scores[e[3]-d] for e in q_chords
                                      if e[2] == ell) for ell in inner[d]}
    for d in outer:
        assert outer[d] == {h: sum(scores[d+e[3]] for e in chords if e[2] == h)
                            for h in outer[d]}
    for a, b in product(chords, repeat=2):
        if a[2] and a[2] == b[2]:
            h, y, w = a[2], a[1], b[1] - a[1]
            assert b[3] - a[3] == 3*h*w*(2*y+w+h)

    exact_matches = list((d, a, b, s, z)
        for d in inner for (a, b), (s, z) in product(inner_pairs[d], outer_pairs[d]))
    assert len(exact_matches) == sum(sum(inner[d].values()) * sum(outer[d].values())
                                    for d in inner)
    tags = Counter(d-s[2]*a[2] for d, a, b, s, z in exact_matches)
    assert all(t % q == 0 for t in tags)

    for p in (5, 11, 17):
        if q % p == 0:
            continue
        observed = 0
        fermat_observed = 0
        for d, lifts in inner.items():
            if d % p == 0:
                continue
            u = Counter()
            v = Counter()
            for ell, w in lifts.items():
                if ell % p:
                    u[ell % p] += w
            for h, w in outer[d].items():
                if h % p:
                    v[h % p] += w
            u0 = Fraction(sum(u.values()), p-1)
            v0 = Fraction(sum(v.values()), p-1)
            inversion = [(ell, d*pow(ell, -1, p) % p) for ell in range(1, p)]
            for graph in (
                inversion,
                [(ell, h) for ell, h in product(range(1, p), repeat=2)
                 if (ell**3+h**3-d**3) % p == 0],
            ):
                uc = lambda ell: u[ell]-u0
                vc = lambda h: v[h]-v0
                direct = sum(u[ell]*v[h] for ell, h in graph)
                cross1 = sum(uc(ell)*v0 for ell, h in graph)
                cross2 = sum(u0*vc(h) for ell, h in graph)
                assert direct == len(graph)*u0*v0 + cross1 + cross2 + sum(
                    uc(ell)*vc(h) for ell, h in graph)
                if graph is inversion:
                    assert cross1 == 0 == cross2
                    observed += direct
                else:
                    assert len(graph) == p-2  # Cubing is a permutation at these primes.
                    fermat_observed += direct
        eligible = [(d, a, s) for d, a, b, s, z in exact_matches
                    if d*a[2]*s[2] % p != 0]
        assert observed == sum((d-a[2]*s[2]) % p == 0 for d, a, s in eligible)
        assert fermat_observed == sum((a[2]**3+s[2]**3-d**3) % p == 0
                                      for d, a, s in eligible)


if __name__ == "__main__":
    for roots, k in [([1, 2, 3, 5, 8], 0), ([-3, -2, 1, 2, 7], -7),
                     ([2, 6, 11, 14, 21], 21)]:
        for q in (1, 2, 3):
            checks(roots, k, q)
    print("verified actual gap profiles, exact tags, centered prime graphs, and direct counts")
