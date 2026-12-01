#!/usr/bin/env python3
"""Exact monochromatic first-prime rectangle certificate."""

P = 101

U0 = (101, 1)
U1 = (2, 93)
V0 = (3, 18)
V1 = (4, 51)

assert len(set(U0 + U1 + V0 + V1)) == 8


def pair_score(U):
    x, w = U
    return (x**3 + w**3) % P


assert pair_score(U0) == pair_score(U1) == pair_score(V0) == pair_score(V1) == 1


def edge(U, V):
    x, w = U
    y, z = V
    return (x, y, z, w)


def data(B):
    x, y, z, w = B
    h = x-y-z+w
    q = x*x-y*y-z*z+w*w
    t = x**3-y**3-z**3+w**3
    R = (x-y)*(x-z)*(w-y)*(w-z)

    d1, d2 = x-y, z-w
    s1, s2 = x+y, z+w
    v1, v2 = x*x-y*y, z*z-w*w
    Delta = d1*v2-d2*v1

    r1 = (x**3-y**3) % P
    r2 = (z**3-w**3) % P
    assert r1 == r2
    assert r1 != 0

    roots = [x % P, y % P, z % P, w % P]
    assert len(set(roots)) == 4
    assert len({pow(a, 3, P) for a in roots}) == 4

    assert t % P == 0
    assert h % P
    assert q % P
    assert R % P
    assert Delta % P

    mu = ((s1-s2) % P) * pow(h % P, -1, P) % P
    exceptional = (1 + 3*mu*mu) % P
    assert exceptional

    return dict(
        h=h, q=q, t=t, R=R, Delta=Delta,
        r=r1, mu=mu, exceptional=exceptional,
    )


E = {
    (0,0): data(edge(U0,V0)),
    (0,1): data(edge(U0,V1)),
    (1,0): data(edge(U1,V0)),
    (1,1): data(edge(U1,V1)),
}

assert [
    (E[i,j]["h"] % P, E[i,j]["q"] % P, E[i,j]["R"] % P,
     E[i,j]["Delta"] % P, E[i,j]["mu"], E[i,j]["exceptional"])
    for i,j in ((0,0),(0,1),(1,0),(1,1))
] == [
    (81,72,18,93,21,11),
    (47,10,98,96,57,52),
    (74,38,31,72,75,9),
    (40,77,98,78,42,41),
]

rmat = [[E[i,j]["r"] for j in (0,1)] for i in (0,1)]
assert rmat == [[74,37],[82,45]]
assert (rmat[0][0]-rmat[0][1]-rmat[1][0]+rmat[1][1]) % P == 0
assert len(set(sum(rmat, []))) == 4

for key in ("t","h","q"):
    assert E[0,0][key]-E[0,1][key]-E[1,0][key]+E[1,1][key] == 0

mixed_R = E[0,0]["R"]-E[0,1]["R"]-E[1,0]["R"]+E[1,1]["R"]
assert mixed_R == -192620
assert mixed_R != 0


def sympair(U):
    a,b = U
    return a+b, a*b


s0,p0 = sympair(U0)
s1,p1 = sympair(U1)
r0,v0 = sympair(V0)
r1,v1 = sympair(V1)
S,PP = s0+s1,p0+p1
T,VV = r0+r1,v0+v1
intrinsic_D = (2*T-S)*(2*S-T)-4*(PP+VV)
assert intrinsic_D == -16490
assert intrinsic_D != 0

shift0 = (
    E[0,0]["t"]-E[1,0]["t"],
    E[0,0]["h"]-E[1,0]["h"],
    E[0,0]["q"]-E[1,0]["q"],
)
shift1 = (
    E[0,1]["t"]-E[1,1]["t"],
    E[0,1]["h"]-E[1,1]["h"],
    E[0,1]["q"]-E[1,1]["q"],
)
assert shift0 == shift1 == (225937, 7, 1549)
assert shift0[0] % P == 0
assert (3*shift0[2]) % P == 1

rd0 = E[0,0]["R"]-E[1,0]["R"]
rd1 = E[0,1]["R"]-E[1,1]["R"]
assert (rd0,rd1) == (168556,361176)
assert rd0 != rd1

print("PASS: fully monochromatic generic nondegenerate rectangle")
print("r matrix:", rmat)
print("intrinsic determinant:", intrinsic_D)
print("mixed resultant:", mixed_R)
print("outer shift:", shift0)
print("resultant differences:", rd0, rd1)
