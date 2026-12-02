#!/usr/bin/env python3
"""Exhaustive B04 common-selector high-high graph scan, M <= 2000.

The scan is over every integer root in [1,M] for P(X)=X^3+X, at
p=20231, t=2p, T=p, eta=0. It retains exact gcd normalization and the
full local p-unit package. The output is a finite obstruction only.

After the exact scan, common scaling by lambda=24 gives
P_lambda(X)=X^3+576X, t=2*p*24^3, T=p, eta=0, q=2 depth 10,
and both switch-gap minima at least 3.
"""
from collections import Counter, defaultdict, deque
from math import gcd, isqrt


P = 20231
T0 = 2 * P
LAMBDA = 24


def mod(x):
    return x % P


def inv(x):
    x %= P
    if x == 0:
        raise AssertionError("division by a p-nonunit")
    return pow(x, -1, P)


def valuation(n, q):
    if n == 0:
        return 10**9
    n = abs(n)
    out = 0
    while n % q == 0:
        n //= q
        out += 1
    return out


def projective_height(num, den):
    alpha = mod(num * inv(den))
    best = P
    for k in range(1, isqrt(P) + 2):
        m = (k * alpha) % P
        if m > P // 2:
            m -= P
        m = abs(m)
        if m and gcd(k, m) == 1:
            best = min(best, max(k, m))
    return best


def edge_labels(D, C, A, B, H1, H2):
    alpha = mod((A-B) * inv(C-D))
    L = mod((B-D) * inv(C-D))
    A1 = mod(2*alpha*L + alpha*alpha - 1)
    A2 = mod(3*alpha*L*L + 3*alpha*alpha*L + alpha**3 - 1)
    W = mod(3*D)
    Wp = mod(3*C)
    mu = mod(Wp * inv(W))
    Q = mod(A2*(mu-1)**2 + 3*A1*(mu-1) + 3*(alpha-1))
    Qp = mod(2*A2*(mu-1) + 3*A1)
    ell = mod(mu - 2*Q*inv(Qp))

    P0 = lambda x: x*x*x + x
    g = mod(P0(A)-P0(B))
    cross = mod(P0(C)-P0(A))
    q = lambda x,y: x*x+x*y+y*y+1
    Omega = (A-B)*q(C,D) - (C-D)*q(A,B)
    phase = mod(Omega * inv(g))
    beta = mod((L+alpha-1) * inv(L))
    return {
        "edge": (D,C,A,B),
        "g": g, "cross": cross, "phase": phase,
        "beta": beta, "ell": ell, "H1": H1, "H2": H2,
    }


def acyclic(items):
    adj = defaultdict(set)
    vertices = set()
    for item in items:
        D,C,A,B = item["edge"]
        vertices.update((D,C))
        adj[D].add(C)
    indegree = {v:0 for v in vertices}
    for D, outs in adj.items():
        for C in outs:
            indegree[C] += 1
    queue = deque(v for v in vertices if indegree[v] == 0)
    seen = 0
    while queue:
        v = queue.popleft()
        seen += 1
        for w in adj[v]:
            indegree[w] -= 1
            if indegree[w] == 0:
                queue.append(w)
    return seen == len(vertices), len(vertices), sum(map(len, adj.values()))


def rainbow_subset(items, labels):
    conflicts = [set() for _ in items]
    for i in range(len(items)):
        for j in range(i+1, len(items)):
            if any(items[i][k] == items[j][k] for k in labels):
                conflicts[i].add(j)
                conflicts[j].add(i)
    remaining = set(range(len(items)))
    chosen = []
    while remaining:
        i = min(remaining, key=lambda j: (len(conflicts[j] & remaining), j))
        chosen.append(items[i])
        remaining.remove(i)
        remaining.difference_update(conflicts[i])
    return chosen


