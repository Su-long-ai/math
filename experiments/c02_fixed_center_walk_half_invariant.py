#!/usr/bin/env python3
"""Finite-field regression for C02 fixed-center walk half-invariant fibre.

Checks the genuine depressed-cubic level-weighted voltage and the reduced
one-character quotient phase on deterministic clean fixtures.  The proof is
in checkpoints/c02-fixed-center-walk-half-invariant-fibre.md.
"""
from collections import Counter
from itertools import permutations
from random import Random


def inv(a, p):
    return pow(a % p, -1, p)


def P(x, kappa, p):
    return (x**3 + kappa*x) % p


def score(x, y, kappa, p):
    return (P(x, kappa, p) - P(y, kappa, p)) % p


def phase_num_den(x, y, z, w, kappa, p):
    # Fixed-boundary quotient phase numerator/denominator from the C02
    # fixed-boundary codegree checkpoint.
    N = (
        (y-x)*w*w
        + (-kappa-x*x-x*y-x*z-y*y+y*z)*w
        + (-kappa*x+kappa*y+kappa*z+x*x*z+x*y*z-x*z*z+y*y*z+y*z*z)
    ) % p
    D = (
        (z-x)*w*w
        + (-kappa-x*x-x*y-x*z+y*z-z*z)*w
        + (-kappa*x+kappa*y+kappa*z+x*x*y-x*y*y+x*y*z+y*y*z+y*z*z)
    ) % p
    return N, D


def edge_invariant(x, y, z, w, kappa, p):
    j = (x-y) % p
    q = (z-w) % p
    if j == 0 or q == 0 or (j-q) % p == 0:
        return None

    # Four physical roots on one crossed transition must be distinct.
    if len({x, y, z, w}) < 4:
        return None

    g = score(x, y, kappa, p)
    gd = score(z, w, kappa, p)
    zeta = ((g-gd) * q * inv(j-q, p)) % p

    N, D = phase_num_den(x, y, z, w, kappa, p)
    if N == 0 or D == 0:
        return None
    nu = (N * inv(D, p)) % p
    return zeta, nu


def half_fibres(p, kappa, x, y1, y2, z1, z2):
    vals = Counter()
    for w1 in range(p):
        e1 = edge_invariant(x, y1, z1, w1, kappa, p)
        if e1 is None:
            continue
        for w2 in range(p):
            e2 = edge_invariant(x, y2, z2, w2, kappa, p)
            if e2 is None:
                continue

            # Internal target chords should also be disjoint in the clean
            # two-port fixture.
            if len({z1, w1, z2, w2}) < 4:
                continue

            Z = (e1[0] + e2[0]) % p
            Q = (e1[1] * e2[1]) % p
            vals[(Z, Q)] += 1
    return vals


def check_pole_formula(p, kappa, x, y, z):
    j = (x-y) % p
    # A(j)=3 j^2 (x-z)(y+z)
    lhs = (
        j * score(x, y, kappa, p)
        - j*j*(j*j - 3*z*j + 3*z*z + kappa)
    ) % p
    rhs = (3*j*j*(x-z)*(y+z)) % p
    assert lhs == rhs


def check_no_fp_linear_component(p, x, y1, y2, z1, z2):
    # On p == 2 mod 3 the unique s with s^3=-1 is s=-1.
    roots = [s for s in range(1, p) if (s**3 + 1) % p == 0]
    assert roots == [p-1]

    j1 = (x-y1) % p
    j2 = (x-y2) % p
    S = (j1+j2) % p

    # A live F_p (1,1) voltage component would force both coefficient
    # identities below.
    quad = (3*(z1+z2) - 4*S) % p
    linear = (S * (3*z1 - 2*S)) % p
    assert not (quad == 0 and linear == 0), (
        "unexpected clean F_p (1,1) voltage component",
        p, x, y1, y2, z1, z2,
    )


def run_fixture(p, kappa, roots):
    x, y1, y2, z1, z2 = roots
    assert len(set(roots)) == 5
    # Use the positive-tail integer representatives; avoid the one modular
    # antipodal boundary possibility in the symbolic clean check.
    assert z1 != z2
    check_pole_formula(p, kappa, x, y1, z1)
    check_pole_formula(p, kappa, x, y2, z2)
    check_no_fp_linear_component(p, x, y1, y2, z1, z2)

    vals = half_fibres(p, kappa, x, y1, y2, z1, z2)
    max_fibre = max(vals.values(), default=0)
    # The proof gives an absolute O(1) bound; 24 is the crude ledger
    # constant recorded in the checkpoint.
    assert max_fibre <= 24, (p, kappa, roots, max_fibre)
    return max_fibre, len(vals)


def main():
    rng = Random(20261203)
    global_max = 0

    for p in (11, 23, 47, 59):
        assert p % 12 == 11
        fixtures = []

        # Deterministic hand fixtures.
        base = list(range(1, min(p, 10)))
        for tup in permutations(base, 5):
            fixtures.append(tup)
            if len(fixtures) >= 8:
                break

        # Reproducible random clean fixtures.
        for _ in range(24):
            fixtures.append(tuple(rng.sample(range(1, p), 5)))

        for idx, roots in enumerate(fixtures):
            kappa = (7*idx + 3) % p
            mx, cells = run_fixture(p, kappa, roots)
            global_max = max(global_max, mx)

    print("C02 fixed-center walk half-invariant regression: PASS")
    print("maximum observed (Z,Q) fibre:", global_max)


if __name__ == "__main__":
    main()
