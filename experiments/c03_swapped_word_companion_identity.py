#!/usr/bin/env python3
"""C03 checkpoint 126: swapped-word companion identity in an abelian group."""

from collections import Counter


def main() -> None:
    mod = 101
    eps_l = 1
    eps_r = -1
    b = 17

    cvals = [3, 3, 8, 8, 8, 11, 20, 20, 42]
    qvals = [(eps_l * b - eps_r * c) % mod for c in cvals]

    nc = Counter(cvals)
    nq = Counter(qvals)

    assert sorted(nc.values()) == sorted(nq.values())
    assert sum(v * v for v in nc.values()) == sum(v * v for v in nq.values())

    print("C03 swapped-word companion placement regression: PASS")
    print("collision =", sum(v * v for v in nc.values()))


if __name__ == "__main__":
    main()
