#!/usr/bin/env python3
"""Finite-field regression for the generic joint (lambda,J) fibre."""

from collections import defaultdict

def audit(p, kappa):
    assert p % 4 == 3

    pairs = []
    by_qt = defaultdict(list)
    for a in range(p):
        for b in range(p):
            if a == b:
                continue
            S = (a + b) % p
            Q = (a*a + b*b) % p
            T = (a**3 + b**3 + kappa*(a+b)) % p
            item = (a,b,S,Q,T)
            pairs.append(item)
            by_qt[(Q,T)].append(item)

    worst = 0
    checked = 0
    for V0 in pairs:
        s0,q0,c0 = V0[2],V0[3],V0[4]
        if q0 == 0:
            continue
        for V1 in pairs:
            s1,q1,c1 = V1[2],V1[3],V1[4]
            if q1 == 0 or q0 == q1 or q0 == (-q1) % p:
                continue

            scalings_by_J = defaultdict(set)
            for lam in range(1,p):
                U0s = by_qt.get(((lam*q1) % p, c0), ())
                U1s = by_qt.get(((lam*q0) % p, c1), ())
                for U0 in U0s:
                    for U1 in U1s:
                        X = U0[2]
                        Y = U1[2]
                        h0 = (X-s0) % p
                        h1 = (s1-Y) % p
                        Jbar = (
                            h0**4 + 4*kappa*h0*h0
                            - h1**4 - 4*kappa*h1*h1
                        ) % p
                        # Exclude the explicit X=Y=0 lambda-free point.
                        if X == 0 and Y == 0 and c0 == 0 and c1 == 0:
                            continue
                        scalings_by_J[Jbar].add(lam)

            if scalings_by_J:
                checked += 1
                m = max(len(v) for v in scalings_by_J.values())
                worst = max(worst, m)
                assert m <= 16, (p,kappa,V0,V1,m)

    return checked, worst

for p in (7,11,19):
    # all are 3 mod 4; 11 is also 11 mod 12
    for kappa in (0,1,2):
        checked,worst = audit(p,kappa)
        print(f"p={p} kappa={kappa} checked={checked} max_lambda_per_J={worst}")

print("generic_joint_lambda_J_fibre_le_16=PASS")
