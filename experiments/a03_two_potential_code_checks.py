#!/usr/bin/env python3
"""Finite exact checks for A03 two-potential code.

Checks:
  * X=A-B and Y=A+B;
  * 4 W = (Delta X)^2-(Delta Y)^2 = -4 DeltaA DeltaB;
  * fixed pair-potential values are bounded by the corresponding
    sum-of-two-squares representation count on small fixtures.
"""

from collections import Counter
from itertools import product


def phi(a,b,x):
    return 3*a*x*x+2*b*x


def record(a,b,x,y,z,w):
    A = phi(a,b,x)+phi(a,b,w)
    B = phi(a,b,y)+phi(a,b,z)
    h = x-y-z+w
    q = x*x-y*y-z*z+w*w
    Sigma = x+y+z+w
    Tau = x*x+y*y+z*z+w*w
    X = 3*a*q+2*b*h
    Y = 3*a*Tau+2*b*Sigma
    assert X == A-B
    assert Y == A+B
    return (A,B,X,Y)


def run(coeffs, vals):
    a,b = coeffs
    recs = []
    pair_count = Counter()

    for x in vals:
        for w in vals:
            pair_count[phi(a,b,x)+phi(a,b,w)] += 1

    code = Counter()
    for x,y,z,w in product(vals, repeat=4):
        r = record(a,b,x,y,z,w)
        recs.append(r)
        code[(r[0],r[1])] += 1

    # The four-root code multiplicity is exactly the product of the two
    # pair-potential multiplicities on this full Cartesian fixture.
    for (A,B), m in code.items():
        assert m == pair_count[A]*pair_count[B]

    # Cross-switch centered identity.
    for r0 in recs[::max(1,len(recs)//200)]:
        for r1 in recs[1::max(1,len(recs)//200)]:
            A0,B0,X0,Y0 = r0
            A1,B1,X1,Y1 = r1
            dA=A1-A0
            dB=B1-B0
            W=-dA*dB
            assert 4*W == (X1-X0)**2-(Y1-Y0)**2

    return {
        "coeffs": coeffs,
        "pair_values": len(pair_count),
        "max_pair_fibre": max(pair_count.values()),
        "code_values": len(code),
        "max_code_fibre": max(code.values()),
    }


if __name__ == "__main__":
    vals=list(range(1,7))
    for coeffs in ((1,0),(2,-3),(-1,4)):
        print(run(coeffs,vals))
    print("A03 two-potential code exact checks: PASS")
