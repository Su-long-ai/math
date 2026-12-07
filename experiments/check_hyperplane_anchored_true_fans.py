#!/usr/bin/env python3
"""Exact weighted shared-plane fan; illustrative true rows, no excess claim."""
from itertools import combinations, permutations

def f(z): return z**3+z
T=(1,2,4)
K=sum(map(f,T))
other=sum(T)
points=list(permutations(T))
# For each genuine head x, old C differs; a genuine affine hyperplane
# can contain exactly the same chosen anchored plane in that fibre.
head_rosters=[]
for x in range(5,14):
    C=f(x)+K
    coeff=x-2
    t=coeff*x+other
    weights={P:(1 if (P[0]+x)%3 else 0.5) for P in points}
    for P in weights:
        assert len(set((x,)+P))==4
        assert sum(map(f,(x,)+P))==C
        assert coeff*x+sum(P)==t
    head_rosters.append(weights)

def noncollinear(P,Q,R):
    A=[Q[i]-P[i] for i in range(3)]
    B=[R[i]-P[i] for i in range(3)]
    return any(A[i]*B[j]!=A[j]*B[i] for i,j in combinations(range(3),2))

triples=[(P,Q,R) for P,Q,R in combinations(points,3) if noncollinear(P,Q,R)]
heavy=[]
for trip in triples:
    z=sum(w[trip[0]]*w[trip[1]]*w[trip[2]] for w in head_rosters)
    if z>2:
        heavy.append(trip)
assert heavy
cold=[]
for w in head_rosters:
    cold.append({P:w[P] if not any(P in trip and all(w[Q] for Q in trip) for trip in heavy)
                 else 0 for P in points})
assert all(sum(w[P]*w[Q]*w[R] for w in cold)<=2 for P,Q,R in triples)
assert sum(sum(w.values()) for w in cold)<sum(sum(w.values()) for w in head_rosters)
print(f"PASS: {len(head_rosters)} true C shifts, {len(heavy)} weighted repeated-plane triples")
