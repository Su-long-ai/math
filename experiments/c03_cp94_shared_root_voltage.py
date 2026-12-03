#!/usr/bin/env python3
"""C03 checkpoint 133: shared-root B04 companion coupling."""

def voltage(defect, source_gap, target_gap):
    return defect * target_gap / (source_gap - target_gap)


def main() -> None:
    # Abstract same-level shared-root score data.
    # DL-DR = Omega_center - Omega_low.
    tests = [
        dict(DL=7, omega_e=5, omega_low=-2, jL=11, jR=13, rL=3, rR=4),
        dict(DL=-6, omega_e=2, omega_low=9, jL=17, jR=19, rL=5, rR=7),
        dict(DL=10, omega_e=-3, omega_low=4, jL=23, jR=29, rL=8, rR=6),
    ]

    for t in tests:
        DR = t["DL"] - t["omega_e"] + t["omega_low"]
        zL = voltage(t["DL"], t["jL"], t["rL"])
        zR = voltage(DR, t["jR"], t["rR"])

        recovered_DL = zL * (t["jL"] - t["rL"]) / t["rL"]
        recovered_zR = (
            recovered_DL - t["omega_e"] + t["omega_low"]
        ) * t["rR"] / (t["jR"] - t["rR"])

        assert abs(zR - recovered_zR) < 1e-12

    print("C03 shared-root companion voltage coupling: PASS")


if __name__ == "__main__":
    main()
