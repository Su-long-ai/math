#!/usr/bin/env python3
"""C03 checkpoint 123: pair-alignment classification."""


def classify(dL, dR, t):
    left = {0, dL}
    right = {t, t + dR}
    return left == right, len(left & right)


def main() -> None:
    vals = range(-4, 5)
    for dL in vals:
        if dL == 0:
            continue
        for dR in vals:
            if dR == 0:
                continue
            for t in vals:
                same, inter = classify(dL, dR, t)
                expected = (
                    (t == 0 and dR == dL)
                    or (t == dL and dR == -dL)
                )
                assert same == expected

                if same:
                    assert inter == 2
                elif any([
                    t == 0,
                    t == dL,
                    t + dR == 0,
                    t + dR == dL,
                ]):
                    assert inter == 1
                else:
                    assert inter == 0

    print("C03 translated companion alignment classification: PASS")


if __name__ == "__main__":
    main()
