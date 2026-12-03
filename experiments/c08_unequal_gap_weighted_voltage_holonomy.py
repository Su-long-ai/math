#!/usr/bin/env python3
"""Finite-field regression for the unequal-source-gap branch of the
physical weighted-voltage + single-character quotient-holonomy fibre.

For P(X)=X^3+kappa X over F_11, exhaust every nonzero kappa, every ordered
pair of live source chords with different directed gaps, and every live
target chord.  Count fibres of

    ( theta(c2,d)/theta(c1,d),
      W(c1,d)-W(c2,d) ),

where theta=lambda/mu is the actual B09 single-character quotient phase and

    W(c,d)=(G(c)-G(d)) * q/(j-q)

is the genuine level-weighted B04 edge voltage.

The companion checkpoint proves algebraically that no positive-dimensional
common component exists when j1 != j2, so the geometric fibre is <= 32 by
Bezout.  This exhaustive small-prime run observes the sharper maximum 4.
"""

from collections import defaultdict

P = 11


def inv(a, p=P):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def poly(x, kappa, p=P):
    return (x**3 + kappa * x) % p


def score(c, kappa, p=P):
    x, y = c
    return (poly(x, kappa, p) - poly(y, kappa, p)) % p


def theta(c, d, kappa, p=P):
    x, y = c
    z, w = d

    # One B09 transition must be fully four-root generic.
    if len({x, y, z, w}) < 4:
        return None

    j = (x - y) % p
    q = (z - w) % p
    if not j or not q:
        return None

    g = score(c, kappa, p)
    h = score(d, kappa, p)
    if not g or not h:
        return None

    delta = (g - h) % p
    alpha = j * inv(q, p) % p
    lam = (
        alpha * (1 - delta * inv(g, p)) - inv(alpha, p)
    ) % p

    k = (z - x) % p
    kp = (w - y) % p
    rho = (poly(z, kappa, p) - poly(x, kappa, p)) % p
    if not k or not kp or not rho or (rho + delta) % p == 0:
        return None

    beta = k * inv(kp, p) % p
    mu = (
        beta * (1 + delta * inv(rho, p)) - inv(beta, p)
    ) % p

    if not lam or not mu:
        return None

    return lam * inv(mu, p) % p


def weighted_voltage(c, d, kappa, p=P):
    j = (c[0] - c[1]) % p
    q = (d[0] - d[1]) % p
    den = (j - q) % p
    if not q or not den:
        return None
    return (
        (score(c, kappa, p) - score(d, kappa, p))
        * q
        * inv(den, p)
    ) % p


def check(kappa, p=P):
    chords = [
        (x, y)
        for x in range(p)
        for y in range(p)
        if x != y and score((x, y), kappa, p) != 0
    ]

    max_fibre = 0
    witness = None

    for c1 in chords:
        j1 = (c1[0] - c1[1]) % p
        for c2 in chords:
            if c2 == c1:
                continue
            j2 = (c2[0] - c2[1]) % p
            if j1 == j2:
                continue

            cells = defaultdict(int)

            for d in chords:
                t1 = theta(c1, d, kappa, p)
                if t1 is None:
                    continue
                t2 = theta(c2, d, kappa, p)
                if t2 is None:
                    continue

                w1 = weighted_voltage(c1, d, kappa, p)
                w2 = weighted_voltage(c2, d, kappa, p)
                if w1 is None or w2 is None:
                    continue

                key = (
                    t2 * inv(t1, p) % p,
                    (w1 - w2) % p,
                )
                cells[key] += 1

            if cells:
                key = max(cells, key=cells.get)
                local = cells[key]
                if local > max_fibre:
                    max_fibre = local
                    witness = (c1, c2, key)

    assert max_fibre <= 32
    return max_fibre, witness


if __name__ == "__main__":
    maxima = {}
    for kappa in range(1, P):
        maxima[kappa] = check(kappa)

    observed = max(v[0] for v in maxima.values())
    assert observed <= 4

    print("PASS: unequal-gap live joint fibres <= 32 (observed max 4)")
    print(maxima)
