#!/usr/bin/env python3
"""Scan the six-cubic-chord configuration from the recovered Goldbach checkpoint.

Recorded relations:
    v1 - v2 = v4
    v1 + v3 = v5
    v1 - v2 + v3 = v6
where vi = ai^3 - bi^3.

This script is exploratory only. It can:
  * build all oriented cubic chords on A={1,...,M};
  * impose a minimum endpoint separation;
  * find a configuration with 12 distinct endpoints;
  * count value-level configurations and, for small M, endpoint-distinct lifts.

No output of this script is a proof.
"""

from __future__ import annotations

import argparse
from collections import defaultdict
from typing import Dict, Iterable, List, Optional, Sequence, Tuple

Pair = Tuple[int, int]
Lift = Tuple[Pair, Pair, Pair, Pair, Pair, Pair]


def chord_table(M: int, min_length: int) -> Dict[int, List[Pair]]:
    table: Dict[int, List[Pair]] = defaultdict(list)
    for a in range(1, M + 1):
        for b in range(1, M + 1):
            if a == b or abs(a - b) < min_length:
                continue
            table[a**3 - b**3].append((a, b))
    return table


def derived_values(x: int, y: int, z: int) -> Tuple[int, int, int, int, int, int]:
    # x=v4, y=v3, z=v2
    # Then v1=x+z, v5=x+y+z, v6=x+y.
    return (x + z, z, y, x, x + y + z, x + y)


def lift_with_distinct_endpoints(
    values: Sequence[int],
    table: Dict[int, List[Pair]],
) -> Optional[Lift]:
    chosen: List[Pair] = [(0, 0)] * 6

    def rec(i: int, used: set[int]) -> Optional[Lift]:
        if i == 6:
            return tuple(chosen)  # type: ignore[return-value]
        for a, b in table[values[i]]:
            if a in used or b in used:
                continue
            chosen[i] = (a, b)
            ans = rec(i + 1, used | {a, b})
            if ans is not None:
                return ans
        return None

    return rec(0, set())


def find_first(M: int, min_length: int) -> Optional[Tuple[Tuple[int, ...], Lift]]:
    table = chord_table(M, min_length)
    C = set(table)
    for x in C:
        translated = [t for t in C if x + t in C]
        for y in translated:
            for z in translated:
                values = derived_values(x, y, z)
                if values[4] not in C or values[5] not in C:
                    continue
                lift = lift_with_distinct_endpoints(values, table)
                if lift is not None:
                    return values, lift
    return None


def count_value_configs(M: int, min_length: int) -> int:
    table = chord_table(M, min_length)
    C = set(table)
    total = 0
    for x in C:
        translated = [t for t in C if x + t in C]
        for y in translated:
            for z in translated:
                if x + y + z in C:
                    total += 1
    return total


def verify(values: Sequence[int], lift: Sequence[Pair]) -> bool:
    if len(values) != 6 or len(lift) != 6:
        return False
    if len({u for p in lift for u in p}) != 12:
        return False
    actual = [a**3 - b**3 for a, b in lift]
    if list(values) != actual:
        return False
    v1, v2, v3, v4, v5, v6 = values
    return v1 - v2 == v4 and v1 + v3 == v5 and v1 - v2 + v3 == v6


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--M", type=int, default=24)
    parser.add_argument("--min-length", type=int, default=5)
    parser.add_argument("--count-values", action="store_true")
    args = parser.parse_args()

    if args.M < 1 or args.min_length < 1:
        raise SystemExit("M and min-length must be positive")

    table = chord_table(args.M, args.min_length)
    print(f"M={args.M} min_length={args.min_length} chord_values={len(table)}")

    ans = find_first(args.M, args.min_length)
    if ans is None:
        print("no 12-distinct lift found")
    else:
        values, lift = ans
        print("found 12-distinct lift")
        for i, (v, (a, b)) in enumerate(zip(values, lift), start=1):
            print(f"v{i}={v:>8} = {a}^3 - {b}^3 ; length={abs(a-b)}")
        assert verify(values, lift)

    if args.count_values:
        print(f"value_configurations={count_value_configs(args.M, args.min_length)}")


if __name__ == "__main__":
    main()
