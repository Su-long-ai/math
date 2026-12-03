#!/usr/bin/env python3
"""Finite exact regression for C02 Pach--Sharir joint-(J,tau) curves.

This is not the asymptotic proof.  It checks:
  1. every exact same-level physical pair satisfies the derived curve;
  2. on a finite positive fixture, two distinct curves share <=2 generic
     physical pair-state points;
  3. two distinct generic pair-state points lie on <=2 curves.

The theorem is in checkpoints/c02-pach-sharir-joint-incidence.md.
"""

from collections import defaultdict
from itertools import product


def P(x, kappa):
    return x**3 + kappa*x


def pair_state(pair, kappa):
    a, b = pair
    s = a + b
    r = a * b
    T = P(a, kappa) + P(b, kappa)
    Q = a*a + b*b
    return s, r, T, Q


def block(U, V, kappa):
    x1, x2 = U
    y1, y2 = V
    su, _, Tu, Qu = pair_state(U, kappa)
    sv, _, Tv, Qv = pair_state(V, kappa)
    D = Tu - Tv
    h = su - sv
    k = Qu - Qv
    R = (x1-y1)*(x1-y2)*(x2-y1)*(x2-y2)
    assert 12*R == h**4 + 4*kappa*h*h + 3*k*k - 4*D*h
    return D, h, k, R


def joint_J(a, b):
    D, h, k, R = a
    Dp, hp, kp, Rp = b
    assert D == Dp
    J = 4*(R-Rp) - (k*k-kp*kp)
    delta = h-hp
    assert 3*J == delta * (
        (h+hp)*(h*h+hp*hp) + 4*KAPPA*(h+hp) - 4*D
    )
    return J, delta


def curve_F(S, C, J, delta, kappa, s, r):
    h = S - s
    return (
        delta * (
            (2*h-delta) * (h*h + (h-delta)**2 + 4*kappa)
            - 4*(C - (s**3 - 3*r*s + kappa*s))
        )
        - 3*J
    )


def check_physical_identity(A):
    pairs = [(a, b) for a in A for b in A]
    records = []
    for U in pairs:
        for V in pairs:
            records.append((U, V, block(U, V, KAPPA)))

    by_D = defaultdict(list)
    for item in records:
        by_D[item[2][0]].append(item)

    checked = 0
    for items in by_D.values():
        for q0 in items:
            for q1 in items:
                U0, V0, b0 = q0
                U1, V1, b1 = q1
                if b0[1] == b1[1]:
                    continue
                J, delta = joint_J(b0, b1)
                if J == 0:
                    continue
                S, _, C, _ = pair_state(U0, KAPPA)
                s, r, _, _ = pair_state(V0, KAPPA)
                assert curve_F(S, C, J, delta, KAPPA, s, r) == 0

                tau = pair_state(U1, KAPPA)[2] - C
                assert pair_state(V1, KAPPA)[2] - pair_state(V0, KAPPA)[2] == tau
                checked += 1
                if checked >= 20000:
                    return checked
    return checked


def check_two_degrees(A, J, delta):
    # Distinct physical pair states; positivity makes s=0 absent.
    states = sorted({
        pair_state((a, b), KAPPA)[:2]
        for a in A for b in A
    })
    assert all(s != 0 for s, _ in states)

    # Use all distinct physical outer pair states (S,C) as curve parameters.
    curves = sorted({
        (pair_state((a, b), KAPPA)[0], pair_state((a, b), KAPPA)[2])
        for a in A for b in A
    })

    inc_by_curve = {}
    inc_by_point = defaultdict(set)
    for curve in curves:
        S, C = curve
        pts = {
            pt for pt in states
            if curve_F(S, C, J, delta, KAPPA, pt[0], pt[1]) == 0
        }
        inc_by_curve[curve] = pts
        for pt in pts:
            inc_by_point[pt].add(curve)

    max_curve_intersection = 0
    for i, c1 in enumerate(curves):
        for c2 in curves[i+1:]:
            common = inc_by_curve[c1] & inc_by_curve[c2]
            max_curve_intersection = max(max_curve_intersection, len(common))
            assert len(common) <= 2, (c1, c2, common)

    max_curves_through_pair = 0
    for i, p1 in enumerate(states):
        for p2 in states[i+1:]:
            common = inc_by_point[p1] & inc_by_point[p2]
            max_curves_through_pair = max(max_curves_through_pair, len(common))
            assert len(common) <= 2, (p1, p2, common)

    return len(states), len(curves), max_curve_intersection, max_curves_through_pair


KAPPA = 5


def main():
    A = range(1, 7)
    checked = check_physical_identity(A)
    assert checked > 0

    fixtures = []
    for J, delta in ((7, 1), (13, 2), (-11, 3), (29, -2)):
        fixtures.append((J, delta, check_two_degrees(range(1, 11), J, delta)))

    print("C02 Pach-Sharir joint-incidence regression: PASS")
    print("physical same-level pairs checked:", checked)
    for J, delta, data in fixtures:
        print("J/delta:", J, delta,
              "states/curves/max_curve_intersection/max_curves_through_pair:", data)


if __name__ == "__main__":
    main()
