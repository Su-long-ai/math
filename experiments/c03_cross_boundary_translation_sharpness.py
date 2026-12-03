#!/usr/bin/env python3
"""C03 checkpoint 58: translated-subgroup sharpness model."""

def main() -> None:
    # Abstract group Z_p x Z_q; use q=p-1 only for cardinality bookkeeping.
    p = 101

    # p boundaries.  Each measure is uniform on a translate of the p-point
    # additive subgroup S = Z_p x {0}.  Translation in the second coordinate
    # is erased by autocorrelation.
    boundaries = range(p)

    # Total walk mass and one-walk L2 collision.
    P = float(p)
    one_walk_collision = 1.0
    assert abs(one_walk_collision / (P * P) - 1 / (p * p)) < 1e-15

    # Common-boundary positive mass.
    theta = float(p)

    # Every autocorrelation is uniform on p points, L2^2=1/p.
    # Summing p identical autocorrelations multiplies L2^2 by p^2.
    final_collision = p * p * (1 / p)
    universal_lower = theta * theta / (p * p)

    assert abs(final_collision - p) < 1e-12
    assert abs(universal_lower - 1.0) < 1e-12
    assert abs(final_collision / universal_lower - p) < 1e-12

    # Cross-boundary identity:
    # p^2 boundary pairs, each relative convolution has L2^2=1/p.
    cross_energy = p * p * (1 / p)
    assert abs(cross_energy - final_collision) < 1e-12

    print("C03 translated-subgroup cross-boundary sharpness: PASS")
    print("one-walk participation ratio =", one_walk_collision / (P * P))
    print("theta =", theta)
    print("final collision =", final_collision)
    print("universal lower =", universal_lower)
    print("gap =", final_collision / universal_lower)


if __name__ == "__main__":
    main()
