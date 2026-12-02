#!/usr/bin/env python3
"""Exact finite regression for B07's rooted two-level strip path code."""
from itertools import permutations

P = lambda x: x**3
assertions = []

def check(ok, label):
    if not ok:
        raise AssertionError(label)
    assertions.append(label)

# Exact chord-score representatives from the genuine support-strip search.
chords = {
    -728: (1, 9),
    -32445: (19, 34),
    56000: (40, 20),
    75411: (43, 16),
    43694: (39, 25),
    132139: (51, 8),
    -6769: (47, 48),
    -38486: (23, 37),
    49959: (38, 17),
    100611: (50, 29),
    68894: (41, 3),
    157339: (54, 5),
}
for score, (x, y) in chords.items():
    check(P(x) - P(y) == score, f"chord score {score}")

a, b1, b2 = -728, -32445, 56000
p1, p2 = 197, 1013
t1, t2 = a - b1, a - b2
rows = [
    {"c": 75411, "q": 149, "d1": 43694, "d2": 132139},
    {"c": -6769, "q": 863, "d1": -38486, "d2": 49959},
    {"c": 100611, "q": 467, "d1": 68894, "d2": 157339},
]
u = [a - row["c"] for row in rows]
q = [row["q"] for row in rows]
divides = lambda m, x: x % m == 0

check(t1 == 31717 and t2 == -56728 and t1 != t2, "two distinct exact levels")
check(divides(p1, t1) and divides(p2, t2) and p1 != p2, "two native prime marks")
check(not divides(p1, t2) and not divides(p2, t1), "cross-native units")
check(all(not divides(p, v) for p in (p1, p2) for v in u), "native primes unit on all transverse row scores")
check(all(divides(qi, ui) for qi, ui in zip(q, u)), "each switched prime divides its own row score")
check(all(not divides(qi, t) for qi in q for t in (t1, t2)), "switched primes unit on both fixed levels")
check(len(set(q)) == 3, "switched primes distinct")
check(all(not divides(q[i], u[j]) for i in range(3) for j in range(3) if i != j),
      "full switched prime sets are disjoint on this fixture")

anchor_roots = [*chords[a], *chords[b1], *chords[b2]]
moving_roots = []
for row in rows:
    j = row["d1"]
    k = row["d2"]
    check(row["c"] - j == t1 and row["c"] - k == t2, "same two exact levels on each row")
    check(a - row["c"] == b1 - j == b2 - k, "same exact transverse score on both cells")
    row_roots = [*chords[row["c"]], *chords[j], *chords[k]]
    check(len(set(anchor_roots + row_roots)) == 12, "12 distinct physical roots within each row")
    moving_roots.extend(row_roots)

check(len(set(anchor_roots)) == 6, "six distinct fixed anchor roots")
check(len(set(moving_roots)) == 18, "all 18 moving roots private across the three rows")
check(not (set(anchor_roots) & set(moving_roots)), "moving roots avoid all fixed anchors")

# The two consecutive score-level increments.
D1 = u[0] - u[1]
D2 = u[1] - u[2]
check((D1, D2) == (-82180, 107380), "exact two-increment code")
check(D1 != 0 and D2 != 0, "both increments nonzero")
check(all(not divides(prime, D) for prime in (p1, p2, *q) for D in (D1, D2)),
      "all five displayed primes are units on both increments")

# Rooted reconstruction: the middle chord c_1 fixes u_1; D1,D2 recover u_0,u_2.
u_mid = u[1]
u_recovered = [u_mid + D1, u_mid, u_mid - D2]
check(u_recovered == u, "rooted two-increment reconstruction")
for idx, row in enumerate(rows):
    check(a - u_recovered[idx] == row["c"], "recover moving c score")
    check(b1 - u_recovered[idx] == row["d1"], "recover first companion score")
    check(b2 - u_recovered[idx] == row["d2"], "recover second companion score")

# Six ordered paths; each avoids a fixed menu of six nonzero integer polynomials.
def menu_values(x, y):
    return (x, y, x - y, x + y, x*x + y*y, x*x + x*y + y*y)

ordered = []
for i, j, k in permutations(range(3), 3):
    x, y = u[i] - u[j], u[j] - u[k]
    vals = menu_values(x, y)
    check(all(v != 0 for v in vals), "fixed exact polynomial menu avoidance")
    ordered.append((i, j, k, x, y))
check(len(ordered) == 6, "all six ordered rooted paths")

print({
    "status": "PASS",
    "two_levels": (t1, t2),
    "native_primes": (p1, p2),
    "switched_primes": tuple(q),
    "two_increments": (D1, D2),
    "root_count": len(set(anchor_roots + moving_roots)),
    "ordered_paths": ordered,
    "checks": len(assertions),
})
