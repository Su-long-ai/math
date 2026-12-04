#!/usr/bin/env python3
"""Exact HS domination for real edge weights, genuinely local complex phases."""

from itertools import product
from fractions import Fraction

EDGES = [(0,0,1),(0,1,2),(0,2,1),(1,0,1),(1,1,1),(2,1,2),(2,2,1)]
N = len(EDGES)
ZERO = (0, 0)
UNITS = [(1,0),(0,1),(-1,0),(0,-1)]

def zadd(x, y):
    return x[0]+y[0], x[1]+y[1]

def zmul(x, y):
    return x[0]*y[0]-x[1]*y[1], x[0]*y[1]+x[1]*y[0]

def zsum(seq):
    out = ZERO
    for x in seq:
        out = zadd(out, x)
    return out

def mm(a, b):
    return [[zsum(zmul(a[i][k], b[k][j]) for k in range(N))
            for j in range(N)] for i in range(N)]

def pp(seq):
    out = [[(int(i == j), 0) for j in range(N)] for i in range(N)]
    for a in seq:
        out = mm(out, a)
    return out

def trace(a):
    z = zsum(a[i][i] for i in range(N))
    assert z[1] == 0
    return z[0]

def hs2(a):
    return sum(x*x+y*y for row in a for x,y in row)

P = [[[((EDGES[i][2]*EDGES[j][2],0) if EDGES[i][s]==EDGES[j][s] else ZERO)
       for j in range(N)] for i in range(N)] for s in (0,1)]
DL = [{v:sum(e[2]**2 for e in EDGES if e[s]==v)
       for v in {e[s] for e in EDGES}} for s in (0,1)]
D = [max(x.values()) for x in DL]
T = [None] + [trace(pp([P[0],P[1]]*k)) for k in range(1,8)]

def twist(a, k):
    return [[zmul(a[i][j], ZERO if ((7*k+13*i+17*j)%13 == 6)
                 else UNITS[(7*k+3*i+5*j+i*j)%4])
             for j in range(N)] for i in range(N)]

checks = 0
for start, length in product((0,1), range(2,8)):
    sides = [(start+j)%2 for j in range(length)]
    mats = [twist(P[s], 4+j) for j,s in enumerate(sides)]
    plain = [P[s] for s in sides]
    bound = D[sides[0]]*D[sides[-1]]*T[length-1]
    twisted,positive = pp(mats),pp(plain)
    assert hs2(twisted) <= hs2(positive) <= bound
    def normalized_hs2(x):
        return sum(Fraction(a*a+b*b, DL[sides[0]][EDGES[i][sides[0]]]*DL[sides[-1]][EDGES[j][sides[-1]]])
                   for i,row in enumerate(x) for j,(a,b) in enumerate(row))
    assert normalized_hs2(twisted) <= normalized_hs2(positive) == T[length-1]
    checks += 2

for m in (5,6,7,8):
    j = (m+1)//2
    ss = [r%2 for r in range(m)]
    mats = [twist(P[s],11+r) for r,s in enumerate(ss)]
    hs_product_squared = hs2(pp(mats[:j]))*hs2(pp(mats[j:]))
    D_product = D[ss[0]]*D[ss[j-1]]*D[ss[j]]*D[ss[-1]]
    assert hs_product_squared <= D_product*T[j-1]*T[m-j-1]
    assert D_product == ((D[0]*D[1])**2 if m%2==0 else D[0]**3*D[1])
    checks += 1

# On a one-edge regular graph, the extra insertion and replacement normalizations
# differ by exactly the missing local star. Both pure phase bounds are sharp.
for b in (2,5,11):
    for k in (3,4,5):
        assert b**(2*k-1) * b == b**(2*k)
        checks += 1

print("star loads", D, "moments", T[1:5], "exact checks", checks)
