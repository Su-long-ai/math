#!/usr/bin/env python3
"""Finite regression for C04 checkpoint 14.

Pure cubic P(x)=x^3.  For every source record on a small exact level, group
all same-level targets by the exact label

    (tau = Delta outer cubic score,
     z   = Delta unsigned square moment,
     Theta_Q)

on the live DeltaSigma != 0 chart.

The theorem proves an absolute fibre <= 96 by a quartic/sextic Bezout
argument.  This finite check verifies the exact identities and records the
largest physical fibre in a small box.
"""

from collections import defaultdict
from fractions import Fraction
from itertools import product


def record(x, y, z, w):
    Sigma = x + y + z + w
    h = x - y - z + w
    Tau = x*x + y*y + z*z + w*w
    q = x*x - y*y - z*z + w*w
    t = x**3 - y**3 - z**3 + w**3
    Omega = x**3 + y**3 + z**3 + w**3
    outer = x**3 + w**3

    # Natural-coordinate identities.
    assert 8*t == -h**3 - 3*h*Sigma**2 + 6*h*Tau + 6*q*Sigma
    assert 8*Omega == -3*h*h*Sigma + 6*h*q - Sigma**3 + 6*Sigma*Tau
    assert (
        8*Sigma*Omega
        == h**4 - 6*h*h*Tau + 8*h*t - Sigma**4 + 6*Sigma*Sigma*Tau
    )

    return {
        "roots": (x, y, z, w),
        "Sigma": Sigma,
        "h": h,
        "Tau": Tau,
        "q": q,
        "t": t,
        "Omega": Omega,
        "outer": outer,
    }


def affine_center(source, target):
    u = target["Sigma"] - source["Sigma"]
    if u == 0:
        return None

    tau = target["outer"] - source["outer"]
    assert 2*tau == target["Omega"] - source["Omega"]

    z = target["Tau"] - source["Tau"]
    y = target["q"] - source["q"]

    Theta = Fraction(tau, 1) + Fraction(3*(y*y - z*z), 8*u)
    return tau, z, Theta


def check(box=6):
    records = [
        record(x, y, z, w)
        for x, y, z, w in product(range(1, box + 1), repeat=4)
    ]

    by_t = defaultdict(list)
    for r in records:
        by_t[r["t"]].append(r)

    max_fibre = 0
    witness = None
    tested_pairs = 0

    for t, family in by_t.items():
        if t == 0:
            continue

        for source in family:
            buckets = defaultdict(list)

            for target in family:
                label = affine_center(source, target)
                if label is None:
                    continue
                buckets[label].append(target)
                tested_pairs += 1

            for label, targets in buckets.items():
                if len(targets) > max_fibre:
                    max_fibre = len(targets)
                    witness = (source["roots"], label, [r["roots"] for r in targets])

                # The proved theorem is <= 96.
                assert len(targets) <= 96

                # Reverse label is (-tau,-z,-Theta).
                tau, z, theta = label
                for target in targets:
                    rev = affine_center(target, source)
                    assert rev == (-tau, -z, -theta)

    return tested_pairs, max_fibre, witness


if __name__ == "__main__":
    tested, maximum, witness = check()
    print(f"tested_same_level_live_pairs={tested}")
    print(f"max_(tau,z,Theta)_fibre={maximum}")
    print(f"witness={witness}")
    print("C04 exact-shift affine-center 96-fibre regression: PASS")
