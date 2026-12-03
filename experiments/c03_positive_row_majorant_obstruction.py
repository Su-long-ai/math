#!/usr/bin/env python3
"""C03 checkpoint 10: positive row-majorant obstruction.

This is a finite structural regression, not a scalar-eighth counterexample.
It shows that injective cubic score rows with the true 1/N_g^2 normalization
can have constant positive mass at p ~ n^2, even after exact-zero transitions
are deleted.
"""

from collections import Counter, defaultdict


def is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def next_prime(n: int) -> int:
    while not is_prime(n):
        n += 1
    return n


def P(x: int) -> int:
    return x**3 + x


def row_positive_energy(n: int):
    p = next_prime(n * n + 1)
    values = [P(x) for x in range(1, n + 1)]
    residues = [v % p for v in values]
    assert len(set(residues)) == n

    rows = defaultdict(list)
    for ix, sx in enumerate(values):
        for iy, sy in enumerate(values):
            if ix == iy:
                continue
            exact_score = sx - sy
            rows[exact_score % p].append(exact_score)

    # Injectivity of P(A) mod p makes every nonzero score row a partial
    # permutation. The finite check below verifies the equivalent row-count
    # fact: no fixed first endpoint can have two second endpoints in one row.
    for g in rows:
        seen_first = set()
        seen_second = set()
        for x in range(1, n + 1):
            for y in range(1, n + 1):
                if x == y:
                    continue
                if (P(x) - P(y)) % p != g:
                    continue
                assert x not in seen_first
                assert y not in seen_second
                seen_first.add(x)
                seen_second.add(y)

    energy = 0.0
    active_rows = 0
    max_row = 0

    for scores in rows.values():
        N = len(scores)
        max_row = max(max_row, N)
        if N < 2:
            continue

        exact_mult = Counter(scores)
        # Ordered pairs in the same mod-p row with different exact scores:
        # their transition is a nonzero integer multiple of p.
        live = N * N - sum(m * m for m in exact_mult.values())
        if live == 0:
            continue

        active_rows += 1
        energy += live / (N * N * n * n)

    return {
        "n": n,
        "p": p,
        "active_rows": active_rows,
        "max_row_size": max_row,
        "positive_energy": energy,
        "target_1_over_n": 1.0 / n,
    }


def main() -> None:
    outputs = []
    for n in (40, 60, 80, 100, 120):
        out = row_positive_energy(n)
        outputs.append(out)
        print(out)

    # The regression is meant to witness a stable constant-scale positive
    # majorant, not prove an asymptotic lower bound.
    assert outputs[3]["p"] == 10007
    assert outputs[3]["positive_energy"] > 0.1
    assert outputs[3]["positive_energy"] > 10 * outputs[3]["target_1_over_n"]

    print("C03 positive row-majorant obstruction regression: PASS")


if __name__ == "__main__":
    main()
