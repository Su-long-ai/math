#!/usr/bin/env python3
"""C04 checkpoint 26: arbitrary-source, fixed-target-row quotient fibres."""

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


def check_prime(p, n, kappa):
    assert p % 12 == 11

    A = list(range(1, n + 1))
    chords = [
        (x, y)
        for x in A
        for y in A
        if x != y and score((x, y), kappa, p) != 0
    ]

    rows = defaultdict(list)
    for c in chords:
        rows[score(c, kappa, p)].append(c)

    # Sources are sampled across all rows, not within one row.
    source_sample = chords[::max(1, len(chords) // 18)][:18]
    target_rows = [r for r in sorted(rows) if rows[r]][::max(1, len(rows)//10)][:10]

    tested = 0
    max_fibre = 0

    for i, c1 in enumerate(source_sample):
        for c2 in source_sample[i + 1:]:
            for H in target_rows:
                buckets = defaultdict(int)
                for d in rows[H]:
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
        "n=", n,
        "tested arbitrary-source/target-row cells=", tested,
        "max quotient fibre=", max_fibre,
        "Bezout bound=24",
    )


def main():
    check_prime(23, 12, 1)
    check_prime(47, 16, 2)
    check_prime(59, 18, 3)
    print("C04 arbitrary-source fixed-target-row holonomy regression: PASS")


if __name__ == "__main__":
    main()
