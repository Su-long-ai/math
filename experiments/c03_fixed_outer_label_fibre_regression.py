#!/usr/bin/env python3
"""C03 checkpoint 15: fixed-outer canonical-label fibre regression."""

from collections import defaultdict
from itertools import product


def P(x: int) -> int:
    return x**3 + x


def divdiff(x: int, y: int) -> int:
    assert x != y
    return (P(x) - P(y)) // (x - y)


def label(p: int, x: int, y: int, z: int, w: int):
    j = x - y
    jp = z - w
    q = divdiff(x, y)
    qp = divdiff(z, w)
    if jp % p == 0:
        return None
    a = (j * pow(jp % p, -1, p)) % p
    if a == 0:
        return None
    u_num = j - a * jp
    v_num = qp - a * q
    if u_num % p or v_num % p:
        return None
    return a, u_num // p, v_num // p


def main() -> None:
    vals = range(1, 12)
    p = 13
    checked = 0
    max_fibre = 0

    for x, w in product(vals, repeat=2):
        if x == w:
            continue
        buckets = defaultdict(list)
        for y, z in product(vals, repeat=2):
            if len({x, y, z, w}) < 4:
                continue
            lab = label(p, x, y, z, w)
            if lab is None:
                continue
            a, U, V = lab
            if a == 1:
                continue
            buckets[lab].append((y, z))

        local = max((len(vs) for vs in buckets.values()), default=0)
        max_fibre = max(max_fibre, local)
        assert local <= 2, (x, w, local)
        checked += 1

    print("C03 fixed-outer canonical-label regression: PASS")
    print("checked_outer_pairs =", checked)
    print("max_observed_full_label_fibre =", max_fibre)


if __name__ == "__main__":
    main()
