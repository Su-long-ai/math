#!/usr/bin/env python3
"""C04 checkpoint 24: single-character quotient-phase regression."""

from collections import defaultdict


def inv(a, p):
    return pow(a % p, -1, p)


def Q(a, b, kappa, p):
    return (a * a + a * b + b * b + kappa) % p


def phase_pair(c, d, kappa, p):
    x, y = c
    z, w = d

    j = (x - y) % p
    kd = (z - w) % p
    if j == 0 or kd == 0:
        return None

    qs = Q(x, y, kappa, p)
    qt = Q(z, w, kappa, p)
    g = j * qs % p
    if g == 0:
        return None

    lam = (qt * inv(qs, p) - kd * inv(j, p)) % p
    if lam == 0:
        return None

    zx = (z - x) % p
    wy = (w - y) % p
    qzx = Q(z, x, kappa, p)
    if zx == 0 or qzx == 0:
        return None

    num = (zx * Q(w, y, kappa, p) - wy * qzx) % p
    den = zx * qzx % p
    mu = num * inv(den, p) % p
    if mu == 0:
        return None

    return lam, mu


def theta(c, d, kappa, p):
    out = phase_pair(c, d, kappa, p)
    if out is None:
        return None
    lam, mu = out
    return lam * inv(mu, p) % p


def check_rooted_levels(p, n, kappa):
    A = list(range(1, n + 1))
    chords = [(x, y) for x in A for y in A if x != y]

    clean_pairs = 0
    max_level = 0

    # Sample a deterministic spread of distinct source pairs.
    source_pairs = []
    step = max(1, len(chords) // 12)
    sampled = chords[::step][:12]
    for c1 in sampled:
        for c2 in sampled:
            if c1 != c2:
                source_pairs.append((c1, c2))

    for c1, c2 in source_pairs:
        buckets = defaultdict(int)

        for d in chords:
            t1 = theta(c1, d, kappa, p)
            t2 = theta(c2, d, kappa, p)
            if t1 is None or t2 is None:
                continue
            F = t2 * inv(t1, p) % p
            buckets[F] += 1

        if not buckets:
            continue

        clean_pairs += 1
        local_max = max(buckets.values())
        max_level = max(max_level, local_max)

        # The theorem gives <= 8|A| on every nonzero level.
        assert local_max <= 8 * n

    assert clean_pairs > 0
    print(
        "p=", p,
        "n=", n,
        "source-pairs=", clean_pairs,
        "max rooted level=", max_level,
        "bound=", 8 * n,
    )


def main():
    check_rooted_levels(101, 10, 1)
    check_rooted_levels(211, 12, 2)
    print("C04 single-character quotient-phase regression: PASS")


if __name__ == "__main__":
    main()
