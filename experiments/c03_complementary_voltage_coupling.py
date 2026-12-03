#!/usr/bin/env python3
"""C03 checkpoint 130: complementary B04 voltage identity."""


def voltage(defect, source_gap, target_gap):
    return defect * target_gap / (source_gap - target_gap)


def main() -> None:
    samples = [
        (7, 11, 13, 3, 5),
        (-4, 9, 14, 2, 6),
        (12, 17, 19, 7, 4),
    ]

    for D, j1, j2, r1, r2 in samples:
        z1 = voltage(D, j1, r1)
        z2 = voltage(-D, j2, r2)

        alpha = -r2 * (j1 - r1) / (r1 * (j2 - r2))
        assert abs(z2 - alpha * z1) < 1e-12

        lhs = z1 * (j1 - r1) / r1 + z2 * (j2 - r2) / r2
        assert abs(lhs) < 1e-12

    print("C03 complementary B04 voltage coupling: PASS")


if __name__ == "__main__":
    main()
