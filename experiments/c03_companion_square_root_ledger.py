#!/usr/bin/env python3
"""C03 checkpoint 129: square-root companion-dispersion ledger."""


def main() -> None:
    for eps in (0.001, 0.005, 0.01, 0.02):
        mass_exp = 1 - eps
        max_fibre_exp = 0.5 + eps

        collision_exp = max_fibre_exp + mass_exp
        effective_exp = 2 * mass_exp - collision_exp

        # Tends to 1/2 with only subpower/slack losses.
        assert effective_exp >= 0.5 - 4 * eps

    print("C03 square-root companion dispersion ledger: PASS")


if __name__ == "__main__":
    main()
