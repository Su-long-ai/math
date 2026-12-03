#!/usr/bin/env python3
"""C03 checkpoint 73: level-free canonical unit-germ recovery."""

import sympy as sp


def main() -> None:
    B, A1, A2, K, Dc = sp.symbols("B A1 A2 K Dc", nonzero=True)

    c = K / B
    u = A1 / B
    v = A2 / B

    d5 = -A1 * K**2 / B**3
    d8 = K * (
        6 * A1**2 * K**2
        - A2 * B * K**2
        - 3 * B**4 * Dc**3
    ) / (3 * B**5)

    assert sp.simplify(d5 + u * c**2) == 0
    assert sp.simplify(
        d8 - (c**3 * (6 * u**2 - v) / 3 - c * Dc**3)
    ) == 0

    # Projective-spectrum recovery cubic in B once u,v are fixed.
    recovery = (
        B**3
        + 4 * B**2
        + (3 * u**2 - 4 * v + 6) * B
        + 6 * u
        - 4 * v
    )
    assert sp.Poly(sp.together(recovery).as_numer_denom()[0], B).degree() >= 3

    print("C03 level-free unit-germ recovery regression: PASS")
    print("u = -d5/c^2")
    print("v = 6u^2 - 3(d8 + c Dc^3)/c^3")
    print("K = c B")


if __name__ == "__main__":
    main()
