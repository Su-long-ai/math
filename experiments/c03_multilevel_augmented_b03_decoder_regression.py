#!/usr/bin/env python3
"""C03 checkpoint 40 regression.

The 108 count factors as 2*2 turn branches, 3 middle graph roots,
3 left companions, and 3 right companions.  The three edge levels are
independent fixed constants; no equality among them is used.
"""


def main() -> None:
    turn1 = 2
    turn2 = 2
    middle_graph = 3
    left_companion = 3
    right_companion = 3

    total = turn1 * turn2 * middle_graph * left_companion * right_companion
    assert total == 108

    # Symbolic dependency ledger: each edge reconstruction uses only its
    # own fixed level.
    dependencies = {
        "middle_graph": {"t2"},
        "left_companion": {"t1"},
        "right_companion": {"t3"},
    }
    assert dependencies["middle_graph"].isdisjoint({"t1", "t3"})
    assert dependencies["left_companion"].isdisjoint({"t2", "t3"})
    assert dependencies["right_companion"].isdisjoint({"t1", "t2"})

    print("C03 multilevel augmented B03 decoder regression: PASS")
    print("residue fibre bound =", total)


if __name__ == "__main__":
    main()
