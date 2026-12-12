"""Finite exact carry classification and no-wrap angular orbit regression."""

from collections import Counter
from fractions import Fraction
from itertools import combinations_with_replacement, product
from math import gcd, isclose, tau
import cmath


def defects(a):
    q = len(a)
    return {a[i] + a[j] - a[(i+j) % q] for i in range(q) for j in range(q)}


def is_sidon(d):
    pairs = list(combinations_with_replacement(sorted(d), 2))
    return len({x+y for x, y in pairs}) == len(pairs)


def frac(u, i, q):
    return Fraction((u*i) % q, q)


def classification(a):
    d = defects(a)
    if not is_sidon(d):
        return False
    q = len(a)
    assert len(d) <= 2
    if len(d) == 1:
        assert all(x == 0 for x in a)
        return True
    r = next(x for x in d if x)
    candidates = [u for u in range(1, q)
                  if tuple(r*frac(u, i, q) for i in range(q)) == a]
    assert len(candidates) == 1
    u, = candidates
    if q in (2, 3, 5, 7) and abs(r) < q:
        raise AssertionError((a, r, u))
    for i in range(q):
        assert 0 <= frac(u, i, q) < 1
    return True


def explicit_chart(q, u, d, a0, H):
    a = tuple(a0+d*frac(u, i, q) for i in range(q))
    assert all(v.denominator == 1 for v in a)
    orig = {i+q*int(v) for i, v in enumerate(a)}
    assert orig <= set(range(H))
    v0 = int(a[0])
    addresses = []
    for i in range(1-q, q):
        for ell in range((u*i)//q-2, (u*i)//q+3):
            f = Fraction(u*i, q)-ell
            if abs(f) > 1:
                continue
            avi = d*f
            if avi.denominator != 1 or abs(avi) > -(-H//q):
                continue
            addresses.append((i, ell, int(avi)))
    reads = Counter((i+q*(v0+aoff)) % H for i, ell, aoff in addresses)
    assert orig <= reads.keys()
    assert len(addresses) <= 3*(2*q-1)
    assert max(reads.values()) <= 20
    return len(addresses), max(reads.values())


def generator_rows(a):
    q = len(a)
    c = [[a[i]+a[j]-a[(i+j) % q] for j in range(q)] for i in range(q)]
    table = {v for line in c for v in line}
    K = len(table)
    for h in (1, 2, q-1):
        assert gcd(h, q) == 1
        support = {c[i][h] for i in range(q)}
        js = sorted(support-{0})
        j_of = {d:j for j, d in enumerate(js)}
        reps = {}
        for t in range(q):
            graph = {}
            for i in range(q):
                nxt = (i+h) % q
                begin, end = c[i][t], c[nxt][t]
                p, n = c[(i+t) % q][h], c[i][h]
                assert end-begin == p-n
                graph.setdefault(begin, []).append((end, p, n))
            todo = [0]
            paths = {0:(0,)*len(js)}
            for begin in todo:
                for end, p, n in graph[begin]:
                    if end in paths:
                        continue
                    z = list(paths[begin])
                    if p:
                        z[j_of[p]] += 1
                    if n:
                        z[j_of[n]] -= 1
                    paths[end] = tuple(z)
                    todo.append(end)
            assert len(paths) == len(graph)
            for value, z in paths.items():
                assert value == sum(d*v for d, v in zip(js,z))
                assert sum(map(abs,z)) <= 2*(K-1)
            reps.update(paths)
        assert set(reps) == table
        delta = gcd(*support)
        if delta and gcd(delta,q) == 1:
            cap = (K-1)*(max(support)-min(support))
            assert all(not v%delta and abs(v)<=cap for v in a)
    return K


def fixed_orbit():
    roots = (2, 5, 11, 17)
    scores = [x**3+2*x for x in roots]
    coeff = Counter({0: 1})
    chord = Counter(x-y for x, y in product(scores, repeat=2))
    moments = []
    for _ in range(4):
        nxt = Counter()
        for a, am in coeff.items():
            for b, bm in chord.items():
                nxt[a+b] += am*bm
        coeff = nxt
        moments.append(coeff[0])
    D = next(p for p in range(509, 2000) if all(not d or d % p for d in coeff))
    assert D < max(coeff)
    for base in (0.0, 1/31, 2/19, 23/113):
        sums = [0.0]*4
        for j in range(D):
            arg = base+j/D
            amp2 = abs(sum(cmath.exp(1j*tau*((arg*d) % 1)) for d in scores))**2
            for i in range(4):
                sums[i] += amp2**(i+1)
        assert all(isclose(got, D*expected, rel_tol=3e-10)
                   for got, expected in zip(sums, moments))
    return D, moments


def main():
    tested = accepted = 0
    for q in range(2, 9):
        for tail in product(range(-1, 3), repeat=q-1):
            tested += 1
            accepted += classification((0,)+tail)
    # Nonconstant true examples with q much larger than the finite brute tests.
    for q, u, d in ((27, 9, 18), (40, 10, -44), (23, 4, 69)):
        b = tuple(d*frac(u, i, q) for i in range(q))
        assert all(w.denominator == 1 for w in b)
        assert classification(tuple(map(int, b)))
        print("chart", q, u, explicit_chart(q, u, d, 80, q*160))
    # Small defects need not be Sidon, even under the prime/short-height gate.
    cyc = tuple(i % 5 for i in range(23))
    d = defects(cyc)
    assert d == {-2, 0, 3, 5, 8} and not is_sidon(d)
    row_counts = [generator_rows(tuple(i % 5 for i in range(23))),
                  generator_rows(tuple(10007*(i % 7)+11*(i % 3) for i in range(47))),
                  generator_rows(tuple((i*i+3*i) % 19 for i in range(71)))]
    print("connected carry row table sizes", row_counts)
    D, moments = fixed_orbit()
    print("cyclic functions", tested, "Sidon accepted", accepted,
          "short five-value defect", sorted(d), "exact orbit", D, moments)


if __name__ == "__main__":
    main()