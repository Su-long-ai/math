#!/usr/bin/env python3
"""Exact, small regressions for notes/long-chord-bridges.md; not asymptotic evidence."""
from collections import Counter, defaultdict
from itertools import combinations, permutations
from math import isqrt

BASE = [(24, 10), (22, 16), (4, 23), (20, 12), (9, 2), (1, 18)]
# Indices of the four vertices 0, y, x+y, x+y+z, in the six-value order.
EDGES = [(1, 3), (2, 3), (0, 1), (1, 2), (0, 3), (0, 2)]


def v(pair):
    a, b = pair
    return a**3 - b**3


def tau(n):
    return 2*sum(n % d == 0 for d in range(1, isqrt(n)+1)) - (isqrt(n)**2 == n)


def scaling_and_edge_relabelling():
    # sigma=1/10 tested without floating point; proof covers every fixed sigma>0.
    scale = 4**10
    pairs = [(scale*a, scale*b) for a, b in BASE]
    M = 24*scale
    assert min(abs(a-b) for a, b in pairs)**10 > M**9
    assert len({i for pair in pairs for i in pair}) == 12
    vals = list(map(v, pairs)); x, y, z = vals[3], vals[2], vals[1]
    vertices = [0, y, x+y, x+y+z]
    assert vals == [vertices[j]-vertices[i] for i, j in EDGES]
    assert BASE[0][0]-BASE[0][1]+BASE[2][0]-BASE[2][1] != BASE[4][0]-BASE[4][1]
    # Relabel vertices; reorient endpoint pairs exactly when the sign flips.
    by_edge = {e: pair for e, pair in zip(EDGES, pairs)}
    for order in permutations(range(4)):
        fresh = []
        for i, j in EDGES:
            u, w = order[i], order[j]
            pair = by_edge[tuple(sorted((u, w)))]
            fresh.append(pair if u<w else pair[::-1])
        s = list(map(v, fresh))
        assert s[0]-s[1] == s[3] and s[0]+s[2] == s[4] and s[3]+s[2] == s[5]
        assert sorted(abs(a-b) for a, b in fresh) == sorted(abs(a-b) for a, b in pairs)
    for e, f in combinations(EDGES, 2):
        adjacent = not set(e).isdisjoint(f)
        targets = ({(0, 1), (0, 2)} if adjacent else {(0, 1), (2, 3)})
        assert any({tuple(sorted((p[a],p[b]))) for a,b in (e,f)} == targets
                   for p in permutations(range(4)))


def column_bounds(M=18, D=4):
    chords = [(a-b, v((a,b))) for a in range(1,M+1) for b in range(1,M+1) if abs(a-b)>=D]
    columns = defaultdict(list)
    for h, k in chords:
        columns[h].append(k)
    same = Counter(); opposite = Counter()
    for h, ks in columns.items():
        for k in ks:
            for l in ks:
                if k!=l: same[k-l]+=1
            for l in columns[-h]:
                opposite[k-l]+=1
    # Divisor bound for equal signs counts both possible orientations and signs of w.
    assert all(count <= 4*tau(abs(t))**2 for t,count in same.items())
    # For opposite signs the sign of t determines the order of orientations.
    for t,count in opposite.items():
        upper=0
        for h in range(D,M):
            if abs(t)%h: continue
            num=4*abs(t)//h-2*h*h
            if num>0 and num%3==0: upper+=4*tau(num//3)
        assert count<=upper
    # One selected lift per scalar value; verify the scalar incidence accounting.
    chosen = {}
    for h, k in chords: chosen.setdefault(k,h)
    C = set(chosen); m=len(set(chosen.values())); L=len(C)
    used = defaultdict(list)
    for k,h in chosen.items(): used[h].append(k)
    occ = Counter(k-l for ks in used.values() for k in ks for l in ks)
    diff={k-l for k in C for l in C}
    mass=sum(len(ks)**2 for ks in used.values())
    assert L**2<=m*mass and mass==sum(occ.values()) and occ[0]==L
    assert set(occ)<=diff and all(c<=same[t] for t,c in occ.items() if t)
    return L,m


if __name__ == "__main__":
    scaling_and_edge_relabelling()
    L,m=column_bounds()
    print(f"PASS: exact dilation, all 24 relabellings and 15 edge pairs, signed vertical fibers, projected incidence (L={L}, m={m}).")