def scan(M=2000):
    score_pairs = defaultdict(list)
    cubes = [x*x*x+x for x in range(M+1)]
    for x in range(1, M+1):
        for y in range(1, M+1):
            if x != y:
                score_pairs[cubes[x]-cubes[y]].append((x,y))

    records = []
    for score, left in score_pairs.items():
        right = score_pairs.get(score-T0, ())
        for x,y in left:
            for z,w in right:
                if len({x,y,z,w}) != 4:
                    continue
                # Record order matches the B04 convention (D,C,A,B).
                D,C,A,B = w,z,x,y
                s, r = A+D, B+C
                a = A*A-A*D+D*D+1
                b = B*B-B*C+C*C+1
                g0, h0 = gcd(s,r), gcd(a,b)
                if (g0,h0) != (1,2):
                    continue
                if any(v % P == 0 for v in (s,r,a,b)):
                    continue
                residues = [(v*v*v+v) % P for v in (A,B,C,D)]
                eta_num = residues[0]+residues[3]-residues[1]-residues[2]
                if eta_num != 0:
                    continue

                j1, j1p = A-B, C-D
                j2, j2p = A-C, B-D
                h = j1-j1p
                q2 = A*A-B*B-C*C+D*D
                R = (A-B)*(A-C)*(D-B)*(D-C)
                Delta = j1*(C*C-D*D)-j1p*(A*A-B*B)
                Omega = j1*(C*C+C*D+D*D+1)-j1p*(A*A+A*B+B*B+1)
                if any(v % P == 0 for v in (
                    A,B,C,D,j1,j1p,j2,j2p,h,q2,R,Delta,Omega
                )):
                    continue
                H1 = projective_height(j1,j1p)
                H2 = projective_height(j2,j2p)
                records.append(edge_labels(D,C,A,B,H1,H2))

    records = list({e["edge"]:e for e in records}.values())
    by_support = defaultdict(list)
    for e in records:
        by_support[tuple(sorted(e["edge"]))].append(e)
    assert len(records) == 1360
    assert len(by_support) == 340
    assert all(len(v) == 4 for v in by_support.values())

    high = [e for e in records
            if 16*e["H1"]**2 >= P and 16*e["H2"]**2 >= P]
    high_supports = defaultdict(list)
    for e in high:
        high_supports[tuple(sorted(e["edge"]))].append(e)
    assert len(high) == 1060
    assert len(high_supports) == 265
    assert all(len(v) == 4 for v in high_supports.values())

    # Scaling by 24: P_24(24x)=24^3*(x^3+x).
    # Exact t,T,eta and the q-depths follow algebraically.
    qdepth1, qdepth2 = [], []
    for e in high:
        D,C,A,B = e["edge"]
        qdepth1.append(min(valuation(LAMBDA*(A-B),2),
                           valuation(LAMBDA*(C-D),2)))
        qdepth2.append(min(valuation(LAMBDA*(A-C),2),
                           valuation(LAMBDA*(B-D),2)))
    assert set(qdepth1) == {3,4}
    assert set(qdepth2) == {3,4}

    high_dag = acyclic(high)
    assert high_dag == (True, 778, 1060)

    # Deduplicate the four orientations before counting supports as edges.
    canonical = [min(v, key=lambda e:e["edge"])
                 for v in high_supports.values()]
    canonical_dag = acyclic(canonical)
    assert canonical_dag == (True, 417, 265)

    # The supports do overlap: count pairs sharing physical roots.
    support_sets = [set(s) for s in high_supports]
    overlap_hist = Counter()
    for i in range(len(support_sets)):
        for j in range(i+1, len(support_sets)):
            k = len(support_sets[i] & support_sets[j])
            if k:
                overlap_hist[k] += 1
    assert overlap_hist == Counter({1:359})

    rainbow = rainbow_subset(
        canonical, ("g","cross","phase","beta","ell")
    )
    assert len(rainbow) == 243
    assert all(len({e[k] for e in rainbow}) == 243
               for k in ("g","cross","phase","beta","ell"))
    rainbow_dag = acyclic(rainbow)
    assert rainbow_dag == (True, 387, 243)

    return {
        "root_bound_before_scaling": M,
        "root_bound_after_scaling": LAMBDA*M,
        "p": P,
        "polynomial_after_scaling": "X^3+576X",
        "t_after_scaling": T0*LAMBDA**3,
        "T": P,
        "g0_h0": (LAMBDA, 2*LAMBDA**2),
        "eta": 0,
        "common_lift_shift": (0, T0//P*LAMBDA**3),
        "q_depth_t": valuation(T0*LAMBDA**3, 2),
        "switch_gap_depth_ranges": (
            (min(qdepth1),max(qdepth1)),
            (min(qdepth2),max(qdepth2)),
        ),
        "all_common_selector_records": len(records),
        "all_supports": len(by_support),
        "high_high_orientations": len(high),
        "high_high_supports": len(high_supports),
        "high_high_height_ranges": (
            (min(e["H1"] for e in high),max(e["H1"] for e in high)),
            (min(e["H2"] for e in high),max(e["H2"] for e in high)),
        ),
        "high_high_directed_graph": high_dag,
        "deduplicated_support_graph": canonical_dag,
        "support_overlap_histogram": dict(overlap_hist),
        "five_label_rainbow_supports": len(rainbow),
        "five_label_rainbow_graph": rainbow_dag,
    }


if __name__ == "__main__":
    print(scan())
    print("B04 high-high common-selector DAG scan: PASS")
