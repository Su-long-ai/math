#!/usr/bin/env python3
"""C03 checkpoint 26 regression: exact crossed levels telescope on every
chord triangle and therefore carry trivial additive holonomy.
"""


def main() -> None:
    F1, F2, F3 = 17, -5, 31

    m12 = F1 - F2
    m23 = F2 - F3
    m31 = F3 - F1

    assert m12 + m23 + m31 == 0

    # Rectangle version: every vertex-potential difference has zero curl.
    Fa, Fb, Fc, Fd = 3, 11, -7, 19
    m_ac = Fa - Fc
    m_ad = Fa - Fd
    m_bc = Fb - Fc
    m_bd = Fb - Fd
    assert m_ac - m_ad - m_bc + m_bd == 0

    print("C03 crossed-level coboundary regression: PASS")


if __name__ == "__main__":
    main()
