#!/usr/bin/env python3
"""Independent exact-record compatibility checks for Issue #20 (B10).

Standard-library only.  This is a finite regression for the sign convention,
common (p,t,T), lifted-root shift, and physical-cycle selector.  It does not
prove the asymptotic scalar-eighth target.
"""
from math import gcd
from collections import defaultdict


def score(X):
    x, y, z, w = X
    return x**3 - y**3 - z**3 + w**3


# ---------------------------------------------------------------------------
# 1. A08 critical-height affine family, using A05's exact pair-sum variables.
# ---------------------------------------------------------------------------
P1 = 10007
V = (289, 78, 2809, 2808)
A0 = (5661696, 10893168, 54336, 2808)
C0 = -1111111014653925143040


def affine_record(r):
    X = tuple(P1 * A0[i] + r * V[i] for i in range(4))
    x, y, z, w = X
    t = score(X)
    assert t == P1**3 * C0

    # Correct factorization of x^3 + w^3 - y^3 - z^3.
    s, rr = x + w, y + z
    aa = x*x - x*w + w*w
    bb = y*y - y*z + z*z
    assert s * aa - rr * bb == t

    g0, h0 = gcd(s, rr), gcd(aa, bb)
    rho = [pow(u, 3, P1) for u in X]
    carry0 = rho[0] + rho[3] - rho[1] - rho[2]
    assert carry0 % P1 == 0
    eta = carry0 // P1
    L = [(u**3 - residue) // P1 for u, residue in zip(X, rho)]
    K = t // P1
    shift = (carry0, L[0] + L[3] - L[1] - L[2])
    assert shift == (P1 * eta, K - eta)
    assert eta in (-1, 0, 1)

    j, jp = x - y, z - w
    q, qp = x*x + x*y + y*y, z*z + z*w + w*w
    omega = j * qp - jp * q
    row = (x**3 - y**3) % P1
    N = 4*t - s**3 + rr**3
    return {
        "r": r, "X": X, "t": t, "s": s, "rr": rr, "a": aa, "b": bb,
        "g0": g0, "h0": h0, "eta": eta, "K": K,
        "shift": shift, "T": t // (g0*h0), "row": row,
        "omega": omega, "N": N,
    }


affine = [affine_record(r) for r in range(1, 101)]
correct = [
    d for d in affine
    if (d["g0"], d["h0"], d["eta"]) == (1, 37, 0)
]
expected_r = [5, 13, 17, 19, 23, 29, 37, 43, 47, 55, 59, 65, 85, 89, 97]
assert [d["r"] for d in correct] == expected_r
assert len(correct) == 15

T1 = correct[0]["T"]
assert T1 == -30093134635108135273963259266560
assert all(d["T"] == T1 for d in correct)
assert T1 % P1 == 0
assert all(d["N"] != 0 for d in correct)
assert all(
    all(value % P1 for value in (d["s"], d["rr"], d["a"] // 37, d["b"] // 37))
    for d in correct
)
assert all(d["shift"] == (0, correct[0]["K"]) for d in correct)

roots1 = [root for d in correct for root in d["X"]]
assert len(roots1) == len(set(roots1)) == 60
assert len({pow(root, 3, P1) for root in roots1}) == 60
assert len({d["row"] for d in correct}) == 15
assert len({d["omega"] for d in correct}) == 15

# The 15 selected graph edges (x,y) are pairwise vertex-disjoint: a matching.
graph_endpoints = [endpoint for d in correct for endpoint in d["X"][:2]]
assert len(graph_endpoints) == len(set(graph_endpoints)) == 30

# ---------------------------------------------------------------------------
# 2. The conic's second root is a universal Vieta reflection.
# ---------------------------------------------------------------------------
for d in correct:
    x, y, z, w = d["X"]
    reflected = (-y, -x, z, w)
    assert score(reflected) == d["t"]
    assert reflected[0] - reflected[1] == x - y
    q = x*x + x*y + y*y
    q_reflected = reflected[0]**2 + reflected[0]*reflected[1] + reflected[1]**2
    assert q_reflected == q
    assert reflected[0] < 1 and reflected[1] < 1  # outside the positive root set

# ---------------------------------------------------------------------------
# 3. Reproduce and diagnose the plus-sign regression in the integrator bridge.
# ---------------------------------------------------------------------------
wrong_plus = []
for r in range(1, 101):
    X = tuple(P1 * A0[i] + r * V[i] for i in range(4))
    x, y, z, w = X
    s, rr = x + w, y + z
    ap = x*x + x*w + w*w
    bp = y*y + y*z + z*z
    rho = [pow(u, 3, P1) for u in X]
    eta = (rho[0] + rho[3] - rho[1] - rho[2]) // P1
    if (gcd(s, rr), gcd(ap, bp), eta) == (1, 1, 0):
        wrong_plus.append(r)
assert wrong_plus == [
    7, 13, 17, 19, 23, 29, 35, 37, 43, 47, 49, 55, 59, 65, 85, 89, 97
]
wrong_roots = []
for r in wrong_plus:
    wrong_roots.extend(tuple(P1 * A0[i] + r * V[i] for i in range(4)))
assert len(wrong_roots) == len(set(wrong_roots)) == 4 * len(wrong_plus)

X10 = tuple(P1 * A0[i] + 10 * V[i] for i in range(4))
x, y, z, w = X10
t10 = score(X10)
ap10, bp10 = x*x + x*w + w*w, y*y + y*z + z*z
hplus10 = gcd(ap10, bp10)
assert hplus10 == 268 and t10 % hplus10 == 96
assert (x + w) * ap10 - (y + z) * bp10 != t10

# ---------------------------------------------------------------------------
# 4. A08 six-way taxicab amplifier: raw graph cycles are not fully rainbow.
# ---------------------------------------------------------------------------
S = [
    (582162, 28906206),
    (3064173, 28894803),
    (8519281, 28657487),
    (16218068, 27093208),
    (17492496, 26590452),
    (18289922, 26224366),
]
Ttax = 24153319581254312065344
P2 = 1000000007
A, B = P2 + 31, 31
assert P2 % 3 == 2
assert all(u**3 + v**3 == Ttax for u, v in S)

tax = []
for i, (ui, vi) in enumerate(S):
    for j, (uj, vj) in enumerate(S):
        if i == j:
            continue
        x, y, z, w = A*ui, B*uj, B*vj, A*vi
        t = score((x, y, z, w))
        assert t == (A**3 - B**3) * Ttax
        s, rr = x + w, y + z
        aa, bb = x*x - x*w + w*w, y*y - y*z + z*z
        assert s*aa - rr*bb == t
        rho = [pow(u, 3, P2) for u in (x, y, z, w)]
        carry0 = rho[0] + rho[3] - rho[1] - rho[2]
        assert carry0 % P2 == 0
        eta = carry0 // P2
        g0, h0 = gcd(s, rr), gcd(aa, bb)
        row = (x**3 - y**3) % P2
        N = 4*t - s**3 + rr**3
        assert N != 0 and row != 0
        assert all(value % P2 for value in (s, rr, aa, bb))
        tax.append({
            "i": i, "j": j, "x": x, "y": y, "z": z, "w": w,
            "t": t, "g0": g0, "h0": h0, "eta": eta,
            "row": row, "T": t // (g0*h0),
        })

assert len(tax) == 30
assert len({d["t"] for d in tax}) == 1
assert len({d["row"] for d in tax}) == 30
tax_groups = defaultdict(list)
for d in tax:
    tax_groups[(d["T"], d["eta"])].append((d["i"], d["j"]))
assert max(map(len, tax_groups.values())) == 2
common_tax = [(key, value) for key, value in tax_groups.items() if len(value) == 2]
assert common_tax == [
    ((931000106134004033092023350411, 0), [(1, 2), (2, 1)])
]
assert common_tax[0][0][0] % P2 == 0

# There are 24 physical roots (12 A-scaled and 12 B-scaled).
physical_roots = set()
for u, v in S:
    physical_roots.update((A*u, A*v, B*u, B*v))
assert len(physical_roots) == 24

# The raw graph is K_{6,6} minus its diagonal and contains this C4.
cycle = [(0, 1), (2, 1), (2, 3), (0, 3)]
lookup = {(d["i"], d["j"]): d for d in tax}
assert all(edge in lookup for edge in cycle)
companions = [(lookup[e]["z"], lookup[e]["w"]) for e in cycle]
assert companions[0][0] == companions[1][0]  # B*v_1 repeats
assert companions[1][1] == companions[2][1]  # A*v_2 repeats
assert companions[2][0] == companions[3][0]  # B*v_3 repeats
assert companions[3][1] == companions[0][1]  # A*v_0 repeats

# The only common (T,eta) pair is itself a disjoint matching, not a cycle.
pair = [lookup[(1, 2)], lookup[(2, 1)]]
assert set((pair[0]["x"], pair[0]["y"], pair[0]["z"], pair[0]["w"])).isdisjoint(
    set((pair[1]["x"], pair[1]["y"], pair[1]["z"], pair[1]["w"]))
)

print("PASS")
print("A08 critical affine: 15 root-disjoint records; (g0,h0,eta)=(1,37,0)")
print("common T:", T1)
print("common lifted shift:", correct[0]["shift"])
print("distinct row colors / integer Omega:", 15, 15)
print("plus-sign false group:", len(wrong_plus), "records; at r=10, gcd=268 but 268 does not divide t")
print("A08 taxicab amplifier: 30 common-level records; max common (T,eta) fibre=2")
print("raw C4 companion labels repeat:", companions)
