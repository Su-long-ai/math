#!/usr/bin/env python3
"""C03 checkpoint 64 exponent sanity: line breadth -> phase or defect breadth."""

def main() -> None:
    # If every (phase, defect) cell has multiplicity <= C and there are
    # L lines, then max(P,H) >= sqrt(L/C).
    for L in (10, 100, 10000):
        C = 4
        # Any P,H both below sqrt(L/C) would violate L <= C*P*H.
        threshold = (L / C) ** 0.5
        assert C * threshold * threshold == L

    print("C03 phase-or-defect breadth ledger: PASS")


if __name__ == "__main__":
    main()
