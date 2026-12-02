#!/usr/bin/env python3
"""A08 exact two-family cross-record audit.

Default scale 3 reproduces the complete ordered-chord/carry/energy audit.
Other scales perform the larger exact pair-sum/fixed-level cross-family scan.
Pure Python; no third-party dependencies.
"""
from collections import Counter, defaultdict
from fractions import Fraction
from math import gcd, isqrt, lcm
import sys

P_FIRST = 10711
K_LEVEL = 1456
T_LEVEL = P_FIRST*K_LEVEL
FAMILIES = ((-1138, 1142, 4), (-157, 269, 112))
EXPECTED_ENERGY = Fraction(
    1768887509250182664911881533420049505377,
    3341102715354856843877927508900297627402240000,
)
EXPECTED_WT = Fraction(92048445365632388383, 1313015232631787151667200)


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


def roots(P, Q, u):
    S = P+Q
    x = 2*S*u*u + 4*Q*u + Q
    y = 2*S*u*u - (P-3*Q)*u - P
    z = 2*S*u*u + (P+5*Q)*u - P + 2*Q
    w = 2*S*u*u + 4*Q*u - P + 2*Q
    return x, y, z, w


def cubic_level(X):
    x, y, z, w = X
    return x**3-y**3-z**3+w**3


def invariants(X):
    x, y, z, w = X
    j, jp = x-y, z-w
    h = j-jp
    q = x*x-y*y-z*z+w*w
    R = (x-y)*(x-z)*(w-y)*(w-z)
    Delta = j*(z*z-w*w)-jp*(x*x-y*y)
    Omega = j*(z*z+z*w+w*w)-jp*(x*x+x*y+y*y)
    mu = x+y-z-w
    exceptional = h*h+3*mu*mu
    s, r = x+w, y+z
    a = x*x-x*w+w*w
    c = y*y-y*z+z*z
    return dict(j=j, jp=jp, h=h, q=q, R=R, Delta=Delta,
                Omega=Omega, exceptional=exceptional,
                s=s, r=r, a=a, c=c)


