#!/usr/bin/env python3
"""Exact regression for the binary cubic-sum divisor parameterization."""

from collections import defaultdict


def f(x, kappa):
    return x**3 + kappa*x


def audit(kappa, B):
    fibres = defaultdict(list)
    for u in range(-B, B + 1):
        for v in range(u, B + 1):
            S = f(u, kappa) + f(v, kappa)
            if S:
                fibres[S].append((u, v))

    for S, reps in fibres.items():
        sums = []
        for u, v in reps:
            s = u + v
            assert s != 0
            assert S % s == 0
            numerator = s*s + kappa - S//s
            assert numerator % 3 == 0
            p = numerator // 3
            assert p == u*v

            # s and p recover the unordered pair.
            disc = s*s - 4*p
            assert disc == (u-v)**2
            sums.append(s)

        # The representation -> signed divisor map is injective.
        assert len(sums) == len(set(sums))


for kappa in (-17, -3, 0, 5, 22):
    audit(kappa, 45)

# The six-way pure-cube fixture from the previous A08 checkpoint.
T = 24153319581254312065344
REPS = [
    (582162, 28906206),
    (3064173, 28894803),
    (8519281, 28657487),
    (16218068, 27093208),
    (17492496, 26590452),
    (18289922, 26224366),
]
assert all(f(u, 0) + f(v, 0) == T for u, v in REPS)
assert len({u+v for u, v in REPS}) == len(REPS)
assert all(T % (u+v) == 0 for u, v in REPS)

print("PASS: binary cubic-sum fibres inject into signed divisors")
