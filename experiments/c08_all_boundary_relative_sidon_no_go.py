#!/usr/bin/env python3
"""C08 regression: the all-boundary two-source relative (voltage,phase)
map need not be Sidon-scale.

Physical finite-field witness:
  P(X)=X^3+X over F_23,
  c1=(19,4), c2=(5,8).

On the live chart, the fixed quotient-holonomy value Q=14 occurs for
30 target chords and realizes 15 distinct relative voltages H. Choosing
one target for each H gives a 15-point subset of the horizontal group
coset F_23 x {14}. Its relative-label energy is 2247, versus Sidon scale
15^2=225 and Cauchy floor 15^4/23 ~= 2201.

This does NOT impose the later exact-t outer-record provenance. It is a
sharp negative control: bounded all-boundary fibres alone cannot imply a
relative-Sidon theorem for the center-pair label image.
"""

from collections import Counter, defaultdict

P = 23
KAPPA = 1


def inv(a, p=P):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, p - 2, p)


def poly(x, kappa=KAPPA, p=P):
    return (x**3 + kappa*x) % p


def score(c, kappa=KAPPA, p=P):
    x, y = c
    return (poly(x, kappa, p) - poly(y, kappa, p)) % p


def theta(c, d, kappa=KAPPA, p=P):
    x, y = c
    z, w = d
    if len({x, y, z, w}) < 4:
        return None

    j = (x-y) % p
    q = (z-w) % p
    if not j or not q:
        return None

    g = score(c, kappa, p)
    h = score(d, kappa, p)
    if not g or not h:
        return None

    delta = (g-h) % p
    alpha = j * inv(q, p) % p
    lam = (
        alpha * (1 - delta*inv(g, p)) - inv(alpha, p)
    ) % p

    kk = (z-x) % p
    kp = (w-y) % p
    rho = (poly(z, kappa, p) - poly(x, kappa, p)) % p
    if not kk or not kp or not rho or (rho+delta) % p == 0:
        return None

    beta = kk * inv(kp, p) % p
    mu = (
        beta * (1 + delta*inv(rho, p)) - inv(beta, p)
    ) % p

    if not lam or not mu:
        return None
    return lam * inv(mu, p) % p


def voltage(c, d, kappa=KAPPA, p=P):
    j = (c[0]-c[1]) % p
    q = (d[0]-d[1]) % p
    den = (j-q) % p
    if not q or not den:
        return None
    return (
        (score(c, kappa, p)-score(d, kappa, p))
        * q * inv(den, p)
    ) % p


def relative_label(c1, c2, d):
    t1 = theta(c1, d)
    t2 = theta(c2, d)
    if t1 is None or t2 is None:
        return None
    w1 = voltage(c1, d)
    w2 = voltage(c2, d)
    if w1 is None or w2 is None:
        return None
    qphase = t2 * inv(t1) % P
    hvoltage = (w1-w2) % P
    return hvoltage, qphase


def additive_energy(values):
    diff = Counter((a-b) % P for a in values for b in values)
    return sum(v*v for v in diff.values())


def main():
    c1 = (19, 4)
    c2 = (5, 8)
    q0 = 14

    targets = []
    by_h = defaultdict(list)

    for z in range(P):
        for w in range(P):
            if z == w:
                continue
            d = (z, w)
            lab = relative_label(c1, c2, d)
            if lab is None:
                continue
            h, q = lab
            if q == q0:
                targets.append((h, d))
                by_h[h].append(d)

    assert len(targets) == 30
    assert len(by_h) == 15
    assert max(map(len, by_h.values())) <= 3

    hs = sorted(by_h)
    assert hs == [0,1,2,3,5,6,7,9,10,13,14,15,16,17,20]

    e = additive_energy(hs)
    assert e == 2247
    assert e > 9 * len(hs)**2

    # Since all labels have the same multiplicative coordinate q0,
    # group-relative energy in F_p x F_p^* is exactly additive energy of H.
    cauchy_floor = len(hs)**4 / P
    assert e >= cauchy_floor

    print("sources", c1, c2)
    print("fixed_phase", q0)
    print("live_targets", len(targets))
    print("distinct_voltages", len(hs))
    print("voltage_set", hs)
    print("relative_energy", e)
    print("sidon_scale", len(hs)**2)
    print("cauchy_floor", cauchy_floor)
    print("all_boundary_relative_sidon_no_go=PASS")


if __name__ == "__main__":
    main()
