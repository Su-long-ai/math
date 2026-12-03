#!/usr/bin/env python3
"""C03 checkpoint 112: Bh-thinning versus Janzer exponent ledger."""


def feasible(rho: float, h: int, k: int) -> bool:
    # Bh must control a k-vs-k additive relation.
    if h < k:
        return False
    # After Bh extraction, edge exponent above 1 is rho/(2h-1).
    return rho / (2*h - 1) > 1 / k


def main() -> None:
    for rho in (0.1, 0.25, 0.5, 0.75, 1.0):
        for h in range(2, 20):
            for k in range(2, h + 1):
                assert not feasible(rho, h, k)

    # Algebraic threshold: feasibility would require rho > 2 - 1/k.
    for k in range(2, 20):
        threshold = 2 - 1 / k
        assert threshold > 1

    print("C03 Bh-before-Janzer exponent no-go: PASS")


if __name__ == "__main__":
    main()
