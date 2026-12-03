#!/usr/bin/env python3
"""C03 checkpoint 47: positive-to-character HS loss is the phase participation ratio."""

import cmath


def characters(p: int):
    # primitive-root discrete-log character table for small regression prime
    g = 2
    # p=11, 2 is primitive
    log = {}
    x = 1
    for k in range(p - 1):
        log[x] = k
        x = (x * g) % p

    for j in range(p - 1):
        yield {
            u: cmath.exp(2j * cmath.pi * j * log[u] / (p - 1))
            for u in range(1, p)
        }


def main() -> None:
    p = 11
    phases = [1, 2, 4, 8, 5]  # five distinct nonzero residues
    w = 3.0
    L = len(phases)

    pos_sq = (L * w) ** 2

    vals = []
    for chi in characters(p):
        vals.append(abs(sum(w * chi[u] for u in phases)) ** 2)
    char_avg = sum(vals) / (p - 1)

    assert abs(char_avg - L * w * w) < 1e-9
    assert abs(pos_sq / char_avg - L) < 1e-9

    print("C03 phase participation regression: PASS")
    print("L =", L)
    print("positive_square =", pos_sq)
    print("character_average =", char_avg)
    print("participation_ratio =", pos_sq / char_avg)


if __name__ == "__main__":
    main()
