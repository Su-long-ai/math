#!/usr/bin/env python3
"""Finite-field regression for the exact B09/A02 moving-denominator Fourier lift.

Checks:
1. 12R = h^4 + 3q^2 + 4*kappa*h^2 - 4*h*tau.
2. The general depressed-cubic rectangle switching identity.
3. The same-level moving-denominator numerator A = 2(a-b)Delta.
4. Exact 2D Fourier synthesis of e_p(xi*A/D) in the cyclotomic group ring.
5. Orthogonality / norm p of the corrected two-dimensional Fourier kernel.
6. At most two ordered pair residues for one nonzero (pair-sum, pair-score) state.

This is a finite algebra/normalization regression, not an asymptotic proof.
"""

from collections import Counter, defaultdict
from itertools import product
import random


def inv(a, p):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def P(x, kappa, p):
    return (x**3 + kappa * x) % p


def pair_labels(pair, kappa, p):
    x, w = pair
    s = (x + w) % p
    q = (x * x + w * w) % p
    t = (P(x, kappa, p) + P(w, kappa, p)) % p
    return s, q, t


def edge_labels(U, V, kappa, p):
    x, w = U
    y, z = V
    su, qu, tu = pair_labels(U, kappa, p)
    sv, qv, tv = pair_labels(V, kappa, p)
    h = (su - sv) % p
    q = (qu - qv) % p
    tau = (tu - tv) % p
    R = ((x - y) * (x - z) * (w - y) * (w - z)) % p
    F = (6 * R - inv(2, p) * (h**4 + 3 * q * q + 4 * kappa * h * h)) % p
    return h, q, tau, R, F


def curl(vals, p):
    f00, f01, f10, f11 = vals
    return (f00 - f01 - f10 + f11) % p


def K0(h, a, b, p):
    return (
        6 * h * h
        + 6 * h * (a + b)
        + 2 * a * a
        + 3 * a * b
        + 2 * b * b
    ) % p


def check_edge_identity():
    checked = 0
    for p in (5, 7, 11):
        for kappa in (0, 1, 3):
            for x, w, y, z in product(range(p), repeat=4):
                h, q, tau, R, F = edge_labels((x, w), (y, z), kappa, p)
                rhs = (h**4 + 3 * q * q + 4 * kappa * h * h - 4 * h * tau) % p
                assert (12 * R - rhs) % p == 0
                assert (F + 2 * h * tau) % p == 0
                checked += 1
    return checked


