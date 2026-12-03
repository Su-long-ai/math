#!/usr/bin/env python3
"""C03 checkpoint 122: characteristic-zero dimension ledger."""


def main() -> None:
    # One exact-h record.
    dim_record = 4 - 1
    assert dim_record == 3

    # Four records, three independent exact score-parallelogram equations.
    dim_four_flat = 4 * dim_record - 3
    assert dim_four_flat == 9

    # One complete one-port curvature has two scalar coordinates.
    dim_one_port_flat = dim_four_flat - 2
    assert dim_one_port_flat == 7

    # Even two ports on all four records are not curve-scale.
    dim_two_port_four = dim_four_flat - 4
    assert dim_two_port_four == 5

    # Two records: 6 dimensions, fixed exact translation -> 5.
    dim_pair_fixed_translation = 2 * dim_record - 1
    assert dim_pair_fixed_translation == 5

    # Both companion relative labels contribute four scalars -> curve.
    dim_companion_complete = dim_pair_fixed_translation - 4
    assert dim_companion_complete == 1

    # Absolute score fixes the final parameter.
    assert dim_companion_complete - 1 == 0

    print("C03 companion-synchronization dimension ledger: PASS")


if __name__ == "__main__":
    main()
