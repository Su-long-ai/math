#!/usr/bin/env python3
"""Exact A08 regression for the critical-height depth-one Choudhry conic.

Pure Python; no third-party dependencies.  The default run performs the full
ordered-chord/carry/energy audit at b=400 and verifies every A07 invariant on
one four-distinct witness in each active row.  It also checks the general
two-anchor identity on small integer inputs.
"""

from collections import Counter, defaultdict
from fractions import Fraction
from math import gcd, lcm

B = 400
P_FIRST = 478801
EXPECTED_ENERGY = Fraction(
    40163921299623287,
    166807788366541136855040,
)


def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def choudhry_roots(P, Q, r):
    """Return (x,y,z,w) in the two-anchor four-cube identity."""
    S = P + Q
    x = 2*S*r*r + 4*Q*r + Q
    w = 2*S*r*r + 4*Q*r - P + 2*Q
    y = 2*S*r*r - (P - 3*Q)*r - P
    z = 2*S*r*r + (P + 5*Q)*r - P + 2*Q
    return x, y, z, w


def shifted_roots(b, u):
    """P=b, Q=1-b, r=2b+u."""
    return choudhry_roots(b, 1-b, 2*b+u)


def cubic_level(X):
    x, y, z, w = X
    return x**3 - y**3 - z**3 + w**3


def local_invariants(X):
    x, y, z, w = X
    j = x-y
    jp = z-w
    h = j-jp
    q = x*x-y*y-z*z+w*w
    R = (x-y)*(x-z)*(w-y)*(w-z)
    Delta = j*(z*z-w*w)-jp*(x*x-y*y)
    Omega = j*(z*z+z*w+w*w)-jp*(x*x+x*y+y*y)
    mu = x+y-z-w
    exceptional = h*h+3*mu*mu

    # A07 primitive pair-sum / quadratic-cofactor coordinates.
    s = x+w
    r = y+z
    a = x*x-x*w+w*w
    c = y*y-y*z+z*z
    return {
        "j": j, "jp": jp, "h": h, "q": q, "R": R,
        "Delta": Delta, "Omega": Omega, "exceptional": exceptional,
        "s": s, "r": r, "a": a, "c": c,
    }


def greedy_min_current_degree(vertices, adjacency):
    remaining = set(vertices)
    selected = []
    while remaining:
        v = min(remaining, key=lambda u: (len(adjacency[u] & remaining), u))
        selected.append(v)
        remaining.remove(v)
        remaining.difference_update(adjacency[v])
    return sorted(selected)


def exact_general_identity_checks():
    for P in range(-4, 6):
        for Q in range(-3, 5):
            if P+Q == 0:
                continue
            for r in (-7, -1, 0, 2, 9):
                x, y, z, w = choudhry_roots(P, Q, r)
                S = P+Q
                assert cubic_level((x, y, z, w)) == P**3+Q**3
                assert (x+w)-(y+z) == S
                assert x-y == S*(r+1)
                assert z-w == S*r


def select_parameters():
    p = P_FIRST
    assert is_prime(p) and p % 3 == 1
    good = []
    cube_residues = {}
    designated_rows = {}

    for u in range(1, B+1):
        X = shifted_roots(B, u)
        assert cubic_level(X) == p
        inv = local_invariants(X)
        if inv["exceptional"] % p == 0:
            continue
        residues = tuple(pow(x, 3, p) for x in X)
        assert len(set(residues)) == 4
        good.append(u)
        cube_residues[u] = residues
        designated_rows[u] = (residues[0]-residues[1]) % p

    adjacency = {u: set() for u in good}
    for i, u in enumerate(good):
        for v in good[i+1:]:
            if (set(cube_residues[u]) & set(cube_residues[v])
                    or designated_rows[u] == designated_rows[v]):
                adjacency[u].add(v)
                adjacency[v].add(u)

    selected = greedy_min_current_degree(good, adjacency)
    assert len(good) == 399
    assert len(selected) == 392
    assert max(map(len, adjacency.values())) == 2
    assert sum(map(len, adjacency.values())) // 2 == 8
    return selected


