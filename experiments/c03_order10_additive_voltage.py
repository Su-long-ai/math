#!/usr/bin/env python3
"""C03 checkpoint 94: exact cocycle cancellation for the order-10 voltage."""

from fractions import Fraction


def A10(C, F, I, T, D):
    return T + D * (
        Fraction(16, 3) * I
        + Fraction(2, 3) * C * F
        + Fraction(4, 9) * C**3
    )


def compose(C1, F1, I1, T1, C2, F2, I2, T2, D):
    C = C1 + C2
    F = F1 + F2 - 2 * C1 * C2
    I = (
        I1 + I2
        + 3 * C1 * C1 * C2
        - 5 * C1 * F2
        - 2 * F1 * C2
    )
    T = (
        T1 + T2
        + D * (
            -16 * C1 * C1 * C2
            + 26 * C1 * F2
            + 10 * F1 * C2
        )
    )
    return C, F, I, T


def main():
    fixtures = [
        (1, 2, 3, 4, 5, 7, 11, 13, 17),
        (2, -3, 5, 7, -11, 13, -17, 19, 23),
        (Fraction(1, 2), Fraction(2, 3), Fraction(3, 5), Fraction(5, 7),
         Fraction(7, 11), Fraction(11, 13), Fraction(13, 17),
         Fraction(17, 19), Fraction(19, 23)),
    ]

    for C1, F1, I1, T1, C2, F2, I2, T2, D in fixtures:
        out = compose(C1, F1, I1, T1, C2, F2, I2, T2, D)
        assert A10(*out, D) == (
            A10(C1, F1, I1, T1, D)
            + A10(C2, F2, I2, T2, D)
        )

    print("C03 order-10 additive-voltage cocycle regression: PASS")


if __name__ == "__main__":
    main()
