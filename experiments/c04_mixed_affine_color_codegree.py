#!/usr/bin/env python3
"""C04 checkpoint 21: exact mixed affine-color identities.

Fast structural regression for notes/c04-mixed-affine-color-codegree.md.
The proof is algebraic in the note; this file checks representative exact
rational fixtures and the nondegenerate polynomial degree.
"""

from fractions import Fraction


def edge_ok(src, tgt, z, eta):
    S, T, K = src
    X, Y, L = tgt
    if Y - T != z:
        return False
    alpha = Fraction(8, 3) * eta
    return (L - K) ** 2 - alpha * (X - S) == z ** 2


def mixed_linear_residual(src, src2, tgt, z, eta, z2, eta2):
    S, _, K = src
    S2, _, K2 = src2
    X, _, L = tgt
    alpha = Fraction(8, 3) * eta
    alpha2 = Fraction(8, 3) * eta2
    return (
        2 * (K2 - K) * L
        + (alpha2 - alpha) * X
        + K * K
        - K2 * K2
        + alpha * S
        - alpha2 * S2
        - (z * z - z2 * z2)
    )


def target_from_first(src, z, eta, L):
    S, T, K = src
    alpha = Fraction(8, 3) * eta
    X = S + Fraction((L - K) ** 2 - z * z, alpha)
    return (X, T + z, L)


def test_exact_subtraction():
    # Nondegenerate fixture: different eta and different source k.
    src = (0, 0, 0)
    z, eta = 1, Fraction(3, 8)      # alpha = 1
    tgt = target_from_first(src, z, eta, L=2)
    assert tgt == (3, 1, 2)

    z2, eta2 = 1, Fraction(3, 4)    # alpha2 = 2
    src2 = (3, 0, 1)

    assert edge_ok(src, tgt, z, eta)
    assert edge_ok(src2, tgt, z2, eta2)
    assert mixed_linear_residual(src, src2, tgt, z, eta, z2, eta2) == 0

    # Second fixture: same eta, different source k.
    src = (2, 5, -1)
    z, eta = -2, Fraction(3, 8)
    tgt = target_from_first(src, z, eta, L=3)
    z2, eta2 = 1, eta
    # Solve the second edge for S2 with T2 forced by the common target.
    X, Y, L = tgt
    K2 = 2
    alpha2 = Fraction(8, 3) * eta2
    S2 = X - Fraction((L - K2) ** 2 - z2 * z2, alpha2)
    T2 = Y - z2
    src2 = (S2, T2, K2)

    assert edge_ok(src2, tgt, z2, eta2)
    assert mixed_linear_residual(src, src2, tgt, z, eta, z2, eta2) == 0


def test_degenerate_compatibility():
    eta = Fraction(3, 8)
    alpha = Fraction(8, 3) * eta
    assert alpha == 1

    z, z2 = 3, -1
    src = (5, 7, 2)
    S, T, K = src

    # Equations (18)--(22) from the note.
    src2 = (
        S - Fraction(z * z - z2 * z2, alpha),
        T + z - z2,
        K,
    )

    for L in (-4, 0, 2, 7):
        tgt = target_from_first(src, z, eta, L)
        assert edge_ok(src, tgt, z, eta)
        assert edge_ok(src2, tgt, z2, eta)
        assert mixed_linear_residual(src, src2, tgt, z, eta, z2, eta) == 0


def count_integer_window_solutions(src, src2, z, eta, z2, eta2):
    """Count exact common targets generated from the first parabola.

    A finite window is enough for regression; the note proves the global
    degree bound algebraically.
    """
    out = []
    for L in range(-30, 31):
        tgt = target_from_first(src, z, eta, L)
        if edge_ok(src2, tgt, z2, eta2):
            out.append(tgt)
    return out


def test_nondegenerate_degree():
    fixtures = [
        # alpha differs -> genuine quadratic after substitution.
        ((0, 0, 0), (3, 0, 1), 1, Fraction(3, 8), 1, Fraction(3, 4)),
        ((2, 1, -2), (-1, 2, 3), 2, Fraction(3, 8), 1, Fraction(9, 8)),
        # alpha equal, source k differs -> genuine linear equation.
        ((1, 0, 0), (4, -1, 2), 2, Fraction(3, 8), 3, Fraction(3, 8)),
        ((-2, 3, 1), (5, 5, -1), 1, Fraction(3, 4), -1, Fraction(3, 4)),
    ]

    for src, src2, z, eta, z2, eta2 in fixtures:
        alpha = Fraction(8, 3) * eta
        alpha2 = Fraction(8, 3) * eta2
        K = src[2]
        K2 = src2[2]
        assert not (K == K2 and alpha == alpha2)

        # After X=S+((L-K)^2-z^2)/alpha is substituted into (8),
        # the L^2 coefficient is (alpha2-alpha)/alpha.
        if alpha2 != alpha:
            assert Fraction(alpha2 - alpha, alpha) != 0
        else:
            # Then the linear coefficient is exactly 2(K2-K).
            assert 2 * (K2 - K) != 0

        sols = count_integer_window_solutions(src, src2, z, eta, z2, eta2)
        assert len(sols) <= 2


def main():
    test_exact_subtraction()
    test_degenerate_compatibility()
    test_nondegenerate_degree()
    print("C04 mixed affine-color codegree regression: PASS")


if __name__ == "__main__":
    main()
