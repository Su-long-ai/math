#!/usr/bin/env python3
"""Exact certificate for a four-color shared-root first-prime rectangle."""


def edge_data(B):
    x, y, z, w = B
    h = x-y-z+w
    q = x*x-y*y-z*z+w*w
    t = x**3-y**3-z**3+w**3
    R = (x-y)*(x-z)*(w-y)*(w-z)
    d1, d2 = x-y, z-w
    s1, s2 = x+y, z+w
    v1, v2 = x*x-y*y, z*z-w*w
    Delta = d1*v2-d2*v1
    return dict(h=h, q=q, t=t, R=R, Delta=Delta, ds=s1-s2)


def audit_mark(p, B, expected):
    D = edge_data(B)
    residues = tuple(a % p for a in B)
    assert residues == expected
    assert len(set(residues)) == 4

    cubes = [pow(a, 3, p) for a in residues]
    assert len(set(cubes)) == 4
    assert (cubes[0]-cubes[1]) % p == 1
    assert (cubes[2]-cubes[3]) % p == 1
    assert D["t"] % p == 0

    for key in ("h", "q", "R", "Delta"):
        assert D[key] % p

    mu = (D["ds"] % p) * pow(D["h"] % p, -1, p) % p
    assert (1 + 3*mu*mu) % p
    return (
        D["h"] % p,
        D["q"] % p,
        D["R"] % p,
        D["Delta"] % p,
        mu,
    )


U0 = (1, 2)
U1 = (14804, 29608)
V0 = (11413, 9677)
V1 = (14017, 13251)

roots = U0 + U1 + V0 + V1
assert len(roots) == len(set(roots))

def edge(U, V):
    x, w = U
    y, z = V
    return (x, y, z, w)

edges = {
    (0, 0): (101, edge(U0, V0), (1, 0, 82, 2), (22, 48, 32, 75, 10)),
    (0, 1): (107, edge(U0, V1), (1, 0, 90, 2), (20, 37, 42, 90, 65)),
    (1, 0): (113, edge(U1, V0), (1, 0, 72, 2), (44, 19, 109, 25, 42)),
    (1, 1): (131, edge(U1, V1), (1, 0, 20, 2), (114, 129, 29, 116, 86)),
}

D = {}
for ij, (p, B, residues, expected_invariants) in edges.items():
    assert audit_mark(p, B, residues) == expected_invariants
    D[ij] = edge_data(B)

for key in ("t", "h", "q"):
    assert D[0,0][key] - D[0,1][key] - D[1,0][key] + D[1,1][key] == 0

mixed_R = D[0,0]["R"] - D[0,1]["R"] - D[1,0]["R"] + D[1,1]["R"]
assert mixed_R == -28286203823978208
assert mixed_R != 0

def sympair(P):
    a, b = P
    return a+b, a*b

s0, p0 = sympair(U0)
s1, p1 = sympair(U1)
r0, v0 = sympair(V0)
r1, v1 = sympair(V1)
S, PP = s0+s1, p0+p1
T, VV = r0+r1, v0+v1
intrinsic_det = (2*T-S)*(2*S-T) - 4*(PP+VV)
assert intrinsic_det == -821272736
assert intrinsic_det != 0

shift0 = (
    D[0,0]["t"]-D[1,0]["t"],
    D[0,0]["h"]-D[1,0]["h"],
    D[0,0]["q"]-D[1,0]["q"],
)
shift1 = (
    D[0,1]["t"]-D[1,1]["t"],
    D[0,1]["h"]-D[1,1]["h"],
    D[0,1]["q"]-D[1,1]["q"],
)
assert shift0 == shift1
assert shift0 == (-29199790714167, -44409, -1095792075)
assert 3*shift0[2] == -3287376225

rd0 = D[0,0]["R"] - D[1,0]["R"]
rd1 = D[0,1]["R"] - D[1,1]["R"]
assert rd0 == 5885989004588535
assert rd1 == 34172192828566743
assert rd0 != rd1

print("PASS: four-color generic shared-root rectangle")
print("mixed resultant:", mixed_R)
print("intrinsic determinant:", intrinsic_det)
print("outer shift:", shift0)
print("common-neighbor resultant differences:", rd0, rd1)
