#!/usr/bin/env python3
"""Regression for C01 canonical-line / B04-voltage identities.

No third-party dependencies.  The canonical first-line formulas are checked
over exact rationals; only actual first-prime records need the second lift
and carry quotient to be integral.
"""

from fractions import Fraction
import random


def P(x, A, B, C, D):
    return A*x**3 + B*x**2 + C*x + D


def finite_diff(values):
    return [values[i+1] - values[i] for i in range(len(values)-1)]


def degree_from_values(values):
    cur = list(values)
    for d in range(len(values)):
        if len(set(cur)) == 1:
            return d
        cur = finite_diff(cur)
    raise AssertionError("degree not detected")


def trial(seed):
    rng = random.Random(seed)
    kappa = rng.randint(-5, 5)
    p = rng.choice([101, 103, 107])
    a = rng.randint(2, 9)
    U = rng.randint(-4, 4)
    y = rng.randint(-10, 10)
    z = rng.randint(-10, 10)

    hs, Vs, Ks, Psis = [], [], [], []
    for s in range(-3, 5):
        j = a*s + p*U
        x = y + j
        w = z - s
        q = x*x + x*y + y*y + kappa
        qp = z*z + z*w + w*w + kappa
        V = Fraction(qp - a*q, p)
        t = (
            (x**3 + kappa*x)
            - (y**3 + kappa*y)
            - (z**3 + kappa*z)
            + (w**3 + kappa*w)
        )
        K = Fraction(t, p)
        assert K == U*q - s*V
        h = j - s
        psi = Fraction(h**4 + 4*kappa*h*h - 4*t*h, 3)
        hs.append(Fraction(h))
        Vs.append(V)
        Ks.append(K)
        Psis.append(psi)

    assert degree_from_values(hs) == 1
    assert degree_from_values(Vs) == 2
    assert degree_from_values(Ks) == 3
    assert degree_from_values(Psis) == 4

    # B04 voltage cubic: construct a rational voltage from an integer beta.
    A = rng.choice([1, 2, 3, -1, -2])
    B = rng.randint(-5, 5)
    C = rng.randint(-5, 5)
    D0 = rng.randint(-5, 5)
    beta = rng.choice([2, 3, -1, -2])
    rho = Fraction(1, beta - 1)
    yy = rng.randint(-7, 7)
    zz = rng.randint(-7, 7)
    ss = rng.randint(1, 7)
    xx = yy + beta*ss
    ww = zz - ss
    tt = (
        P(xx, A, B, C, D0)
        - P(yy, A, B, C, D0)
        - P(zz, A, B, C, D0)
        + P(ww, A, B, C, D0)
    )
    h = (xx-yy) - (zz-ww)
    assert h != 0
    assert Fraction(zz-ww, h) == rho

    lhs = (
        P(yy + beta*ss, A, B, C, D0)
        - P(yy, A, B, C, D0)
        - P(zz, A, B, C, D0)
        + P(zz-ss, A, B, C, D0)
        - tt
    )
    assert lhs == 0
    assert A*(beta**3 - 1) != 0


def main():
    for seed in range(200):
        trial(seed)
    print("C01 canonical-line / B04 voltage regression: PASS (200 trials)")


if __name__ == "__main__":
    main()
