#!/usr/bin/env python3
"""Exact A04 -> A01 prime transport through the alternate pair-sum matching.

The B09 conic uses the crossed transitions, whose levels need not be
divisible by the original first prime.  The same eight roots admit a second
pairing in which the original first prime divides two opposite pair-score
differences.  This regression checks both pairings and their coefficient
identity on exhaustive small exact cells.
"""
from collections import defaultdict, Counter
from itertools import permutations
from math import isclose


def P(x):
    return x * x * x + x


def qform(x, y):
    return x * x + x * y + y * y + 1


def phase_data(record, p):
    x, y, z, w = record
    g = (P(x) - P(y)) % p
    rho = (P(z) - P(x)) % p
    assert g and rho
    j, jp = (x - y) % p, (z - w) % p
    k, kp = (z - x) % p, (w - y) % p
    omega = (j * qform(z, w) - jp * qform(x, y)) % p
    omega_x = (k * qform(w, y) - kp * qform(z, x)) % p
    lam = omega * pow(g, -1, p) % p
    mu = omega_x * pow(rho, -1, p) % p
    paired = (omega + omega_x) % p
    exact_pairing = (x - w) * (y - z) * (x + w - y - z) % p
    assert paired == exact_pairing
    assert (lam * g + mu * rho) % p == paired
    return g, rho, lam, mu, omega, omega_x


def verify_atom(p, first, second):
    x, y, xp, yp, g = first
    u, v, up, vp, h = second
    t = P(x) - P(y) - P(xp) + P(yp)
    assert t and t % p == 0
    assert P(u) - P(v) - P(up) + P(vp) == t
    assert g and h and g != h
    assert len(set((x, y, xp, yp, u, v, up, vp))) == 8

    # Alternate pairing: these are the genuine A01 p-marked edges.
    U0, V0 = (x, yp), (y, xp)
    U1, V1 = (up, v), (vp, u)
    T = lambda pair: P(pair[0]) + P(pair[1])
    t0, t1 = T(U0) - T(V0), T(U1) - T(V1)
    assert t0 == t and t1 == -t
    assert T(U0) + T(U1) == T(V0) + T(V1)
    assert t0 % p == 0 and t1 % p == 0

    # The original covariance coefficient is exactly rank one in this pairing.
    roots = (x, y, xp, yp, u, v, up, vp)
    weights = {r: complex(r + 1, r * r + 2) for r in roots}
    zc = weights[x] * weights[y].conjugate()
    zcp = weights[xp] * weights[yp].conjugate()
    zd = weights[u] * weights[v].conjugate()
    zdp = weights[up] * weights[vp].conjugate()
    old_coefficient = zc * zcp.conjugate() * zd.conjugate() * zdp
    B = lambda pair: weights[pair[0]] * weights[pair[1]]
    new_coefficient = B(U0) * B(U1) * (B(V0) * B(V1)).conjugate()
    assert isclose(old_coefficient.real, new_coefficient.real, abs_tol=1e-8)
    assert isclose(old_coefficient.imag, new_coefficient.imag, abs_tol=1e-8)

    # The B09 crossed pairing is different, but keeps opposite nonzero levels.
    t_plus = P(x) - P(y) - P(u) + P(v)
    t_minus = P(up) - P(vp) - P(xp) + P(yp)
    delta = (g - h) % p
    assert t_plus + t_minus == 0
    assert t_plus % p == delta
    assert t_minus % p == (-delta) % p

    plus_rows = (
        (P(x) - P(y)) % p,
        (P(u) - P(v)) % p,
        (P(u) - P(x)) % p,
        (P(v) - P(y)) % p,
    )
    minus_rows = (
        (P(up) - P(vp)) % p,
        (P(xp) - P(yp)) % p,
        (P(xp) - P(up)) % p,
        (P(yp) - P(vp)) % p,
    )
    assert plus_rows[1] == (plus_rows[0] - delta) % p
    assert plus_rows[3] == (plus_rows[2] + delta) % p
    assert minus_rows[1] == (minus_rows[0] + delta) % p
    assert minus_rows[3] == (minus_rows[2] - delta) % p

    generic = all(plus_rows + minus_rows)
    phases = None
    if generic:
        phases = (
            phase_data((x, y, u, v), p),
            phase_data((up, vp, xp, yp), p),
        )

    # Inverse map: the four alternate-pair vertices recover all eight roots.
    xr, ypr = U0
    yr, xpr = V0
    upr, vr = U1
    vpr, ur = V1
    assert (xr, yr, xpr, ypr, ur, vr, upr, vpr) == (
        x, y, xp, yp, u, v, up, vp
    )
    return generic, phases


