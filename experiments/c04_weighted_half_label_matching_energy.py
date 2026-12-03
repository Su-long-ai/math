#!/usr/bin/env python3
"""Small exact checks for C04 checkpoint 50's weighted matching-cover inequality.

This is only a combinatorial regression for
    sum_h rho_h^2 <= Delta * sqrt(A2*B2) * P
when every label graph has bipartite maximum degree <= Delta.
"""

from collections import defaultdict
from fractions import Fraction
import random


def check_instance(nl, nr, delta, trials=100):
    for _ in range(trials):
        a = [Fraction(random.randint(1, 9), random.randint(1, 9)) for _ in range(nl)]
        b = [Fraction(random.randint(1, 9), random.randint(1, 9)) for _ in range(nr)]

        classes = defaultdict(set)
        for h in range(random.randint(1, 8)):
            # Build each label class as a union of <= delta partial matchings.
            for _m in range(delta):
                left = list(range(nl))
                right = list(range(nr))
                random.shuffle(left)
                random.shuffle(right)
                m = random.randint(0, min(nl, nr))
                for i, j in zip(left[:m], right[:m]):
                    classes[h].add((i, j))

        rho = {}
        for h, edges in classes.items():
            dl = defaultdict(int)
            dr = defaultdict(int)
            for i, j in edges:
                dl[i] += 1
                dr[j] += 1
            assert max(dl.values(), default=0) <= delta
            assert max(dr.values(), default=0) <= delta
            rho[h] = sum(a[i] * b[j] for i, j in edges)

        P = sum(rho.values(), Fraction(0))
        A2 = sum(x*x for x in a)
        B2 = sum(x*x for x in b)
        lhs = sum(x*x for x in rho.values())

        # Square the desired inequality to stay in exact rational arithmetic.
        assert lhs*lhs <= delta*delta*A2*B2*P*P


if __name__ == "__main__":
    random.seed(20261203)
    for nl, nr, delta in [(4, 5, 1), (6, 7, 2), (8, 8, 3)]:
        check_instance(nl, nr, delta)
    print("PASS: weighted matching-cover inequality")
