#!/usr/bin/env python3
"""C03 checkpoint 23 regression: mixed affine-center colours can survive the
full multiplicative-character holonomy condition.

This is an algebraic transform counterexample, not a claim that the fixture
is a physical cubic rectangle.
"""

from fractions import Fraction


def main() -> None:
    Sa, Sb, Sc, Sd = 0, 1, 2, 4

    u_ac = Sc - Sa
    u_ad = Sd - Sa
    u_bc = Sc - Sb
    u_bd = Sd - Sb

    R_sigma = Fraction(u_ac * u_bd, u_ad * u_bc)
    assert R_sigma == Fraction(3, 2)
    assert R_sigma != 1

    eta_ac, eta_ad, eta_bc, eta_bd = 4, 2, 9, 3
    assert len({eta_ac, eta_ad, eta_bc, eta_bd}) == 4

    R_eta = Fraction(eta_ac * eta_bd, eta_ad * eta_bc)
    assert R_eta == Fraction(2, 3)

    assert R_sigma * R_eta == 1

    # z does not occur in W = 6*u*eta. Distinct z labels therefore do not
    # change the character holonomy calculation.
    z_ac, z_ad, z_bc, z_bd = 5, 7, 11, 13
    assert len({z_ac, z_ad, z_bc, z_bd}) == 4

    W_ac = 6 * u_ac * eta_ac
    W_ad = 6 * u_ad * eta_ad
    W_bc = 6 * u_bc * eta_bc
    W_bd = 6 * u_bd * eta_bd

    assert Fraction(W_ac * W_bd, W_ad * W_bc) == 1

    print("C03 mixed-colour Mellin holonomy regression: PASS")
    print("R_sigma =", R_sigma)
    print("R_eta   =", R_eta)


if __name__ == "__main__":
    main()
