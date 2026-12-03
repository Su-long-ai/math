#!/usr/bin/env python3
"""C03 checkpoint 113: cycle-packing versus carry-energy exponent ledger."""


def main() -> None:
    # rho <= 1/2 on the current root-private multicarry packing.
    for rho in (0.1, 0.2, 0.3, 0.4, 0.5):
        # k is any fixed integer above 1/rho.
        k = int(1 / rho) + 2

        # Edge-disjoint packing exponent in K.
        pack = 1 + rho
        # Divide by the possible K starting points for one color word.
        distinct_rel = pack - 1
        assert abs(distinct_rel - rho) < 1e-12

        # Natural supersaturation exponent, again losing one K.
        supersat_rel = 2 * k * rho - 1

        # Convert to exponent in R=K^rho.
        exponent_in_R = supersat_rel / rho
        assert abs(exponent_in_R - (2 * k - 1 / rho)) < 1e-12

        # For rho <= 1/2 this is at most 2k-2.
        assert exponent_in_R <= 2 * k - 2 + 1e-12

        # Generic near-maximal k-fold additive energy is R^(2k-1).
        assert exponent_in_R < 2 * k - 1

    print("C03 rainbow-packing additive-energy no-go: PASS")


if __name__ == "__main__":
    main()