def enumerate_atoms(p, n):
    records = defaultdict(list)
    roots = range(1, n + 1)
    for x, y, xp, yp in permutations(roots, 4):
        t = P(x) - P(y) - P(xp) + P(yp)
        if t and t % p == 0:
            g = (P(x) - P(y)) % p
            if g:
                records[t].append((x, y, xp, yp, g))

    total = generic = 0
    for rs in records.values():
        for i, first in enumerate(rs):
            for second in rs[i + 1:]:
                if first[4] == second[4]:
                    continue
                if len(set(first[:4] + second[:4])) != 8:
                    continue
                is_generic, _ = verify_atom(p, first, second)
                total += 1
                generic += int(is_generic)
    return total, generic


def check_vector_valued_one_anchor():
    # The Cauchy step remains valid for coefficients depending on p.
    A = tuple(range(1, 13))
    T = lambda pair: P(pair[0]) + P(pair[1])
    outer = (1, 2)
    primes = (13, 17, 19)
    classes = {}
    coeffs = {}
    for p in primes:
        cls = [(a, b) for a in A for b in A
               if (T(outer) - T((a, b))) % p == 0]
        classes[p] = cls
        coeffs[p] = {
            v: complex(p + 2 * v[0] + v[1], 3 * v[0] - v[1])
            for v in cls
        }
    max_fibre = max(map(len, classes.values()))
    lhs = sum(abs(sum(coeffs[p].values())) ** 2 for p in primes)
    rhs = max_fibre * sum(
        abs(coeffs[p][v]) ** 2 for p in primes for v in classes[p]
    )
    assert lhs <= rhs + 1e-8

    # A physical V belongs to only O(1) first-prime divisor classes.
    overlap = Counter()
    for a in A:
        for b in A:
            t = T(outer) - T((a, b))
            if t:
                overlap[(a, b)] = sum(t % p == 0 for p in primes)
    assert max(overlap.values()) <= 2

    # Positive cubic pair-score fibres stay bounded on this finite fixture.
    sums = Counter(T((a, b)) for a in A for b in A)
    assert max(sums.values()) <= 4
    return max_fibre, max(overlap.values()), max(sums.values())


def main():
    expected = {
        5: (288, 192),
        7: (112, 48),
        11: (32, 16),
        13: (176, 176),
        17: (152, 120),
        19: (192, 156),
    }
    totals = {}
    for p, want in expected.items():
        got = enumerate_atoms(p, 12)
        assert got == want, (p, got, want)
        totals[p] = got

    # A fully generic nonzero-level fixture, including its exact phase values.
    p = 13
    first = (1, 2, 11, 12, 5)
    second = (3, 5, 8, 10, 4)
    generic, phases = verify_atom(p, first, second)
    assert generic
    assert phases == (
        (5, 2, 1, 6, 5, 12),
        (4, 3, 2, 9, 8, 1),
    )

    fibre, overlap, pair_sum_fibre = check_vector_valued_one_anchor()
    print("A04/A01 alternate-pairing prime transport: PASS")
    print("exhaustive atoms (total,generic):", totals)
    print("p=13 fixture: t=390, delta=1, crossed levels=92,-92")
    print("p=13 phases:", phases)
    print("one-anchor max fibre / prime overlap / pair-sum fibre:",
          fibre, overlap, pair_sum_fibre)


if __name__ == "__main__":
    main()
