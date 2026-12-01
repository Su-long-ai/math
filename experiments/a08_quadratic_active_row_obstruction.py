#!/usr/bin/env python3
"""Exact A08 certificate for the nonlinear quadratic active-row family."""

P = 103
B = 47
PARAMS = [8, 17, 37, 49, 79, 83, 87]

assert pow(B, 6, P) == 1
assert pow(B, 3, P) == P-1
assert (B*B-B+1) % P == 0

T0 = B**3 + 1
assert T0 == 103824
assert T0 % P == 0


def block(rho):
    r = P + rho
    x = 2*(B+1)*r*r + 4*r + 1
    w = 2*(B+1)*r*r + 4*r - B + 2
    y = 2*(B+1)*r*r - (B-3)*r - B
    z = 2*(B+1)*r*r + (B+5)*r - B + 2
    return r, (x,y,z,w)


def audit(rho):
    r, C = block(rho)
    x,y,z,w = C

    s1 = x**3-y**3
    s2 = z**3-w**3
    assert s1-s2 == T0
    assert s1 % P == s2 % P
    g = s1 % P
    assert g

    j = x-y
    jp = z-w
    assert j == (B+1)*(r+1)
    assert jp == (B+1)*r
    assert j-jp == B+1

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

    residues = [a % P for a in C]
    cubes = [pow(a,3,P) for a in residues]
    assert len(set(residues)) == 4
    assert len(set(cubes)) == 4

    for value in (h,q,R,Delta,Omega):
        assert value % P

    mu = ((ss1-ss2) % P) * pow(h % P, -1, P) % P
    exc = (1+3*mu*mu) % P
    assert exc

    return dict(
        r=r, roots=C, g=g, cubes=cubes,
        gaps=(j,jp),
        diag=(h%P,q%P,R%P,Delta%P,mu,exc,Omega%P),
    )


records = [audit(rho) for rho in PARAMS]

rows = [D["g"] for D in records]
assert rows == [89,4,55,20,66,95,7]
assert len(set(rows)) == len(rows)

gaps = [D["gaps"] for D in records]
assert gaps == [
    (5376,5328),
    (5808,5760),
    (6768,6720),
    (7344,7296),
    (8784,8736),
    (8976,8928),
    (9168,9120),
]
assert len(set(gaps)) == len(gaps)
assert {j-jp for j,jp in gaps} == {48}

all_roots = [a for D in records for a in D["roots"]]
all_cubes = [a for D in records for a in D["cubes"]]
assert len(all_roots) == len(set(all_roots)) == 28
assert len(all_cubes) == len(set(all_cubes)) == 28
assert max(all_roots) == 3475435

assert [D["diag"] for D in records] == [
    (48,72,43,71,45,102,11),
    (48,51,41,42,27,25,22),
    (48,69,66,32,90,96,100),
    (48,53,93,9,66,91,13),
    (48,86,81,68,6,6,47),
    (48,44,55,66,101,13,16),
    (48,65,35,100,93,95,33),
]

print("PASS")
print("active rows:", rows)
print("gap pairs:", gaps)
print("fixed h_-:", 48)
print("n:", len(all_roots), "M:", max(all_roots), "t:", T0)
