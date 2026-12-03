#!/usr/bin/env python3
"""C03 checkpoint 03 finite all-level reverse-load regression.

For a small cubic fixture, verify
    D(V) <= nu_max * F_minus(y) * F_plus(u)
with the exact original reciprocal row weights.
"""

from collections import Counter, defaultdict


def P(x: int) -> int:
    return x**3 + x


def main() -> None:
    A = list(range(1, 8))
    p = 17

    chords = [(x, y) for x in A for y in A if x != y]
    row = {(x, y): (P(x) - P(y)) % p for x, y in chords}
    N = Counter(row.values())

    # positive cubic two-sum fibre
    nu = Counter(P(a) + P(b) for a in A for b in A)
    nu_max = max(nu.values())

    checked = 0
    for y in A:
        for xp in A:
            if xp == y:
                continue
            for vp in A:
                for u in A:
                    if vp == u:
                        continue

                    Fm = sum(
                        1.0 / N[row[(x, y)]]
                        for x in A
                        if x != y
                    )
                    Fp = sum(
                        1.0 / N[row[(u, v)]]
                        for v in A
                        if v != u
                    )

                    total = 0.0
                    Cv = P(y) + P(xp) + P(vp) + P(u)
                    for x in A:
                        if x == y:
                            continue
                        g = row[(x, y)]
                        for v in A:
                            if v == u:
                                continue
                            h = row[(u, v)]
                            target = Cv - P(x) - P(v)
                            completions = nu[target]
                            total += completions / (N[g] * N[h])

                    assert total <= nu_max * Fm * Fp + 1e-12
                    checked += 1

    print("C03 all-level reverse-load factorization regression: PASS")
    print("checked_inner_endpoints =", checked)
    print("nu_max =", nu_max)


if __name__ == "__main__":
    main()
