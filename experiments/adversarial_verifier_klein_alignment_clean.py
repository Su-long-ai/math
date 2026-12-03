#!/usr/bin/env python3
"""Clean physical pure-cube Klein-mode alignment not caused by tangent-label collision."""
from fractions import Fraction

p=127
roots_by_matching=[
    [39,32,27,26],   # (01)|(23)
    [29,1,2,4],      # (02)|(13)
    [30,3,13,8],     # (03)|(12)
]

assert len({r%p for col in roots_by_matching for r in col})==12
assert all(r%p for col in roots_by_matching for r in col)

chi={
    1:[1,1,-1,-1],
    2:[1,-1,1,-1],
    3:[1,-1,-1,1],
}
uv={1:(1,2),2:(0,2),3:(0,1)}

def inv(a): return pow(a%p,-1,p)
def hat(col,m,pow_):
    return sum(chi[m][i]*pow(inv(roots_by_matching[col][i]),pow_,p)
               for i in range(4))%p

deltas=[]
for m in (1,2,3):
    u,v=uv[m]
    Vu=(hat(u,m,2),hat(u,m,1))
    Vv=(hat(v,m,2),hat(v,m,1))
    deltas.append((Vu[0]*Vv[1]-Vu[1]*Vv[0])%p)

assert deltas==[12,0,5]

matchings=[[(0,1),(2,3)],[(0,2),(1,3)],[(0,3),(1,2)]]
edge_labels=[]
for j,mat in enumerate(matchings):
    for a,b in mat:
        edge_labels.append((inv(roots_by_matching[j][a])+
                            inv(roots_by_matching[j][b]))%p)

assert len(set(edge_labels))==6
assert all(edge_labels)

print({
    "p":p,
    "klein_alignment_minors":deltas,
    "pure_cube_edge_labels":edge_labels,
    "all_six_edge_labels_distinct_nonzero":True,
    "all_twelve_incidence_roots_distinct_nonzero":True,
})
