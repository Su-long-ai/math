#!/usr/bin/env python3
"""C03 checkpoint 64: incidence-S4 versus group-parallelogram pattern check."""

from itertools import product


def main():
    # Abstract incidences (state, center) with independent group labels.
    incidences = [
        ("a", "r1", 0),
        ("b", "r1", 1),
        ("a", "r2", 2),
        ("b", "r2", 3),
        # a spectral parallelogram with four distinct state/center incidences
        ("c", "r3", 10),
        ("d", "r4", 11),
        ("e", "r5", 12),
        ("f", "r6", 9),  # 10+11 = 12+9
    ]

    # First four form an HBL rectangle in state-center incidence.
    rect = incidences[:4]
    assert len({x[0] for x in rect}) == 2
    assert len({x[1] for x in rect}) == 2

    # Last four form an additive label parallelogram but no HBL rectangle.
    para = incidences[4:]
    assert para[0][2] + para[1][2] == para[2][2] + para[3][2]
    assert len({x[0] for x in para}) == 4
    assert len({x[1] for x in para}) == 4

    print("C03 incidence-S4 scope regression: PASS")


if __name__ == "__main__":
    main()
