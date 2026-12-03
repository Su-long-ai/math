#!/usr/bin/env python3
"""C03 checkpoint 62: exact-code diagonal energy ledger."""

def main() -> None:
    # A finite numerical sanity model for the inequality
    # sum_{c,d} D_c^2 D_d^2 = (sum_c D_c^2)^2.
    D = [1.0, 2.0, 0.5, 3.0, 4.0]
    lhs = sum((x*x)*(y*y) for x in D for y in D)
    rhs = sum(x*x for x in D)**2
    assert abs(lhs-rhs) < 1e-12

    total = sum(D)
    neff = total*total / sum(x*x for x in D)
    assert abs(rhs - total**4 / neff**2) < 1e-12

    print("C03 exact-code diagonal parallelogram ledger: PASS")


if __name__ == "__main__":
    main()