def run(scale=3):
    p, T = P_FIRST, T_LEVEL
    assert is_prime(p) and p % 3 == 1 and T == p*K_LEVEL and K_LEVEL % p
    vertices = []
    for fi, (P, Q, S) in enumerate(FAMILIES):
        assert P+Q == S and P**3+Q**3 == T
        U = scale*isqrt(p//S)
        for u in range(1, U+1):
            X = roots(P, Q, u)
            assert all(x > 0 for x in X)
            assert cubic_level(X) == T
            inv = invariants(X)
            for name in ("j", "jp", "h", "q", "R", "Delta", "Omega", "exceptional"):
                assert inv[name] % p
            vertices.append(((fi, u), X))

    cube_res = {k: tuple(pow(x, 3, p) for x in X) for k, X in vertices}
    designated = {k: (r[0]-r[1]) % p for k, r in cube_res.items()}
    adjacency = {k: set() for k, X in vertices}
    keys = [k for k, X in vertices]
    for i, k in enumerate(keys):
        for z in keys[i+1:]:
            if set(cube_res[k]) & set(cube_res[z]) or designated[k] == designated[z]:
                adjacency[k].add(z)
                adjacency[z].add(k)
    remaining = set(keys)
    selected = []
    while remaining:
        v = min(remaining, key=lambda q: (len(adjacency[q] & remaining), q))
        selected.append(v)
        remaining.remove(v)
        remaining.difference_update(adjacency[v])

    source = dict(vertices)
    owner = {}
    for k in selected:
        for x in source[k]:
            assert x not in owner
            owner[x] = k
    A = sorted(owner)
    n, M = len(A), max(A)
    assert len({x % p for x in A}) == n
    assert len({pow(x, 3, p) for x in A}) == n

    # Exact pair sums of cubes; assert the union is Sidon at pair-sum level.
    pair_by_sum = {}
    for i, x in enumerate(A):
        cx = x**3
        for y in A[i+1:]:
            s = cx+y**3
            assert s not in pair_by_sum, ("pair-sum collision", pair_by_sum[s], (x, y))
            pair_by_sum[s] = (x, y)
    assert len(pair_by_sum) == n*(n-1)//2

    records = []
    for s, pos in pair_by_sum.items():
        neg = pair_by_sum.get(s-T)
        if neg is not None:
            assert len(set(pos+neg)) == 4
            records.append((pos, neg))
    assert len(records) == len(selected)

    mixed = 0
    row_multiplicity = Counter()
    m_split = Counter()
    g_gcds, h_gcds = Counter(), Counter()
    all_generic = True
    for pos, neg in records:
        own = {owner[x] for x in pos+neg}
        if len(own) != 1:
            mixed += 1
        assert sum(x**3 for x in pos)-sum(x**3 for x in neg) == T
        for x in pos:
            for y in neg:
                z = neg[0] if neg[1] == y else neg[1]
                w = pos[0] if pos[1] == x else pos[1]
                X = (x, y, z, w)
                assert cubic_level(X) == T
                inv = invariants(X)
                for name in ("j", "jp", "h", "q", "R", "Delta", "Omega", "exceptional"):
                    all_generic &= bool(inv[name] % p)
                g0 = gcd(inv["s"], inv["r"])
                h0 = gcd(inv["a"], inv["c"])
                assert inv["s"]*inv["a"]-inv["r"]*inv["c"] == T
                assert all(v % p for v in (inv["s"], inv["r"], inv["a"], inv["c"]))
                assert g0 % p and h0 % p
                assert T % (g0*h0) == 0
                assert (T//(g0*h0)) % p == 0 and (T//(g0*h0)) % (p*p) != 0
                g_gcds[g0] += 1
                h_gcds[h0] += 1
                eps_xy = 0 if pow(x, 3, p) > pow(y, 3, p) else 1
                eps_zw = 0 if pow(z, 3, p) > pow(w, 3, p) else 1
                m_split[eps_zw-eps_xy] += 1
                row = (pow(x, 3, p)-pow(y, 3, p)) % p
                row_multiplicity[row] += 1
    assert mixed == 0 and all_generic

    print("scale", scale)
    print("raw/selected parameters", len(vertices), len(selected),
          "by family", dict(Counter(k[0] for k in selected)))
    print("n, M, M/n^2, M/p", n, M, float(Fraction(M, n*n)), float(Fraction(M,p)))
    print("distinct cube pair sums", len(pair_by_sum), "expected", n*(n-1)//2)
    print("fixed-T pair-pair records", len(records), "mixed-family", mixed)
    print("distinct active rows", len(row_multiplicity), "max record multiplicity", max(row_multiplicity.values()))
    print("A07 generic", all_generic, "g gcds", dict(g_gcds), "h gcds", dict(h_gcds))
    print("A02 folded split", dict(m_split))

    if scale == 3:
        roots_list = A
        cubes = [x**3 for x in roots_list]
        rows = defaultdict(list)
        for i, x in enumerate(roots_list):
            cx = cubes[i]
            for j, y in enumerate(roots_list):
                if i != j:
                    score = cx-cubes[j]
                    rows[score % p].append(score)
        assert len(rows) == p-1
        assert min(map(len, rows.values())) == 10
        assert max(map(len, rows.values())) == 45
        L = 1
        for values in rows.values():
            L = lcm(L, len(values))
        stats = {}
        for values in rows.values():
            weight = L//len(values)
            differences = Counter()
            for a in values:
                for b in values:
                    if a != b:
                        differences[a-b] += 1
            for t, mult in differences.items():
                if t == 0:
                    continue
                slot = stats.get(t)
                if slot is None:
                    stats[t] = [1, weight*mult]
                else:
                    slot[0] += 1
                    slot[1] += weight*mult
        assert len(stats) == 1805118
        assert stats[T][0] == stats[-T][0] == 522
        other_max = max(v[0] for t, v in stats.items() if t not in (T,-T))
        assert other_max == 8
        energy = Fraction(sum(v[1]*v[1] for v in stats.values()), L*L*n**4)
        Wp = Fraction(stats[T][1], L*n*n)
        assert energy == EXPECTED_ENERGY and Wp == EXPECTED_WT
        print("full chord rows / row-size range", len(rows),
              min(map(len, rows.values())), max(map(len, rows.values())))
        print("nonzero carries, R(T), R(-T), other max", len(stats),
              stats[T][0], stats[-T][0], other_max)
        print("normalized energy", energy, float(energy), float(energy*n*n))
        print("W(T), nW(T)", Wp, float(Wp*n))


if __name__ == "__main__":
    run(int(sys.argv[1]) if len(sys.argv) > 1 else 3)
