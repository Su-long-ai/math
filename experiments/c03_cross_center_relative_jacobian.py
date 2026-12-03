#!/usr/bin/env python3
"""C03 checkpoint 120: exact nonzero specialization for the
cross-center same-target relative-label Jacobian.
"""

import sympy as sp


def main() -> None:
    z, w = sp.symbols("z w")
    kappa = sp.Integer(1)

    def P(t):
        return t**3 + kappa*t

    def Q(a, b):
        return a*a + a*b + b*b + kappa

    def port(x0, y0):
        x = sp.Integer(x0)
        y = sp.Integer(y0)
        j = x - y
        G = P(x) - P(y)
        q = z - w

        voltage = sp.cancel(
            (G - (P(z) - P(w))) * q / (j - q)
        )
        lam = sp.cancel(
            j * Q(z, w) / G - q / j
        )
        mu = sp.cancel(
            (z - x) * Q(w, y) / (P(z) - P(x))
            - (w - y) / (z - x)
        )
        theta = sp.cancel(lam / mu)
        return voltage, theta

    W1, T1 = port(1, 0)
    W2, T2 = port(3, 1)
    W3, T3 = port(5, 2)
    W4, T4 = port(8, 4)

    H = sp.cancel(W2 - W1 - W4 + W3)
    R = sp.cancel((T2 * T3) / (T1 * T4))

    J = sp.cancel(
        sp.diff(H, z) * sp.diff(R, w)
        - sp.diff(H, w) * sp.diff(R, z)
    )

    value = sp.cancel(J.subs({z: 11, w: 6}))
    expected = sp.Rational(
        -22647903754634124237631093,
        184033043183586331507500,
    )

    assert value == expected
    assert value != 0

    print("C03 cross-center relative Jacobian specialization: PASS")
    print("J(11,6) =", value)


if __name__ == "__main__":
    main()
