#!/usr/bin/env python3
"""C03 checkpoint 06 regression: local (J,dSigma,dTau) fibre.

The algebraic proof gives <=16 for a fixed base record.  This finite
enumeration checks the statement on small positive-root fixtures.
"""

from collections import defaultdict
from itertools import permutations


def P(x, kappa=1):
    return x**3 + kappa*x


def coords(q, kappa=1):
    x, y, z, w = q
    D = P(x,kappa)-P(y,kappa)-P(z,kappa)+P(w,kappa)
    Sigma = x+y+z+w
    h = x-y-z+w
    Tau = x*x+y*y+z*z+w*w
    k = x*x-y*y-z*z+w*w
    R = (x-y)*(x-z)*(w-y)*(w-z)
    Psi = 4*R-k*k
    return D,Sigma,h,Tau,k,Psi


def main():
    roots = range(1, 8)
    records = []
    for q in permutations(roots, 4):
        c = coords(q)
        records.append((q,c))

    checked = 0
    max_fibre = 0
    for q0,c0 in records[:300]:
        D0,S0,h0,T0,k0,Psi0 = c0
        if D0 == 0:
            continue
        buckets = defaultdict(list)
        for q,c in records:
            D,S,h,T,k,Psi = c
            if D != D0:
                continue
            code = (Psi0-Psi, S-S0, T-T0)
            buckets[code].append(q)
        local_max = max((len(v) for v in buckets.values()), default=0)
        max_fibre = max(max_fibre, local_max)
        assert local_max <= 16, (q0, D0, local_max)
        checked += 1

    print("C03 fixed-base natural-code regression: PASS")
    print("checked_bases =", checked)
    print("max_observed_fibre =", max_fibre)


if __name__ == "__main__":
    main()
