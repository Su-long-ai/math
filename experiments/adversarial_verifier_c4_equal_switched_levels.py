#!/usr/bin/env python3
"""Exact pure-cube hollow K4 fixture with two equal switched levels."""

P=lambda x:x**3

# Physical vertex positions.
v=[0,25352,15624,-30520]
edges=[(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]

# For edge ij, (x,y) satisfies P(y)-P(x)=v_j-v_i.
pairs=[
    (-66,-64), # 01
    (1,25),    # 02
    (9,-31),   # 03
    (12,-20),  # 12
    (10,-38),  # 13
    (-8,-36),  # 23
]

roots=[z for q in pairs for z in q]
assert len(set(roots))==12
S={P(z) for z in roots}
assert len(S)==12

blocks=[]
for (i,j),(x,y) in zip(edges,pairs):
    assert P(y)-P(x)==v[j]-v[i]
    b=v[i]-P(x)
    assert v[j]-b==P(y)
    blocks.append(b)

# Full positive and reflected block pools relative to the 12 actual scores.
pos=[]
neg=[]
for i,j in edges:
    bp={v[i]-s for s in S if v[j]-(v[i]-s) in S}
    bn={v[i]+s for s in S if (v[i]+s)-v[j] in S}
    pos.append(bp)
    neg.append(bn)

assert all(len(q)==1 for q in pos)
assert all(len(q)==1 for q in neg)
for pools in (pos,neg):
    for i in range(6):
        for j in range(i):
            assert pools[i].isdisjoint(pools[j])

assert all(blocks[k] in pos[k] for k in range(6))

atoms=[]
for (i,j),b in zip(edges,blocks):
    atoms.extend([v[i]-b,v[j]-b])
assert len(atoms)==12 and len(set(atoms))==12
assert set(atoms)==S

# Opposite-edge switched levels:
# (01)|(23), (02)|(13), (03)|(12).
t0=blocks[5]-blocks[0]
t1=blocks[4]-blocks[1]
t2=blocks[3]-blocks[2]
assert (t0,t1,t2)==(-271360,24353,24353)
assert all(t!=0 for t in (t0,t1,t2))
assert t1==t2 and t0!=t1

print({
    "positions":v,
    "pairs":pairs,
    "blocks":blocks,
    "positive_block_pool_sizes":[len(q) for q in pos],
    "reflected_block_pool_sizes":[len(q) for q in neg],
    "t":(t0,t1,t2),
    "t1_equals_t2":True,
    "twelve_distinct_roots":True,
    "hollow_positive_and_reflected":True,
})
