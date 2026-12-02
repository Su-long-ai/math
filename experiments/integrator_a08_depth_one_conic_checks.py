"""Independent core audit for A08's depth-one quadratic family.

This reproduces the exact cubic identity, primitive determinant data,
the 392-parameter conflict thinning, the complete ordered-chord score rows,
and the carry supports at t=+/-p.  It intentionally does not claim to
reproduce every auxiliary generic-invariant ledger in the A08 checkpoint.
"""

from collections import Counter, defaultdict
from math import gcd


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


def roots(b, u):
    return (
        2*u*u + 4*b*u + 4*u + 7*b + 1,
        2*u*u + 4*b*u + 3*u + 5*b,
        2*u*u + 4*b*u + 5*u + 7*b + 2,
        2*u*u + 4*b*u + 4*u + 5*b + 2,
    )


def primitive_candidates(b, p):
    candidates = []
    for u in range(1, b + 1):
        x, y, z, w = roots(b, u)
        s, r = x + w, y + z
        a = x*x - x*w + w*w
        c = y*y - y*z + z*z
        if gcd(s, r) != 1 or gcd(a, c) != 1:
            continue
        if (s*r*a*c) % p == 0:
            continue
        assert x**3 - y**3 - z**3 + w**3 == p
        assert s - r == 1 and s*a - r*c == p
        candidates.append(u)
    return candidates


def conflict_thin(b, p, candidates):
    labels = {}
    for u in candidates:
        x, y, z, w = roots(b, u)
        score_labels = [pow(v, 3, p) for v in (x, y, z, w)]
        assert len(set(score_labels)) == 4
        active = (pow(x, 3, p) - pow(y, 3, p)) % p
        labels[u] = set(score_labels + [active])

    adjacency = {u: set() for u in candidates}
    for i, u in enumerate(candidates):
        for v in candidates[i + 1:]:
            if labels[u] & labels[v]:
                adjacency[u].add(v)
                adjacency[v].add(u)

    remaining = set(candidates)
    kept = []
    while remaining:
        # Deterministic minimum-current-degree greedy; ties use smaller u.
        u = min(
            remaining,
            key=lambda q: (sum(v in remaining for v in adjacency[q]), q),
        )
        kept.append(u)
        remaining.remove(u)
        remaining.difference_update(adjacency[u])
    return sorted(kept)


def audit(b=400):
    p = 3*b*b - 3*b + 1
    assert is_prime(p)

    candidates = primitive_candidates(b, p)
    kept = conflict_thin(b, p, candidates)
    A = sorted({root for u in kept for root in roots(b, u)})
    assert len(kept) == 392 if b == 400 else len(kept) == 996
    assert len(A) == 4*len(kept)
    M = max(A)
    n = len(A)

    # The exact quadratic four-cube identity and primitive A07 coordinates.
    slopes, transverse = set(), set()
    score_residues = set()
    for u in kept:
        x, y, z, w = roots(b, u)
        assert x**3 - y**3 - z**3 + w**3 == p
        s, r = x + w, y + z
        a = x*x - x*w + w*w
        c = y*y - y*z + z*z
        assert s-r == 1 and s*a-r*c == p
        assert gcd(s, r) == gcd(a, c) == 1
        assert (s*r*a*c) % p != 0
        slopes.add((s * pow(r, -1, p)) % p)
        transverse.add(pow((r*a) % p, -1, p))
        score_residues.update(pow(v, 3, p) for v in (x, y, z, w))
    assert len(slopes) == len(kept)
    assert len(transverse) == len(kept)
    assert len(score_residues) == n

    # Full ordered-chord score rows.
    cube = {x: x**3 for x in A}
    rows = defaultdict(list)
    for x in A:
        cx = cube[x]
        for y in A:
            if x != y:
                rows[(cx - cube[y]) % p].append((x, y))
    row_sizes = [len(chords) for chords in rows.values()]
    assert len(rows) == 476040 if b == 400 else len(rows) > 0
    assert min(row_sizes) == 1 and max(row_sizes) == 17 if b == 400 else True

    # For each score row, count a carry once if it has a four-distinct witness.
    carry_row_support = Counter()
    for chords in rows.values():
        seen = set()
        for x, y in chords:
            xy = cube[x] - cube[y]
            for z, w in chords:
                if x == z or x == w or y == z or y == w:
                    continue
                t = xy - (cube[z] - cube[w])
                if t:
                    seen.add(t)
        for t in seen:
            carry_row_support[t] += 1

    if b == 400:
        assert carry_row_support[p] == 1560
        assert carry_row_support[-p] == 1560
        assert max(v for t, v in carry_row_support.items()
                   if t not in (p, -p)) <= 8
        assert n == 1568 and M == 955205
    return {
        "b": b, "p": p, "parameters": len(kept), "roots": n,
        "M": M, "M_over_n2": M/(n*n), "score_rows": len(rows),
        "min_row": min(row_sizes), "max_row": max(row_sizes),
        "projective_slopes": len(slopes),
        "first_transverse_digits": len(transverse),
        "R_p": carry_row_support.get(p, 0),
        "R_minus_p": carry_row_support.get(-p, 0),
        "max_other_carry_support": max(
            v for t, v in carry_row_support.items() if t not in (p, -p)
        ),
    }


if __name__ == "__main__":
    print(audit(400))
