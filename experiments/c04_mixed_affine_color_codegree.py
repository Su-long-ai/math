#!/usr/bin/env python3
"""C04 checkpoint 21: exact mixed affine-color identities.

Finite structural regression for the algebra used in
notes/c04-mixed-affine-color-codegree.md.

This is not an asymptotic proof; the proof is algebraic in the note.
"""

from fractions import Fraction
from itertools import product


def edge_ok(src, tgt, z, eta):
    S, T, K = src
    X, Y, L = tgt
    if Y - T != z:
        return False
    alpha = Fraction(8, 3) * eta
    return (L - K) ** 2 - alpha * (X - S) == z ** 2


def mixed_linear_residual(src, src2, tgt, z, eta, z2, eta2):
    S, T, K = src
    S2, T2, K2 = src2
    X, Y, L = tgt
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


def test_exact_subtraction():
    etas = [Fraction(3, 8), Fraction(3, 4), Fraction(9, 8)]
    zs = [-3, -1, 1, 2, 4]

    checked = 0
    for src in product(range(-2, 3), repeat=3):
        S, T, K = src
        for src2 in product(range(-2, 3), repeat=3):
            S2, T2, K2 = src2
            for eta in etas:
                for eta2 in etas:
                    for z in zs:
                        for z2 in zs:
                            Y = T + z
                            if Y != T2 + z2:
                                continue
                            for X in range(-4, 5):
                                for L in range(-4, 5):
                                    tgt = (X, Y, L)
                                    if not edge_ok(src, tgt, z, eta):
                                        continue
                                    if not edge_ok(src2, tgt, z2, eta2):
                                        continue
                                    assert mixed_linear_residual(
                                        src, src2, tgt, z, eta, z2, eta2
                                    ) == 0
                                    checked += 1
    assert checked > 0
    print("mixed subtraction fixtures:", checked)


def test_degenerate_criterion_and_compatibility():
    eta = Fraction(3, 8)
    alpha = Fraction(8, 3) * eta
    assert alpha == 1

    z, z2 = 3, -1
    src = (5, 7, 2)
    S, T, K = src

    T2 = T + z - z2
    S2 = S - Fraction(z * z - z2 * z2, alpha)
    src2 = (S2, T2, K)

    vals1 = []
    vals2 = []
    Y = T + z
    for L in range(-8, 9):
        X = S + Fraction((L - K) ** 2 - z * z, alpha)
        tgt = (X, Y, L)
        if edge_ok(src, tgt, z, eta):
            vals1.append(tgt)
        if edge_ok(src2, tgt, z2, eta):
            vals2.append(tgt)

    assert vals1 == vals2
    assert len(vals1) == 17

    eta2 = Fraction(3, 4)
    alpha2 = Fraction(8, 3) * eta2
    assert alpha2 != alpha

    print("degenerate compatibility fixtures:", len(vals1))


def test_nondegenerate_quadratic_count():
    fixtures = 0
    max_solutions = 0

    etas = [Fraction(3, 8), Fraction(3, 4), Fraction(9, 8)]
    zs = [-2, -1, 1, 3]

    for src in product(range(-2, 3), repeat=3):
        S, T, K = src
        for src2 in product(range(-2, 3), repeat=3):
            S2, T2, K2 = src2
            for eta in etas:
                alpha = Fraction(8, 3) * eta
                for eta2 in etas:
                    alpha2 = Fraction(8, 3) * eta2
                    for z in zs:
                        for z2 in zs:
                            if T + z != T2 + z2:
                                continue
                            if K == K2 and alpha == alpha2:
                                continue

                            sols = []
                            Y = T + z
                            for L in range(-20, 21):
                                X = S + Fraction((L - K) ** 2 - z * z, alpha)
                                tgt = (X, Y, L)
                                if edge_ok(src2, tgt, z2, eta2):
                                    sols.append((X, L))
                            assert len(sols) <= 2
                            max_solutions = max(max_solutions, len(sols))
                            fixtures += 1

    assert fixtures > 0
    assert max_solutions <= 2
    print("nondegenerate fixtures:", fixtures, "max solutions:", max_solutions)


def main():
    test_exact_subtraction()
    test_degenerate_criterion_and_compatibility()
    test_nondegenerate_quadratic_count()
    print("C04 mixed affine-color codegree regression: PASS")


if __name__ == "__main__":
    main()
