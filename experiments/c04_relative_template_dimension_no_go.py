#!/usr/bin/env python3
"""Finite toy regression for C04 checkpoint 82.

Shows that arbitrary many relative labels can be realized once a source and
one absolute base label are chosen.
"""

MOD=101

def F(source,target):
    # Toy bijective 2D label map in additive coordinates.
    x,y=source
    u,v=target
    return ((u+x)%MOD,(v+y)%MOD)

sources=[(3,7),(11,19),(23,29)]
templates=[(0,0),(5,9),(17,4),(33,28),(8,77)]

for c in sources:
    for b in [(13,21),(44,52)]:
        targets=[]
        # F(c,d_i)=b+g_i determines each d_i uniquely in this toy model.
        for g in templates:
            desired=((b[0]+g[0])%MOD,(b[1]+g[1])%MOD)
            d=((desired[0]-c[0])%MOD,(desired[1]-c[1])%MOD)
            targets.append(d)
        base=F(c,targets[0])
        for g,d in zip(templates,targets):
            val=F(c,d)
            rel=((val[0]-base[0])%MOD,(val[1]-base[1])%MOD)
            assert rel==g

print("PASS: relative templates retain free source + base-label parameters")
