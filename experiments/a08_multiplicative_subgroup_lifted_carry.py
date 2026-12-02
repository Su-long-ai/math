#!/usr/bin/env python3
"""Exact A08 multiplicative-subgroup lifted-carry stress tests."""

from collections import Counter, defaultdict
from fractions import Fraction
from math import lcm

V = (289, 78, 2809, 2808)
A0 = (5661696, 10893168, 54336, 2808)
B1 = (89375114, 156, 761941946, 761538024)
C0 = -1111111014653925143040
C1 = 10795878628160705404416


def F(X):
    x, y, z, w = X
    return x**3-y**3-z**3+w**3


def polar1(A):
    x, y, z, w = A
    a, b, c, d = V
    return a*x*x-b*y*y-c*z*z+d*w*w


def polar2(A):
    x, y, z, w = A
    a, b, c, d = V
    return a*a*x-b*b*y-c*c*z+d*d*w


def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d*d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def subgroup_roots(p, q, generator):
    assert is_prime(p) and p % 3 == 2
    H = {pow(generator, i, p) for i in range(q)}
    assert len(H) == q and pow(generator, q, p) == 1 and generator != 1
    cosets = [{(v*r) % p for r in H} for v in V]
    assert all(cosets[i].isdisjoint(cosets[j])
               for i in range(4) for j in range(i))
    A = [p*A0[i]+V[i]*r for i in range(4) for r in H]
    assert len(A) == 4*q and len(set(A)) == len(A)
    assert len({x % p for x in A}) == len(A)
    assert len({pow(x, 3, p) for x in A}) == len(A)
    return A


def active_support(rows):
    active = Counter()
    for values in rows.values():
        distinct = set(values)
        differences = {x-y for x in distinct for y in distinct if x != y}
        for t in differences:
            active[t] += 1
    return active


def detailed_subgroup_audit():
    p, q, generator = 19181, 137, 7049
    assert F(V) == 0
    assert polar1(A0) == polar2(A0) == 0
    assert polar1(B1) == polar2(B1) == 0
    assert F(A0) == C0 and F(B1) == C1
    assert C0 % p and C1 % p

    for s in (-2, -1, 0, 1, 3):
        for r in (-5, 0, 7):
            X0 = tuple(s*A0[i]+r*V[i] for i in range(4))
            X1 = tuple(s*B1[i]+r*V[i] for i in range(4))
            assert F(X0) == s**3*C0
            assert F(X1) == s**3*C1

    A = subgroup_roots(p, q, generator)
    n = len(A)
    rows = defaultdict(list)
    rows_prov = defaultdict(list)
    for x in A:
        cx = x**3
        for y in A:
            if x == y:
                continue
            s = cx-y**3
            g = s % p
            rows[g].append(s)
            rows_prov[g].append((s, x, y))

    assert len(rows) == p-1
    assert sum(map(len, rows.values())) == n*(n-1)
    assert min(map(len, rows.values())) == 7
    assert max(map(len, rows.values())) == 23
    assert sum(len(v)-len(set(v)) for v in rows.values()) == 0

    t0 = p**3*C0
    assert t0 % (p**3) == 0 and t0 % (p**4) != 0
    active = active_support(rows)
    assert active[t0] == active[-t0] == n
    assert max(active.values()) == n
    assert max(v for t, v in active.items() if t not in (t0, -t0)) == 4

    # Exact row-normalized energy with actual chord multiplicities.
    L = 1
    for values in rows.values():
        L = lcm(L, len(values))
    aggregate = defaultdict(int)
    for values in rows.values():
        N = len(values)
        scale = L // N
        multiplicity = Counter(values)
        for x, cx in multiplicity.items():
            for y, cy in multiplicity.items():
                if x != y:
                    aggregate[x-y] += scale*cx*cy
    energy = Fraction(sum(v*v for v in aggregate.values()), L*L*n**4)
    assert energy == Fraction(
        18814298084976986983,
        23588783494444762643073024
    )

    # One four-distinct witness per active row at the common level.
    witnesses = {}
    for g, entries in rows_prov.items():
        by_score = defaultdict(list)
        for s, x, y in entries:
            by_score[s].append((x, y))
        found = None
        for s, pairs in by_score.items():
            for x, y in pairs:
                for z, w in by_score.get(s-t0, []):
                    if len({x, y, z, w}) == 4:
                        found = (x, y, z, w)
                        break
                if found:
                    break
            if found:
                break
        if found:
            witnesses[g] = found
    assert len(witnesses) == n

    h_values = []
    gap_pairs = []
    lifted_m = Counter()
    for g, (x, y, z, w) in witnesses.items():
        j = x-y
        jp = z-w
        h = j-jp
        qv = x*x-y*y-z*z+w*w
        Rv = (x-y)*(x-z)*(w-y)*(w-z)
        Delta = j*(z*z-w*w)-jp*(x*x-y*y)
        Omega = j*(z*z+z*w+w*w)-jp*(x*x+x*y+y*y)
        Nmu = x+y-z-w
        Exc = h*h+3*Nmu*Nmu
        assert all(v % p for v in
                   (j, jp, h, qv, Rv, Delta, Omega, Exc, g))
        h_values.append(h)
        gap_pairs.append((j, jp))

        rx, ry, rz, rw = x**3 % p, y**3 % p, z**3 % p, w**3 % p
        eps_xy = 0 if rx > ry else 1
        eps_zw = 0 if rz > rw else 1
        lifted_m[eps_zw-eps_xy] += 1

    assert len(set(h_values)) == 137
    assert len(set(gap_pairs)) == n
    assert lifted_m == Counter({0: 372, 1: 92, -1: 84})

    C_t0 = {}
    for g, values in rows.items():
        multiplicity = Counter(values)
        count = sum(cx*multiplicity.get(s-t0, 0)
                    for s, cx in multiplicity.items())
        if count:
            C_t0[g] = count
    W_t0 = sum(Fraction(count, len(rows[g]))
               for g, count in C_t0.items()) / n**2
    assert W_t0 == Fraction(9, 88502)

    print("PASS subgroup p=19181")
    print("n, M, rows, row-size range:", n, max(A), len(rows),
          min(map(len, rows.values())), max(map(len, rows.values())))
    print("carry count, max support, off-level max:",
          len(active), max(active.values()),
          max(v for t, v in active.items() if t not in (t0, -t0)))
    print("exact energy:", energy, float(energy))
    print("n^2 energy:", float(energy*n*n))
    print("W(t0), n W(t0):", W_t0, float(W_t0*n))
    print("distinct h / gap pairs:", len(set(h_values)), len(set(gap_pairs)))
    print("A02 lifted m counts:", dict(lifted_m))


def subgroup_support_audit(p, q, generator):
    A = subgroup_roots(p, q, generator)
    rows = defaultdict(set)
    for x in A:
        cx = x**3
        for y in A:
            if x != y:
                s = cx-y**3
                rows[s % p].add(s)
    active = active_support(rows)
    t0 = p**3*C0
    result = (
        p, q, len(A), len(rows),
        min(map(len, rows.values())), max(map(len, rows.values())),
        len(active), max(active.values()),
        active[t0], active[-t0],
        max(v for t, v in active.items() if t not in (t0, -t0))
    )
    print("subgroup support:", result)
    assert result[7] == result[2]
    assert result[8] == result[9] == result[2]
    assert result[10] == 4


if __name__ == "__main__":
    detailed_subgroup_audit()
    subgroup_support_audit(43889, 211, 19632)
    subgroup_support_audit(93329, 307, 55126)
