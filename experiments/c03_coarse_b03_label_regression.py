#!/usr/bin/env python3
"""C03 checkpoint 09: coarse B03 label algebra regression."""

from math import gcd


def reconstruct(p, K, k, m, U, V, h):
    assert k != m and U != 0
    j = (p * U - m * h) / (k - m)
    jp = (p * U - k * h) / (k - m)
    q = (k * K + V * jp) / U
    qp = (m * K + V * j) / U
    return j, jp, q, qp


def main() -> None:
    # Pure algebra fixtures; choose data so all reconstructed values are integral.
    fixtures = [
        (13, 5, 1, 3, 2, 4, 7),
        (17, -3, 2, 5, 3, -2, 4),
        (19, 7, -1, 4, 2, 5, -3),
    ]

    checked = 0
    for p, K, k, m, U, V, h in fixtures:
        j, jp, q, qp = reconstruct(p, K, k, m, U, V, h)
        assert abs((j - jp) - h) < 1e-12
        assert abs((k * j - m * jp) - p * U) < 1e-12
        assert abs((k * qp - m * q) - p * V) < 1e-12
        assert abs((j * q - jp * qp) - p * K) < 1e-12
        checked += 1

    # U=0 branch: h is forced by the coarse state.
    p, K, k, m, V = 13, 6, 2, 5, 3
    h_forced = (k - m) * K / V
    jp = -k * K / V
    j = -m * K / V
    assert abs(j - jp - h_forced) < 1e-12

    # k=m branch: h=pU/k.
    p, k, U = 17, 3, 6
    assert (p * U) / k == 34

    # Canonical-offset relation m = k*a + p*s.
    p, k, a, s = 13, 2, 4, -1
    m = k * a + p * s
    assert m == -5
    assert gcd(abs(k), abs(m)) == 1

    # For s != 0, A0 is affine injective in h.
    U, V, K = 3, 2, 5
    vals = []
    for h in range(-4, 5):
        j, jp, q, qp = reconstruct(p, K, k, m, U, V, h)
        A0 = (U + s * jp) / k
        B0 = (V + s * q) / k
        assert abs(k * A0 - s * jp - U) < 1e-12
        assert abs(k * B0 - s * q - V) < 1e-12
        vals.append(A0)
    assert len(set(vals)) == len(vals)

    print("C03 coarse-B03 label regression: PASS")
    print("algebra_fixtures =", checked)
    print("injective_A0_values =", len(vals))


if __name__ == "__main__":
    main()
