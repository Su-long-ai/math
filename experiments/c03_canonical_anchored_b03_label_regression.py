#!/usr/bin/env python3
"""C03 checkpoint 04: canonical B03 lift direction regression."""

from collections import defaultdict
from math import gcd


def P(x: int) -> int:
    return x**3 + x


def secant(x: int, y: int) -> int:
    assert x != y
    return (P(x) - P(y)) // (x - y)


def inv_mod(a: int, p: int) -> int:
    return pow(a % p, -1, p)


def canonical_label(rec, p):
    x, y, z, w = rec
    j = x - y
    jp = z - w
    q = secant(x, y)
    qp = secant(z, w)
    t = j * q - jp * qp

    if t == 0 or t % p:
        return None
    if any(v % p == 0 for v in (j, jp, q, qp)):
        return None

    alpha = (jp * inv_mod(j, p)) % p
    assert alpha != 0
    assert alpha == (q * inv_mod(qp, p)) % p

    k, m = alpha, 1
    assert gcd(k, m) == 1
    U_num = k * j - m * jp
    V_num = k * qp - m * q
    assert U_num % p == 0
    assert V_num % p == 0
    U = U_num // p
    V = V_num // p
    return (w, k, m, U, V, t)


def main() -> None:
    for p in (5, 7, 11, 13):
        groups = defaultdict(list)
        values = range(1, 10)
        n_generic = 0

        for x in values:
            for y in values:
                if x == y:
                    continue
                for z in values:
                    for w in values:
                        if z == w:
                            continue
                        rec = (x, y, z, w)
                        lab = canonical_label(rec, p)
                        if lab is None:
                            continue
                        n_generic += 1
                        groups[lab].append(rec)

        # B03 theorem predicts <=4 for fixed
        # (anchor, primitive direction, U, V, exact t).
        max_fibre = max((len(rs) for rs in groups.values()), default=0)
        assert max_fibre <= 4, (p, max_fibre)

        # Canonical direction is deterministic: recomputation cannot create
        # a second representative for the same physical record.
        for lab, rs in groups.items():
            for rec in rs:
                assert canonical_label(rec, p) == lab

        print(
            f"p={p}: generic_records={n_generic}, "
            f"canonical_states={len(groups)}, max_anchored_fibre={max_fibre}"
        )

    print("C03 canonical anchored B03 label regression: PASS")


if __name__ == "__main__":
    main()
