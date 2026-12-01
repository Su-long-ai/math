"""Exact finite regression for the A01 two-resultant fibre classification."""
from collections import Counter
from itertools import permutations

A=tuple(range(1,9))
pairs=[(u,v) for u in A for v in A if u!=v]

def inv(U):
    u,v=U
    return u+v, u*v, u*u+v*v

def resultant(U,V):
    u,v=U
    y,z=V
    return (u-y)*(u-z)*(v-y)*(v-z)

def collinear(P):
    (x0,y0),(x1,y1),(x2,y2)=P
    return (x1-x0)*(y2-y0)==(x2-x0)*(y1-y0)

checked=0
max_fibre=0

# Deterministic finite sample of ordered outer triples.
for U0,U1,U2 in list(permutations(pairs,3))[:25000]:
    if len({tuple(sorted(U0)),tuple(sorted(U1)),tuple(sorted(U2))})<3:
        continue

    data=[inv(U) for U in (U0,U1,U2)]
    sp=[(s,p) for s,p,q in data]
    sQ=[(s,q) for s,p,q in data]

    if collinear(sp) or collinear(sQ):
        continue

    hist=Counter()
    for V in pairs:
        d1=resultant(U0,V)-resultant(U1,V)
        d2=resultant(U0,V)-resultant(U2,V)
        hist[(d1,d2)] += 1

    local=max(hist.values())
    assert local <= 6
    max_fibre=max(max_fibre,local)
    checked += 1

assert checked > 10000
print(f"PASS: {checked} generic outer triples; max ordered inner fibre = {max_fibre}")
