#!/usr/bin/env python3
"""C03 checkpoint 28 regression: factor/check the global Mellin rectangle
condition and the Möbius determinant.
"""

from sympy import symbols, expand, factor


def main() -> None:
    a, b, x, y, u, v = symbols("a b x y u v")

    lhs = x * y * (u - a) * (v - b)
    rhs = u * v * (x - a) * (y - b)
    residual = expand(lhs - rhs)

    C = a * y + b * x - a * b
    expected = expand(C * u * v - a * x * y * v - b * x * y * u + a * b * x * y)
    assert expand(residual - expected) == 0

    det = expand((b*x*y) * (-a*x*y) - (-a*b*x*y) * C)
    assert factor(det) == -a*b*x*y*(x-a)*(y-b)

    print("C03 global Mellin Möbius regression: PASS")
    print("residual =", factor(residual))
    print("determinant =", factor(det))


if __name__ == "__main__":
    main()
