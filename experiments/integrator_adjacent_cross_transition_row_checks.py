#!/usr/bin/env python3
"""Exact regression for adjacent cross-transition row separation.

Only the Python standard library is required.
"""
from collections import Counter, defaultdict
from itertools import permutations


def tau_sieve(limit):
    tau = [0] * (limit + 1)
    for d in range(1, limit + 1):
        for multiple in range(d, limit + 1, d):
            tau[multiple] += 1
    return tau


def cubic(x):
    return x * x * x


def largest_nonzero_cell(p, M):
    cells = defaultdict(list)
    for x, y, z, w in permutations(range(1, M + 1), 4):
        t = cubic(x) - cubic(y) - cubic(z) + cubic(w)
        if not t or t % p:
            continue
        u = cubic(z) - cubic(x)
        v = cubic(w) - cubic(y)
        rho = u % p
        if rho == 0 or v % p != rho:
            continue
        assert v - u == t
        cells[t].append((x, y, z, w, rho, u, v))
    return max(cells.items(), key=lambda item: len(item[1]))


def audit(p, M, expected_t, expected_records, expected_retained):
    t, records = largest_nonzero_cell(p, M)
    assert t == expected_t and len(records) == expected_records

    Dmax = max(abs(cubic(x) - cubic(y))
               for x in range(1, M + 1)
               for y in range(1, M + 1))
    tau = tau_sieve(Dmax)

    pair_counts = Counter(
        cubic(x) - cubic(y)
        for x in range(1, M + 1)
        for y in range(1, M + 1)
        if x != y
    )
    # P(x)-P(y)=(x-y)(x^2+xy+y^2); for each signed divisor
    # x-y of D, the remaining equation is quadratic in x.
    assert all(d != 0 and pair_counts[d] <= 2 * tau[abs(d)]
               for d in pair_counts)

    fibres = Counter()
    for x, y, z, w, rho, u, v in records:
        assert cubic(x) - cubic(y) - cubic(z) + cubic(w) == t
        assert v - u == t
        assert u % p == v % p == rho and rho != 0
        for root in (x, y, z, w):
            fibres[(root, rho)] += 1

    # Every residue class contains at most B physical integers in [1,M].
    B = (M + p - 1) // p
    residue_counts = Counter(cubic(x) % p for x in range(1, M + 1))
    assert max(residue_counts.values()) <= 3 * B

    max_fibre = max(fibres.values())
    max_tau = max(tau[abs(d)] for rec in records for d in (rec[5], rec[6]))
    assert max_fibre <= 24 * B * max_tau

    # Greedy independent set: same rho is forbidden only when two records
    # share at least one of their four physical roots.
    selected = []
    used_root_rows = set()
    for rec in records:
        x, y, z, w, rho, _, _ = rec
        keys = {(root, rho) for root in (x, y, z, w)}
        if not (keys & used_root_rows):
            selected.append(rec)
            used_root_rows.update(keys)

    assert len(selected) == expected_retained
    for i, left in enumerate(selected):
        for right in selected[i + 1:]:
            if set(left[:4]) & set(right[:4]):
                assert left[4] != right[4]

    return {
        "p": p,
        "M": M,
        "t": t,
        "records": len(records),
        "max_root_row_fibre": max_fibre,
        "residue_lift_bound_B": B,
        "max_tau_used": max_tau,
        "selected": len(selected),
        "selected_fraction": len(selected) / len(records),
        "same_row_shared_root_conflicts_after_selection": 0,
    }


if __name__ == "__main__":
    print({
        "p31": audit(31, 34, 3906, 72, 34),
        "p37": audit(37, 40, 30303, 90, 43),
    })
