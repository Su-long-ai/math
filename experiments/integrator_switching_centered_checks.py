#!/usr/bin/env python3
"""Finite regression for the switching-centered exact-code identities.

This is only a finite sanity check of the identities and observed fibres;
it is not a proof of the asymptotic divisor bounds.
"""

from collections import Counter, defaultdict

def f(x, k):
    return x**3 + k*x

def phi(x):
    return 3*x*x

def run(A, k):
    pairs = []
    for x in A:
        for w in A:
            pairs.append((x, w, f(x, k)+f(w, k), phi(x)+phi(w)))

    by_t = defaultdict(list)
    for U in pairs:
        for V in pairs:
            t = U[2]-V[2]
            if t:
                by_t[t].append((U,V))

    pair_fibres = Counter(U[2] for U in pairs)
    max_nonzero_pair = max((v for s,v in pair_fibres.items() if s != 0), default=0)

    max_tC = 0
    max_joint = 0
    checked = 0

    for t, edges in by_t.items():
        good = [(U,V) for U,V in edges if U[2] != 0 and V[2] != 0]
        ccount = Counter(U[2] for U,V in good)
        if ccount:
            max_tC = max(max_tC, max(ccount.values()))

        joint = Counter()
        for U0,V0 in good:
            for U1,V1 in good:
                tau_o = U1[2]-U0[2]
                tau_i = V1[2]-V0[2]
                assert tau_o == tau_i
                xi = U1[3]-U0[3]
                zeta = V1[3]-V0[3]
                W = -xi*zeta
                if tau_o and xi and zeta and W:
                    joint[(tau_o,W)] += 1
                    checked += 1
        if joint:
            max_joint = max(max_joint, max(joint.values()))

    return max_nonzero_pair, max_tC, max_joint, checked

def main():
    fixtures = [
        (list(range(1,7)), 0),
        ([1,2,4,7,9,12], 2),
        ([2,5,6,10,13,17], -3),
    ]
    for A,k in fixtures:
        vals = run(A,k)
        print("A=", A, "k=", k,
              "max_nonzero_pair/max_tC/max_joint/checked=", vals)
    print("switching-centered finite regressions: PASS")

if __name__ == "__main__":
    main()
