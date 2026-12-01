#!/usr/bin/env python3
"""Exact checks for the A02 colored-switching identity.

The main fixtures use A08's explicit eight-distinct same-level collision
family, so the regression actually exercises the intended branch.
"""


def pair_pot(U):
    x, w = U
    return x+w, x*x+w*w, x**3+w**3


def edge(U, V):
    s, qU, tU = pair_pot(U)
    r, qV, tV = pair_pot(V)
    x, w = U
    y, z = V
    R = (x-y)*(x-z)*(w-y)*(w-z)
    return tU-tV, s-r, qU-qV, R


def check_rectangle(U0, U1, V0, V1):
    assert len(set(U0+U1+V0+V1)) == 8

    t00, h00, q00, R00 = edge(U0, V0)
    t01, h01, q01, R01 = edge(U0, V1)
    t10, h10, q10, R10 = edge(U1, V0)
    t11, h11, q11, R11 = edge(U1, V1)

    assert t00 == t11

    Delta = t10-t00
    assert t01 == t00-Delta

    a = h10-h00
    b = h01-h00
    c = q10-q00
    d = q01-q00

    assert h11 == h00+a+b
    assert q11 == q00+c+d

    K = (
        6*h00*h00
        + 6*h00*(a+b)
        + 2*a*a
        + 3*a*b
        + 2*b*b
    )
    mixed = R00-R01-R10+R11
    assert 6*mixed == a*b*K + 2*Delta*(a-b) + 3*c*d

    Sigma00 = sum(U0)+sum(V0)
    Sigma11 = sum(U1)+sum(V1)
    assert a-b == Sigma11-Sigma00


def main():
    tested = 0

    # A08 family:
    # 15^3-2^3 = 16^3-9^3
    # 33^3-2^3 = 34^3-15^3.
    # Scaling the second identity by m^3 gives two same-level four-root
    # records:
    # (15,2,2m,33m), (16,9,15m,34m).
    for m in range(2, 20):
        U0 = (15, 33*m)
        V0 = (2, 2*m)
        U1 = (16, 34*m)
        V1 = (9, 15*m)
        if len(set(U0+U1+V0+V1)) < 8:
            continue
        check_rectangle(U0, U1, V0, V1)
        tested += 1

    assert tested >= 10
    print(f"A02 colored-switching regressions: PASS ({tested} real fixtures)")


if __name__ == "__main__":
    main()
