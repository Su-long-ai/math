#!/usr/bin/env python3
"""Exact finite regression for A04 common-potential row obstruction."""

from collections import defaultdict
from fractions import Fraction


m = 5
p = 1009
assert p > 12 * m * m
s = 4 * m * m

A = [i for i in range(m)]
B = [2 * m + m * j for j in range(m)]
C = [i + s + p for i in range(m)]
D = [2 * m + m * j + s for j in range(m)]

scores = A + B + C + D
n = len(scores)
assert n == 4 * m
assert len(set(v % p for v in scores)) == n
assert max(scores) < p + 6 * m * m

# All ordered chords grouped by canonical nonzero residue.
rows = defaultdict(list)
for u in scores:
    for v in scores:
        if u == v:
            continue
        omega = u - v
        g = omega % p
        if g != 0:
            rows[g].append((u, v, omega))

target_rows = {}
for i in range(m):
    for j in range(m):
        d = A[i] - B[j]
        g = d % p
        assert g not in target_rows
        target_rows[g] = (i, j, d)

# Every target row contains precisely A_i->B_j and C_i->D_j.
for g, (i, j, d) in target_rows.items():
    es = rows[g]
    assert len(es) == 2, (g, es)
    omegas = sorted(e[2] for e in es)
    assert omegas == [d, d + p]

# Row-normalized positive carry.
W = Fraction()
for g in target_rows:
    es = rows[g]
    N_g = len(es)
    Cg = 0
    for e1 in es:
        for e2 in es:
            if e1[2] - e2[2] == p:
                Cg += 1
    assert Cg == 1
    W += Fraction(Cg, N_g)

W /= n * n
assert W == Fraction(1, 32)

# The target exact differences have multiplicity one globally.
diff_mult = defaultdict(int)
for u in scores:
    for v in scores:
        if u != v:
            diff_mult[u - v] += 1

for _, (_, _, d) in target_rows.items():
    assert diff_mult[d] == 1
    assert diff_mult[d + p] == 1

print(f"m={m}, n={n}, p={p}")
print(f"target_rows={len(target_rows)}")
print(f"W_p(p)={W}")
print(f"energy_lower={W*W}")
print("common_potential_row_obstruction=PASS")
