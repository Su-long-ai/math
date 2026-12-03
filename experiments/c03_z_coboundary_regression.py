#!/usr/bin/env python3
"""C03 checkpoint 24 regression: z=Delta Tau is a rectangle coboundary."""


def main() -> None:
    # Arbitrary four vertex potentials.
    Ta, Tb, Tc, Td = 7, -3, 11, 29

    z_ac = Tc - Ta
    z_ad = Td - Ta
    z_bc = Tc - Tb
    z_bd = Td - Tb

    holonomy = z_ac - z_ad - z_bc + z_bd
    assert holonomy == 0

    # The identity is independent of the chosen values.
    for Ta in range(-2, 3):
        for Tb in range(-2, 3):
            for Tc in range(-2, 3):
                for Td in range(-2, 3):
                    assert (
                        (Tc - Ta)
                        - (Td - Ta)
                        - (Tc - Tb)
                        + (Td - Tb)
                    ) == 0

    print("C03 z-coboundary rectangle regression: PASS")


if __name__ == "__main__":
    main()
