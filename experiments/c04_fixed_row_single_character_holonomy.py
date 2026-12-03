#!/usr/bin/env python3
"""C04 checkpoint 25: fixed-row quotient-holonomy regression."""

from collections import defaultdict


def inv(a, p):
    return pow(a % p, -1, p)


def P(x, kappa, p):
    return (x * x * x + kappa * x) % p


def Q(a, b, kappa, p):
    return (a * a + a * b + b * b + kappa) % p


def score(c, kappa, p):
    x, y = c
    return (P(x, kappa, p) - P(y, kappa, p)) % p


def theta(c, d, kappa, p):
    x, y = c
    z, w = d

    j = (x - y) % p
    kd = (z - w) % p
    if j == 0 or kd == 0:
        return None

    qs = Q(x, y, kappa, p)
    qt = Q(z, w, kappa, p)
    if qs == 0:
        return None

    lam = (qt * inv(qs, p) - kd * inv(j, p)) % p
    if lam == 0:
        return None

    zx = (z - x) % p
    qzx = Q(z, x, kappa, p)
    if zx == 0 or qzx == 0:
        return None

    num = (
        zx * Q(w, y, kappa, p)
        - ((w - y) % p) * qzx
    ) % p
    mu = num * inv(zx * qzx, p) % p
    if mu == 0:
        return None

    return lam * inv(mu, p) % p


def check_prime(p, kappa):
    assert p % 12 == 11

    chords = [
        (x, y)
        for x in range(p)
        for y in range(p)
        if x != y and score((x, y), kappa, p) != 0
    ]

    rows = defaultdict(list)
    for c in chords:
        rows[score(c, kappa, p)].append(c)

    nonzero_rows = sorted(rows)
    tested = 0
    max_fibre = 0

    # Deterministic samples are enough for a regression; the note proves
    # the uniform theorem algebraically.
    for G in nonzero_rows[: min(8, len(nonzero_rows))]:
        src = rows[G][: min(12, len(rows[G]))]
        if len(src) < 2:
            continue

        for H in nonzero_rows[-min(8, len(nonzero_rows)):]:
            tgt = rows[H]
            if not tgt:
                continue

            for i in range(min(5, len(src))):
                for j in range(i + 1, min(6, len(src))):
                    c1, c2 = src[i], src[j]

                    buckets = defaultdict(int)
                    for d in tgt:
                        t1 = theta(c1, d, kappa, p)
                        t2 = theta(c2, d, kappa, p)
                        if t1 is None or t2 is None:
                            continue
                        buckets[t2 * inv(t1, p) % p] += 1

                    if not buckets:
                        continue

                    tested += 1
                    local = max(buckets.values())
                    max_fibre = max(max_fibre, local)
                    assert local <= 24

    assert tested > 0
    print(
        "p=", p,
        "tested source-row pairs=", tested,
        "max fixed-row quotient fibre=", max_fibre,
        "Bezout bound=24",
    )


def main():
    check_prime(11, 1)
    check_prime(23, 1)
    check_prime(47, 2)
    print("C04 fixed-row quotient-holonomy regression: PASS")


if __name__ == "__main__":
    main()
