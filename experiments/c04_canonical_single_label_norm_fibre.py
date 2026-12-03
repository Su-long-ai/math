#!/usr/bin/env python3
"""Regression for C04 canonical single-full-label global norm fibre.

Checks the exact identities behind checkpoint 07:
  * T = U*q - j'*V;
  * h=(a-1)j' + pU;
  * a=1 or U=0 fixes h inside one (p,t,a,U,V) state;
  * for U!=0, the completed-square norm Y^2+3X^2=N_sigma;
  * at fixed (p,t,a,U,V,h), the invariant quadruple (j,j',q,q') is unique.

The asymptotic divisor bound for x^2+3y^2 is a theorem, not inferred from
the finite enumeration here.
"""

from collections import defaultdict
from itertools import product


def secant(x, y, coeffs):
    A, B, C, _ = coeffs
    return A * (x * x + x * y + y * y) + B * (x + y) + C


def canonical_state(rec, p, coeffs):
    x, y, z, w = rec
    if x == y or z == w:
        return None

    j = x - y
    jp = z - w
    if j % p == 0 or jp % p == 0:
        return None

    q = secant(x, y, coeffs)
    qp = secant(z, w, coeffs)
    t = j * q - jp * qp
    if t == 0 or t % p:
        return None

    a = (j * pow(jp % p, -1, p)) % p
    if a == 0:
        return None
    assert (qp - a * q) % p == 0

    U = (j - a * jp) // p
    V = (qp - a * q) // p
    T = t // p
    h = j - jp

    assert T == U * q - jp * V
    assert h == (a - 1) * jp + p * U

    return (a, U, V, t, T, h, j, jp, q, qp)


def norm_data(state, rec, p, coeffs):
    a, U, V, t, T, h, j, jp, q, qp = state
    if U == 0:
        return None

    A, B, C, _ = coeffs
    x, y, z, w = rec
    s = jp
    S = x + y

    As = A * U * a * a
    Bs = 2 * A * a * p * U * U - 4 * V
    AS = 3 * A * U
    BS = 4 * B * U
    C0 = A * p * p * U * U * U + 4 * C * U - 4 * T

    X = 2 * As * s + Bs
    Y = a * (2 * AS * S + BS)
    N = 3 * Bs * Bs + a * a * BS * BS - 12 * A * U * a * a * C0

    assert Y * Y + 3 * X * X == N
    return X, Y, N


def check(coeffs, p, lo=1, hi=11):
    groups = defaultdict(list)
    tested = 0

    for rec in product(range(lo, hi + 1), repeat=4):
        state = canonical_state(rec, p, coeffs)
        if state is None:
            continue

        tested += 1
        a, U, V, t, T, h, j, jp, q, qp = state
        groups[(t, a, U, V)].append((rec, state))

        if U != 0:
            norm_data(state, rec, p, coeffs)

    max_fibre = 0
    max_cell_fibre = 0

    for (t, a, U, V), vals in groups.items():
        max_fibre = max(max_fibre, len(vals))

        hs = {state[5] for _, state in vals}
        if a == 1 or U == 0:
            assert len(hs) == 1, (coeffs, p, (t, a, U, V), hs)

        by_h = defaultdict(list)
        for rec, state in vals:
            by_h[state[5]].append((rec, state))

        for h, cell in by_h.items():
            # The invariant-recovery statement is only for the live
            # off-diagonal-capable branch a != 1 and U != 0.  If a=1 or
            # U=0, h is already fixed by the state, so variation of the
            # remaining chord invariants stays inside an automatic diagonal.
            if U != 0 and a != 1:
                invs = {(s[6], s[7], s[8], s[9]) for _, s in cell}
                assert len(invs) == 1, (coeffs, p, (t, a, U, V, h), invs)
                # Fixed invariants allow at most 2 lifts for each cubic chord.
                assert len(cell) <= 4, (coeffs, p, (t, a, U, V, h), len(cell))
                max_cell_fibre = max(max_cell_fibre, len(cell))

    return tested, len(groups), max_fibre, max_cell_fibre


if __name__ == "__main__":
    cubics = [
        (1, 0, 1, 0),
        (2, 3, -5, 7),
        (-1, 4, 2, -3),
    ]
    for coeffs in cubics:
        for p in (5, 7, 11, 13):
            tested, states, mx, mx_cell = check(coeffs, p)
            print(
                f"coeffs={coeffs} p={p}: tested={tested} "
                f"states={states} max_state_fibre={mx} "
                f"max_fixed_h_fibre={mx_cell}"
            )
    print("C04 canonical single-label norm-fibre regression: PASS")
