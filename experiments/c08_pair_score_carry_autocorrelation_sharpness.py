#!/usr/bin/env python3
"""Sharpness of the all-level pair-score carry autocorrelation budget."""

def interval_energy(m):
    # a(k)=1 on [0,m); A(K)=m-|K| for 0<|K|<m.
    return 2 * sum(j * j for j in range(1, m))


def run(m=128):
    energy = interval_energy(m)
    exact = (m - 1) * m * (2 * m - 1) // 3
    assert energy == exact

    ratio = energy / (m ** 3)

    print({
        "carry_support": m,
        "d": m,
        "nonzero_autocorrelation_energy": energy,
        "energy/d^3": ratio,
    })

    assert ratio > 0.6
    print("PASS: unit exact-score fibres can saturate the d^3 all-level budget")


if __name__ == "__main__":
    run()
