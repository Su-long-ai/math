#!/usr/bin/env python3
"""Exponent ledger for correctly typed two-port walk-label delocalization."""

# Symbolic exponents: write D=n^d, J<=n^(d-2+eps), P>=n^(2d-2).
# Then beta_walk<=J^2 has exponent 2d-4+2eps.
# beta/P = n^(-2+2eps), independent of d.

def saving_exponent(d, eps):
    j = d - 2 + eps
    beta = 2*j
    p_mass = 2*d - 2
    return beta - p_mass

for d in [2.0, 2.2, 2.5, 3.0, 4.0]:
    for eps in [0.0, 0.01, 0.05]:
        got=saving_exponent(d,eps)
        want=-2+2*eps
        assert abs(got-want)<1e-12
        print("d=%.2f eps=%.2f saving=%.2f" % (d,eps,got))

print("two_port_walk_label_p_inverse_scale=PASS")
