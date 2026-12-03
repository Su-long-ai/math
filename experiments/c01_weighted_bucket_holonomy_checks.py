#!/usr/bin/env python3
"""Finite weighted check of the bucket-holonomy fourth-trace inequality."""

import random

rng = random.Random(20261203)

for _ in range(5000):
    # Synthetic clustered source/target graph satisfying:
    # cluster size <= 3 and cross-cluster codegree <= 2.
    nsrc = rng.randint(2, 8)
    ntgt = rng.randint(2, 8)
    beta = 0.1

    # singleton clusters are enough to test the cross-codegree inequality;
    # occasionally pair adjacent rows into clusters of size 2.
    cluster = []
    cid = 0
    i = 0
    while i < nsrc:
        size = 2 if i + 1 < nsrc and rng.random() < 0.3 else 1
        for _j in range(size):
            cluster.append(cid)
        cid += 1
        i += size

    b = [rng.random() * beta for _ in range(max(nsrc, ntgt))]
    adj = [[False] * ntgt for _ in range(nsrc)]

    # Add edges while enforcing codegree <=2 for rows in different clusters.
    for i in range(nsrc):
        for j in range(ntgt):
            if rng.random() >= 0.35:
                continue
            ok = True
            for ii in range(i):
                if cluster[ii] != cluster[i]:
                    common = sum(adj[ii][k] and adj[i][k] for k in range(ntgt))
                    if adj[ii][j] and common >= 2:
                        ok = False
                        break
            if ok:
                adj[i][j] = True

    # Recheck actual codegrees.
    for i in range(nsrc):
        for ii in range(i):
            if cluster[i] != cluster[ii]:
                assert sum(adj[i][j] and adj[ii][j] for j in range(ntgt)) <= 2

    row_mass = []
    for i in range(nsrc):
        row_mass.append(b[i] * sum(b[j] for j in range(ntgt) if adj[i][j]))

    # Same-cluster exact Gram bound.
    same = 0.0
    for c in set(cluster):
        ids = [i for i in range(nsrc) if cluster[i] == c]
        same += sum(row_mass[i] for i in ids) ** 2

    H = sum(row_mass)
    mu = sum(b[:nsrc]) + sum(b[:ntgt])  # harmless over-majorant
    max_cluster_b = max(
        sum(b[i] for i in range(nsrc) if cluster[i] == c)
        for c in set(cluster)
    )
    assert same <= max_cluster_b * max(sum(b[j] for j in range(ntgt)), 1e-30) * H + 1e-12

    # Different-cluster bound with codegree D=2.
    cross = 0.0
    for i in range(nsrc):
        for ii in range(nsrc):
            if cluster[i] == cluster[ii]:
                continue
            common_mass = sum(
                b[j] for j in range(ntgt) if adj[i][j] and adj[ii][j]
            )
            cross += b[i] * b[ii] * common_mass ** 2

    src_mass = sum(b[:nsrc])
    assert cross <= (2 * beta) ** 2 * src_mass ** 2 + 1e-12

print("bucket_holonomy_weighted_trace_checks=PASS")
