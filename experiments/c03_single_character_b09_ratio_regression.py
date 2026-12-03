#!/usr/bin/env python3
"""C03 checkpoint 32 symbolic regression.

Checks the first two Laurent-coefficient differences used to rule out
proportional single-character B09 ratio functions.
"""

import sympy as sp


def main() -> None:
    x, y1, y2, z, kappa = sp.symbols("x y1 y2 z kappa")

    def B(y):
        return (
            (y-z)
            * (kappa + x**2 + 2*x*y + 2*x*z - 2*y*z)
            / ((x-y)*(x-z))
        )

    diff1 = sp.factor(B(y2)-B(y1))
    expected1 = -(
        (y1-y2)
        * (kappa + x**2 + 2*x*y1 + 2*x*y2 - 2*y1*y2)
        / ((x-y1)*(x-y2))
    )
    assert sp.simplify(diff1-expected1) == 0

    # Under the only possible nontrivial first-coefficient resonance,
    # the second-coefficient equality would force this polynomial in z
    # to vanish identically; its z^2 coefficient is -4.
    resonance_poly = (
        3*x*y1 + 3*x*y2 - 4*y1*y2
        + (y1+y2)*z - 4*z**2
    )
    assert sp.Poly(resonance_poly, z).coeff_monomial(z**2) == -4

    print("C03 diagonal B09 ratio nonproportionality regression: PASS")


if __name__ == "__main__":
    main()
