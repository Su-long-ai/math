#!/usr/bin/env python3
"""C03 checkpoint 08: coarse/fine quadratic-state regression."""

from collections import defaultdict
from math import sqrt


def main() -> None:
    # One coarse state sigma, two projected vertices, and fine tags that
    # determine the vertex. Fine same-tag codegree is zero, while coarse
    # codegree is positive and lives entirely in cross-tag terms.
    a = {
        ("s", "r0", "v0"): 2.0,
        ("s", "r1", "v0"): 3.0,
        ("s", "r2", "v1"): 5.0,
        ("s", "r3", "v1"): 7.0,
    }

    def amp(s, r, v):
        return a.get((s, r, v), 0.0)

    tags = ["r0", "r1", "r2", "r3"]
    coarse_v0 = sum(amp("s", r, "v0") for r in tags)
    coarse_v1 = sum(amp("s", r, "v1") for r in tags)
    coarse = coarse_v0 * coarse_v1

    same = sum(
        amp("s", r, "v0") * amp("s", r, "v1")
        for r in tags
    )
    cross = sum(
        amp("s", r, "v0") * amp("s", rp, "v1")
        for r in tags
        for rp in tags
        if r != rp
    )

    assert same == 0.0
    assert coarse == cross
    assert abs(coarse - (same + cross)) < 1e-12

    # Exact norm of the summation/coarsening map on m active tags is sqrt(m).
    for m in range(1, 9):
        x = [1.0 / sqrt(m)] * m
        input_norm2 = sum(z * z for z in x)
        output = sum(x)
        assert abs(input_norm2 - 1.0) < 1e-12
        assert abs(output * output - m) < 1e-12

    # General Cauchy reconstruction bound on the synthetic vectors.
    xv = [amp("s", r, "v0") for r in tags if amp("s", r, "v0")]
    yv = [amp("s", r, "v1") for r in tags if amp("s", r, "v1")]
    bound = sqrt(len(xv) * len(yv))
    bound *= sqrt(sum(z*z for z in xv) * sum(z*z for z in yv))
    assert coarse <= bound + 1e-12

    print("C03 coarse/fine quadratic-state regression: PASS")
    print("coarse_codegree =", coarse)
    print("fine_same_tag_codegree =", same)
    print("cross_tag_mass =", cross)


if __name__ == "__main__":
    main()
