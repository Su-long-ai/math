#!/usr/bin/env python3
"""Exact regression for the general-cubic corrected tangent excess."""

from itertools import product


def check(h, q, H, Q, tau, kappa):
    R12 = h**4 + 4*kappa*h*h + 3*q*q - 4*tau*h
    Rp12 = H**4 + 4*kappa*H*H + 3*Q*Q - 4*tau*H
    d = H-h
    s = Q-q
    E = (
        Rp12-R12
        -(4*h**3+8*kappa*h-4*tau)*d
        -6*q*s
        -4*kappa*d*d
    )
    target = d*d*(H*H+2*h*H+3*h*h)+3*s*s
    assert E == target
    assert E >= 0
    assert 3*E >= d**4
    assert E >= 3*s*s


if __name__ == "__main__":
    for h, q, H, Q, tau, kappa in product(
        range(-4, 5), range(-3, 4), range(-4, 5),
        range(-3, 4), range(-3, 4), range(-3, 4)
    ):
        check(h, q, H, Q, tau, kappa)
    print("general-cubic corrected tangent-excess regressions: PASS")
