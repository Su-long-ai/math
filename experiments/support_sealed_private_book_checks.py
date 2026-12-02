#!/usr/bin/env python3
"""Exact sealed theta book, plus the orientation check for its counting lemma."""

from fractions import Fraction
from itertools import combinations, combinations_with_replacement
from math import isqrt


def score(pair):
    return pair[0]**3-pair[1]**3


def isprime(p):
    return p >= 2 and all(p % x for x in range(2, isqrt(p)+1))


def orientation_check():
    for k in range(2, 31):
        n = 2*k
        for j in range(n):  # owner edge j -> j+1
            for i in range(n):  # targeted d-edge, or vertex i
                if i != j:
                    f, r = (j-i) % n, (i-j) % n
                    assert f+r == n and min(f, r) <= k and min(f, r) >= 1
                if i not in (j, (j+1) % n):
                    f, r = (j-i) % n, (i-j-1) % n
                    assert f+r == n-1 and min(f, r) <= k and min(f, r) >= 1
    for delta, chi in [(Fraction(1, 10), Fraction(9, 100)),
                       (Fraction(1, 100), Fraction(9, 1000)),
                       (Fraction(3, 4), Fraction(7, 10))]:
        k = 2
        while k*delta <= 1+(k-1)*chi:
            k += 1
        eta = (k*delta-1-(k-1)*chi)/(4*k)
        assert eta > 0 and k*(delta-2*eta) > 1+(k-1)*chi


def fixture():
    a = (30, 120)
    b0, c0 = ((54, 131), 55661), ((89, 126), 21347)
    dstar = (5, 119)
    books = [
        ((((115, 118), 1319), ((18, 46), 701)), ((6, 80), (122, 69), (68, 7))),
        ((((51, 88), 8663), ((28, 107), 13457)), ((14, 98), (42, 50), (19, 93))),
        ((((90, 61), 563), ((39, 71), 317)), ((82, 76), (124, 13), (49, 22))),
    ]
    marked = [b0, c0, *(v for mids, _ in books for v in mids)]
    ds = [dstar, *(d for _, path in books for d in path)]
    chords = [a, *(r for r, _ in marked), *ds]
    physical = [x for r in chords for x in r]
    assert len(physical) == len(set(physical)) == 38
    assert len(set(map(score, chords))) == len(chords)
    assert len({p for _, p in marked}) == len(marked) == 8
    ac = score(a)
    assert score(dstar) == score(b0[0])+score(c0[0])-ac == -1685034
    assert all(p % 4 == 1 for _, p in [b0, *(v[1] for v, _ in books)])
    assert all(p % 4 == 3 for _, p in [c0, *(v[0] for v, _ in books)])

    for r, p in marked:
        assert isprime(p) and p > 276 and p % 3 == 2
        t = ac-score(r)
        assert t % p == 0 and t % (p*p)
        assert all((ac-score(s)) % p for s, _ in marked if r != s)
        assert all((ac-score(d)) % p and score(d) % p for d in ds)
        assert len({pow(i, 3, p) for i in range(1, 139)}) == 138
        assert len({3*i*i % p for i in range(1, 139)}) == 138
    atoms = [(b0, c0, dstar)]
    for (c1, b1), path in books:
        assert score(path[0])-score(path[1])+score(path[2]) == score(dstar)
        atoms += [(b0, c1, path[0]), (b1, c1, path[1]), (b1, c0, path[2])]
    allcubes = {x**3 for x in physical}
    for (b, p), (c, q), d in atoms:
        assert score(d) == score(b)+score(c)-ac
        roots = [x for pair in (a,b,c,d) for x in pair]
        assert len(set(roots)) == 8
        for power in (1, 2, 3):
            vals = [x**power for x in roots]
            for x,y in combinations(range(8), 2):
                for z,w in combinations(range(x+1, 8), 2):
                    if y not in (z,w):
                        assert vals[x]+vals[y] != vals[z]+vals[w]
            if power < 3:
                defects = [x**power-y**power for x,y in (a,b,c,d)]
                assert defects[0]-defects[1]-defects[2]+defects[3]
        assert all(sum(x**3 for x in t) not in allcubes
                   for t in combinations_with_replacement(roots, 3))
        for (x,y),(z,w),prime in [(a,b,p),(c,d,p),(a,c,q),(b,d,q)]:
            r,s = x-y,z-w
            assert all(t % prime for t in (r-s,r+s,x+y-z-w,x*x-y*y-z*z+w*w))

    print("sealed true book: one genuine base edge plus three length-three paths,"
          " 38 private roots, shared score -1685034")


if __name__ == "__main__":
    orientation_check()
    fixture()
    print("PASS: true closing chord, full book privacy, and two-way distance checks")
