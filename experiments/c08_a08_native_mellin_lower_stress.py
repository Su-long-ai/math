#!/usr/bin/env python3
"""C08 native A08 Mellin-participation stress with true reciprocal row weights.

Pure standard library.
"""

from collections import Counter, defaultdict
from fractions import Fraction

P0 = 10007
R = 100
BASE = (5661696, 10893168, 54336, 2808)
DIR = (289, 78, 2809, 2808)
CARRY = 1111111014653925143040


def P(x):
    return x ** 3


def inv(a, p):
    a %= p
    assert a
    return pow(a, p - 2, p)


def theta(c, d, p):
    x, y = c
    z, w = d

    g = (P(x) - P(y)) % p
    h = (P(z) - P(w)) % p
    assert g and h and g != h

    j = (x - y) % p
    r = (z - w) % p
    alpha = j * inv(r, p) % p
    assert alpha not in (0, 1)

    lam = (h * inv(g, p) * alpha - inv(alpha, p)) % p
    assert lam

    def Q(a, b):
        return (a * a + a * b + b * b) % p

    num = ((z - x) * Q(w, y) - (w - y) * Q(z, x)) % p
    den = (P(z) - P(x)) % p
    assert num and den

    mu = num * inv(den, p) % p
    assert mu

    return lam * inv(mu, p) % p


def main():
    p = P0
    t0 = -CARRY * p ** 3

    records = []
    roots = []

    for rr in range(1, R + 1):
        vals = tuple(p * BASE[i] + rr * DIR[i] for i in range(4))
        x, y, z, w = vals

        assert (P(x) - P(y)) - (P(z) - P(w)) == t0

        g = (P(x) - P(y)) % p
        records.append((vals, g, rr))
        roots.extend(vals)

    assert len(set(roots)) == 4 * R
    assert len({g for _, g, _ in records}) == R

    A = list(set(roots))

    # True full row populations on the complete physical root set.
    N = Counter()
    for x in A:
        px = P(x)
        for y in A:
            if x == y:
                continue
            N[(px - P(y)) % p] += 1

    selected_N = [N[g] for _, g, _ in records]
    assert min(selected_N) == 9
    assert max(selected_N) == 29

    phase_mass = defaultdict(Fraction)
    phase_count = Counter()
    S = Fraction(0, 1)

    for i, (vi, gi, _) in enumerate(records):
        qi = ((vi[0], vi[1]), (vi[2], vi[3]))

        for j, (vj, gj, _) in enumerate(records):
            if i == j:
                continue

            assert not (set(vi) & set(vj))

            qj = ((vj[0], vj[1]), (vj[2], vj[3]))

            phase = (
                theta(qi[0], qj[0], p)
                * theta(qi[1], qj[1], p)
            ) % p
            assert phase

            weight = Fraction(1, N[gi] * N[gj])

            phase_mass[phase] += weight
            phase_count[phase] += 1
            S += weight

    E = sum(v * v for v in phase_mass.values())
    principal = S * S / (p - 1)
    nonprincipal = E - principal
    n = 4 * R

    assert len(phase_mass) == 3531
    assert max(phase_count.values()) == 66

    # Exact inequality: this native family is vastly below the CP48 scale.
    assert E < S
    assert E * 100000 < n * n * S

    print("p =", p)
    print("records =", R)
    print("physical roots n =", n)
    print("selected row population range =", (min(selected_N), max(selected_N)))
    print("phase support =", len(phase_mass))
    print("max unweighted phase cell =", max(phase_count.values()))
    print("max weighted phase cell =", float(max(phase_mass.values())))
    print("S =", float(S))
    print("E_character =", float(E))
    print("E_principal =", float(principal))
    print("E_nonprincipal =", float(nonprincipal))
    print("E/(n^2 S) =", float(E / (n * n * S)))
    print("PASS native A08 scalar-to-Mellin lower stress")


if __name__ == "__main__":
    main()
