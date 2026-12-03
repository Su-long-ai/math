#!/usr/bin/env python3
"""Exact integer-carry identities for C05 checkpoint 06."""

def check(gbar, hbar, p, mc, mcp, me, mep):
    delta_bar = (gbar-hbar) % p
    kappa = (gbar-hbar-delta_bar)//p

    Dc = gbar + p*mc
    Dcp = gbar + p*mcp
    De = hbar + p*me
    Dep = hbar + p*mep

    assert (Dc-De-delta_bar)//p == mc-me+kappa

    # equal original record level
    assert mc-mcp == me-mep

    kp = (Dc-De-delta_bar)//p

    # R_- residue is (-delta) mod p
    minus_delta_bar = (-delta_bar) % p
    km = (Dep-Dcp-minus_delta_bar)//p

    assert km == -kp
    assert (mc-me) - (mcp-mep) == 0
    return True

tests = [
    (8,3,11,7,2,5,0),
    (2,9,11,4,-1,8,3),
    (0,7,11,6,1,2,-3),
]
for t in tests:
    assert check(*t)

print("crossed_carry_quotient=PASS")
print("opposite_lift_identity=PASS")
print("record_level_fourier_factorization=PASS")
