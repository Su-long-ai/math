#!/usr/bin/env python3
"""C01: finite verification of E <= Theta*C_syn and equality model."""
from itertools import product

# finite cyclic group Z/q as a stand-in for the physical relative-label group
q=7
measures=[
    [3,0,0,0,0,0,0],
    [2,0,0,0,0,0,0],
    [1,0,0,0,0,0,0],
]

def corr(mu):
    out=[0]*q
    for h in range(q):
        s=0
        for g in range(q):
            s+=mu[g]*mu[(g-h)%q]
        out[h]=s
    return out

P=[sum(mu) for mu in measures]
theta=sum(x*x for x in P)
csyn=sum(sum(v*v for v in mu) for mu in measures)
rhos=[corr(mu) for mu in measures]
M=[sum(r[h] for r in rhos) for h in range(q)]
E=sum(x*x for x in M)

assert E <= theta*csyn
# delta model is sharp
assert E == theta*csyn
print("boundary_synthesis_inequality=PASS")
print("sharp_delta_model=PASS")
