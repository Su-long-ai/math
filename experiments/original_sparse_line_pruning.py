"""Exact arithmetic checks only, not asymptotic evidence for the scalar bound."""
from collections import Counter
from fractions import Fraction as F
from itertools import product, combinations_with_replacement as cwr
from math import gcd


def v(x):
    return x, x*x, x**3


def add(L, R):
    return tuple(a+b for a, b in zip(L, R))


def sub(L, R):
    return tuple(a-b for a, b in zip(L, R))


def dot(x, y):
    return sum(a*b for a, b in zip(x, y))


def mat(y, r, p):
    h, k, l = y
    return p*h, 2*r*p*h+p*p*k, 3*r*r*p*h+3*r*p*p*k+p**3*l


def j(z, r):
    a, b, c = z
    return c-3*r*b+3*r*r*a


def jet_audit():
    count = 0
    for p in (5, 7, 11):
        for r in range(p):
            for x, y in product((-2*p, -4, -1, 0, 1, 5, p+1), repeat=2):
                h = sub(v(x), v(y))
                parent = mat(h, r, p)
                assert parent == sub(v(r+p*x), v(r+p*y))
                assert j(parent, r) == p**3*h[2]
                for a, b, c in ((1, 0, 0), (0, 1, 0), (-2, 3, -1), (1, 5, 2)):
                    d = a+2*b*r+3*c*r*r
                    assert (dot(parent, (a, b, c)) - p*h[0]*d) % p**2 == 0
                    if d % p and dot(parent, (a, b, c)) == 0:
                        assert all(t % p**2 == 0 for t in parent)
                for P, s in ((3, 1), (13, 7)):
                    assert mat(parent, s, P) == mat(h, s+P*r, P*p)
                count += 1
    return count


def movable():
    count = 0
    for p in (5, 7, 11):
        for d in product(range(-3, 4), repeat=3):
            if gcd(*d) != 1:
                continue
            good = [r for r in range(p) if j(d, r) % p]
            assert len(good) >= p-2
            for r in good:
                for t in (1, p, p*p, 2*p*p, -p**3, 0, 3*p**3):
                    assert (j(d, r)*t % p**3 == 0) == (t % p**3 == 0)
            count += 1
        # A different direction per row really can evade the p^3 condition.
        for r in range(p):
            a = mat(v(1), r, p)
            assert a[0] == p and j(a, r) == p**3
            assert j(tuple(x//p for x in a), r) % p == 0
    return count


def plane_count():
    # Summing row-wise kernel cardinalities, not tuple multiplicities.
    rows = []
    for p in (5, 7):
        for normal in ((1, 0, 0), (0, 1, 0), (0, 0, 1), (1, 2, -1)):
            reg, deep = Counter(), Counter()
            a, b, c = normal
            for r in range(p):
                if (a+2*b*r+3*c*r*r) % p == 0:
                    continue
                Y = [-p-1, -2, -1, 0, 1, p-1, p+1]
                Z = {add(v(s), v(t)) for s, t in cwr(Y, 2)}
                D = {mat(sub(s, t), r, p) for s, t in product(Z, repeat=2)}
                for w in D:
                    if dot(normal, w):
                        continue
                    assert all(t % p**2 == 0 for t in w)
                    stock = deep if all(t % p**3 == 0 for t in w) else reg
                    stock[w] += 1
            assert max(reg.values(), default=0) <= 2
            assert max(deep.values(), default=0) <= p
            rows.append((p, normal, len(reg), len(deep)))
    return rows


def chain():
    checks = []
    for J in (81, 97, 200, 1000):
        q = F(4, 5)/(J+5)
        B, E, R, u = 4, 2, 2, 1
        for step in [q]*J:
            assert 3*step < u
            B, E, R, u = (max(0, B-5*step, E-3*step),
                          max(B/2 if isinstance(B, F) else F(B, 2), E-3*step),
                          max(2*u, R-3*step), u-step)
            assert B <= 4*u and max(E, R) <= 2*u+2*q
        assert B <= 25*q and E <= 15*q
        step = 5*q
        assert 3*step < u and step < F(1, 20)
        assert max(0, B-5*step, E-3*step) == 0
        assert max(2*u, R-3*step) <= 2*(u-step)+10*q
        assert u-step == F(1, 5)
        checks.append((J, str(q), str(B), str(E)))
    return checks


def fibres():
    Y = [-11, -7, -2, -1, 1, 2, 3, 8, 21]
    G = Counter(tuple(map(sum, zip(*(v(x) for x in w)))) for w in product(Y, repeat=4))
    E = sum(x*x for x in G.values())
    out = []
    for normal in ((1, 0, 0), (0, 1, 0), (0, 0, 1), (7, 21, 9)):
        A, groups = Counter(), {}
        for z, c in G.items():
            s = dot(z, normal)
            A[s] += c
            groups.setdefault(s, []).append(z)
        diffs = {sub(x, y) for C in groups.values() for x, y in product(C, repeat=2)}
        assert sum(x*x for x in A.values()) <= len(diffs)*E
        out.append((normal, len(A), len(diffs)))
    return out


def fifth():
    n = 13
    def scores(b):
        S = [x**3 for x in b]
        return Counter(sum(w) for w in product(S, repeat=4))
    G = scores(range(1, n+1))
    H = scores([n*x for x in range(1, n+1)])
    R = sum(v*v for v in G.values())
    assert R == sum(v*v for v in H.values()) == 750221 and R >= n**5
    return n, R


if __name__ == "__main__":
    print("PASS true composition, primitive lines", jet_audit(), movable())
    print("PASS scalar planes", plane_count())
    print("PASS exact exponent chains", chain())
    print("PASS scalar fibres and fifth", fibres(), fifth())
