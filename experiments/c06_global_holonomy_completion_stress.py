#!/usr/bin/env python3
from collections import defaultdict
from fractions import Fraction


def record(u, v):
    return {
        "u": u,
        "v": v,
        "roots": frozenset((u, -u, v, -v)),
        "X": 4 * u * u,
        "Y": -4 * v * v,
        "D": 0,
    }


def W(q, r):
    return (r["X"] - q["X"]) * (r["Y"] - q["Y"])


def check_zero_level_family(m):
    assert m >= 7
    a = record(1, 6)
    b = record(3, 2)
    comps = [record(u, 2 * u) for u in range(m + 1, 2 * m + 1)]

    assert not (a["roots"] & b["roots"])
    for q in comps:
        assert q["D"] == 0
        assert not (q["roots"] & a["roots"])
        assert not (q["roots"] & b["roots"])
        assert W(a, q) != 0
        assert W(a, q) == W(b, q)

    for i, q in enumerate(comps):
        for r in comps[i + 1:]:
            assert not (q["roots"] & r["roots"])

    c = comps[0]
    for d in comps[1:]:
        assert W(a, c) * W(b, d) == W(b, c) * W(a, d)

    return len(comps) - 1


def pair_records_symmetric(m):
    A = list(range(-m, 0)) + list(range(1, m + 1))
    pairs = []
    for i, x in enumerate(A):
        for w in A[i + 1:]:
            pairs.append((x, w, x**3 + w**3, x*x + w*w))

    groups = defaultdict(list)
    for U in pairs:
        for V in pairs:
            if set(U[:2]) & set(V[:2]):
                continue
            D = U[2] - V[2]
            if D == 0:
                continue
            groups[D].append({
                "roots": frozenset(U[:2] + V[:2]),
                "X": 2 * U[3],
                "Y": -2 * V[3],
            })
    return groups


def max_pairwise_disjoint(records, idxs):
    best = []

    def dfs(pos, chosen, used):
        nonlocal best
        if len(chosen) + len(idxs) - pos <= len(best):
            return
        if pos == len(idxs):
            if len(chosen) > len(best):
                best = chosen[:]
            return
        idx = idxs[pos]
        dfs(pos + 1, chosen, used)
        roots = records[idx]["roots"]
        if not (roots & used):
            chosen.append(idx)
            dfs(pos + 1, chosen, used | roots)
            chosen.pop()

    dfs(0, [], frozenset())
    return best


def max_clean_completion(records):
    best = 0
    for i, a in enumerate(records):
        for j, b in enumerate(records):
            if i == j or (a["roots"] & b["roots"]):
                continue

            buckets = defaultdict(list)
            for k, d in enumerate(records):
                if k == i or k == j:
                    continue
                if d["roots"] & a["roots"] or d["roots"] & b["roots"]:
                    continue
                wa = W(a, d)
                wb = W(b, d)
                if wa == 0 or wb == 0:
                    continue
                buckets[Fraction(wb, wa)].append(k)

            for idxs in buckets.values():
                if len(idxs) <= best:
                    continue
                chosen = max_pairwise_disjoint(records, idxs)
                best = max(best, len(chosen))
    return best


def brute_nonzero_level(m):
    groups = pair_records_symmetric(m)
    best = 0
    best_D = None
    best_size = 0
    for D, recs in groups.items():
        if len(recs) < 2:
            continue
        cur = max_clean_completion(recs)
        if cur > best:
            best = cur
            best_D = D
            best_size = len(recs)
    return best, best_D, best_size, max(map(len, groups.values()), default=0)


for m in (8, 12, 20):
    completions = check_zero_level_family(m)
    print(f"zero-level m={m}: clean rooted completions={completions}")

# These are finite stress controls only, not a theorem.  They check that the
# obvious symmetric interval family does not reproduce the D=0 linear fibre
# once exact D!=0 is imposed.
expected = {
    6: (1, -182, 20, 24),
    8: (1, -595, 16, 30),
    10: (1, -1001, 28, 46),
}
for m, want in expected.items():
    got = brute_nonzero_level(m)
    print(f"nonzero-level symmetric m={m}: {got}")
    assert got == want, (m, got, want)

print("PASS c06 global-holonomy completion stress")
