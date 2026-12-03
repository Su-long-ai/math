#!/usr/bin/env python3
"""Exact F_47 regression for C01 native-vs-two-quotient-phase gauge no-go."""

p = 47
kappa = 1

def inv(a):
    return pow(a % p, -1, p)

def P(x):
    return (x**3 + kappa*x) % p

def Pz(x):
    return x**3 + kappa*x

def phi(x):
    return (3*x*x) % p

A = [0,1,2,3,4,5,6,8,9,10,11,12,14,15,17,18,19,23,25,26,28,29,30,32,33,38,39,41,42,45,46]
assert len({P(x) for x in A}) == len(A)

q1 = (26, (0,4), (1,10))
q2 = (26, (1,10), (17,19))
d1 = (21, (18,12), (33,32))
d2 = (21, (30,28), (18,12))

def exact_level(r):
    _, (x,y), (xp,yp) = r
    return Pz(x)-Pz(y)-Pz(xp)+Pz(yp)

for r in (q1,q2,d1,d2):
    assert exact_level(r) == 940
assert 940 == 20*p

def quotient_phase(source_chord, target_chord):
    x,y = source_chord
    z,w = target_chord
    g = (P(x)-P(y)) % p
    h = (P(z)-P(w)) % p
    delta = (g-h) % p
    j = (x-y) % p
    d = (z-w) % p
    alpha = j*inv(d) % p
    lam = (alpha*(1-delta*inv(g)) - inv(alpha)) % p

    rho = (P(z)-P(x)) % p
    beta = (z-x)*inv((w-y) % p) % p
    mu = (beta*(1+delta*inv(rho)) - inv(beta)) % p

    assert lam and mu
    return lam*inv(mu) % p

def a03_square(q,d):
    _,(x,y),(xp,yp) = q
    _,(u,v),(up,vp) = d
    A0 = (phi(x)+phi(v)) % p
    A1 = (phi(up)+phi(yp)) % p
    B0 = (phi(y)+phi(u)) % p
    B1 = (phi(vp)+phi(xp)) % p
    xi = (A1-A0) % p
    zeta = (B1-B0) % p
    W = (-xi*zeta) % p
    assert W
    return W

qs=(q1,q2)
ds=(d1,d2)
W=[[0,0],[0,0]]
tp=[[0,0],[0,0]]
tm=[[0,0],[0,0]]
for i,q in enumerate(qs):
    for j,d in enumerate(ds):
        roots = q[1]+q[2]+d[1]+d[2]
        assert len(set(roots)) == 8
        assert len({P(x) for x in roots}) == 8

        W[i][j] = a03_square(q,d)
        tp[i][j] = quotient_phase(q[1], d[1])
        tm[i][j] = quotient_phase(d[2], q[2])

assert W == [[6,10],[27,26]]
assert tp == [[12,7],[32,5]]
assert tm == [[46,32],[5,3]]

def signed_power(x,e):
    return x if e == 1 else inv(x)

expected = {
    (1,1): ([[23,29],[41,8]], 29),
    (1,-1): ([[23,39],[38,25]], 33),
    (-1,1): ([[22,11],[13,12]], 27),
    (-1,-1): ([[22,31],[43,14]], 9),
}

for signs,(R_expected,det_expected) in expected.items():
    ep,em=signs
    R=[[0,0],[0,0]]
    for i in range(2):
        for j in range(2):
            theta = signed_power(tp[i][j],ep)*signed_power(tm[i][j],em) % p
            R[i][j] = W[i][j]*inv(theta) % p
    det = (R[0][0]*R[1][1]-R[0][1]*R[1][0]) % p
    assert R == R_expected
    assert det == det_expected
    assert det != 0

print("clean_root_core_injective: PASS")
print("common_exact_level_940=20*p: PASS")
print("four_endpoint_disjoint_cells: PASS")
print("actual_quotient_phases_nonzero: PASS")
print("all_four_signed_two-quotient_gauge_tests: FAIL as required")
print("typing_no_go: PASS")
