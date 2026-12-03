#!/usr/bin/env python3
"""C03 checkpoint 136: anisotropic determinant exponent ledger."""


def main() -> None:
    d = 9

    isotropic = d / (d + 1)
    weights = [0.5] * 4 + [1.0] * 5
    anisotropic = sum(weights) / (d + 1)
    modular = 1 / 4

    assert abs(isotropic - 0.9) < 1e-12
    assert abs(anisotropic - 0.7) < 1e-12
    assert modular < anisotropic

    assert abs((modular / isotropic) - 5 / 18) < 1e-12
    assert abs((modular / anisotropic) - 5 / 14) < 1e-12

    print("C03 p-anisotropic determinant no-go: PASS")
    print("isotropic arch =", isotropic)
    print("p-anisotropic arch =", anisotropic)
    print("modular =", modular)


if __name__ == "__main__":
    main()