def full_carry_audit(selected):
    p = P_FIRST
    roots = [x for u in selected for x in shifted_roots(B, u)]
    n = len(roots)
    M = max(roots)
    assert n == 1568 and M == 955205
    assert len(set(roots)) == n
    assert len({x % p for x in roots}) == n
    assert len({pow(x, 3, p) for x in roots}) == n

    rows = defaultdict(list)
    cubes = [x**3 for x in roots]
    for i, x in enumerate(roots):
        cx = cubes[i]
        for j, y in enumerate(roots):
            if i == j:
                continue
            score = cx-cubes[j]
            g = score % p
            assert g != 0
            rows[g].append(score)

    assert len(rows) == 476040
    assert sum(map(len, rows.values())) == n*(n-1)
    assert min(map(len, rows.values())) == 1
    assert max(map(len, rows.values())) == 17
    assert all(len(v) == len(set(v)) for v in rows.values())

    L = 1
    for values in rows.values():
        L = lcm(L, len(values))

    # One map stores both the number of active rows and the exact weighted
    # ordered-pair count.  The latter is L times the row-normalized sum.
    stats = {}
    active_p_rows = []
    for g, values in rows.items():
        N = len(values)
        weight = L // N
        differences = Counter()
        for a in values:
            for c in values:
                if a != c:
                    differences[a-c] += 1
        if p in differences:
            active_p_rows.append(g)
        for t, multiplicity in differences.items():
            if t == 0:
                continue
            slot = stats.get(t)
            if slot is None:
                stats[t] = [1, weight*multiplicity]
            else:
                slot[0] += 1
                slot[1] += weight*multiplicity

    assert len(stats) == 3155200
    assert len(active_p_rows) == 1560
    assert stats[p][0] == stats[-p][0] == 1560
    assert max(v[0] for v in stats.values()) == 1560
    assert max(v[0] for t, v in stats.items() if t not in (p, -p)) == 8

    sum_squares = sum(weighted*weighted for _, weighted in stats.values())
    energy = Fraction(sum_squares, L*L*n**4)
    assert energy == EXPECTED_ENERGY

    Wp = Fraction(stats[p][1], L*n*n)
    assert Wp == Fraction(3154031, 31642490880)

    # Recover only the small set of score->physical-chord maps needed for
    # the p-level witnesses, avoiding a large global provenance dictionary.
    active_set = set(active_p_rows)
    provenance = {g: {} for g in active_set}
    for i, x in enumerate(roots):
        cx = cubes[i]
        for j, y in enumerate(roots):
            if i == j:
                continue
            score = cx-cubes[j]
            g = score % p
            if g in active_set:
                assert score not in provenance[g]
                provenance[g][score] = (x, y)

    witnesses = []
    for g in active_p_rows:
        score_map = provenance[g]
        chosen = None
        for a in score_map:
            c = a-p
            if c in score_map:
                x, y = score_map[a]
                z, w = score_map[c]
                if len({x, y, z, w}) == 4:
                    chosen = (x, y, z, w)
                    break
        assert chosen is not None
        witnesses.append((g, chosen))

    assert len(witnesses) == 1560
    gap_pairs = set()
    h_values = set()
    slope_counts = Counter()
    digit_counts = Counter()
    folded_targets = Counter()

    for g, X in witnesses:
        x, y, z, w = X
        assert cubic_level(X) == p
        inv = local_invariants(X)
        for key in ("j", "jp", "h", "q", "R", "Delta", "Omega", "exceptional"):
            assert inv[key] % p != 0
        assert inv["s"]-inv["r"] == 1
        assert gcd(inv["s"], inv["r"]) == 1
        assert gcd(inv["a"], inv["c"]) == 1
        assert all(v % p for v in (inv["s"], inv["r"], inv["a"], inv["c"]))
        assert inv["s"]*inv["a"]-inv["r"]*inv["c"] == p

        gap_pairs.add((inv["j"], inv["jp"]))
        h_values.add(inv["h"])
        slope = inv["s"]*pow(inv["r"], -1, p) % p
        digit = pow((inv["r"]*inv["a"]) % p, -1, p)
        slope_counts[slope] += 1
        digit_counts[digit] += 1

        eps_xy = 0 if pow(x, 3, p) > pow(y, 3, p) else 1
        eps_zw = 0 if pow(z, 3, p) > pow(w, 3, p) else 1
        folded_targets[eps_zw-eps_xy] += 1

    assert len(gap_pairs) == 1560
    assert h_values == {1}
    assert len(slope_counts) == 392 and max(slope_counts.values()) == 4
    assert len(digit_counts) == 392 and max(digit_counts.values()) == 4
    assert folded_targets == Counter({0: 1060, -1: 276, 1: 224})

    print("PASS A08 depth-one quadratic conic")
    print("p, parameters, n, M, M/n^2:", p, len(selected), n, M,
          float(Fraction(M, n*n)))
    print("score rows, row-size range:", len(rows),
          min(map(len, rows.values())), max(map(len, rows.values())))
    print("nonzero carries, R(p), R(-p), other max:",
          len(stats), stats[p][0], stats[-p][0],
          max(v[0] for t, v in stats.items() if t not in (p, -p)))
    print("normalized energy:", energy, float(energy),
          float(energy*n*n))
    print("W(p), n W(p):", Wp, float(Wp*n))
    print("four-distinct witnesses, gap pairs, h-values:",
          len(witnesses), len(gap_pairs), sorted(h_values))
    print("A02 folded target split:", dict(folded_targets))
    print("projective slopes / max fibre:",
          len(slope_counts), max(slope_counts.values()))
    print("first transverse digits / max fibre:",
          len(digit_counts), max(digit_counts.values()))


if __name__ == "__main__":
    exact_general_identity_checks()
    full_carry_audit(select_parameters())
