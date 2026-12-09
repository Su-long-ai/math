#!/usr/bin/env python3
"""Integer area and old-prime (D,N) gates on actual cubic octets."""
from collections import Counter, defaultdict
from itertools import permutations, product
from math import gcd
from random import Random


def area(P, Q, R):
    return (Q[0] - P[0]) * (R[1] - P[1]) - (Q[1] - P[1]) * (R[0] - P[0])


def norm_dir(P, Q, p=None):
    x, y = Q[0] - P[0], Q[1] - P[1]
    if p is None:
        g = gcd(x, y)
        assert g
        return (x // g, y // g), g
    x, y = x % p, y % p
    g = x or y
    assert g
    return (x * pow(g, -1, p) % p, y * pow(g, -1, p) % p), g


def line(v, P, p=None):
    a = v[0] * P[1] - v[1] * P[0]
    return a if p is None else a % p


def exact_area():
    A = [3, 4, 5, 9, 16, 17]
    grid = list(product(A, repeat=2))
    actual, cost, line_families = Counter(), Counter(), defaultdict(Counter)
    expected = set()

    def menu(v):
        a, b = v
        return {3 * a + b, -2 * a, 7}

    for P, Q in permutations(grid, 2):
        v, g = norm_dir(P, Q)
        ell = line(v, P)
        line_families[v][ell] += 1
        row = Counter(line(v, R) for R in grid)
        for d in menu(v) - {0}:
            direct = {R for R in grid if area(P, Q, R) == d}
            by_divisor = ({R for R in grid if line(v, R) == ell + d // g}
                          if d % g == 0 else set())
            assert direct == by_divisor
            expected.update((P, Q, R) for R in direct)
            actual[v, d] += len(direct)
    for v, pairs in line_families.items():
        row = Counter(line(v, R) for R in grid)
        for d in menu(v) - {0}:
            for g in range(1, abs(d) + 1):
                if d % g == 0:
                    cost[v, d] += sum(row[b] * row[b + d // g] for b in pairs)
            assert actual[v, d] <= cost[v, d]
    assert expected
    return len(expected)


def modular_grid(A, kap, p, cutoff):
    A = sorted(set(x % p for x in A))
    grid = list(product(A, repeat=2))
    dirs = [(1, y) for y in range(p)] + [(0, 1)]
    lns = {v: defaultdict(list) for v in dirs}
    for v in dirs:
        for P in grid:
            lns[v][line(v, P, p)].append(P)
    allks = [len(cell) for bank in lns.values() for cell in bank.values()]
    m = len(grid)
    assert sum(allks) == (p + 1) * m
    assert sum(k*k for k in allks) == m*m + p*m
    assert p*m - m*m/p <= p*m

    f = lambda x: (x**3 + kap*x) % p
    phi = lambda P: (f(P[0]) - f(P[1])) % p

    def offsets(v):
        return {0, (2 * v[1] + 3) % p}

    brute = 0
    for P, Q in permutations(grid, 2):
        if phi(P) != phi(Q):
            continue
        v, g = norm_dir(P, Q, p)
        O = offsets(v)
        brute += sum(area(P, Q, R) * pow(g, -1, p) % p in O for R in grid)
    collapsed = exceptional = rich = rich_cap = 0
    for v, bank in lns.items():
        for b, cell in bank.items():
            cloud = Counter(map(phi, cell))
            multiplicity = sum(z * (z - 1) for z in cloud.values())
            constant = (v[0] == 1 and (v[1]**3 - 1) % p == 0
                        and b == 0 and kap * (v[1] - 1) % p == 0)
            if not constant:
                assert max(cloud.values()) <= 3
            k = len(cell)
            for off in offsets(v):
                r = len(bank.get((b + off) % p, ()))
                collapsed += multiplicity * r
                if constant:
                    exceptional += multiplicity * r
                elif r > cutoff:
                    rich += multiplicity * r
                    rich_cap += 3 * (r*r if k <= cutoff else (k*k + r*r) // 2)
    assert brute == collapsed and rich <= rich_cap
    return brute, exceptional, rich


def gap_value(j, r, k, s, kind):
    return j*r-k*s if kind == "id" else j*s-k*r


def decode_DN(prefix, d, n, kap, p, kind):
    x, y, u, v, X = (z % p for z in prefix)
    j, r = (x-y) % p, (u-v) % p
    la = r * pow(j, -1, p) % p
    be = d * pow(j, -1, p) % p
    af = ((u-x)*(v-y) - n) % p
    B = (j*r-d) % p
    f = lambda z: (z**3 + kap*z) % p
    ans = set()
    if not af or (kind == "id" and not B):
        return ans
    for c in range(1, p):
        ac = af * pow(c, -1, p) % p
        if kind == "id":
            ks = [k for k in range(p) if (k*(k+c-ac) - B) % p == 0]
        elif la != 1:
            ks = [((c-ac-be) * pow(la-1, -1, p)) % p]
        elif c*(c-be) % p == af:
            ks = range(p)
        else:
            ks = []
        U = (X + c) % p
        for k in ks:
            Y, V = (X-k) % p, (X-k+ac) % p
            if len({x,y,u,v,X,Y,U,V}) == 8 and (f(U)-f(V)-f(X)+f(Y)) % p == 0:
                ans.add((Y,U,V))
    assert len(ans) <= (32 if kind == "id" else (6 if la != 1 else 4))
    return ans


def current_fields():
    rng = Random(20261209)
    checked = both_lambdas = 0
    for p in (11, 13, 17, 23, 29, 37):
        for kap in (0, 7, -5):
            f = lambda x: (x**3 + kap*x) % p
            for i in range(12):
                x, y, u, v, X = rng.sample(range(p), 5)
                if i % 2:
                    v = (u - (x - y)) % p
                if len({x,y,u,v,X}) != 5:
                    continue
                refs = {kind: defaultdict(set) for kind in ("id","rev")}
                a = (u-x)*(v-y)
                for Y, U, V in permutations(set(range(p))-{x,y,u,v,X}, 3):
                    if (f(U)-f(V)-f(X)+f(Y)) % p:
                        continue
                    N = (a-(U-X)*(V-Y)) % p
                    for kind, ref in refs.items():
                        D = gap_value(x-y,u-v,X-Y,U-V,kind) % p
                        ref[D,N].add((Y,U,V))
                sample = [(rng.randrange(p),rng.randrange(p)) for _ in range(10)]
                for kind, ref in refs.items():
                    for d, n in list(ref) + sample:
                        assert decode_DN((x,y,u,v,X), d, n, kap, p, kind) == ref[d,n]
                        checked += 1
                        both_lambdas += (kind == "rev" and (x-y-u+v) % p == 0)
    assert 0 < both_lambdas < checked
    return checked, both_lambdas


def true_fixtures():
    # Physical orientation is (x,y,u,v,X,Y,U,V).
    area_values = [(0,23,(4,13,14,24,3,5,6,21)),
                   (7,43,(4,15,9,22,3,5,6,19)),
                   (-5,43,(4,22,3,5,17,28,6,19))]
    id_values = [(0,17,(4,26,31,83,3,5,19,81)),
                 (7,13,(4,3,21,5,22,7,27,6)),
                 (-5,13,(4,3,38,54,45,5,7,23))]
    rev_values = [(0,17,(4,69,43,7,3,5,84,57)),
                  (7,13,(4,23,12,40,3,8,5,37)),
                  (-5,11,(4,3,19,7,43,5,50,34))]
    results = []
    for what, specimens in (("area",area_values), ("id",id_values), ("rev",rev_values)):
        for kap,p,roots in specimens:
            x,y,u,v,X,Y,U,V = roots
            f = lambda z: z**3 + kap*z
            t = f(x)-f(y)-f(u)+f(v)
            D = gap_value(x-y,u-v,X-Y,U-V,what) if what != "area" else None
            N = (u-x)*(v-y)-(U-X)*(V-Y)
            det = area((x,y),(u,v),(X,Y))
            assert len(set(roots)) == len({z % p for z in roots}) == 8
            assert t and t % p == 0 and f(U)-f(V)-f(X)+f(Y) == -t
            if what == "area":
                assert det and det % p == 0
            else:
                assert D and N and D % p == N % p == 0
                assert tuple(z%p for z in (Y,U,V)) in decode_DN(roots[:5],0,0,kap,p,what)
            results.append((what,kap,p,t,det,D,N))
    return results


if __name__ == "__main__":
    print("PASS orientation-adaptive exact area triples", exact_area())
    for p in (13,19,29):
        for kap in (0,7,-5):
            print("PASS actual grid and two static direction offsets",p,kap,
                  modular_grid([3,4,5,6,10,14,18,21],kap,p,3))
    print("PASS exhaustive (D,N) modular decoders covering lambda=1 and lambda!=1",
          current_fields())
    print("PASS modular-but-not-exact literal private octets", true_fixtures())
