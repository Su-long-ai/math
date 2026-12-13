"""Finite exact identities for the partial-table inverse sieve."""
from collections import Counter
from fractions import Fraction
from itertools import combinations, permutations, product
from math import gcd


def energy(c):
    return sum(t*t for t in c.values())


def exact_tensor():
    # D<=h suffices for the finite matrix inequality.  Larger h/D
    # is used only in the asymptotic characteristic argument.
    h, D = 127, 91
    mods = (1, 7, 13, D)
    rows = [i for i in range(1, h+1) if i % 5]
    cases = 0
    for f in (lambda x: x**3, lambda x: x**3-2*x+1, lambda x: x**3+x*x+2*x+1):
        S = {f(x) % D for x in range(D)}
        for q in (7, 13):
            assert 4*len({f(x) % q for x in range(q)}) <= 3*q
        for a, b, d in [(0, 0, 1), (1, 0, 3), (0, 1, 2), (5, 4, 1), (3, 3, 0)]:
            def mixed(i, j):
                return i*j*(a*i+b*j+d)
            if a*b:
                # Convolution normal form, checked over the integers.
                G = lambda z: 2*z**3 + 3*d*z**2
                for i, j in product(range(8), repeat=2):
                    assert G(a*i+b*j)-G(a*i)-G(b*j) == 6*a*b*mixed(i,j)
            A = {i: i**3 for i in rows}
            B = {j: j**3 for j in range(1, h+1)}
            M = [A[i]+B[j]+mixed(i,j) for i in rows for j in B]
            counts = {m: Counter(z % m for z in M) for m in mods}
            primitive = {}
            for m in mods:
                # Unit-frequency mass by subtracting smaller conductors.
                primitive[m] = m*energy(counts[m])-sum(
                    v for k,v in primitive.items() if m % k == 0)
                assert primitive[m] >= 0
                if m == 1:
                    continue
                coll = energy(Counter((i % m, A[i] % m) for i in rows))
                assert primitive[m] <= 2*4**(2 if m == D else 1)*m*coll*h*h
            excess = Fraction(sum(counts[D][t] for t in S)) - Fraction(len(M)*len(S), D)
            assert excess**2 <= sum(primitive[m] for m in mods if m > 1)
            if (a, b, d) == (3, 3, 0):
                assert M == [(i+j)**3 for i in rows for j in B]
            cases += 1
    print("PASS exact conductor and graph-collision inequalities", cases, D)


def det(matrix):
    a = [[Fraction(x) for x in row] for row in matrix]
    out = 1
    for i in range(len(a)):
        j = next((j for j in range(i, len(a)) if a[j][i]), None)
        if j is None:
            return 0
        if j != i:
            out *= -1
            a[i], a[j] = a[j], a[i]
        out *= a[i][i]
        for row in a[i+1:]:
            scale = row[i]/a[i][i]
            for k in range(i, len(row)):
                row[k] -= scale*a[i][k]
    assert out.denominator == 1
    return int(out)


def curve_checks():
    for l in (7, 11, 13):
        for s in (2, 3, 4):
            xs = [1+l*t for t in range(2*s)]
            matrix = [[(x*x)**a * x**b for a in range(s) for b in (0,1)] for x in xs]
            z = det(matrix)
            assert z and z % l**(s*(2*s-1)) == 0
    # A linear-in-X rational graph cannot have affine cubic score
    # identically at a good prime.
    q = 13
    tested = 0
    for a,b,c,d in product(range(q), repeat=4):
        if not (c or d):
            continue
        hits = sum((a*i+b)**3 % q == (3+2*i)*(c*i+d)**3 % q for i in range(q))
        assert hits <= 4
        tested += 1
    print("PASS exact smooth-class determinants and rational obstruction", tested)


def actual_atlas():
    # Actual fifth-scale comparable interval [p+1,2p] and proper phase chart.
    p, h = 509, 10
    root = {x**3 % p:x for x in range(p+1, 2*p+1)}
    v = {(i,j):root[(i+21*j)%p]**3 for i,j in product(range(h),repeat=2)}
    assert len(set(v.values())) == h*h
    y = {(i,j):(val-i-21*j)//p for (i,j),val in v.items()}
    ratios = Counter()
    for i,k in permutations(range(h),2):
        for j,l in permutations(range(h),2):
            z = y[i,j]-y[k,j]+y[k,l]-y[i,l]
            assert p*z == v[i,j]-v[k,j]+v[k,l]-v[i,l]
            ratios[Fraction(z, (i-k)*(j-l))] += 1
    assert sum(ratios.values()) == (h*(h-1))**2
    assert len(ratios) > h
    print("PASS true fifth-scale chart normalized mixed lifts", len(ratios), max(ratios.values()))


if __name__ == "__main__":
    exact_tensor()
    curve_checks()
    actual_atlas()
