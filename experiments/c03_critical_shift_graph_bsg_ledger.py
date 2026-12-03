#!/usr/bin/env python3
"""C03 checkpoint 116: exponent ledger for graph-BSG input."""


def main() -> None:
    # Encode all subpower losses as K^eps.
    for eps in (0.005, 0.01, 0.02):
        # critical shift count K^(1-eps),
        # each shift has K^(1-eps) physical correspondences.
        physical_edges_exp = 2 - 2 * eps

        # Dedup by point fibres K^eps on each side -> at worst K^(2eps).
        distinct_edges_exp = physical_edges_exp - 2 * eps
        assert distinct_edges_exp == 2 - 4 * eps

        # Vertex sets and restricted difference set remain K^(1+O(eps)).
        assert distinct_edges_exp > 2 - 0.1

    print("C03 graph-BSG exponent ledger: PASS")


if __name__ == "__main__":
    main()
