#!/usr/bin/env python3
"""
Regression for notes/main-parallel-ladder-side-voltage-fibre.md.

Checks:
  1. the direct four-side voltage equals the closed affine formula;
  2. the two-corner slope-defect normal form;
  3. the equal-horizontal-increment specialization;
  4. on nonresonant packets, a voltage value determines the base gap A;
  5. fixed exact cubic score + fixed nonzero oriented gap has <=2 roots.

No external packages are used.
"""

from fractions import Fraction
import random


def direct_voltage(A, u, up, e, D, Delta):
    # gaps:
    # a=A, b=A+u, a'=A+e, b'=A+e+up
    ja = A
    jb = A + u
    jap = A + e
    jbp = A + e + up

    # orientation a -> b -> b' -> a' -> a
    return (
        Fraction(-D * jb, ja - jb)
        + Fraction(-Delta * jbp, jb - jbp)
        + Fraction(D * jap, jbp - jap)
        + Fraction(Delta * ja, jap - ja)
    )


def closed_voltage(A, u, up, e, D, Delta):
    R = (
        D * e * (u + up) * (u - up - e)
        + Delta * u * up * (u - up - 2 * e)
    )
    num = (
        A * R
        + e
        * u
        * (e + up)
        * (D * (u - up - e) - Delta * up)
    )
    den = e * u * up * (u - e - up)
    return Fraction(num, den)


def corner_voltage(A, u, up, e, D, Delta):
    e1 = e + up - u
    k0 = Fraction(D, u) + Fraction(Delta, e)
    k1 = Fraction(D, up) + Fraction(Delta, e1)
    return A * k0 + (A + e + up) * k1


def resonance_poly(u, up, e, D, Delta):
    return (
        D * e * (u + up) * (u - up - e)
        + Delta * u * up * (u - up - 2 * e)
    )


def recover_A(V, u, up, e, D, Delta):
    R = resonance_poly(u, up, e, D, Delta)
    if R == 0:
        raise ZeroDivisionError("resonant packet")
    return Fraction(
        e * u * up * (u - e - up) * V
        - e
        * u
        * (e + up)
        * (D * (u - up - e) - Delta * up),
        R,
    )


def cubic_score(x, y, kappa):
    return x**3 + kappa * x - y**3 - kappa * y


def fixed_gap_score_roots(p, kappa, J, d):
    out = []
    for y in range(p):
        x = (y + J) % p
        if (cubic_score(x, y, kappa) - d) % p == 0:
            out.append((x, y))
    return out


def main():
    rng = random.Random(20261204)

    checked = 0
    recovered = 0
    equal_checked = 0

    for _ in range(5000):
        A = rng.randint(-20, 20)
        u = rng.randint(-9, 9)
        up = rng.randint(-9, 9)
        e = rng.randint(-9, 9)
        D = rng.randint(-30, 30)
        Delta = rng.randint(-30, 30)

        e1 = e + up - u
        if 0 in (u, up, e, e1):
            continue

        vd = direct_voltage(A, u, up, e, D, Delta)
        vc = closed_voltage(A, u, up, e, D, Delta)
        vk = corner_voltage(A, u, up, e, D, Delta)

        assert vd == vc == vk
        checked += 1

        R = resonance_poly(u, up, e, D, Delta)
        if R != 0:
            assert recover_A(vd, u, up, e, D, Delta) == A
            recovered += 1

        # Specialization u'=u:
        if up == u:
            special = Fraction(
                (D * e + Delta * u) * (2 * A + e + u),
                e * u,
            )
            assert vd == special
            equal_checked += 1

    assert checked > 1000
    assert recovered > 900

    # Finite-field check of the elementary two-root chord fibre.
    root_checks = 0
    max_fibre = 0
    for p in (31, 37, 41, 43):
        for kappa in (0, 1, 5):
            for J in range(1, p):
                # Sample several scores, including represented scores.
                scores = {0, 1, p - 1}
                for y in (0, 1, 2, 7 % p):
                    x = (y + J) % p
                    scores.add(cubic_score(x, y, kappa) % p)
                for d in scores:
                    roots = fixed_gap_score_roots(p, kappa, J, d)
                    max_fibre = max(max_fibre, len(roots))
                    assert len(roots) <= 2
                    root_checks += 1

    print("PASS parallel-ladder side-voltage affine/fibre regression")
    print(
        {
            "random_formula_checks": checked,
            "nonresonant_recoveries": recovered,
            "equal_increment_checks": equal_checked,
            "fixed_gap_score_checks": root_checks,
            "max_fixed_gap_score_fibre": max_fibre,
        }
    )


if __name__ == "__main__":
    main()
