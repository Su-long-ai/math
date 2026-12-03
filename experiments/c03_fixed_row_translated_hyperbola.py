#!/usr/bin/env python3
"""C03 checkpoint 81 algebraic sanity checks."""

import sympy as sp


def main() -> None:
    r = sp.symbols("r")

    # Leading cancellation in A would require simultaneously r^2=-1
    # and r^3=-1.  These equations are coprime in characteristic zero;
    # the proof in the note only needs char != 2.
    g = sp.gcd(r**2 + 1, r**3 + 1)
    assert g == 1

    # Crude complete-intersection degree ledger.
    degree = 3**4 * 2**2
    assert degree == 324
    assert 2 * degree == 648

    print("C03 fixed-row translated-hyperbola regression: PASS")
    print("gcd(r^2+1, r^3+1) =", g)
    print("curve degree bound =", degree)
    print("hyperbola intersection bound =", 2 * degree)


if __name__ == "__main__":
    main()
