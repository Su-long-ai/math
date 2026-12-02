#!/usr/bin/env python3
"""Verify a true marked three-path theta and a separate abstract C4 threshold."""

from itertools import combinations, combinations_with_replacement, product
from math import isqrt


def isprime(x):
    return x >= 2 and all(x % d for d in range(2, isqrt(x)+1))


def score(pair):
    x, y = pair
    return x**3-y**3


def distinct_native_features(first, second, prime):
    x, y = first
    z, w = second
    assert len({t % prime for t in (x, y, z, w)}) == 4
    assert len({pow(t, 3, prime) for t in (x, y, z, w)}) == 4
    assert len({3*t*t % prime for t in (x, y, z, w)}) == 4
    a, b = x-y, z-w
    assert all(v % prime for v in (a, b, a-b, a+b, x+y-z-w, x*x-y*y-z*z+w*w))
    assert score(first) % prime == score(second) % prime


def genuine_theta():
    base = (87, 98)
    # vertex = (true ordered root pair, owner prime).
    b0, c0 = ((26, 65), 641), ((105, 111), 5591)
    mids = [
        (((28, 33), 311), ((1, 99), 653)),
        (((43, 40), 587), ((3, 22), 4001)),
        (((7, 6), 491), ((20, 32), 257921)),
    ]
    edge_chords = [
        ((23, 8), (15, 89), (58, 103)),
        ((35, 12), (74, 49), (41, 19)),
        ((55, 52), (64, 16), (59, 54)),
    ]
    vertices = [b0, c0, *(v for path in mids for v in path)]
    arcs = [d for path in edge_chords for d in path]
    chords = [base, *(chord for chord, p in vertices), *arcs]
    allroots = [x for chord in chords for x in chord]
    assert len(allroots) == len(set(allroots)) == 36
    assert len(set(map(score, chords))) == len(chords)
    a = score(base)
    global_cubes = {x**3 for x in allroots}
    left, right = [b0, *(u for v, u in mids)], [c0, *(v for v, u in mids)]
    assert all(p % 4 == 1 for _, p in left) and all(q % 4 == 3 for _, q in right)
    assert len({p for _, p in vertices}) == len(vertices)

    for chord, p in vertices:
        assert isprime(p) and p > 224 and p % 3 == 2
        assert len({x**3 % p for x in range(1, 113)}) == 112
        assert len({3*x*x % p for x in range(1, 113)}) == 112
        t = a-score(chord)
        assert t % p == 0 and t % (p*p) != 0
        assert a % p and score(chord) % p
        assert all((a-score(other)) % p for other, _ in vertices if other != chord)
        assert all((a-score(d)) % p for d in arcs)
        assert all(score(d) % p for d in arcs)
    target = score(b0[0])+score(c0[0])-a
    assert target == -184366
    for (c1, b1), arc in zip(mids, edge_chords, strict=True):
        assert score(arc[0])-score(arc[1])+score(arc[2]) == target
        for ((br, p), (cr, q)), dr in zip([(b0, c1), (b1, c1), (b1, c0)], arc, strict=True):
            assert score(br)+score(cr)-a == score(dr)
            chords = [base, br, cr, dr]
            roots = [z for chord in chords for z in chord]
            assert len(set(roots)) == 8
            assert all(sum(x**3 for x in triple) not in global_cubes
                       for triple in combinations_with_replacement(roots, 3))
            for powr in (1, 2, 3):
                vals = [z**powr for z in roots]
                for i, j in combinations(range(8), 2):
                    for k, l in combinations(range(i+1, 8), 2):
                        if j not in (k, l):
                            assert vals[i]+vals[j] != vals[k]+vals[l]
                if powr < 3:
                    vals = [x**powr-y**powr for x, y in chords]
                    assert vals[0]-vals[1]-vals[2]+vals[3]
            for one, two, mark in [(base, br, p), (cr, dr, p), (base, cr, q), (br, dr, q)]:
                distinct_native_features(one, two, mark)
    print("True cube link: three length-three paths, 36 private roots, 8 private axes")


def sharp_abstract_model(q):
    # Labels here are NOT cubic scores, and signatures are NOT true root pairs.
    assert isprime(q)
    n = q*q
    N = n*n
    E = set()
    bsignature = {}
    csignature = {}
    for slope, offset in product(range(q), repeat=2):
        line = slope*q+offset
        for x in range(q):
            point = x*q+(slope*x+offset) % q
            for i, j in product(range(n), repeat=2):
                b = 10*N + line*n+i
                c = 20*N + point*n+j
                E.add((b, c))
                bsignature[b] = ("B", line, i)
                csignature[c] = ("C", point, j)
    assert len(E) == q**3*n*n
    assert len(bsignature) == len(csignature) == N
    # Any two different base lines have no more than one common base point.
    base = {i: set() for i in range(n)}
    for b, c in E:
        base[bsignature[b][1]].add(csignature[c][1])
        d = b+c-1
        assert 30*N-1 <= d < 32*N-1
        dr, ds = divmod(d-(30*N-1), n)
        assert dr < 2*n and ds < n
    for i, j in combinations(range(n), 2):
        assert len(base[i] & base[j]) <= 1
    # If a C4 had no common roots, both of its distinct vertices on either
    # side would have distinct base IDs. This would be a base C4, impossible.
    print(f"Abstract q={q}: n={n}, vertices/side {N}, edges {len(E)}, no private C4")


if __name__ == "__main__":
    genuine_theta()
    for q in [2, 3, 5]:
        sharp_abstract_model(q)
    print("PASS: genuine theta and abstract conflict threshold (different claims)")
