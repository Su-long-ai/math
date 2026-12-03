#!/usr/bin/env python3
"""C03 checkpoint 127: complete-book swapped-dispersion sharpness."""

from collections import Counter


def main() -> None:
    for p in (11, 17, 23, 29):
        # Use only primes p == 2 mod 3 so x -> x^3 is a permutation.
        if p % 3 != 2:
            continue

        L = {s: s % p for s in range(p)}
        R = {s: pow(s, 3, p) for s in range(p)}
        assert len(set(R.values())) == p

        # Fixed left derivative d=1.
        left_der = [(L[(s + 1) % p] - L[s]) % p for s in range(p)]
        assert len(set(left_der)) == 1

        # Broad companion derivative.
        comp = [(
            R[(s + 1) % p] - R[s]
        ) % p for s in range(p)]
        nc = Counter(comp)
        assert max(nc.values()) <= 2

        # Swapped word relative label has identical multiplicities.
        swap = []
        for s in range(p):
            u = (s + 1) % p
            w_us = (L[u] + R[s]) % p
            w_su = (L[s] + R[u]) % p
            swap.append((w_us - w_su) % p)
        ns = Counter(swap)
        assert sorted(ns.values()) == sorted(nc.values())

        # Full ordered-pair word label W(s,u)=s+u^3 is perfectly uniform:
        # p labels, p representations each.
        rw = Counter()
        for s in range(p):
            for u in range(p):
                rw[(L[s] + R[u]) % p] += 1

        assert len(rw) == p
        assert set(rw.values()) == {p}
        assert sum(v * v for v in rw.values()) == p**3

    print("C03 complete-book swapped-dispersion sharpness: PASS")


if __name__ == "__main__":
    main()
