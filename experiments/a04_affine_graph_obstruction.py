#!/usr/bin/env python3
"""Exact finite regression for the A04 affine-line graph obstruction."""

from collections import defaultdict


def build(q=11, d=4, k=5, L=37):
    assert 1 <= d <= q
    assert 1 <= L <= q * q
    S = list(range(d))
    lines = [(a, b) for a in range(q) for b in range(q)][:L]

    nbrs = {}
    th_edges = []
    full = []

    for line_id, (a, b) in enumerate(lines):
        ns = []
        for x in S:
            h = (x, (a * x + b) % q)
            ns.append(h)
            th_edges.append((line_id, h))
            for j in range(k):
                # Fresh leaves: q-label and R-label are globally unique.
                qleaf = ("q", line_id, h, j)
                rleaf = ("R", line_id, h, j)
                full.append((line_id, h, qleaf, rleaf))
        nbrs[line_id] = set(ns)

    return lines, nbrs, th_edges, full


def check(q=11, d=4, k=5, L=37):
    lines, nbrs, th_edges, full = build(q=q, d=d, k=k, L=L)

    # Exact left degree.
    assert all(len(v) == d for v in nbrs.values())

    # Pairwise codegree <= 1, hence no C4 in the level-defect graph.
    max_codeg = 0
    ids = list(nbrs)
    for i, u in enumerate(ids):
        for v in ids[i + 1 :]:
            codeg = len(nbrs[u] & nbrs[v])
            max_codeg = max(max_codeg, codeg)
            assert codeg <= 1

    # Multiplicities.
    m_th = defaultdict(int)
    m_t = defaultdict(int)
    m_thq = defaultdict(int)
    m_tR = defaultdict(int)

    for t, h, qleaf, rleaf in full:
        m_th[(t, h)] += 1
        m_t[t] += 1
        m_thq[(t, h, qleaf)] += 1
        m_tR[(t, rleaf)] += 1

    assert set(m_t.values()) == {d * k}
    assert set(m_th.values()) == {k}
    assert set(m_thq.values()) == {1}
    assert set(m_tR.values()) == {1}

    mass = len(full)
    th_support = len(m_th)
    full_support = len(m_thq)
    R_support = len(m_tR)
    th_energy = sum(v * v for v in m_th.values())
    full_energy = sum(v * v for v in m_thq.values())
    R_energy = sum(v * v for v in m_tR.values())

    assert mass == L * d * k
    assert th_support == L * d
    assert full_support == L * d * k
    assert R_support == L * d * k
    assert th_energy == L * d * k * k
    assert full_energy == L * d * k
    assert R_energy == L * d * k

    # Effective supports on every level.
    for t in range(L):
        mt = m_t[t]
        denom_h = sum(v * v for (tt, _), v in m_th.items() if tt == t)
        denom_d = sum(v * v for (tt, _, _), v in m_thq.items() if tt == t)
        denom_r = sum(v * v for (tt, _), v in m_tR.items() if tt == t)
        assert mt * mt == d * denom_h
        assert mt * mt == d * k * denom_d
        assert mt * mt == d * k * denom_r

    return {
        "q": q,
        "d": d,
        "k": k,
        "L": L,
        "levels": L,
        "defect_vertices": d * q,
        "th_support": th_support,
        "full_support": full_support,
        "mass": mass,
        "th_energy": th_energy,
        "full_energy": full_energy,
        "R_energy": R_energy,
        "max_level_codegree": max_codeg,
    }


if __name__ == "__main__":
    stats = check()
    for key, value in stats.items():
        print(f"{key}={value}")
