#!/usr/bin/env python3
"""C03 checkpoint 134: one exceptional record hits at most four fixed
parallelogram bases.
"""


def main() -> None:
    # Work in an abstract torsion-free coordinate for the canonical lift state.
    d = 7
    v = 19
    E = 113

    bad = {
        E,
        E - d,
        E - v,
        E - d - v,
    }

    assert len(bad) <= 4

    for R in range(-200, 201):
        touches = E in {R, R + d, R + v, R + d + v}
        assert touches == (R in bad)

    print("C03 q-exception eight-divisor deletion: PASS")
    print("bad bases:", sorted(bad))


if __name__ == "__main__":
    main()
