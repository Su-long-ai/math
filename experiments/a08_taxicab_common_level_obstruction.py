#!/usr/bin/env python3
"""Exact regression for the A08 taxicab common-level obstruction."""

from fractions import Fraction
from itertools import combinations
from math import gcd

T = 24153319581254312065344
REPS = [
    (582162, 28906206),
    (3064173, 28894803),
    (8519281, 28657487),
    (16218068, 27093208),
    (17492496, 26590452),
    (18289922, 26224366),
]

B = 31
P = 1_000_000_007
A = P + B

assert P % 3 == 2
assert all(u**3 + v**3 == T for u, v in REPS)
BASE_ROOTS = [x for pair in REPS for x in pair]
assert len(set(BASE_ROOTS)) == 12

SUMS = [u + v for u, v in REPS]
SQUARE_SUMS = [u*u + v*v for u, v in REPS]
PRODUCTS = [u*v for u, v in REPS]
assert len(set(SUMS)) == 6
assert len(set(SQUARE_SUMS)) == 6
assert len(set(PRODUCTS)) == 6

CUBES31 = {pow(x, 3, 31) for x in range(31)}
assert T % 31 == 12
assert T % 31 not in CUBES31


def make_block(i, j):
    u, v = REPS[i]
    r, s = REPS[j]
    x = A*u
    y = B*r
    z = B*s
    w = A*v

    t = x**3 - y**3 - z**3 + w**3
    h = x - y - z + w
    q = x*x - y*y - z*z + w*w
    R = (x-y)*(x-z)*(w-y)*(w-z)
    gaps = (x-y, x-z, w-y, w-z)

    d1, s1 = x-y, x+y
    d2, s2 = z-w, z+w
    v1, v2 = x*x-y*y, z*z-w*w
    Delta = d1*v2 - d2*v1

    return {
        "ij": (i, j),
        "roots": (x, y, z, w),
        "plus": (x, w),
        "minus": (y, z),
        "t": t,
        "h": h,
        "q": q,
        "R": R,
        "gaps": gaps,
        "Delta": Delta,
        "secant_num": s1-s2,
    }


BLOCKS = [
    make_block(i, j)
    for i in range(6)
    for j in range(6)
    if i != j
]
assert len(BLOCKS) == 30

COMMON_T = (A**3 - B**3) * T
assert COMMON_T == 24153322334732848960516607232304284509608910892864
assert {C["t"] for C in BLOCKS} == {COMMON_T}

# Every block carries the same current local generic first-prime mark.
for C in BLOCKS:
    x, y, z, w = C["roots"]
    assert C["t"] % P == 0
    assert len({r % P for r in C["roots"]}) == 4

    # P == 2 mod 3, hence cubes are injective on F_P.
    assert len({pow(r % P, 3, P) for r in C["roots"]}) == 4

    r = (x**3 - y**3) % P
    assert r != 0
    assert (z**3 - w**3) % P == r

    assert C["h"] % P
    assert C["q"] % P
    assert C["R"] % P
    assert C["Delta"] % P
    assert (C["h"]**2 + 3*C["secant_num"]**2) % P

assert len({C["h"] for C in BLOCKS}) == 30
assert len({C["q"] for C in BLOCKS}) == 30
assert len({C["R"] for C in BLOCKS}) == 30

# Linear-factor ratio sets for the symbolic resultant R_ij(p).
RATIO_SETS = {}
for i in range(6):
    for j in range(6):
        if i == j:
            continue
        RATIO_SETS[(i, j)] = {
            Fraction(b, a)
            for a in REPS[i]
            for b in REPS[j]
        }
        assert len(RATIO_SETS[(i, j)]) == 4


def compatible(C, D):
    i, j = C["ij"]
    k, ell = D["ij"]
    return i != k and j != ell


def audit_public(C, D):
    plus = C["plus"] + D["minus"]
    minus = C["minus"] + D["plus"]

    assert len(set(plus + minus)) == 8
    assert sum(x**3 for x in plus) == sum(x**3 for x in minus)
    assert sum(plus) != sum(minus)

    for a, b in combinations(plus, 2):
        for c, d in combinations(minus, 2):
            assert a + b != c + d
            assert a*a + b*b != c*c + d*d

    # Use the full A-scaled representation from C plus one B-scaled root.
    triple = (C["plus"][0], C["plus"][1], D["minus"][0])
    assert sum(x**3 for x in triple) % 31 not in CUBES31


EDGES = []
for C, D in combinations(BLOCKS, 2):
    if not compatible(C, D):
        continue

    # Symbolic split-factor criterion: no common Q[p] factor.
    assert RATIO_SETS[C["ij"]].isdisjoint(RATIO_SETS[D["ij"]])

    audit_public(C, D)

    # Exact p = 1e9+7 certificate for all directed cross-gap tests.
    assert all(D["R"] % g != 0 for g in C["gaps"])
    assert all(C["R"] % g != 0 for g in D["gaps"])

    g = gcd(abs(C["R"]), abs(D["R"]))
    reduced = min(abs(C["R"]), abs(D["R"])) // g
    EDGES.append(
        (
            abs(C["R"] - D["R"]),
            reduced,
            g,
            C["ij"],
            D["ij"],
        )
    )

assert len(EDGES) == 315
assert min(x[0] for x in EDGES) == (
    7555909969210445473603794251384208524729871291727092570228411151
)
assert min(x[1] for x in EDGES) == (
    352839681677296070490283192638335521396094173372
)
assert max(x[2] for x in EDGES) == 22217156116062208

print("PASS")
print("blocks:", len(BLOCKS))
print("public compatible pairs:", len(EDGES))
print("common level:", COMMON_T)
print("min |R-R'|:", min(x[0] for x in EDGES))
print("min reduced resultant ratio:", min(x[1] for x in EDGES))
print("max resultant gcd:", max(x[2] for x in EDGES))
