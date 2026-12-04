"""Regression for parallel full-label chains -> common-level record bundles."""

def P(x):
    return x**3 + 2*x

chain1 = [(29,20), (23,13), (19,10), (7,14)]
chain2 = [(9,15), (6,21), (24,30), (8,28)]

def tag(e):
    u,v=e
    return (u-v, u*u-v*v, P(u)-P(v))

T1=list(map(tag,chain1))
T2=list(map(tag,chain2))

D1=[T1[i+1][2]-T1[i][2] for i in range(3)]
D2=[T2[i+1][2]-T2[i][2] for i in range(3)]
assert D1 == D2 == [-6417, -4113, -8292]

roots=[x for e in chain1+chain2 for x in e]
assert len(roots)==len(set(roots))==16

delta=T2[0][2]-T1[0][2]
assert delta == -19065
for a,b in zip(T1,T2):
    assert b[2]-a[2] == delta

Omega=[tuple(T2[i][k]-T1[i][k] for k in range(3)) for i in range(4)]
for i in range(3):
    lhs=tuple(Omega[i+1][k]-Omega[i][k] for k in range(3))
    L1=tuple(T1[i+1][k]-T1[i][k] for k in range(3))
    L2=tuple(T2[i+1][k]-T2[i][k] for k in range(3))
    rhs=tuple(L2[k]-L1[k] for k in range(3))
    assert lhs == rhs

print("verified 16-root parallel-chain bundle at common exact level", delta)
