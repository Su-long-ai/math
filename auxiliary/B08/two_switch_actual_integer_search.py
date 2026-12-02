#!/usr/bin/env python3
"""Exact two-switch search on scaled integer intervals.

Pure standard library.  The scale n puts n roots in [1,n^2], so M=n^2
and the tested primes are in the critical p ~ n^2 range.  Each fixture is
an exhaustive join of all ordered pair scores at one exact nonzero level.
"""
from collections import Counter, defaultdict
from math import gcd, isqrt
import random

# (n, p, base_t for roots 1,...,n, maximum cycle length to enumerate)
FIXTURES = (
    (60, 859, -114247, 8),
    (80, 3581, 390329, 8),
    (100, 6679, 607789, 6),
    (200, 22391, -4858847, 5),
    (300, 51343, 4672213, 8),
    (300, 54833, 5702632, 8),  # same root set, a cycle-free control level
    (500, 65927, -11009809, 5),
    (1000, 340927, 133643384, 5),
    (2000, 1206263, 1270194939, 8),
)
PACK_TRIALS = 10000


def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def projective_height(num, den, p):
    """Return (num/den mod p, min max(|k|,|m|)) with k*num/den=m mod p."""
    alpha = (num * pow(den, -1, p)) % p
    best = p
    # Dirichlet gives a minimizing representative with |k|,|m| <= sqrt(p).
    for k in range(1, isqrt(p) + 2):
        m = (k * alpha) % p
        if m > p // 2:
            m -= p
        m = abs(m)
        if m and gcd(k, m) == 1:
            best = min(best, max(k, m))
    return alpha, best


