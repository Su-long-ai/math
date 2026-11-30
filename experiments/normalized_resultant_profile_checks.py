"""Exact normalized-resultant re-pairing and shared-bank signed count."""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product


def f(x, k):
    return x**3+k*x


def side(e1, e2, k):
    x1, y1 = e1
    x2, y2 = e2
    u, v = x1-x2, y2-y1
    su, sv = x1+x2, y2+y1
    r = (x2-x1)*(y2-y1)
    d = f(x1, k)-f(y1, k)-f(x2, k)+f(y2, k)
    assert r == -u*v
    row = u*su*su+v*sv*sv
    assert 4*d == u**3+v**3+4*k*(u+v)+3*row
    r_big = (x1-y1)*(x1-x2)*(y2-y1)*(y2-x2)
    assert r_big == (x1-y1)*(x2-y2)*r
    return d, r, u, row


for m in (11, 12, 23, 50):
    e1, e2 = (2*m-1, m-4), (2*m+1, m+4)
    assert len(set(e1+e2)) == 4
    d, r, u, row = side(e1, e2, 0)
    assert (d, r, u, row) == (126, 16, -2, 0)

for k in (0, 2, 21):
    pairs = list(product((1, 2, 3, 5, 8, 13), repeat=2))
    exact = defaultdict(list)
    for x, y in product(pairs, repeat=2):
        d, r, u, row = side(x, y, k)
        if d and r and row:
            exact[d].append((r, u))
        if (x[0]-y[0]) % 3 == 0 and (x[1]-y[1]) % 3 == 0:
            assert r % 9 == 0 and d % 3 == 0
    q, p = 3, 7
    for d, items in exact.items():
        if d % p == 0:
            continue
        for residue in range(q):
            same_bank = [(r, h) for r, h in items if r % q == residue]
            u = Counter(r % p for r, h in same_bank if r % p)
            v = Counter(h % p for r, h in same_bank if h % p)
            u0, v0 = Fraction(sum(u.values()), p-1), Fraction(sum(v.values()), p-1)
            direct = sum(r*h and (d-r*h) % p == 0 and r % p != 0 and h % p != 0
                         for (r, _), (_, h) in product(same_bank, repeat=2))
            centered = sum((u[a]-u0)*(v[d*pow(a, -1, p) % p]-v0)
                           for a in range(1, p))
            assert direct == (p-1)*u0*v0+centered
print("verified normalized-product identities, exact resonance, and signed bank counts")
