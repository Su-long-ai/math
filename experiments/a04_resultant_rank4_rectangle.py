#!/usr/bin/env python3
"""Exact integer regression for the A04 rank-four resultant identity."""


def resultant(x, w, y, z):
    return (x - y) * (x - z) * (w - y) * (w - z)


def coeffs_outer(x, w):
    s = x + w
    p = x * w
    A = (p, -p * s, s * s, -s)
    return s, p, A


def coeffs_inner(y, z):
    r = y + z
    v = y * z
    B = (r * r - 2 * v, r, v, v * r)
    return r, v, B


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def check_one(U0, U1, V0, V1):
    x0, w0 = U0
    x1, w1 = U1
    y0, z0 = V0
    y1, z1 = V1

    s0, p0, A0 = coeffs_outer(x0, w0)
    s1, p1, A1 = coeffs_outer(x1, w1)
    r0, v0, B0 = coeffs_inner(y0, z0)
    r1, v1, B1 = coeffs_inner(y1, z1)

    R00 = resultant(x0, w0, y0, z0)
    R01 = resultant(x0, w0, y1, z1)
    R10 = resultant(x1, w1, y0, z0)
    R11 = resultant(x1, w1, y1, z1)

    # Rank-four decomposition on each edge.
    assert R00 == p0 * p0 + v0 * v0 + dot(A0, B0)
    assert R01 == p0 * p0 + v1 * v1 + dot(A0, B1)
    assert R10 == p1 * p1 + v0 * v0 + dot(A1, B0)
    assert R11 == p1 * p1 + v1 * v1 + dot(A1, B1)

    mixed = R00 - R01 - R10 + R11
    dA = tuple(a - b for a, b in zip(A0, A1))
    dB = tuple(a - b for a, b in zip(B0, B1))
    assert mixed == dot(dA, dB)

    ds = s0 - s1
    dp = p0 - p1
    dr = r0 - r1
    dv = v0 - v1

    mixed2 = (
        dp * dr * (r0 + r1 - s0)
        - 2 * dp * dv
        - ds * dr * (p1 + v1)
        + ds * dv * (s0 + s1 - r0)
    )
    assert mixed == mixed2


def run():
    values = list(range(-4, 5))
    tested = 0
    # Deterministic sparse sweep; exact integer identities, no floating point.
    for a in range(0, len(values) - 7):
        roots = values[a : a + 8]
        U0 = (roots[0], roots[1])
        U1 = (roots[2], roots[3])
        V0 = (roots[4], roots[5])
        V1 = (roots[6], roots[7])
        check_one(U0, U1, V0, V1)
        tested += 1

    fixtures = [
        ((1, 7), (3, 11), (2, 5), (13, 17)),
        ((-9, 4), (6, 15), (-3, 8), (10, 21)),
        ((0, 12), (5, 19), (1, 16), (7, 23)),
    ]
    for fixture in fixtures:
        check_one(*fixture)
        tested += 1

    print(f"tested={tested}")
    print("rank_four_resultant_rectangle=PASS")


if __name__ == "__main__":
    run()
