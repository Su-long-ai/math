#!/usr/bin/env python3
"""
Regression for checkpoints/main-three-record-primitive-secant-eliminant.md.

Pure integer checks:
  * J_{lambda,mu} = d_E P_{lambda,mu};
  * J = C_EF C_EG (s_EF+lambda-s_EG-mu);
  * one actual prime repeated on the two incident projector equations divides P;
  * P is not divisible by any individual d_E,d_F,d_G polynomial factor;
  * but P vanishes identically after d_F=d_G=0, exposing the fresh-common-divisor no-go.
"""

from fractions import Fraction
import random

PRIMES = [17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71]


def D(d1, q1, d2, q2):
    return q1 * d2 - q2 * d1


def C(d1, d2):
    return d1 * d2 * (d1 - d2)


def P(dE, QE, dF, QF, dG, QG, lam, mu):
    return (
        QE * dF * dG * (dF - dG)
        + QF * dE * dG * (dG - dE)
        + QG * dE * dF * (dE - dF)
        + (lam - mu)
        * dE * dF * dG * (dE - dF) * (dE - dG)
    )


def check_random_identities():
    rng = random.Random(20261204)
    checked = 0
    for _ in range(20000):
        dE, dF, dG = [rng.randint(-80, 80) or 1 for _ in range(3)]
        if dE == dF or dE == dG:
            continue
        QE, QF, QG = [rng.randint(-5000, 5000) for _ in range(3)]
        lam, mu = [rng.randint(-9, 9) for _ in range(2)]

        DEF = D(dE, QE, dF, QF)
        DEG = D(dE, QE, dG, QG)
        CEF = C(dE, dF)
        CEG = C(dE, dG)
        N1 = DEF + lam * CEF
        N2 = DEG + mu * CEG
        J = N1 * CEG - N2 * CEF
        p = P(dE, QE, dF, QF, dG, QG, lam, mu)

        assert J == dE * p

        sEF = Fraction(DEF, CEF)
        sEG = Fraction(DEG, CEG)
        rhs = Fraction(CEF * CEG, 1) * (sEF + lam - sEG - mu)
        assert rhs.denominator == 1
        assert J == rhs.numerator
        checked += 1
    return checked


def check_repeated_projector_prime():
    rng = random.Random(41206)
    checked = 0
    for q in PRIMES:
        for _ in range(250):
            # q is a unit on both C's, as required by the genuine projector.
            while True:
                dE = rng.randrange(1, q)
                dF = rng.randrange(1, q)
                dG = rng.randrange(1, q)
                if dE != dF and dE != dG:
                    break
            QE = rng.randrange(q)
            lam = rng.randrange(-5, 6)
            mu = rng.randrange(-5, 6)

            invE = pow(dE, -1, q)
            QF0 = (
                QE * dF
                + lam * dE * dF * (dE - dF)
            ) * invE % q
            QG0 = (
                QE * dG
                + mu * dE * dG * (dE - dG)
            ) * invE % q

            # Lift residues to honest integers.
            QF = QF0 + q * rng.randint(-20, 20)
            QG = QG0 + q * rng.randint(-20, 20)
            QE_int = QE + q * rng.randint(-20, 20)

            # Recompute QF,QG after the QE lift so the exact congruences persist.
            QF += (QE_int - QE) * dF * invE
            QG += (QE_int - QE) * dG * invE

            N1 = D(dE, QE_int, dF, QF) + lam * C(dE, dF)
            N2 = D(dE, QE_int, dG, QG) + mu * C(dE, dG)
            assert N1 % q == 0
            assert N2 % q == 0
            assert C(dE, dF) % q != 0
            assert C(dE, dG) % q != 0

            p = P(dE, QE_int, dF, QF, dG, QG, lam, mu)
            assert p % q == 0
            checked += 1
    return checked


def check_factor_and_ideal_boundaries():
    # dF = 0 does NOT kill P generically.
    dE, dG, QF = 3, 11, 7
    val_f0 = P(dE, 13, 0, QF, dG, 19, 2, -1)
    assert val_f0 == QF * dE * dG * (dG - dE)
    assert val_f0 != 0

    # dG = 0 does NOT kill P generically.
    dF, QG = 5, 17
    val_g0 = P(dE, 13, dF, 23, 0, QG, 2, -1)
    assert val_g0 == QG * dE * dF * (dE - dF)
    assert val_g0 != 0

    # dE = 0 does NOT kill P generically.
    dF, dG, QE = 5, 11, 13
    val_e0 = P(0, QE, dF, 23, dG, 19, 2, -1)
    assert val_e0 == QE * dF * dG * (dF - dG)
    assert val_e0 != 0

    # But the whole polynomial lies in the ideal (dF,dG).
    assert P(3, 13, 0, 23, 0, 19, 2, -1) == 0


if __name__ == "__main__":
    n1 = check_random_identities()
    n2 = check_repeated_projector_prime()
    check_factor_and_ideal_boundaries()
    print(f"PASS: {n1} random identities; {n2} repeated-projector-prime fixtures")
