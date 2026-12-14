"""Exact finite ledger; fixed-power estimates are not inferred from these counts."""
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from math import isqrt


def divisors(y):
    assert y > 0
    return {den for k in range(1, isqrt(y)+1) if y % k == 0 for den in (k, y//k)}


def score(t):
    return 2*t**3 - 3*t*t + 7*t - 9


def square(t):
    return t*t


def sums(word, f):
    return sum(f(t) for t in word)


def lift(B, f, d, D):
    rows = defaultdict(list)
    for p, q in product(B, repeat=2):
        x, y = B[p]
        z, w = B[q]
        assert x-y == d*D*p and z-w == d*D*q
        assert (f(x)-f(y)) % (d*D*p) == 0
        v = f(x)-f(y)-f(z)+f(w)
        rows[p-q].append((v//(d*D), (x, w), (y, z)))
    k = max(rows, key=lambda r: len({u for u, _, _ in rows[r]}))
    v0, a0, b0 = rows[k][0]
    out = set()
    for v, a, b in rows[k]:
        A, C = a+b0, b+a0
        assert len(A) == len(C) == 4 and sum(A) == sum(C)
        actual = sums(A, f)-sums(C, f)
        assert actual == (v-v0)*d*D
        if actual:
            out.add(actual)
    size = sum(len({v for v, a, b in r}) for r in rows.values())
    assert (len(out)+1)*len(rows) >= size
    assert len(out)+1 == len({v for v, a, b in rows[k]})
    return out


def ledger(mode):
    d, P = 2, [11, 13, 17, 19]
    Ds = [1, 2, 3, 4, 5]
    f = score if mode == "cubic" else square
    seen = defaultdict(set)
    m = []
    totals = 0
    for D in Ds:
        B = {}
        for p in P:
            y = d*D*(23-p)//2 if mode == "common" else 2+(D+p)**2
            B[p] = (y+d*D*p, y)
        slopes = defaultdict(list)
        for p, (x, y) in B.items():
            slopes[Q(f(x)-f(y), x-y)].append(p)
        if mode == "common":
            assert 2*len(slopes) < len(B)
            out = set()
            for ps in slopes.values():
                q = ps[0]
                for p in ps[1:]:
                    u, w = B[p], B[q]
                    assert sum(u) == sum(w)
                    v = sums(u, f)-sums(w, f)
                    assert v and 2*v == (d*D)**2*(p-q)*(p+q)
                    out.add(v)
        else:
            assert len(slopes) == len(B)
            out = lift(B, f, d, D)
        assert out and 0 not in out
        for v in out:
            assert 2*v % (d*D) == 0
            seen[v].add(D)
        totals += len(out)
        m.append(len(B))
    assert totals == sum(map(len, seen.values()))
    for v, ds in seen.items():
        assert ds <= divisors(abs(2*v)//d)
    assert sum(m)**2 <= len(Ds)*sum(a*a for a in m)
    return mode, len(seen), totals


def fifth():
    n = 19
    A = range(1, n+1)
    def profile(Y):
        counts = Counter(x**3+y**3 for x, y in product(Y, repeat=2))
        c = Counter()
        for (a, v), (b, w) in product(counts.items(), repeat=2):
            c[a+b] += v*w
        return sum(i**2 for i in c.values())
    T = profile(A)
    assert T == profile([n*t for t in A]) and 4*T >= n**5
    return n, T


if __name__ == "__main__":
    print("PASS nonzero restored tables", [ledger(k) for k in ("square", "common", "cubic")])
    print("PASS genuine fifth scale", fifth())
