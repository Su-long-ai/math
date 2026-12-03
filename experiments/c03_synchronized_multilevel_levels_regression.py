#!/usr/bin/env python3
"""C03 checkpoint 25 regression: synchronized book levels determine the full
role-switched B04 triangle level vector.
"""


def main() -> None:
    Wc, Wd, We = 101, 73, 58

    ms = Wc - Wd
    mu = Wc - We

    t12 = -(Wc - Wd)
    t23 = -(Wd - We)
    t31 = -(We - Wc)

    assert t12 == -ms
    assert t23 == ms - mu
    assert t31 == mu
    assert t12 + t23 + t31 == 0

    # The same synchronized levels survive after subtracting one common
    # native exact level from all three chord scores.
    native_t = 17
    Wcp, Wdp, Wep = Wc - native_t, Wd - native_t, We - native_t

    assert Wcp - Wdp == ms
    assert Wcp - Wep == mu

    t12p = -(Wcp - Wdp)
    t23p = -(Wdp - Wep)
    t31p = -(Wep - Wcp)

    assert (t12p, t23p, t31p) == (t12, t23, t31)

    print("C03 synchronized multilevel label regression: PASS")
    print("levels =", (t12, t23, t31))


if __name__ == "__main__":
    main()
