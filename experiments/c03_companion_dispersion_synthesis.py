#!/usr/bin/env python3
"""C03 checkpoint 124: companion-cell synthesis sharpness."""


def main() -> None:
    # R equal cells, total scalar mass M normalized to 1.
    for R in (2, 3, 5, 11, 101):
        cell = 1.0 / R
        refined_l2_sq = R * cell * cell
        assert abs(refined_l2_sq - 1.0 / R) < 1e-15

        refined_l2 = refined_l2_sq ** 0.5
        synthesis_norm = R ** 0.5

        # The apparent 1/sqrt(R) gain is exactly cancelled.
        assert abs(refined_l2 * synthesis_norm - 1.0) < 1e-12

        scalar_sum = R * cell
        assert abs(scalar_sum - 1.0) < 1e-15

    print("C03 companion-dispersion synthesis no-go: PASS")


if __name__ == "__main__":
    main()
