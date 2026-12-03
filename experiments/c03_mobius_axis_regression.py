#!/usr/bin/env python3
"""C03 checkpoint 29 regression: specialize the global Mellin holonomy to
the two source-potential axes.
"""

from sympy import symbols, expand, factor


def main() -> None:
    a, b, x, y, u, v = symbols("a b x y u v")
    C = a*y + b*x - a*b
    D = expand(C*u*v - a*x*y*v - b*x*y*u + a*b*x*y)

    same_A = factor(D.subs(a, 0))
    same_B = factor(D.subs(b, 0))
    same_point = expand(D.subs({a: 0, b: 0}))

    assert same_A == b*x*u*(v-y)
    assert same_B == a*v*y*(u-x)
    assert same_point == 0

    print("C03 Möbius axis regression: PASS")
    print("same-A residual =", same_A)
    print("same-B residual =", same_B)


if __name__ == "__main__":
    main()
