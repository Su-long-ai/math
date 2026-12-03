#!/usr/bin/env python3
"""Finite regression for the equal-source-gap branch of the genuine
weighted-voltage + single-character holonomy fibre.

For P(X)=X^3+kappa X over F_11:
- a fixed directed gap and exact score has at most two source chords;
- for two distinct same-gap sources with different scores, on the live
  nonzero B09 phase chart, each joint cell
      (theta(c2,d)/theta(c1,d),
       W(c1,d)-W(c2,d))
  contains at most seven target chords;
- if a centered source chord satisfies 4*kappa+3*j^2=0, the only algebraic
  candidate line q=-2j for a holonomy identity has mu=0 and is therefore
  outside the live nonzero-phase chart.

The companion checkpoint proves these assertions symbolically.
"""

from collections import defaultdict


P_MOD = 11


def inv(a, p=P_MOD):
    a %= p
    if not a:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def poly(x, kappa, p=P_MOD):
    return (x**3 + kappa * x) % p


def score(c, kappa, p=P_MOD):
    x, y = c
    return (poly(x, kappa, p) - poly(y, kappa, p)) % p


def b09_theta_mu(c, d, kappa, p=P_MOD):
    x, y = c
    z, w = d
    if len({x, y, z, w}) < 4:
        return None

    j = (x - y) % p
    q = (z - w) % p
    if not j or not q or (j - q) % p == 0:
        return None

    gc = score(c, kappa, p)
    gd = score(d, kappa, p)
    if gc == 0 or gd == 0:
        return None

    delta = (gc - gd) % p
    alpha = j * inv(q, p) % p
    lam = (alpha * (1 - delta * inv(gc, p)) - inv(alpha, p)) % p

    k = (z - x) % p
    kp = (w - y) % p
    rho = (poly(z, kappa, p) - poly(x, kappa, p)) % p
    if not k or not kp or not rho or (rho + delta) % p == 0:
        return None

    beta = k * inv(kp, p) % p
    mu = (beta * (1 + delta * inv(rho, p)) - inv(beta, p)) % p

    if lam == 0 or mu == 0:
        return None

    return lam * inv(mu, p) % p, mu


def weighted_voltage(c, d, kappa, p=P_MOD):
    x, y = c
    z, w = d
    j = (x - y) % p
    q = (z - w) % p
    if not q or (j - q) % p == 0:
        return None
    t = (score(c, kappa, p) - score(d, kappa, p)) % p
    return t * q * inv(j - q, p) % p


def check_kappa(kappa, p=P_MOD):
    chords = [(x, y) for x in range(p) for y in range(p) if x != y]

    # Fixed (gap, score) source cells are quadratic in the basepoint.
    cells = defaultdict(list)
    for c in chords:
        cells[((c[0] - c[1]) % p, score(c, kappa, p))].append(c)
    assert max(map(len, cells.values())) <= 2

    max_live_fibre = 0

    # Only equal-gap source pairs are audited here.
    by_gap = defaultdict(list)
    for c in chords:
        by_gap[(c[0] - c[1]) % p].append(c)

    for j, sources in by_gap.items():
        for i, c1 in enumerate(sources):
            for c2 in sources[i + 1 :]:
                if score(c1, kappa, p) == score(c2, kappa, p):
                    continue

                counts = defaultdict(int)
                for d in chords:
                    ph1 = b09_theta_mu(c1, d, kappa, p)
                    ph2 = b09_theta_mu(c2, d, kappa, p)
                    if ph1 is None or ph2 is None:
                        continue
                    theta1, _ = ph1
                    theta2, _ = ph2
                    w1 = weighted_voltage(c1, d, kappa, p)
                    w2 = weighted_voltage(c2, d, kappa, p)
                    if w1 is None or w2 is None:
                        continue
                    key = (theta2 * inv(theta1, p) % p, (w1 - w2) % p)
                    counts[key] += 1

                if counts:
                    max_live_fibre = max(max_live_fibre, max(counts.values()))

    assert max_live_fibre <= 7

    # Critical centered chord audit.
    two_inv = inv(2, p)
    for j in range(1, p):
        if (4 * kappa + 3 * j * j) % p:
            continue
        x = j * two_inv % p
        y = (-j * two_inv) % p
        c = (x, y)
        q = (-2 * j) % p
        for z in range(p):
            w = (z - q) % p
            d = (z, w)
            # When denominators are live, the switched phase mu must vanish.
            # Recompute without rejecting mu=0.
            if len({x, y, z, w}) < 4:
                continue
            gc = score(c, kappa, p)
            gd = score(d, kappa, p)
            if gc == 0 or gd == 0:
                continue
            delta = (gc - gd) % p
            k = (z - x) % p
            kp = (w - y) % p
            rho = (poly(z, kappa, p) - poly(x, kappa, p)) % p
            if not k or not kp or not rho or (rho + delta) % p == 0:
                continue
            beta = k * inv(kp, p) % p
            mu = (beta * (1 + delta * inv(rho, p)) - inv(beta, p)) % p
            assert mu == 0

    return max_live_fibre


if __name__ == "__main__":
    maxima = {}
    for kappa in range(1, P_MOD):
        maxima[kappa] = check_kappa(kappa)
    print("PASS: equal-gap live joint fibres <= 7 for all nonzero kappa mod 11")
    print(maxima)
