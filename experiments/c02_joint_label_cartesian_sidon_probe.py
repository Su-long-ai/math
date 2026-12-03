#!/usr/bin/env python3
"""Finite-field control probe for the C02 critical (zeta,nu) anti-Sidon successor.

This is a diagnostic, not a proof of a physical scalar counterexample.

For a fixed source chord c=(x,y) and targets d=(z,w) from A^2, compute the
actual live level-weighted B04 voltage
    zeta = (g-h)/(alpha-1)
and the actual one-character B09 quotient phase
    nu = lambda/mu
on the depressed cubic P(X)=X^3+kappa X over primes p == 11 (mod 12).

The script reports:
  * live target count K;
  * number of distinct joint labels;
  * maximum label fibre;
  * relative-label energy in F_p x F_p^*;
  * energy / K^2;
  * energy / (K^4 / (p(p-1))).

At the square-root scale |A|~sqrt(p), a genuinely local anti-Sidon theorem
would need these ratios to grow polynomially.  The control examples instead
stay O(1) for intervals, arithmetic progressions and random sets.
"""

from collections import Counter
import argparse
import random


def inv(a, p):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def P(x, p, kappa):
    return (x * x * x + kappa * x) % p


def joint_label(source, target, p, kappa):
    x, y = source
    z, w = target

    j = (x - y) % p
    k = (z - w) % p
    if j == 0 or k == 0:
        return None

    g = (P(x, p, kappa) - P(y, p, kappa)) % p
    h = (P(z, p, kappa) - P(w, p, kappa)) % p
    if g == 0:
        return None

    delta = (g - h) % p
    alpha = j * inv(k, p) % p
    if alpha == 1:
        return None

    # Correct nonzero-level first B09 phase:
    # lambda = (1-delta/g) alpha - alpha^{-1}.
    lam = (
        (1 - delta * inv(g, p)) * alpha
        - inv(alpha, p)
    ) % p

    # Crossed second B09 phase.
    rho = (P(z, p, kappa) - P(x, p, kappa)) % p
    zx = (z - x) % p
    wy = (w - y) % p
    if rho == 0 or zx == 0 or wy == 0:
        return None

    beta = zx * inv(wy, p) % p
    mu = (
        beta * (1 + delta * inv(rho, p))
        - inv(beta, p)
    ) % p

    if lam == 0 or mu == 0:
        return None

    # Genuine level-weighted B04 voltage.
    zeta = delta * inv(alpha - 1, p) % p
    if zeta == 0:
        return None

    nu = lam * inv(mu, p) % p
    if nu == 0:
        return None

    return zeta, nu


def relative_energy(labels, p):
    mult = Counter(labels)
    rho = Counter()

    for (z1, q1), w1 in mult.items():
        q1_inv = inv(q1, p)
        for (z2, q2), w2 in mult.items():
            h = ((z2 - z1) % p, q2 * q1_inv % p)
            rho[h] += w1 * w2

    E = sum(v * v for v in rho.values())
    K = sum(mult.values())
    U = len(mult)
    max_fibre = max(mult.values(), default=0)
    group_size = p * (p - 1)

    return {
        "K": K,
        "distinct_labels": U,
        "max_fibre": max_fibre,
        "energy": E,
        "energy_over_K2": E / (K * K) if K else 0.0,
        "energy_over_cauchy": (
            E / (K**4 / group_size) if K else 0.0
        ),
    }


def make_set(kind, p, n, seed):
    if kind == "interval":
        return list(range(1, n + 1))
    if kind == "ap":
        start = 7
        step = 13
        return [(start + step * i) % p for i in range(n)]
    if kind == "random":
        rng = random.Random(seed)
        return rng.sample(range(1, p), n)
    raise ValueError(kind)


def run_case(kind, p, n, kappa, seed):
    A = make_set(kind, p, n, seed)
    source = (A[0], A[1])

    labels = []
    for z in A:
        for w in A:
            lab = joint_label(source, (z, w), p, kappa)
            if lab is not None:
                labels.append(lab)

    out = relative_energy(labels, p)
    out.update({
        "kind": kind,
        "p": p,
        "n": n,
        "kappa": kappa,
        "source": source,
    })
    return out


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--p", type=int, default=1019)
    parser.add_argument("--n", type=int, default=31)
    parser.add_argument("--kappa", type=int, default=1)
    parser.add_argument("--seed", type=int, default=1)
    args = parser.parse_args()

    if args.p % 12 != 11:
        raise SystemExit("choose a prime p == 11 (mod 12)")

    for kind in ("interval", "ap", "random"):
        out = run_case(
            kind, args.p, args.n, args.kappa, args.seed
        )
        print(out)


if __name__ == "__main__":
    main()
