"""Finite checks: actual row differences, signs, CRT, and the line count."""
from collections import Counter, defaultdict
from itertools import combinations, combinations_with_replacement, product
from math import gcd


def v(x):
    return x, x*x, x**3


def plus(a, b):
    return tuple(x+y for x, y in zip(a, b))


def minus(a, b):
    return tuple(x-y for x, y in zip(a, b))


def pi(z, d):
    x, u, w = z
    y = 2*w-3*u+7*x
    return {1:(y,), 2:(x, y), 3:z}[d]


def vp(r):
    return (1, 2*r, 3*r*r)


def good(rs, d, q):
    if d == 1:
        return gcd(pi(vp(rs[0]), 1)[0], q) == 1
    if d == 2:
        return gcd(pi(vp(rs[0]), 1)[0]-pi(vp(rs[1]), 1)[0], q) == 1
    return all(gcd(x-y, q) == 1 for x, y in combinations(rs, 2))


def jets():
    q = 35
    rows = {}
    for r in range(q):
        Y = [r+q*t for t in (-4, -1, 0, 2, 6, 7)]
        Z = {plus(v(x), v(y)) for x, y in combinations_with_replacement(Y, 2)}
        A = {minus(x, y) for x, y in product(Z, repeat=2)}
        rows[r] = A
        for a, b, c in A:
            assert a % q == (b-2*r*a) % q**2 == (c-3*r*b+3*r*r*a) % q**3 == 0
            if a % q**2 == 0:
                assert b % q**2 == c % q**2 == 0
    deep = defaultdict(set)
    for r, A in rows.items():
        for z in A:
            if z[0] % q**2 == 0:
                deep[tuple(t//q**2 for t in z)].add(r)
    assert max(len(s)-4*gcd(q, *z) for z, s in deep.items()) <= 0
    return len(deep), sum(map(len, deep.values()))


def coordinates():
    q = 35
    checked = 0
    for d in (1, 2, 3):
        for rs in combinations(range(9), d):
            if not good(rs, d, q):
                continue
            for s in range(q):
                if d == 1:
                    S = [pi(vp(s), 1)[0]*pow(pi(vp(rs[0]), 1)[0], -1, q)]
                elif d == 2:
                    a, b = (pi(vp(r), 1)[0] for r in rs)
                    c = pi(vp(s), 1)[0]
                    S = [(c-b)*pow(a-b, -1, q), (c-a)*pow(b-a, -1, q)]
                else:
                    S = []
                    for i in rs:
                        z = 1
                        for j in rs:
                            if i != j:
                                z *= (s-j)*pow(i-j, -1, q)
                        S.append(z)
                verify = tuple(sum(k*a for k, a in zip(S, col)) % q
                               for col in zip(*(pi(vp(r), d) for r in rs)))
                assert verify == tuple(t % q for t in pi(vp(s), d))
                checked += 1
    return checked


def mixed():
    q = 5
    rows = {}
    for r in range(q):
        A = [v(r+q*t) for t in (-1, 0, 1, 4)]
        rows[r] = {minus(x, y) for x, y in product(A, repeat=2)}
    results = []
    for d in (1, 2, 3):
        weights = Counter()
        for A in rows.values():
            for z in A:
                if z[0] % q**2 == 0:
                    weights[pi(z, d)] += 1
        zero = (0,)*d
        stock = Counter({zero:1})
        for _ in range(d):
            nxt = Counter()
            for x, u in stock.items():
                for y, t in weights.items():
                    nxt[plus(x, y)] += u*t
            stock = nxt
        actual = 0
        for rs in product(range(q), repeat=d):
            if not good(rs, d, q):
                continue
            for Z in product(*(rows[r] for r in rs)):
                if pi(tuple(map(sum, zip(*Z))), d) == zero:
                    assert all(all(w % q**2 == 0 for w in z) for z in Z)
                    actual += 1
        assert actual <= stock[zero]
        if d == 2:
            assert stock[zero] <= sum(w*w for w in weights.values())
        if d == 3:
            assert stock[zero] <= sum(w**1.5 for w in weights.values())**2+1e-8
        results.append((d, actual, stock[zero]))
    return results


def directions():
    # Each true primitive line can meet different active prime factors
    # with different multiples. Never assume one common unit multiple.
    q = 35
    data = [5, 7, 10, 14]
    assert gcd(q, *data) == 1 and all(gcd(q, t) != 1 for t in data)
    ntests = 0
    for w in product(range(-3, 4), repeat=3):
        if gcd(*w) != 1:
            continue
        a, b, c = w
        for T in [data, [5, 10], [7, 14], [35, 70]]:
            e = gcd(q, *T)
            U = [r for r in range(q)
                 if all(t*(c-3*r*b+3*r*r*a) % q == 0 for t in T)]
            assert len(U) <= 4*e
            ntests += 1
    B = {b:{t for t in range(1, 50) if (b+t)%3} for b in range(-5, 12)}
    S = Counter(t for A in B.values() for t in A)
    assert sum(map(len, B.values()))**2 <= len(S)*sum(t*t for t in S.values())
    total = 0
    for b, A in B.items():
        witnesses = {}
        for c, D in B.items():
            if b == c:
                continue
            for t in A&D:
                u = t*(b-c)
                assert u and b-u//t == c and (u, t) not in witnesses
                witnesses[u, t] = c
        total += len(A)+len(witnesses)
    assert total == sum(t*t for t in S.values())
    return ntests, total


def fifth():
    n = 13
    A = Counter(sum(x**3 for x in w) for w in product(range(1, n+1), repeat=4))
    B = Counter(sum((n*x)**3 for x in w) for w in product(range(1, n+1), repeat=4))
    t = sum(a*a for a in A.values())
    assert t == sum(b*b for b in B.values()) == 750221
    return t


if __name__ == "__main__":
    print("PASS true jets, composite basis weights", jets(), coordinates())
    print("PASS actual mixed and deep domination", mixed())
    print("PASS direction multiplicities, overlap ledger", directions())
    print("PASS fifth-scale calibration", fifth())
