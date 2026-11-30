"""Integer checks for the signed row bank; not an asymptotic energy test."""
from collections import Counter, defaultdict
from itertools import product


def convol(r, s):
    a = Counter()
    for x, wx in r.items():
        for y, wy in s.items():
            a[x + y] += wx * wy
    return a


def row_bank(A, P, deriv, p):
    rows = defaultdict(list)
    for x in A:
        if deriv(x) % p != 0:
            rows[x % p].append(x)
    R = {
        r: Counter(P(x)-P(y) for x, y in product(B, repeat=2) if P(x) != P(y))
        for r, B in rows.items()
    }
    U = sum(R.values(), Counter())
    banned = [(r, s) for r, s in product(rows, repeat=2)
              if deriv(r) % p == deriv(s) % p]
    V = convol(U, U)
    for r, s in banned:
        V.subtract(convol(R[r], R[s]))
    direct = Counter()
    for r, s in product(rows, repeat=2):
        if (r, s) in banned:
            continue
        for x, y, z, w in product(rows[r], rows[r], rows[s], rows[s]):
            if P(x) == P(y) or P(z) == P(w):
                continue
            d = P(x)-P(y)+P(z)-P(w)
            a, b = (x-y)//p, (z-w)//p
            S = a + b
            r1, s1 = deriv(r) % p, deriv(s) % p
            assert d % p == 0
            assert (d//p - r1*a - s1*b) % p == 0
            assert ((d//p - s1*S)*pow((r1-s1) % p, -1, p) - a) % p == 0
            direct[d] += 1
    assert set(V.values()) <= set(range(max(V.values(), default=0) + 1))
    assert +V == direct
    assert all(k % p == 0 for k in direct)

    lmb = max(sum(v == r for v, _ in banned) for r in rows)
    a = lmb * max(map(len, rows.values()))**2
    for signs in ((1, 1), (1, -1)):
        value = sum(w * signs[d % 2] for d, w in V.items())
        uval = sum(w * signs[d % 2] for d, w in U.items())
        assert value >= uval**2 - a*(uval + 6*len(A))
        assert 4*value >= -a*a - 24*a*len(A)
    return sum(w * (-1 if d % 2 else 1) for d, w in V.items())


assert row_bank([1, 6, 2, 12], lambda x: x**3, lambda x: 3*x*x, 5) == -8
row_bank(range(1, 23), lambda x: (x-1)*(x-6)*(x-8),
         lambda x: 3*x*x - 30*x + 62, 7)
print("Actual nonnegative coefficients, negative phase, and extra derivative rank verified.")
