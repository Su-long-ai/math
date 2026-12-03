#!/usr/bin/env python3
"""C03 checkpoint 87: exact-level no-go for a separable gauge between
native W_square and the two-opposite first-B09-phase product.
"""

P_MOD = 13


def inv(a: int) -> int:
    return pow(a % P_MOD, -1, P_MOD)


def P(x: int) -> int:
    return x**3 + x


def phi(pair) -> int:
    a, b = pair
    return 3 * (a*a + b*b) % P_MOD


def level(r) -> int:
    x, y, xp, yp = r
    return P(x) - P(y) - P(xp) + P(yp)


def row(r) -> int:
    x, y, _, _ = r
    return (P(x) - P(y)) % P_MOD


def edge(q, d):
    x, y, xp, yp = q
    u, v, up, vp = d
    g, h = row(q), row(d)

    assert level(q) == level(d) == 390
    assert g and h and g != h
    assert len(set(q + d)) == 8

    j0 = (x-y) % P_MOD
    j1 = (xp-yp) % P_MOD
    k0 = (u-v) % P_MOD
    k1 = (up-vp) % P_MOD

    delta = (g-h) % P_MOD

    lam_plus = (
        (j0 * inv(k0))
        * (1 - delta * inv(g))
        - k0 * inv(j0)
    ) % P_MOD

    lam_minus = (
        (k1 * inv(j1))
        * (1 - ((h-g) % P_MOD) * inv(h))
        - j1 * inv(k1)
    ) % P_MOD

    assert lam_plus and lam_minus
    phase_product = lam_plus * lam_minus % P_MOD

    Uq = (x, yp)
    Vq = (y, xp)
    Ud = (up, v)
    Vd = (vp, u)

    W = -(
        (phi(Ud)-phi(Uq))
        * (phi(Vd)-phi(Vq))
    ) % P_MOD
    assert W

    ratio = W * inv(phase_product) % P_MOD
    return W, lam_plus, lam_minus, phase_product, ratio


def main() -> None:
    q1 = (1, 2, 11, 12)
    q2 = (1, 11, 2, 12)
    d1 = (3, 8, 5, 10)
    d2 = (10, 5, 8, 3)

    assert [level(r) for r in (q1, q2, d1, d2)] == [390]*4
    assert [row(r) for r in (q1, q2, d1, d2)] == [5, 12, 4, 9]

    data = [
        [edge(q1, d1), edge(q1, d2)],
        [edge(q2, d1), edge(q2, d2)],
    ]

    assert [[x[0] for x in row_] for row_ in data] == [[9, 9], [9, 9]]
    assert [[x[3] for x in row_] for row_ in data] == [[6, 11], [1, 3]]
    R = [[x[4] for x in row_] for row_ in data]
    assert R == [[8, 2], [9, 3]]

    # A separable gauge R(q,d)=A(q)B(d) would have multiplicative rank one.
    assert (R[0][0] * R[1][1] - R[0][1] * R[1][0]) % P_MOD != 0

    print("C03 native-vs-two-opposite-first-phase gauge no-go: PASS")
    print("W matrix =", [[x[0] for x in row_] for row_ in data])
    print("lambda+lambda- matrix =", [[x[3] for x in row_] for row_ in data])
    print("quotient matrix =", R)


if __name__ == "__main__":
    main()
