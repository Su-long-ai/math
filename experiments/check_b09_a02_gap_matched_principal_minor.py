#!/usr/bin/env python3
"""Finite-field regression for the gap-matched B09 principal-minor checkpoint.

Checks:
1. the literal antisymmetric B09 kernel on one fixed ordinary-gap fibre is
   exactly (F_j(s)-F_j(t))/8;
2. the four-state principal minor factorizes into the two crossed cubic
   differences;
3. sample vertically gap-matched same-level conics have bounded principal
   fibres;
4. on the same samples the full multiplicative ratio has bounded fibres, as
   required by the centered Mellin square-function interface.

This is a regression/normalization check, not the Bezout proof.
"""

from collections import Counter
from itertools import product


def inv(a, p):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def Q(x, y, kappa, p):
    return (x * x + x * y + y * y + kappa) % p


def roots_from_gap_sum(j, s, p):
    h = inv(2, p)
    return ((s + j) * h % p, (s - j) * h % p)


def score_gap(j, s, kappa, p):
    return j * (j * j + 3 * s * s + 4 * kappa) * inv(4, p) % p


def phi_gap(j, s, k, t, kappa, p):
    x, y = roots_from_gap_sum(j, s, p)
    z, w = roots_from_gap_sum(k, t, p)

    q = Q(x, y, kappa, p)
    r = Q(z, w, kappa, p)

    # phi = d(c) * theta = (j*r-k*q)/mu
    numerator = (j * r - k * q) % p

    mu_num = (
        (z - x) * Q(w, y, kappa, p)
        - (w - y) * Q(z, x, kappa, p)
    ) % p
    mu_den = ((z - x) * Q(z, x, kappa, p)) % p

    if mu_num == 0 or mu_den == 0:
        return None

    mu = mu_num * inv(mu_den, p) % p
    return numerator * inv(mu, p) % p


def F(j, s, kappa, p):
    return (
        s**3
        + 3 * j * s * s
        + (3 * j * j + 4 * kappa) * s
    ) % p


def principal_live(j, s, k, t, u, v, kappa, p):
    values = (
        phi_gap(j, s, k, t, kappa, p),
        phi_gap(j, u, k, v, kappa, p),
        phi_gap(j, s, j, u, kappa, p),
        phi_gap(k, t, k, v, kappa, p),
    )
    if any(value is None for value in values):
        return False

    ab, a2b2, aa2, bb2 = values
    return (ab * a2b2 - aa2 * bb2) % p == 0


def ratio_value(j, s, k, t, u, v, kappa, p):
    values = (
        phi_gap(j, u, k, v, kappa, p),
        phi_gap(j, s, j, u, kappa, p),
        phi_gap(k, t, k, v, kappa, p),
    )
    if any(value is None or value == 0 for value in values):
        return None

    a2b2, aa2, bb2 = values
    return a2b2 * inv(aa2, p) * inv(bb2, p) % p


def check_fixed_gap_identity():
    checks = 0
    for p in (101, 103):
        for kappa in (0, 1, 5, 17):
            for j in (1, 2, 7):
                for s, t in ((3, 11), (4, 19), (8, 23), (12, 29)):
                    phi = phi_gap(j, s, j, t, kappa, p)
                    if phi is None:
                        continue
                    rhs = (
                        (F(j, s, kappa, p) - F(j, t, kappa, p))
                        * inv(8, p)
                    ) % p
                    assert phi == rhs
                    checks += 1
    return checks


def check_principal_factorization():
    checks = 0
    for p in (101, 103):
        for kappa in (0, 1, 5):
            for j in (1, 2, 7):
                for sums in ((3, 11, 17, 29), (4, 9, 20, 31)):
                    s0, s1, s2, s3 = sums
                    values = (
                        phi_gap(j, s0, j, s1, kappa, p),
                        phi_gap(j, s2, j, s3, kappa, p),
                        phi_gap(j, s0, j, s2, kappa, p),
                        phi_gap(j, s1, j, s3, kappa, p),
                    )
                    if any(value is None for value in values):
                        continue

                    lhs = (
                        values[0] * values[1]
                        - values[2] * values[3]
                    ) % p
                    rhs = (
                        (F(j, s0, kappa, p) - F(j, s3, kappa, p))
                        * (F(j, s2, kappa, p) - F(j, s1, kappa, p))
                        * inv(64, p)
                    ) % p
                    assert lhs == rhs
                    checks += 1
    return checks


def check_gap_matched_samples():
    samples = (
        (1, 1, 2, 1),
        (1, 1, 2, 2),
        (1, 3, 2, 1),
        (2, 3, 5, 4),
    )

    tested = 0
    max_principal_fibre = 0
    max_ratio_fibre = 0

    for p in (101, 103):
        for kappa in (0, 1, 5, 17):
            for j, s, k, t in samples:
                if (j * s * s - k * t * t) % p == 0:
                    continue

                D = (
                    score_gap(k, t, kappa, p)
                    - score_gap(j, s, kappa, p)
                ) % p
                if D == 0:
                    continue

                principal_count = 0
                ratio_counts = Counter()

                for u, v in product(range(p), repeat=2):
                    if (
                        j * (u * u - s * s)
                        - k * (v * v - t * t)
                    ) % p:
                        continue

                    if principal_live(j, s, k, t, u, v, kappa, p):
                        principal_count += 1

                    ratio = ratio_value(j, s, k, t, u, v, kappa, p)
                    if ratio not in (None, 0):
                        ratio_counts[ratio] += 1

                sample_max_ratio = max(ratio_counts.values(), default=0)

                # The proof gives absolute Bezout constants off the exceptional
                # carrier. These concrete regular samples are much smaller;
                # keep loose ceilings to catch normalization/algebra errors.
                assert principal_count <= 64
                assert sample_max_ratio <= 16

                max_principal_fibre = max(
                    max_principal_fibre, principal_count
                )
                max_ratio_fibre = max(
                    max_ratio_fibre, sample_max_ratio
                )
                tested += 1

    return tested, max_principal_fibre, max_ratio_fibre


def main():
    fixed = check_fixed_gap_identity()
    factored = check_principal_factorization()
    tested, max_principal, max_ratio = check_gap_matched_samples()

    print(
        "PASS gap-matched B09 principal minor:",
        f"fixed_gap_identities={fixed},",
        f"minor_factorizations={factored},",
        f"gap_matched_samples={tested},",
        f"max_live_principal_fibre={max_principal},",
        f"max_live_ratio_fibre={max_ratio}",
    )


if __name__ == "__main__":
    main()
