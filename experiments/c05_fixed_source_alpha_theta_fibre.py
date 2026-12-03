#!/usr/bin/env python3
"""Finite-field regression for C05 fixed-source/alpha/theta target fibre."""

from collections import defaultdict

def inv(a,p):
    return pow(a % p, -1, p)

def P(x,p,kappa):
    return (x*x*x + kappa*x) % p

def scan(p,kappa=1):
    max_fibre = 0
    witness = None

    for x in range(p):
        for y in range(p):
            if x == y:
                continue
            j = (x-y) % p
            g = (P(x,p,kappa)-P(y,p,kappa)) % p
            if g == 0:
                continue

            cells = defaultdict(int)

            for z in range(p):
                for w in range(p):
                    if z == w:
                        continue
                    d = (z-w) % p
                    alpha = j * inv(d,p) % p
                    if alpha == 1:
                        continue

                    h = (P(z,p,kappa)-P(w,p,kappa)) % p
                    delta = (g-h) % p

                    lam = (
                        alpha * (1-delta*inv(g,p)) - inv(alpha,p)
                    ) % p

                    rho = (P(z,p,kappa)-P(x,p,kappa)) % p
                    wy = (w-y) % p
                    zx = (z-x) % p
                    if rho == 0 or wy == 0 or zx == 0:
                        continue

                    beta = zx * inv(wy,p) % p
                    mu = (
                        beta * (1+delta*inv(rho,p)) - inv(beta,p)
                    ) % p

                    if lam == 0 or mu == 0:
                        continue

                    theta = lam * inv(mu,p) % p
                    cells[(alpha,theta)] += 1

            if cells:
                local = max(cells.values())
                if local > max_fibre:
                    max_fibre = local
                    witness = (x,y,[k for k,v in cells.items() if v==local][0])

    assert max_fibre <= 5, (p,max_fibre,witness)
    return max_fibre,witness

for p in (11,23):
    m,w = scan(p)
    print(f"p={p}: max_fibre={m}, witness={w}")

print("fixed_source_alpha_theta_fibre<=5: PASS")
