#!/usr/bin/env python3
"""Exact regressions for the A02/A04 rank-four rectangle cut."""

from itertools import product


def spair(pair):
    a, b = pair
    return a+b, a*b


def resultant(U, V):
    x, w = U
    y, z = V
    return (x-y)*(x-z)*(w-y)*(w-z)


def intrinsic_det(U0, U1, V0, V1):
    s0, p0 = spair(U0)
    s1, p1 = spair(U1)
    r0, v0 = spair(V0)
    r1, v1 = spair(V1)
    S, P = s0+s1, p0+p1
    T, VV = r0+r1, v0+v1
    return (2*T-S)*(2*S-T)-4*(P+VV)


def norm_data(U0, U1, V0, V1):
    s0, p0 = spair(U0)
    s1, p1 = spair(U1)
    r0, v0 = spair(V0)
    r, _ = spair(V1)
    y, z = V1
    S, P = s0+s1, p0+p1
    d = y-z
    X = 6*r + 4*r0 - 5*S
    N = S*S + 20*S*r0 - 8*r0*r0 - 48*(P+v0)
    return X, d, N


def mixed(U0, U1, V0, V1):
    return (
        resultant(U0, V0)
        - resultant(U0, V1)
        - resultant(U1, V0)
        + resultant(U1, V1)
    )


def main():
    vals = range(1, 6)

    # Exact norm identity: X^2 - 12 d^2 - N = -12 D.
    for x0, w0, x1, w1, y0, z0, y1, z1 in product(vals, repeat=8):
        U0, U1 = (x0, w0), (x1, w1)
        V0, V1 = (y0, z0), (y1, z1)
        X, d, N = norm_data(U0, U1, V0, V1)
        D = intrinsic_det(U0, U1, V0, V1)
        assert X*X - 12*d*d - N == -12*D

    # Mixed-difference fibre polynomial has degree <=2 in z.
    # On eight-distinct fixtures, no y can make both top coefficients vanish.
    roots = list(range(1, 9))
    for U0 in product(roots, repeat=2):
        if U0[0] == U0[1]:
            continue
        for U1 in product(roots, repeat=2):
            if U1[0] == U1[1] or set(U0) & set(U1):
                continue
            s0, p0 = spair(U0)
            s1, p1 = spair(U1)
            for y in roots:
                if y in U0 or y in U1:
                    continue
                A0 = y*y - s0*y + p0
                A1 = y*y - s1*y + p1
                c2 = A0-A1
                c1 = -s0*A0 + s1*A1
                assert (c2, c1) != (0, 0)

    print("A02 rank-four rectangle regressions: PASS")


if __name__ == "__main__":
    main()
