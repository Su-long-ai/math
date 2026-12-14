"""Finite arithmetic checks for original-dyad-curve-resultant (not a proof)."""
from collections import Counter, defaultdict
from itertools import product
from math import gcd


def quotient(P, X, K, D):
    # Reduce in Z[u] by H(u,X)-D. Monic; no inverses are used.
    a = list(P) + [0] * 3
    for i in range(len(a) - 1, 2, -1):
        a[i - 1] -= 3 * X * a[i]
        a[i - 2] -= (3 * X * X + K) * a[i]
        a[i - 3] += D * a[i]
    return a[:3]


def det(a, b, c):
    return sum(a[i] * (b[(i + 1) % 3] * c[(i + 2) % 3] -
                       b[(i + 2) % 3] * c[(i + 1) % 3]) for i in range(3))


def resultant(P, X, K, D):
    # Multiplication by P in the free rank-three quotient.
    return det(*(quotient([0] * j + P, X, K, D) for j in range(3)))


def chord(x, y, k):
    u = y - x
    A, C = (3 * x * x + k) * u, u**3
    H = y**3 + k * y - x**3 - k * x
    assert H == A + 3 * x * u * u + C
    assert 3 * (C * A - 3 * (x * u * u)**2) == 3 * k * u**4
    return H, A, C


def dyad(x, y, z, w, k):
    return tuple(a + b for a, b in zip(chord(x, y, k), chord(z, w, k)))


def primitive(r, s):
    d = gcd(r, s)
    if d:
        return (r // d, s // d) if s > 0 or s == 0 and r >= 0 else (-r // d, -s // d)
    return None


def test(X, k):
    stats = Counter()
    curve = Counter()
    rows = defaultdict(list)
    for x, y, z, w in product(X, repeat=4):
        D, A, C = dyad(x, y, z, w, k)
        rows[D].append((x, y, z, w, A, C))
        if D == 0:
            continue
        u, v = y - x, w - z
        V = x * u * u + z * v * v
        L = C * A - 3 * V * V
        assert L == 3 * u * v * (v * x - u * z)**2 + k * C * (u + v)
        if L**3 == k**3 * C**4:
            stats["boundary"] += 1
            if u and v:
                assert k == 0 and v * x == u * z
                stats["nontrivial radial"] += 1
        if not u or not v:
            continue
        # A nonlinear level through this true point. Each level is
        # checked on all its own actual hits; no empirical O(n) claim.
        level = A + C * C
        curve[D, level] += 1
        P = [-level, 3 * x * x + k, 0, 0, 0, 0, 1]
        N = resultant(P, x, k, D)
        assert N % v == 0
        assert (chord(x, y, k)[0] - D) % v == 0
        if N:
            stats["nonzero resultant"] += 1
        else:
            stats["exceptional"] += 1

    # Integer eighth moment on the actual alphabet. A direct ordered
    # 4+4 sum and the recut dyad count must agree, multiplicity included.
    G = [t**3 + k * t for t in X]
    t8 = sum(m*m for m in Counter(map(sum, product(G, repeat=4))).values())
    assert t8 == sum(len(B) * len(rows[-D]) for D, B in list(rows.items()))
    for D, heads in rows.items():
        if D == 0:
            continue
        for x, y, z, w, A, C in heads:
            r, s, S, T = x - z, y - w, x + z, y + w
            D2, E, F = dyad(x, w, z, y, k)
            assert D == D2 and A - E == 3*r*s*S and C - F == 3*r*s*(S-T)
            if not r*s:
                continue
            assert (A, C) != (E, F)
            for x3, y3, x4, y4, B, L in rows[-D]:
                t, t1 = primitive(A + B, C + L), primitive(E + B, F + L)
                if t is None or t1 is None or t == t1:
                    continue
                det2 = t[0]*t1[1] - t1[0]*t[1]
                assert det2
                # Recover the two actual readings from the two pencils.
                j, j1 = t[0]*C - t[1]*A, t1[0]*F - t1[1]*E
                assert det2*B == -j*t1[0] + j1*t[0]
                assert det2*L == t[1]*j1 - t1[1]*j
                stats["distinct pencils"] += 1
                if len({x, y, z, w, x3, y3, x4, y4}) == 8:
                    stats["eight distinct"] += 1
    assert stats["nonzero resultant"] and stats["distinct pencils"]
    assert stats["boundary"]
    if k == 0:
        assert stats["nontrivial radial"]
    print("PASS", min(X), max(X), "kappa", k, "T8", t8, "n^5", len(X)**5,
          "max_true_curve", max(curve.values()), dict(stats))


if __name__ == "__main__":
    test(range(1, 20), 0)
    for kappa in (0, 6, -7):
        test(range(-6, 7), kappa)
    # Deliberate collapse: real chord of score D and second chord
    # of score zero with nonzero gap, and a boundary line.
    d, a, c = dyad(1, 3, 0, 1, -1)
    assert d == 24 and resultant([-c, 0, 0, 1], 1, -1, d) != 0
    assert resultant([-a-c, 2, 0, 1], 1, -1, d) == 0
    print("PASS explicit exceptional resultant")
