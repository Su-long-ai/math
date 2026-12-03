#!/usr/bin/env python3
"""Exact F_47 regression for the A03-vs-opposite-first-phase typing no-go."""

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

def first_phase_product(q,d):
    g,(x,y),(xp,yp)=q
    h,(u,v),(up,vp)=d
    delta=(g-h)%p
    j0=(x-y)%p
    k0=(u-v)%p
    j1=(xp-yp)%p
    k1=(up-vp)%p

    lp=(j0*inv(k0)*(1-delta*inv(g)) - k0*inv(j0))%p

    dm=(h-g)%p
    lm=(k1*inv(j1)*(1-dm*inv(h)) - j1*inv(k1))%p
    return lp,lm,(lp*lm)%p

def a03_square(q,d):
    _,(x,y),(xp,yp)=q
    _,(u,v),(up,vp)=d

    A0=(phi(x)+phi(v))%p
    A1=(phi(up)+phi(yp))%p
    B0=(phi(y)+phi(u))%p
    B1=(phi(vp)+phi(xp))%p

    xi=(A1-A0)%p
    zeta=(B1-B0)%p
    return xi,zeta,(-xi*zeta)%p

pairs=((q1,d1),(q1,d2),(q2,d1),(q2,d2))
expected_lam=((10,30,18),(26,10,25),(10,26,25),(23,19,14))
expected_w=((33,34,6),(1,37,10),(14,35,27),(29,38,26))
expected_R=(16,38,18,22)

for idx,(q,d) in enumerate(pairs):
    roots = q[1]+q[2]+d[1]+d[2]
    assert len(set(roots)) == 8
    assert len({P(x) for x in roots}) == 8

    lam=first_phase_product(q,d)
    w=a03_square(q,d)
    assert lam == expected_lam[idx]
    assert w == expected_w[idx]
    assert lam[2] != 0 and w[2] != 0
    assert w[2]*inv(lam[2]) % p == expected_R[idx]

assert expected_R[0]*expected_R[3] % p == 23
assert expected_R[1]*expected_R[2] % p == 26
assert 23 != 26

print("clean_root_core_injective: PASS")
print("common_exact_level_940=20*p: PASS")
print("four_endpoint_disjoint_cells: PASS")
print("A03/first_phase_ratio_rank_one: FAIL as required")
print("typing_no_go: PASS")
