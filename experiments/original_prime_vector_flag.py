"""Exact finite checks, independent of all asymptotic constants."""
from itertools import combinations, product
from math import gcd, prod
from fractions import Fraction
from collections import Counter, defaultdict


def rank(vectors):
    a = [list(map(Fraction, v)) for v in vectors]
    r = 0
    for j in range(3):
        for i in range(r, len(a)):
            if a[i][j]:
                a[r], a[i] = a[i], a[r]
                c = a[r][j]
                a[r] = [x/c for x in a[r]]
                for l in range(r+1, len(a)):
                    a[l] = [x-a[l][j]*y for x, y in zip(a[l], a[r])]
                r += 1
                break
    return r


def labels(v):
    a = gcd(*v)
    if a == 0:
        return set()
    q = 2
    out = set()
    while q*q <= a:
        while a % q == 0:
            a //= q
            out.add(q)
        q += 1
    if a > 1:
        out.add(a)
    return out


def flags(B):
    assert rank(B) == 3
    out = []
    # A minimizing subspace can be spanned by table vectors:
    # enlarge the span of the captured points using the table.
    for j in range(3):
        best = None
        for U in combinations(B, j):
            if rank(U) < j:
                continue
            primes = {p for v in B if rank(U+(v,)) > j for p in labels(v)}
            if best is None or len(primes) < best:
                best = len(primes)
        out.append(max(1, best))
    return out


def minus(a, b):
    return tuple(x-y for x, y in zip(a, b))


def plus(a, b):
    return tuple(x+y for x, y in zip(a, b))


def flag_control():
    B = [(0, 0, 0), (11, 0, 0), (13, 0, 0), (17, 0, 0),
         (0, 19, 0), (0, 23, 0), (0, 0, 29), (0, 0, 11)]
    f = flags(B)
    assert f == [6, 4, 2], f
    V = {minus(v, w) for v in B for w in B}
    W = {plus(v, w) for v in V for w in B}
    for x in V:
        for v in B:
            y = plus(x, v)
            assert y in W
            def polynomial(z):
                return z[0]*z[1]**2 + z[2]**3 - z[0] + 2
            for p in labels(v):
                assert (polynomial(y)-polynomial(x)) % p == 0
    # Witness count outside a plane is preserved under quotient.
    assert {p for v in B if v[2] for p in labels(v)} == {11, 29}
    return f, prod(f), len(V), len(W)


def chord(p, y, D):
    x = y+p
    assert (x*x-y*y) == p*(x+y)
    g = tuple(D**(j-1)*(x**j-y**j) for j in (1, 2, 3))
    assert all(t % p == 0 for t in g)
    return g, (D*x, D*y)


def extract(D):
    def bank(p, q):
        rows = defaultdict(list)
        for y, z in product(range(1, 111), repeat=2):
            a, b = chord(p, y, D), chord(q, z, D)
            if len(set(a[1]+b[1])) != 4:
                continue
            t = plus(a[0], b[0])
            rows[(t[0], t[2])].append((a, b))
        return rows
    L, R = bank(11, 19), bank(13, 17)
    for key in sorted(L.keys() & R.keys()):
        for (a, b), (c, d) in product(L[key], R[key]):
            z = minus(plus(a[0], b[0]), plus(c[0], d[0]))
            A = (a[1][0], b[1][0], c[1][1], d[1][1])
            C = (a[1][1], b[1][1], c[1][0], d[1][0])
            if not z[1] or len(set(A+C)) < 8:
                continue
            assert z[0] == z[2] == 0
            for j in (1, 2, 3):
                assert sum(v**j for v in A)-sum(v**j for v in C) == D*z[j-1]
            for h in (-7, 1, 17):
                assert sum((x+h)**3 for x in A)-sum((x+h)**3 for x in C) == 3*h*D*z[1]
            return D, A, C, D*z[1]
    raise AssertionError("no genuine word found")


def reflection():
    for p, q, r in product((11, 13, 17, 19), repeat=3):
        assert (p+q+r)**3-p**3-q**3-r**3 == 3*(p+q)*(p+r)*(q+r)
        assert 2*p == (p+q)+(p+r)-(q+r)
    for p in (11, 13, 17, 19):
        w, (x, y) = chord(p, (45-p)//2, 5)
        assert w[1] == 225*w[0] and x+y == 225
        assert 4*w[2] == p*(3*225**2+25*p*p)


def fifth_scale():
    n = 14
    def moment(t):
        H = Counter(sum((t*x)**3 for x in u) for u in product(range(1, n+1), repeat=4))
        return sum(v*v for v in H.values())
    T = moment(1)
    assert T == moment(n) and 4*T >= n**5
    return n, T


if __name__ == "__main__":
    print("PASS labels and translated polynomial", flag_control())
    reflection()
    print("PASS reflection and genuine fifth", fifth_scale())
    print("PASS zero raw and cubic, nonzero shared-D square", [extract(D) for D in (1, 7, 31)])
