#!/usr/bin/env python3
"""Finite regression for the A03 shared-root color-transfer identities."""

from collections import Counter, defaultdict
from itertools import combinations

p = 23
A = list(range(1,9))


def P(x):
    return x**3 + x*x + x


# Root scores are injective mod p.
score_mod = {x: P(x) % p for x in A}
assert len(set(score_mod.values())) == len(A)

rows = defaultdict(list)
exact_mult = Counter()

for x in A:
    for y in A:
        if x == y:
            continue
        s = P(x)-P(y)
        g = s % p
        if g == 0:
            continue
        e = (x,y,s,g)
        rows[g].append(e)
        exact_mult[s] += 1

D = max(exact_mult.values())
assert D == 2

records_by_t = defaultdict(list)
for g, edges in rows.items():
    for e1 in edges:
        for e2 in edges:
            if e1 == e2:
                continue
            x,y,s1,_ = e1
            z,w,s2,_ = e2
            if len({x,y,z,w}) < 4:
                continue
            t = s1-s2
            if t:
                records_by_t[t].append((g,e1,e2))

# A nontrivial exact translation with several rows.
t = -230
records = records_by_t[t]
assert len(records) == 8
assert all(t % p == 0 for _ in records)

# Verify the per-row root degree bound d_{x,g} <= 4D.
deg = Counter()
for g,e1,e2 in records:
    roots = (e1[0],e1[1],e2[0],e2[1])
    for x in roots:
        deg[(x,g)] += 1
assert max(deg.values()) <= 4*D

# Verify shared-root signed color transfer for every cross-row pair.
transfers = []
for i,j in combinations(range(len(records)),2):
    R1 = records[i]
    R2 = records[j]
    g = R1[0]
    h = R2[0]
    if g == h:
        continue

    chords1 = [R1[1],R1[2]]
    chords2 = [R2[1],R2[2]]

    shared = set([R1[1][0],R1[1][1],R1[2][0],R1[2][1]])
    shared &= set([R2[1][0],R2[1][1],R2[2][0],R2[2][1]])

    for root in shared:
        c1 = next(e for e in chords1 if root in e[:2])
        c2 = next(e for e in chords2 if root in e[:2])

        if c1[0] == root:
            eps = 1
            a = c1[1]
        else:
            eps = -1
            a = c1[0]

        if c2[0] == root:
            eta = 1
            b = c2[1]
        else:
            eta = -1
            b = c2[0]

        exact_left = eps*c1[2] - eta*c2[2]
        exact_right = P(b)-P(a)
        assert exact_left == exact_right
        assert (eps*g-eta*h-exact_right) % p == 0
        transfers.append((t,exact_right,root,g,h))

assert transfers
print("PASS")
print("records at t:", len(records))
print("binary score fibre D:", D)
print("shared-root transfers:", len(transfers))
print("sample:", transfers[:8])
