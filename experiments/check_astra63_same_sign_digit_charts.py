#!/usr/bin/env python3
"""Exact digit chart and finite phase checks; not an asymptotic near-sixth test."""
from collections import Counter, defaultdict
from itertools import product, permutations
import cmath
import math

p = 13
P = (1, 12, 2, 24)
Q = (9, 10, 18, 20)
assert len(set(P + Q)) == 8 and sum(x**3 for x in P) == sum(x**3 for x in Q)
X = tuple(range(1,34)) + (1+p*p, 9+p*p, 1+2*p*p)
f = lambda x: x**3
df = lambda x: 3*x*x
u0, a0, b0 = 3, 2, 7
G = {}
for A, a in ((P,a0),(Q,b0)):
    for x in A:
        r,s = x%p, x//p%p
        assert r not in G
        G[r] = (a-s-u0*r)%p
digit = {x:(x%p,x//p%p) for x in X}
def projection(x,u):
    r,s = digit[x]
    return r if u is None else (s+G.get(r,0)+u*r)%p

dirs = list(range(p)) + [None]
for a,b in permutations(X,2):
    assert sum(projection(a,u)==projection(b,u) for u in dirs) == (p+1 if digit[a]==digit[b] else 1)
print("exact digit pair checks",len(X)*(len(X)-1))

for theta in (0.0, 0.023, 0.0962):
    z = {x:cmath.exp(2j*math.pi*theta*f(x)) for x in X}
    F = sum(z.values())
    ept = defaultdict(complex)
    for x in X:
        ept[digit[x]] += z[x]
    upt = sum(abs(v)**2 for v in ept.values())
    lhs = 0
    for u in dirs:
        cls = defaultdict(complex)
        for x in X:
            cls[projection(x,u)] += z[x]
        lhs += p*sum(abs(v)**2 for v in cls.values())
    rhs = p*abs(F)**2+p*p*upt
    assert abs(lhs-rhs)<1e-9*(1+abs(rhs))

C = sum(f(x) for x in P)
assert {projection(x,u0) for x in P} == {a0}
assert {projection(x,u0) for x in Q} == {b0}
assert (digit[P[0]][1]+G[P[0]%p]-digit[P[1]][1]-G[P[1]%p])*pow((P[1]-P[0])%p,-1,p)%p==u0
R=[x%p for x in Q]
base=sum(f(r) for r in R)
assert (C-base)%p==0
den=sum(df(r) for r in R)%p
assert den
b=((C-base)//p+sum(df(r)*(G.get(r,0)+u0*r) for r in R))*pow(den,-1,p)%p
assert b==b0
assert tuple((r+p*(b-G.get(r,0)-u0*r))%(p*p) for r in R) == tuple(x%(p*p) for x in Q)

for u in range(p):
    cells=defaultdict(list)
    for x in X:
        cells[projection(x,u)].append(x)
    threshold=2*len(X)/p
    score=defaultdict(Counter)
    for cells_x in cells.values():
        if len(cells_x)>threshold:
            continue
        for xs in permutations(cells_x, 4):
            if len({digit[x] for x in xs})==4:
                score[sum(f(x) for x in xs)][f(xs[2])+f(xs[3])]+=1
    if u==u0:
        assert score[sum(f(x) for x in P)][f(P[2])+f(P[3])]>=1
        assert score[sum(f(x) for x in Q)][f(Q[2])+f(Q[3])]>=1
print("genuine sheared proper 8-root collision and decoded digit intercept", C,b)
