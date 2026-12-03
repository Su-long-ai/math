#!/usr/bin/env python3
"""Regression for the universal two-port voltage/phase weighted Sidon map.

Checks fibre structure of
  (c,d) -> (u c + v d, Lambda(c)^e1 Lambda(d)^e2)
on the live finite-field domain.

The proof is in:
  checkpoints/c02-two-port-voltage-phase-weighted-sidon.md
"""
from collections import defaultdict
from itertools import product


def inv(x, p):
    return pow(x % p, -1, p)


def lam(c, p):
    return ((2*c + 1) * inv(c*(c+1), p)) % p


def domain(p):
    return [
        c for c in range(p)
        if c % p not in (0, p-1)
        and (2*c+1) % p != 0
    ]


def power_phase(x, eps, p):
    return x if eps == 1 else inv(x, p)


def check_case(p, u, v, e1, e2):
    fibres = defaultdict(list)
    D = domain(p)
    for c, d in product(D, repeat=2):
        S = (u*c + v*d) % p
        P = (
            power_phase(lam(c, p), e1, p)
            * power_phase(lam(d, p), e2, p)
        ) % p
        fibres[(S, P)].append((c, d))

    if e1 == e2:
        max_f = max(map(len, fibres.values()), default=0)
        assert max_f <= 4, (p, u, v, e1, e2, max_f)
        return max_f, []

    # Opposite orientation: every nonexceptional fibre has size <=3.
    # The only possible large fibres are the two affine matching resonances.
    exceptions = []
    max_nonexc = 0
    for key, pairs in fibres.items():
        S, P = key

        diag = (u + v) % p == 0 and S == 0 and P == 1
        # For e1=+1,e2=-1, d=-c-1 has phase ratio -1.
        # For the reverse orientation the quotient is also -1.
        refl = (u - v) % p == 0 and S == (-v) % p and P == (-1) % p

        if diag or refl:
            exceptions.append((key, pairs))
            if diag:
                assert all(d == c for c, d in pairs)
            if refl:
                assert all((d + c + 1) % p == 0 for c, d in pairs)
        else:
            max_nonexc = max(max_nonexc, len(pairs))
            assert len(pairs) <= 3, (p, u, v, e1, e2, key, len(pairs))

    return max_nonexc, exceptions


def main():
    global_same = 0
    global_opp = 0
    exceptional_seen = 0

    for p in (11, 23, 47, 59):
        for u in range(1, min(p, 8)):
            for v in range(1, min(p, 8)):
                for e1, e2 in ((1,1),(-1,-1),(1,-1),(-1,1)):
                    mx, exc = check_case(p, u, v, e1, e2)
                    if e1 == e2:
                        global_same = max(global_same, mx)
                    else:
                        global_opp = max(global_opp, mx)
                        exceptional_seen += len(exc)

    print("C02 universal two-port weighted-Sidon regression: PASS")
    print("max same-orientation fibre:", global_same)
    print("max opposite-orientation nonexceptional fibre:", global_opp)
    print("exceptional affine matching cells observed:", exceptional_seen)


if __name__ == "__main__":
    main()
