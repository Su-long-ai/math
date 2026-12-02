#!/usr/bin/env python3
"""Independent correction check for B10's fixed-(alpha,L) alternative roots."""
p = 51343
n = 300
A = {n*i for i in range(1, n+1)}
A_mod = {x % p for x in A}
records = [
    (8, 1, 69, 171), (8, 100, 251, 278),
    (158, 100, 155, 176), (158, 123, 34, 138),
    (123, 181, 9, 206), (181, 7, 292, 287),
    (21, 7, 121, 186), (21, 1, 63, 170),
]
path = [1, 8, 100, 158, 123, 181, 7, 21, 1]
def inv(x): return pow(x % p, -1, p)
def score(rec):
    x,y,z,w = rec
    return x**3-y**3-z**3+w**3
pair_hits_by_shape = []
for i in range(8):
    px,py = path[i],path[i+1]
    stored = next(r for r in records if set(r[:2]) == {px,py})
    if stored[:2] == (px,py):
        oriented,sign = stored,1
    else:
        sx,sy,sz,sw = stored
        oriented,sign = (sy,sx,sw,sz),-1
    x,y,z,w = (n*v for v in oriented)
    assert score((x,y,z,w)) == sign*n**3*4_672_213
    r = (y-x) % p
    alpha = (w-z)*inv(r) % p
    L = (z-x)*inv(r) % p
    A1 = (2*alpha*L+alpha*alpha-1) % p
    A2 = (3*alpha*L*L+3*alpha*alpha*L+alpha**3-1) % p
    assert A2
    W = 3*x % p
    Delta = 3*(y-x) % p
    Delta_alt = (-3*A1*W*inv(A2)-Delta) % p
    assert Delta_alt != Delta
    r_alt = Delta_alt*inv(3) % p
    alt_roots = ((x+r_alt)%p,(x+L*r_alt)%p,(x+(L+alpha)*r_alt)%p)
    coeffs = tuple(root*inv(x)%p for root in alt_roots)
    pair_hits,full_hits = [],[]
    for index in range(1,n+1):
        anchor = n*index % p
        membership = tuple((c*anchor)%p in A_mod for c in coeffs)
        if sum(membership)>=2: pair_hits.append((index,membership))
        if all(membership): full_hits.append(index)
    assert not full_hits
    pair_hits_by_shape.append((px,py,pair_hits))
assert pair_hits_by_shape[0] == (1,8,[(223,(False,True,True))])
assert all(not row[2] for row in pair_hits_by_shape[1:])
anchor = n*223
assert anchor % p == 15557
residues = (49026,21557,17957)
assert tuple(r in A_mod for r in residues) == (False,True,True)
lift_map = {x%p:x for x in A}
assert tuple(lift_map.get(r) for r in residues) == (None,72900,69300)
print("B10 fixed-shape correction: PASS")
print("anchor index 223; physical anchor 66900; residue 15557")
print("alternative residues:",residues)
print("membership: (False, True, True)")
print("physical lifts:",tuple(lift_map.get(r) for r in residues))
print("pair-hit shapes:",pair_hits_by_shape)
print("full alternate edges: 0")
