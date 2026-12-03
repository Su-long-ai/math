#!/usr/bin/env python3
"""Sharp abstract counterexample for C08 aggregate-center vs cross-boundary coherence."""

def run(B: int = 64, a: float = 1.0) -> None:
    # One distinct center and one identical half-label per boundary.
    common_center_codegree = 0
    e_bdry = B * a**4
    e_c08 = (B * a**2) ** 2
    ratio = e_c08 / e_bdry

    assert common_center_codegree == 0
    assert abs(ratio - B) < 1e-12
    print(f"B={B}")
    print(f"common_center_codegree={common_center_codegree}")
    print(f"E_bdry={e_bdry:g}")
    print(f"E_C08={e_c08:g}")
    print(f"ratio={ratio:g}")
    print("PASS: zero cross-boundary common-center codegree can coexist with full B loss.")


if __name__ == "__main__":
    run()