def check_rectangle_identity():
    rng = random.Random(20261204)
    checked = 0
    same_level = 0
    for p in (7, 11, 13, 17):
        for kappa in (0, 2, 5):
            pairs = list(product(range(p), repeat=2))
            # Random rectangles test the arbitrary-level identity.
            for _ in range(4000):
                U0, U1, V0, V1 = [rng.choice(pairs) for _ in range(4)]
                su0, qu0, tu0 = pair_labels(U0, kappa, p)
                su1, qu1, tu1 = pair_labels(U1, kappa, p)
                sv0, qv0, tv0 = pair_labels(V0, kappa, p)
                sv1, qv1, tv1 = pair_labels(V1, kappa, p)

                a = (su1 - su0) % p
                b = (sv0 - sv1) % p
                c = (qu1 - qu0) % p
                d = (qv0 - qv1) % p
                alpha = (tu1 - tu0) % p
                beta = (tv1 - tv0) % p
                h = (su0 - sv0) % p

                edges = [
                    edge_labels(U0, V0, kappa, p),
                    edge_labels(U0, V1, kappa, p),
                    edge_labels(U1, V0, kappa, p),
                    edge_labels(U1, V1, kappa, p),
                ]
                dR = curl([e[3] for e in edges], p)
                dF = curl([e[4] for e in edges], p)

                rhs = (
                    a * b * (K0(h, a, b, p) + 4 * kappa)
                    + 2 * a * beta
                    - 2 * b * alpha
                    + 3 * c * d
                ) % p
                assert (6 * dR - rhs) % p == 0
                assert (dF - (2 * a * beta - 2 * b * alpha)) % p == 0
                checked += 1

            # Build genuine same-level transition pairs alpha=beta.
            trans = defaultdict(list)
            live_pairs = [u for u in pairs if pair_labels(u, kappa, p)[0] != 0]
            for U0 in live_pairs:
                t0 = pair_labels(U0, kappa, p)[2]
                for U1 in live_pairs:
                    t1 = pair_labels(U1, kappa, p)[2]
                    trans[(t1 - t0) % p].append((U0, U1))
            for alpha, bank in trans.items():
                if alpha == 0 or not bank:
                    continue
                for _ in range(min(100, len(bank) ** 2)):
                    U0, U1 = rng.choice(bank)
                    V0, V1 = rng.choice(bank)
                    su0 = pair_labels(U0, kappa, p)[0]
                    su1 = pair_labels(U1, kappa, p)[0]
                    sv0 = pair_labels(V0, kappa, p)[0]
                    sv1 = pair_labels(V1, kappa, p)[0]
                    a = (su1 - su0) % p
                    b = (sv0 - sv1) % p
                    Dhalf = (a - b) % p
                    edges = [
                        edge_labels(U0, V0, kappa, p),
                        edge_labels(U0, V1, kappa, p),
                        edge_labels(U1, V0, kappa, p),
                        edge_labels(U1, V1, kappa, p),
                    ]
                    A = curl([e[4] for e in edges], p)
                    assert (A - 2 * Dhalf * alpha) % p == 0
                    same_level += 1
    return checked, same_level


def check_fourier_synthesis():
    checked = 0
    for p in (5, 7, 11):
        for xi in range(1, p):
            for A in range(p):
                for D in range(1, p):
                    counts = Counter()
                    for lam in range(1, p):
                        ilam = inv(lam, p)
                        for mu in range(p):
                            e = (lam * A + mu * D - mu * xi * ilam) % p
                            counts[e] += 1
                    target = (xi * A * inv(D, p)) % p
                    # Equality in Z[zeta_p]/(1+...+zeta_p^{p-1}):
                    # counts - p*delta_target must be a constant vector.
                    residual = [
                        counts[e] - (p if e == target else 0)
                        for e in range(p)
                    ]
                    assert len(set(residual)) == 1
                    checked += 1
    return checked


def check_fourier_kernel_orthogonality():
    checked = 0
    for p in (5, 7):
        states = list(product(range(p), repeat=2))
        for lam in range(1, p):
            for X, T in states:
                for X2, T2 in states:
                    counts = Counter()
                    for Y, S in states:
                        e = (
                            2 * lam * ((X - X2) * S + Y * (T - T2))
                        ) % p
                        counts[e] += 1
                    if (X, T) == (X2, T2):
                        assert counts[0] == p * p
                        assert sum(counts[e] for e in range(1, p)) == 0
                    else:
                        # A nonzero linear form on F_p^2 is uniform.
                        assert all(counts[e] == p for e in range(p))
                    checked += 1
    return checked


def check_pair_state_fibre():
    checked = 0
    for p in (5, 7, 11, 13):
        for kappa in (0, 1, 4):
            buckets = defaultdict(int)
            for x, w in product(range(p), repeat=2):
                s, _, t = pair_labels((x, w), kappa, p)
                if s != 0:
                    buckets[(s, t)] += 1
            assert buckets
            assert max(buckets.values()) <= 2
            checked += len(buckets)
    return checked


def main():
    e = check_edge_identity()
    r, s = check_rectangle_identity()
    f = check_fourier_synthesis()
    g = check_fourier_kernel_orthogonality()
    b = check_pair_state_fibre()
    print(
        "PASS moving-denominator scalar Fourier lift:",
        f"edge={e}, rectangle={r}, same_level={s}, "
        f"quotient_fourier={f}, gram={g}, pair_fibres={b}",
    )


if __name__ == "__main__":
    main()