def build_records(n, p, base_t, max_cycle_length):
    scale = n
    M = n * n
    A = [scale * i for i in range(1, n + 1)]
    T = scale ** 3 * base_t
    if not is_prime(p) or p <= n or scale % p == 0 or T % p:
        raise AssertionError("bad fixture prime, scale, or level")

    cubes = {x: x ** 3 for x in A}
    by_score = defaultdict(list)
    for x in A:
        for y in A:
            if x != y:
                by_score[cubes[x] - cubes[y]].append((x, y))

    # Exhaustive exact join: P(x)-P(y) - (P(z)-P(w)) = T.
    records = []
    for score, left_pairs in by_score.items():
        right_pairs = by_score.get(score - T, ())
        for x, y in left_pairs:
            for z, w in right_pairs:
                if len({x, y, z, w}) == 4:
                    records.append((x, y, z, w))

    eligible = []
    for x, y, z, w in records:
        j, jp = x - y, z - w
        k, ell = x - z, y - w
        if any(v % p == 0 for v in (j, jp, k, ell)):
            continue
        g = (cubes[x] - cubes[y]) % p
        g2 = (cubes[x] - cubes[z]) % p
        if not g or not g2:
            continue
        if g != (cubes[z] - cubes[w]) % p:
            raise AssertionError("first-switch row identity")
        if g2 != (cubes[y] - cubes[w]) % p:
            raise AssertionError("crossed-switch row identity")
        # Full local first-prime generic package used by the main branch.
        h = x - y - z + w
        q = x*x - y*y - z*z + w*w
        R = (x - y) * (x - z) * (w - y) * (w - z)
        Delta = j * jp * ((z + w) - (x + y))
        Omega = j * (z*z + z*w + w*w) - jp * (x*x + x*y + y*y)
        if any(v % p == 0 for v in (h, q, R, Delta, Omega)):
            continue
        alpha, ha = projective_height(j, jp, p)
        beta, hb = projective_height(k, ell, p)
        eligible.append({
            "record": (x, y, z, w),
            "alpha": alpha, "beta": beta,
            "ha": ha, "hb": hb, "g": g, "g2": g2,
        })

    # Both switch ratios are at least sqrt(p)/4 in projective height.
    high = [
        e for e in eligible
        if 16 * e["ha"] * e["ha"] >= p
        and 16 * e["hb"] * e["hb"] >= p
    ]

    # Swapping x<->w and/or y<->z gives four orientations of one support.
    # Count physical four-root supports, not these four copies.
    by_fourset = defaultdict(list)
    for e in high:
        by_fourset[tuple(sorted(e["record"]))].append(e)
    if any(len(v) != 4 for v in by_fourset.values()):
        raise AssertionError("unexpected orientation multiplicity")

    # Shape = (alpha,beta,anchor mod p); record its actual radius mod p.
    shape_radii = defaultdict(set)
    for e in high:
        x, y, z, w = e["record"]
        shape = (e["alpha"], e["beta"], w % p)
        shape_radii[shape].add((z - w) % p)
    max_radii_per_shape = max(map(len, shape_radii.values()), default=0)
    if max_radii_per_shape > 2:
        raise AssertionError("violates the proved two-radius conic cut")

    # Each record is a graph edge (x,y), with its actual crossed companions.
    edge_list = []
    for qid, (fourset, variants) in enumerate(sorted(by_fourset.items())):
        for e in variants:
            x, y, z, w = e["record"]
            edge_list.append({
                "u": x, "v": y, "qid": qid,
                "g": e["g"], "g2": e["g2"],
                "companions": (z, w), "record": e["record"],
            })

    adj = defaultdict(list)
    for e in edge_list:
        adj[e["u"]].append(e)
        adj[e["v"]].append(dict(e, u=e["v"], v=e["u"]))

    # Enumerate simple cycles using distinct four-root supports.  In addition
    # to distinct graph vertices, all companion roots must be private.
    raw_cycles = []
    for start in sorted(adj):
        def dfs(path, used_qids, chosen):
            u = path[-1]
            if len(path) >= 3:
                for e in adj[u]:
                    if e["v"] == start and e["qid"] not in used_qids:
                        raw_cycles.append((tuple(path), tuple(chosen + [e])))
            if len(path) >= max_cycle_length:
                return
            for e in adj[u]:
                v = e["v"]
                if v <= start or v in path or e["qid"] in used_qids:
                    continue
                dfs(path + [v], used_qids | {e["qid"]}, chosen + [e])
        dfs([start], set(), [])

    good = []
    for path, edges in raw_cycles:
        graph_vertices = set(path)
        companions = [set(e["companions"]) for e in edges]
        if any(c & graph_vertices for c in companions):
            continue
        used_companions = set()
        for c in companions:
            if used_companions & c:
                break
            used_companions |= c
        else:
            if len({e["g"] for e in edges}) != len(edges):
                continue
            if len({e["g2"] for e in edges}) != len(edges):
                continue
            good.append((path, edges))

    # Reversal / orientation copies of the same physical edge set count once.
    unique_cycles = {}
    for path, edges in good:
        sig = tuple(sorted(e["qid"] for e in edges))
        unique_cycles.setdefault(sig, (path, edges))

    cycle_items = []
    for sig, (path, edges) in unique_cycles.items():
        support = set()
        for e in edges:
            support.update(e["record"])
        cycle_items.append({
            "sig": sig, "length": len(edges), "support": support,
            "path": path, "edges": edges,
        })

    # Seeded multi-start greedy packing is a lower bound, not a maximum.
    rng = random.Random(10000 + n)
    best_pack = []
    for _ in range(PACK_TRIALS):
        order = cycle_items[:]
        rng.shuffle(order)
        used, pack = set(), []
        for item in order:
            if not used & item["support"]:
                pack.append(item)
                used |= item["support"]
        if len(pack) > len(best_pack):
            best_pack = pack

    min_ha = min((e["ha"] for e in high), default=0)
    min_hb = min((e["hb"] for e in high), default=0)
    return {
        "n": n, "M": M, "p": p, "base_t": base_t, "T": T,
        "T_over_p": T // p, "M_over_p": M / p,
        "raw": len(records), "eligible": len(eligible),
        "high": len(high), "foursets": len(by_fourset),
        "shape_count": len(shape_radii),
        "max_radii_per_shape": max_radii_per_shape,
        "alpha_count": len({e["alpha"] for e in high}),
        "beta_count": len({e["beta"] for e in high}),
        "g_count": len({e["g"] for e in high}),
        "g2_count": len({e["g2"] for e in high}),
        "height_min": (min_ha, min_hb),
        "height_max": (
            max((e["ha"] for e in high), default=0),
            max((e["hb"] for e in high), default=0),
        ),
        "cycle_count": len(unique_cycles),
        "cycle_lengths": Counter(item["length"] for item in cycle_items),
        "root_disjoint_pack_lower_bound": len(best_pack),
        "pack_lengths": [item["length"] for item in best_pack],
        "longest_cycle": max(cycle_items, key=lambda q: q["length"]) if cycle_items else None,
    }


if __name__ == "__main__":
    for n, p, base_t, max_len in FIXTURES:
        s = build_records(n, p, base_t, max_len)
        print(
            f"n={s['n']} M={s['M']} p={s['p']} M/p={s['M_over_p']:.3f} "
            f"T/p={s['T_over_p']} raw={s['raw']} high={s['high']} "
            f"foursets={s['foursets']} shapes={s['shape_count']} "
            f"max_radii/shape={s['max_radii_per_shape']} "
            f"rows=({s['g_count']},{s['g2_count']}) "
            f"Hmin={s['height_min']} cycles<={max_len}:{s['cycle_count']} "
            f"lengths={dict(s['cycle_lengths'])} "
            f"root-disjoint-pack>={s['root_disjoint_pack_lower_bound']}"
        )
