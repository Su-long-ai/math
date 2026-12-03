#!/usr/bin/env python3
"""Finite A08 stress for the weighted B09/A02 rooted-load refinement.

This extends the existing C06 harmonic-row fixture.  It reconstructs the
complete exact-t record family on the 68-root retained set, keeps the true
1/N_g weights, and evaluates the rooted load moments used by
b09-a02-weighted-pair-state-root-load.md.

The fixture is a finite boundary stress, not an asymptotic counterexample.
"""

import math
from collections import Counter, defaultdict
from fractions import Fraction

p = 10007
base = (5661696, 10893168, 54336, 2808)
direction = (289, 78, 2809, 2808)
RMAX = int(p**0.5)
t0 = -1111111014653925143040 * p**3


def score(x, y):
    return x**3 - y**3


family = []
for r in range(1, RMAX + 1):
    roots = tuple(p * base[i] + r * direction[i] for i in range(4))
    x, y, z, w = roots

    s, rr = x + w, y + z
    aa = x*x + x*w + w*w
    bb = y*y + y*z + z*z
    g0 = math.gcd(abs(s), abs(rr))
    h0 = math.gcd(abs(aa), abs(bb))

    rho = [X**3 % p for X in roots]
    eta = (rho[0] + rho[3] - rho[1] - rho[2]) // p

    assert score(x, y) - score(z, w) == t0

    if (g0, h0, eta) == (1, 1, 0):
        family.append(roots)

assert len(family) == 17

A = sorted({u for roots in family for u in roots})
assert len(A) == 68

# Complete ordered chord rows on the retained root set.
rows = defaultdict(list)
for x in A:
    for y in A:
        if x == y:
            continue
        w = score(x, y)
        rows[w % p].append((w, x, y))

# Reconstruct every exact-t0 ordered record (c,c') in one row.
active_info = {}
active_records = []
for g, vals in rows.items():
    by_score = defaultdict(list)
    for w, x, y in vals:
        by_score[w].append((x, y))

    recs = []
    for w, chords in by_score.items():
        for c in chords:
            for cp in by_score.get(w - t0, ()):
                recs.append((c, cp))

    if recs:
        active_info[g] = (len(vals), len(recs))
        active_records.extend((g, rec) for rec in recs)

assert len(active_info) == 68
assert len(active_records) == 68
assert all(C == 1 for N, C in active_info.values())

# Exact reciprocal row statistics and rooted loads.
A_t = Fraction(0)
J_t = Fraction(0)
H_t = Fraction(0)
L = defaultdict(Fraction)

for g, (c, cp) in active_records:
    N_g = active_info[g][0]
    m = Fraction(1, N_g)

    A_t += m
    J_t += m*m
    H_t += m

    roots = set(c + cp)
    assert len(roots) == 4
    for a in roots:
        L[a] += m

S1 = sum(L.values(), Fraction(0))
B_t = sum((z*z for z in L.values()), Fraction(0))
R32 = sum(float(z) ** 1.5 for z in L.values())
rho = R32**2 / (float(S1) * float(B_t))

load_distribution = Counter(L.values())

assert A_t == Fraction(91, 3)
assert J_t == Fraction(509, 36)
assert H_t == Fraction(91, 3)
assert S1 == 4 * A_t
assert B_t == Fraction(1978, 9)
assert load_distribution == Counter({
    Fraction(2, 1): 32,
    Fraction(5, 3): 24,
    Fraction(3, 2): 8,
    Fraction(4, 3): 4,
})

# The new Cauchy/rooted-load inverse is almost exactly saturated here.
assert rho > 0.99
assert max(L.values()) == Fraction(2, 1)
assert min(L.values()) == Fraction(4, 3)

print({
    "root_set_size": len(A),
    "exact_t_records": len(active_records),
    "active_rows": len(active_info),
    "A_t": str(A_t),
    "J_t": str(J_t),
    "H_t": str(H_t),
    "sum_root_load": str(S1),
    "B_t": str(B_t),
    "root_load_distribution": {
        str(k): v for k, v in sorted(load_distribution.items(), key=lambda kv: float(kv[0]))
    },
    "R_3_2": R32,
    "cauchy_efficiency_rho": rho,
})

print("PASS A08 weighted rooted-load matching stress")
