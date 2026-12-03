#!/usr/bin/env python3
"""One abstract synchronized book. Not a cubic-integer counterexample."""
from collections import Counter
from itertools import permutations
from math import isqrt


def prime(x):
    return x > 1 and all(x % j for j in range(2, isqrt(x) + 1))


def fixture(K, q, p):
    assert K > 7 and all(map(prime, (K, q, p)))
    assert q > 4 * K and (q - 1) % K == 0 and p != q
    g = next(g for g in range(2, q) if pow(g, K, q) == 1)
    assert len({pow(g, u, q) for u in range(K)}) == K
    A = list(range(K))
    A[1], A[4] = 0, 3

    def value(r, s):
        return (A[r] * s * s + r * s) % K

    def relat(e, s):
        r, v = e
        return (value(v, s) - value(r, s)) % K

    def port(s, role):
        # Two genuine independently chosen abstract leaves; not u=s.
        return (p * (role * K + s), role, s)

    assert len({port(s, role)[0] % q for role in (0, 1)
                for s in range(K)}) == 2 * K
    taus = {(p * d) % q for d in range(-K + 1, K) if d}
    assert len(taus) == 2 * K - 2
    nflat = 0
    total_pressure = 0
    for d in range(-K + 1, K):
        if not d:
            continue
        E = [(r, r + d) for r in range(K) if 0 <= r + d < K]
        wave = Counter()
        for e in E:
            r, v = e
            X = Counter((relat(e, s) - relat(e, u)) % K
                        for s in range(K) for u in range(K))
            assert sum(X.values()) == K * K and max(X.values()) <= 2 * K
            assert len({(p * (s - t), (relat(e, s) - relat(e, t)) % K)
                        for s, t in permutations(range(K), 2)}) == K * (K - 1) or A[r] == A[v]
            wave.update(X)
        pressure = sum(x * x for x in wave.values())
        ideal = len(E) ** 2 * K**3
        assert ideal <= pressure <= 2 * ideal
        total_pressure += pressure
        for e, f in permutations(E, 2):
            shifts = Counter()
            exact = Counter()
            for s in range(K):
                for t in range(K):
                    a = (relat(e, s) - relat(f, t)) % K
                    U = port(t, 0)[0] - port(s, 0)[0]
                    shifts[a] += 1
                    exact[a, U] += 1
            assert sum(x * x for x in shifts.values()) >= K**3
            assert max(shifts.values()) <= 2 * K
            high = {a for (a, U), x in exact.items() if x > 2}
            if (d, frozenset(e + f)) in {
                (1, frozenset((0, 1, 3, 4))),
                (-1, frozenset((0, 1, 3, 4))),
            }:
                assert len(high) == K
                assert all(max(x for (b, U), x in exact.items() if b == a)
                           >= (K + 1) // 2 for a in high)
                nflat += 1
            else:
                assert len(high) <= 1
    assert nflat == 4
    print(f"K={K}, q={q}, p={p}, g={g}, flat ordered pairs={nflat}, pressure={total_pressure}")


if __name__ == "__main__":
    for args in ((11, 67, 61), (13, 53, 47), (17, 103, 101)):
        fixture(*args)

# The second model uses the full product group, represented by the exponent
# m in (m mod q, g^m mod q), not by a small multiplicative subgroup.
def helical_fixture(K, q, p):
    assert K > 7 and q > 8 * K and p != q and all(map(prime, (K, q, p)))
    g = next(g for g in range(2, q) if len({pow(g, a, q) for a in range(q-1)}) == q-1)
    group = lambda a: (a % q, pow(g, a, q))
    assert len({group(a) for a in range(-2*K, 2*K+1)}) == 4*K+1
    assert group(q*(q-1)) == (0, 1)
    assert group(q-1) != (0, 1) and group(q) != (0, 1)
    A = list(range(K))
    A[1], A[4] = 0, 3
    M = [[(A[r]*s*s + r*s) % K for s in range(K)] for r in range(K)]
    total_pressure = 0
    for d in range(-K + 1, K):
        if not d:
            continue
        E = [(r, r+d) for r in range(K) if 0 <= r+d < K]
        words = Counter()
        maps = {}
        for e in E:
            r, v = e
            B = [M[v][s]-M[r][s] for s in range(K)]
            maps[e] = B
            words.update(B[s]-B[t] for s in range(K) for t in range(K))
            if A[r] != A[v]:
                assert len({(p*(s-t), group(B[s]-B[t]))
                            for s, t in permutations(range(K), 2)}) == K*(K-1)
        pressure = sum(x*x for x in words.values())
        ideal = len(E)**2 * K**3
        assert ideal <= 4*pressure and pressure <= 2*ideal
        total_pressure += pressure
        for e, f in permutations(E, 2):
            A1, A2 = maps[e], maps[f]
            exact = Counter((A1[s]-A2[t],p*(t-s))
                            for s in range(K) for t in range(K))
            if all(A[r] == A[v] for r, v in (e, f)):
                assert all(10*max(x for (a, U), x in exact.items() if a % K == b) >= K
                           for b in range(K))
            else:
                assert len({a % K for (a, U), x in exact.items() if x > 2}) <= 1
    print(f"helical K={K}, q={q}, p={p}, g={g}, pressure={total_pressure}")


if __name__ == "__main__":
    for args in ((11, 89, 83), (13, 107, 103), (17, 137, 131)):
        helical_fixture(*args)
