#!/usr/bin/env python3
"""C08 exact three-code dual extremizer for switching-frequency synthesis."""

from collections import Counter
from fractions import Fraction


def inv(a, p):
    return pow(a % p, p - 2, p)


def run(p=101):
    G = list(range(1, p))
    R = p - 1

    joint = Counter()
    residue = Counter()

    for u in G:
        for v in G:
            if u == v:
                continue

            tau = (v - u) % p
            w = ((v - u) * (v - u) * inv(u * v, p)) % p

            assert tau != 0
            assert w != 0

            joint[(tau, w)] += 1
            residue[w] += 1

    assert max(joint.values()) == 2

    # Exact fibre pattern for every nonzero tau.
    for tau in range(1, p):
        cells = sorted(
            m for (tt, _), m in joint.items()
            if tt == tau
        )
        assert cells.count(1) == 1
        assert cells.count(2) == (p - 3) // 2

    # Exact residue pattern after tau synthesis.
    vals = sorted(residue.values())
    assert vals.count(R) == 1
    assert vals.count(2 * R) == (p - 3) // 2

    w_pair = Fraction(1, R * R)

    E_joint = sum((m * w_pair) ** 2 for m in joint.values())
    E_residue = sum((m * w_pair) ** 2 for m in residue.values())

    expected_joint = Fraction(2 * p - 5, (p - 1) ** 3)
    expected_residue = Fraction(2 * p - 5, (p - 1) ** 2)

    assert E_joint == expected_joint
    assert E_residue == expected_residue
    assert E_residue / E_joint == p - 1

    print({
        "p": p,
        "points": R,
        "max_joint_fibre": max(joint.values()),
        "joint_cells": len(joint),
        "residue_cells": len(residue),
        "E_joint": float(E_joint),
        "E_residue": float(E_residue),
        "synthesis_loss": float(E_residue / E_joint),
    })
    print("PASS: exact full p-1 switching-frequency synthesis loss")


if __name__ == "__main__":
    run()
