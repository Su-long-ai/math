#!/usr/bin/env python3
"""Finite regression for C01 checkpoint 12.

For P(x)=x^3+kappa*x and phi(x)=3*x^2 over small prime fields, enumerate
the algebraic output system

    P(a)+P(b)=C,
    P(c)+P(d)=C,
    P(d)-P(b)=h,
    (phi(a)+phi(b)) (phi(c)+phi(d)) = K.

Checkpoint 12 proves the algebraic fibre is <= 108 for every good prime.
This regression checks the exact finite counts on several small fields,
including K=0 and h=0 cells.
"""

from collections import Counter


def audit(p, kappa):
    def P(x):
        return (x**3 + kappa*x) % p

    def phi(x):
        return (3*x*x) % p

    counts = Counter()
    for a in range(p):
        Pa = P(a)
        phia = phi(a)
        for b in range(p):
            C = (Pa + P(b)) % p
            A = (phia + phi(b)) % p
            for c in range(p):
                Pc = P(c)
                phic = phi(c)
                for d in range(p):
                    if (Pc + P(d)) % p != C:
                        continue
                    h = (P(d) - P(b)) % p
                    K = (A * ((phic + phi(d)) % p)) % p
                    counts[(C, h, K)] += 1

    maximum = max(counts.values(), default=0)
    assert maximum <= 108, (p, kappa, maximum)
    return maximum


for p in (5, 7, 11, 13, 17):
    for kappa in (0, 1, 2):
        if kappa >= p:
            continue
        m = audit(p, kappa)
        print(f"p={p:2d} kappa={kappa}: max_fibre={m}")

print("full_frequency_fixed_delta_fibre_le_108=PASS")
