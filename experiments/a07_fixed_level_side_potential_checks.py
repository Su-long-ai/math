#!/usr/bin/env python3
"""Finite regression for A07 fixed-level side-potential fibres."""

from collections import Counter
from itertools import permutations

def f(u, kappa):
    return u**3 + kappa*u

def signed_divisor_count(n):
    n = abs(n)
    if n == 0:
        return 0
    d = 0
    for k in range(1, n + 1):
        if n % k == 0:
            d += 2
    return d

def audit(U, kappa):
    # Binary exact fibres on the positive transformed tail.
    score = Counter()
    sq = Counter()
    for u in U:
        for v in U:
            score[f(u, kappa) + f(v, kappa)] += 1
            sq[u*u + v*v] += 1
            lhs = f(u, kappa) + f(v, kappa)
            rhs = (u + v) * (u*u - u*v + v*v + kappa)
            assert lhs == rhs

    by_tau = {}
    for r in permutations(U, 4):
        u1, u2, u3, u4 = r
        tau = f(u1, kappa) - f(u2, kappa) - f(u3, kappa) + f(u4, kappa)
        if tau == 0:
            continue
        Sp = f(u1, kappa) + f(u4, kappa)
        Qp = u1*u1 + u4*u4
        Qm = u2*u2 + u3*u3
        by_tau.setdefault(tau, []).append((r, Sp, Qp, Qm))

    for tau, recs in by_tau.items():
        m = len(recs)
        cS = Counter(x[1] for x in recs)
        cQp = Counter(x[2] for x in recs)
        cQm = Counter(x[3] for x in recs)

        # The record-fibre bounds reduce to two binary fibres.
        assert max(cS.values()) <= max(score.values()) ** 2
        assert max(cQp.values()) <= max(sq.values()) * max(score.values())
        assert max(cQm.values()) <= max(sq.values()) * max(score.values())

        cw = Counter()
        for _, _, qp0, qm0 in recs:
            for _, _, qp1, qm1 in recs:
                omega = (qp1 - qp0) * (qm1 - qm0)
                wsquare = -9 * omega
                assert wsquare == -(
                    3 * (qp1 - qp0)
                ) * (
                    3 * (qm1 - qm0)
                )
                cw[omega] += 1

        max_qp = max(cQp.values())
        max_qm = max(cQm.values())
        for w, val in cw.items():
            if w == 0:
                assert val <= m * (max_qp + max_qm)
            else:
                assert val <= m * signed_divisor_count(w) * max_qp

    return {
        "roots": len(U),
        "kappa": kappa,
        "levels": len(by_tau),
        "binary_score_max": max(score.values(), default=0),
        "square_sum_max": max(sq.values(), default=0),
        "max_level": max((len(v) for v in by_tau.values()), default=0),
    }

def main():
    fixtures = [
        (list(range(5, 11)), 0),
        ([5, 6, 8, 11, 14, 18], 3),
        ([7, 9, 12, 16, 21, 27], -2),
    ]
    for U, kappa in fixtures:
        result = audit(U, kappa)
        print("PASS", result)

if __name__ == "__main__":
    main()
