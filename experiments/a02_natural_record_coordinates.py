#!/usr/bin/env python3
"""Exact regressions for A02 natural record coordinates."""

from itertools import product


def labels(r):
    x, y, z, w = r
    return {
        "Sigma": x+y+z+w,
        "h": x-y-z+w,
        "Tau": x*x+y*y+z*z+w*w,
        "q": x*x-y*y-z*z+w*w,
        "t": x**3-y**3-z**3+w**3,
        "Omega": x**3+y**3+z**3+w**3,
    }


def resultant(r):
    x, y, z, w = r
    return (x-y)*(x-z)*(w-y)*(w-z)


def cross_mixed(r0, r1):
    x0, y0, z0, w0 = r0
    x1, y1, z1, w1 = r1
    r01 = (x0, y1, z1, w0)
    r10 = (x1, y0, z0, w1)
    return resultant(r0)-resultant(r01)-resultant(r10)+resultant(r1)


def check_record(r):
    L = labels(r)
    S, h, T, q = L["Sigma"], L["h"], L["Tau"], L["q"]
    assert 8*L["t"] == -h**3 - 3*h*S*S + 6*h*T + 6*q*S
    assert 8*L["Omega"] == -3*h*h*S + 6*h*q - S**3 + 6*S*T

    # Recover the two unordered pair quadratics.
    sout = (S+h)//2
    sinn = (S-h)//2
    qout = (T+q)//2
    qinn = (T-q)//2
    pout = (sout*sout-qout)//2
    pinn = (sinn*sinn-qinn)//2
    x, y, z, w = r
    assert {x, w} == set([x, w])
    assert x+w == sout and x*w == pout
    assert y+z == sinn and y*z == pinn


def check_same_level(r0, r1):
    L0, L1 = labels(r0), labels(r1)
    assert L0["t"] == L1["t"]

    u = L1["Sigma"]-L0["Sigma"]
    v = L1["h"]-L0["h"]
    z = L1["Tau"]-L0["Tau"]
    y = L1["q"]-L0["q"]
    om = L1["Omega"]-L0["Omega"]

    rhs = (
        (v*v-u*u)
        * (24*L0["h"]**2 + 24*L0["h"]*v + u*u + 7*v*v)
        + 16*u*om
        + 12*(y*y-z*z)
    )
    assert 96*cross_mixed(r0, r1) == rhs


def main():
    for r in product(range(1, 6), repeat=4):
        check_record(r)

    tested = 0
    # A08's explicit eight-distinct same-level family.
    for m in range(2, 20):
        r0 = (15, 2, 2*m, 33*m)
        r1 = (16, 9, 15*m, 34*m)
        if len(set(r0+r1)) < 8:
            continue
        check_same_level(r0, r1)
        tested += 1

    assert tested >= 10
    print(f"A02 natural-coordinate regressions: PASS ({tested} same-level fixtures)")


if __name__ == "__main__":
    main()
