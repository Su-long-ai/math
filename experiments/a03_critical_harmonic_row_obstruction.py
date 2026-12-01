#!/usr/bin/env python3
"""Finite regression for A03's critical-height harmonic-row obstruction."""

from collections import Counter

p = 10009
P = 48
Q = 115
PARAMS = list(range(2, 15))

assert P*P - P*Q + Q*Q == p
T = (P + Q) * p


def block(r):
    x = 2*(P+Q)*r*r + 4*Q*r + Q
    w = 2*(P+Q)*r*r + 4*Q*r - P + 2*Q
    y = 2*(P+Q)*r*r - (P-3*Q)*r - P
    z = 2*(P+Q)*r*r + (P+5*Q)*r - P + 2*Q
    return x, y, z, w


def audit(r):
    x,y,z,w = block(r)
    assert min(x,y,z,w) > 0
    assert x**3-y**3-z**3+w**3 == T

    s1 = x**3-y**3
    s2 = z**3-w**3
    assert s1-s2 == T
    assert s1 % p == s2 % p
    g = s1 % p
    assert g != 0

    j = x-y
    jp = z-w
    assert j == (P+Q)*(r+1)
    assert jp == (P+Q)*r
    assert j-jp == P+Q

    h = x-y-z+w
    q = x*x-y*y-z*z+w*w
    R = (x-y)*(x-z)*(w-y)*(w-z)

    ss1 = x+y
    ss2 = z+w
    v1 = x*x-y*y
    v2 = z*z-w*w
    Delta = j*v2-jp*v1

    pair_q1 = x*x+x*y+y*y
    pair_q2 = z*z+z*w+w*w
    Omega = j*pair_q2-jp*pair_q1

    residues = [a % p for a in (x,y,z,w)]
    cubes = [pow(a,3,p) for a in residues]
    assert len(set(residues)) == 4
    assert len(set(cubes)) == 4

    for value in (h,q,R,Delta,Omega):
        assert value % p

    mu = ((ss1-ss2) % p) * pow(h % p, -1, p) % p
    assert (1 + 3*mu*mu) % p

    return {
        "r": r,
        "roots": (x,y,z,w),
        "cubes": cubes,
        "g": g,
        "gaps": (j,jp),
    }


records = [audit(r) for r in PARAMS]

core_scores = [c for D in records for c in D["cubes"]]
assert len(core_scores) == len(set(core_scores))

rows = [D["g"] for D in records]
assert len(rows) == len(set(rows))

gap_pairs = [D["gaps"] for D in records]
assert len(gap_pairs) == len(set(gap_pairs))
assert {j-jp for j,jp in gap_pairs} == {P+Q}

core_count = Counter(
    (a-b) % p
    for a in core_scores
    for b in core_scores
    if a != b
)
core_row_counts = {g: core_count[g] for g in rows}
assert max(core_row_counts.values()) <= 4

score_to_root = {}
for x in range(1, p):
    score_to_root.setdefault(pow(x,3,p), x)

cube_scores = set(score_to_root)
G = set(rows)
S0 = set(core_scores)

allowed = set()
for s in cube_scores:
    if s in S0:
        continue
    bad = False
    for c in S0:
        if (s-c) % p in G or (c-s) % p in G:
            bad = True
            break
    if not bad:
        allowed.add(s)

filler_scores = []
while allowed and len(filler_scores) < 80:
    s = min(allowed)
    filler_scores.append(s)
    remove = {s}
    for g in G:
        remove.add((s+g) % p)
        remove.add((s-g) % p)
    allowed.difference_update(remove)

assert len(filler_scores) == 80
filler_roots = [score_to_root[s] for s in filler_scores]

core_roots = [x for D in records for x in D["roots"]]
A = core_roots + filler_roots
scores = [pow(x,3,p) for x in A]

assert len(A) == len(scores) == len(set(scores)) == 132

full_count = Counter(
    (a-b) % p
    for a in scores
    for b in scores
    if a != b
)
full_row_counts = {g: full_count[g] for g in rows}
assert full_row_counts == core_row_counts
assert max(full_row_counts.values()) <= 4

H12 = sum(12 // full_row_counts[g] for g in rows)
assert H12 == 71

n = len(A)
M = max(A)
assert M == 72800

print("PASS")
print("p =", p, "t =", T)
print("n =", n, "M =", M)
print("rows =", rows)
print("row counts =", full_row_counts)
print("12 H =", H12)
