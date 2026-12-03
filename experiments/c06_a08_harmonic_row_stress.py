#!/usr/bin/env python3
"""C06 finite stress of the harmonic active-row statistic on the A08 affine family."""

import math
from collections import defaultdict

p = 10007
base = (5661696, 10893168, 54336, 2808)
direction = (289, 78, 2809, 2808)
RMAX = int(p**0.5)
t0 = -1111111014653925143040 * p**3

def score(x, y):
    return x**3 - y**3

family = []
for r in range(1, RMAX + 1):
    x, y, z, w = [p * base[i] + r * direction[i] for i in range(4)]
    s, rr = x+w, y+z
    a = x*x+x*w+w*w
    b = y*y+y*z+z*z
    g0 = math.gcd(abs(s), abs(rr))
    h0 = math.gcd(abs(a), abs(b))
    rho = [X**3 % p for X in (x,y,z,w)]
    eta = (rho[0] + rho[3] - rho[1] - rho[2]) // p
    g1 = score(x,y)
    g2 = score(z,w)
    assert g1-g2 == t0
    family.append({
        "r": r, "roots": (x,y,z,w), "g": g1 % p,
        "g0": g0, "h0": h0, "eta": eta
    })

selected = [e for e in family if (e["g0"],e["h0"],e["eta"]) == (1,1,0)]
assert len(selected) == 17
A = sorted({u for e in selected for u in e["roots"]})
assert len(A) == 4 * len(selected)

rows = defaultdict(list)
for x in A:
    for y in A:
        if x == y:
            continue
        w = score(x,y)
        rows[w % p].append(w)

def translation_count(vals, t):
    freq = defaultdict(int)
    for v in vals:
        freq[v] += 1
    return sum(m * freq.get(v-t, 0) for v,m in freq.items())

active = {}
for g, vals in rows.items():
    c = translation_count(vals, t0)
    if c:
        active[g] = (len(vals), c)

selected_rows = {e["g"] for e in selected}
assert selected_rows.issubset(active)
assert len(selected_rows) == 17

H_all = sum(1/N for N,C in active.values())
H_selected = sum(1/active[g][0] for g in selected_rows)
W_all = sum(C/N for N,C in active.values())
maxN_selected = max(active[g][0] for g in selected_rows)
minN_selected = min(active[g][0] for g in selected_rows)
sumC_selected = sum(active[g][1] for g in selected_rows)

print({
    "p": p,
    "root_set_size": len(A),
    "selected_records": len(selected),
    "selected_rows": len(selected_rows),
    "all_active_rows_at_t0": len(active),
    "selected_row_N_min": minN_selected,
    "selected_row_N_max": maxN_selected,
    "selected_row_sum_C_t0": sumC_selected,
    "H_selected": H_selected,
    "H_all": H_all,
    "W_unscaled_all": W_all,
    "active_rows_sample": sorted(
        ((g, N, C) for g,(N,C) in active.items()),
        key=lambda z:(-z[2], z[1], z[0])
    )[:30],
})

# This fixture is intended only as a boundary stress, not an asymptotic proof.
# It must exhibit many distinct active rows at the same exact nonzero level.
assert len(active) == 68
assert all(C == 1 for N,C in active.values())
assert (minN_selected, maxN_selected) == (2,4)
assert sumC_selected == 17
assert abs(H_selected - 91/12) < 1e-12
assert abs(H_all - 91/3) < 1e-12
assert abs(W_all - 91/3) < 1e-12
print("PASS c06 A08 harmonic-row stress")
