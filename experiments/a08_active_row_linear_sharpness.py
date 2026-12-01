#!/usr/bin/env python3
"""Exact A08 certificate: locally generic active-row count is linear."""

P = 103
B = 47
PARAMS = [1, 3, 4, 5, 13, 17, 26, 35]

assert pow(B, 6, P) == 1
assert pow(B, 3, P) == P - 1

T0 = 2 * (B**6 - 1)
assert T0 == 21558430656
assert T0 % P == 0


def block(rho):
    r = P*P + rho
    return (
        r + B*B,
        r - B*B,
        B*r + 1,
        B*r - 1,
    )


def audit(BLOCK):
    x, y, z, w = BLOCK

    s1 = x**3 - y**3
    s2 = z**3 - w**3
    assert s1 - s2 == T0
    assert s1 % P == s2 % P
    g = s1 % P
    assert g

    h = x-y-z+w
    q = x*x-y*y-z*z+w*w
    R = (x-y)*(x-z)*(w-y)*(w-z)

    d1 = x-y
    d2 = z-w
    ss1 = x+y
    ss2 = z+w
    v1 = x*x-y*y
    v2 = z*z-w*w
    Delta = d1*v2-d2*v1

    pair_q1 = x*x+x*y+y*y
    pair_q2 = z*z+z*w+w*w
    Omega = d1*pair_q2-d2*pair_q1

    residues = [a % P for a in BLOCK]
    cubes = [pow(a, 3, P) for a in residues]
    assert len(set(residues)) == 4
    assert len(set(cubes)) == 4

    for value in (h, q, R, Delta, Omega):
        assert value % P

    mu = ((ss1-ss2) % P) * pow(h % P, -1, P) % P
    assert (1 + 3*mu*mu) % P

    return g, cubes, (
        h % P,
        q % P,
        R % P,
        Delta % P,
        mu,
        (1+3*mu*mu) % P,
        Omega % P,
    )


all_roots = set()
all_cubes = set()
rows = []
diagnostics = []

for rho in PARAMS:
    B4 = block(rho)
    g, cubes, diag = audit(B4)

    assert g not in rows
    assert all(c not in all_cubes for c in cubes)
    assert all(a not in all_roots for a in B4)

    rows.append(g)
    diagnostics.append(diag)
    all_cubes.update(cubes)
    all_roots.update(B4)

assert rows == [72, 14, 92, 1, 90, 44, 45, 56]
assert len(all_roots) == 32
assert len(all_cubes) == 32
assert max(all_roots) == 500269

assert diagnostics == [
    (90, 99, 58, 36, 15, 58, 1),
    (90, 91, 90, 5, 45, 102, 66),
    (90, 87, 15, 41, 60, 89, 7),
    (90, 83, 51, 77, 75, 87, 93),
    (90, 51, 9, 56, 92, 55, 27),
    (90, 35, 77, 97, 49, 97, 75),
    (90, 102, 80, 9, 81, 11, 65),
    (90, 66, 10, 24, 10, 95, 58),
]

# The exact gap pair is intentionally constant: this is the obstruction's
# boundary and why it does not contradict A01's cleaned (t,j,j') theorem.
for rho in PARAMS:
    x, y, z, w = block(rho)
    assert (x-y, z-w) == (2*B*B, 2)

print("PASS")
print("active rows:", rows)
print("n:", len(all_roots), "M:", max(all_roots), "t:", T0)
print("fixed gaps:", (2*B*B, 2))
