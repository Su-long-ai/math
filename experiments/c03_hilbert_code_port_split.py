#!/usr/bin/env python3
"""C03 checkpoint 48: Hilbert-valued random code-port splitting identity."""

import itertools
import numpy as np


def main() -> None:
    # Three exact code-class vectors in a small character Hilbert space.
    groups = [
        np.array([1 + 2j, 2 - 1j, 0.5 + 0.25j]),
        np.array([2 + 0j, -1 + 1j, 1.5 - 0.5j]),
        np.array([-0.5 + 1j, 0.75 + 0j, 2 + 1j]),
    ]

    F = sum(groups)
    diag = sum(np.vdot(v, v).real for v in groups)
    cross = np.vdot(F, F).real - diag

    vals = []
    for signs in itertools.product((-1, 1), repeat=len(groups)):
        G = sum(s * v for s, v in zip(signs, groups))
        A = (F + G) / 2
        B = (F - G) / 2
        vals.append(np.vdot(B, A).real)  # Re <B,A>

    avg = sum(vals) / len(vals)
    assert abs(avg - cross / 4) < 1e-10
    assert max(vals) + 1e-10 >= cross / 4

    print("C03 Hilbert code-port split regression: PASS")
    print("cross_energy =", cross)
    print("expected_Re_port_inner_product =", avg)
    print("best_split =", max(vals))


if __name__ == "__main__":
    main()
