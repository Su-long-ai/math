#!/usr/bin/env python3
"""Weighted K_{2,t}-free edge/wedge inequality regression."""

import random
rng = random.Random(20261203)

for _ in range(5000):
    nl = rng.randint(2, 10)
    nr = rng.randint(2, 10)
    beta = 0.1
    t = 2

    bl = [rng.random()*beta for _ in range(nl)]
    br = [rng.random()*beta for _ in range(nr)]
    adj = [[False]*nr for _ in range(nl)]

    # Build while enforcing reverse codegree <= t.
    for i in range(nl):
        for j in range(nr):
            if rng.random() > 0.35:
                continue
            ok = True
            # Adding i-j increases common-source count for target pair j,k.
            for k in range(nr):
                if k == j or not adj[i][k]:
                    continue
                common = sum(adj[ii][j] and adj[ii][k] for ii in range(nl))
                if common >= t:
                    ok = False
                    break
            if ok:
                adj[i][j] = True

    for j in range(nr):
        for k in range(j):
            assert sum(adj[i][j] and adj[i][k] for i in range(nl)) <= t

    muL=sum(bl); muR=sum(br)
    d=[sum(br[j] for j in range(nr) if adj[i][j]) for i in range(nl)]
    H=sum(bl[i]*d[i] for i in range(nl))
    W=sum(bl[i]*d[i]*d[i] for i in range(nl))

    assert W <= beta*H + t*beta*muR*muR + 1e-12
    assert H*H <= muL*(beta*H+t*beta*muR*muR) + 1e-12

print("weighted_k2t_edge_wedge=PASS")
