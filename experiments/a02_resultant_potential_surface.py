#!/usr/bin/env python3
"""Exact identities for the A02 resultant-potential cubic surface."""

from fractions import Fraction
from itertools import product


def invs(U):
    u, v = U
    s = u + v
    r = u * v
    q = u*u + v*v
    return s, r, q


def resultant(U, V):
    u, v = U
    y, z = V
    return (u-y)*(u-z)*(v-y)*(v-z)


def surface_data(U0, U1, V, a, b):
    s0, r0, q0 = invs(U0)
    s1, r1, q1 = invs(U1)
    y, z = V
    S = y + z
    R = y * z
    A = (q0-q1) - S*(s0-s1)
    B = (r0-r1)*S*S - (s0*r0-s1*r1)*S + (r0*r0-r1*r1)
    C = 3*a*S*S + 2*b*S
    Phi = 3*a*(y*y+z*z) + 2*b*S
    D = resultant(U0, V) - resultant(U1, V)
    F = 6*a*D - A*C + A*Phi - 6*a*B
    return S, R, A, B, C, Phi, D, F


def main():
    vals = list(range(1, 7))
    for a, b in [(1, 0), (1, 2), (2, -1), (-1, 3)]:
        for U0 in product(vals, repeat=2):
            for U1 in product(vals, repeat=2):
                if U0 == U1:
                    continue
                s0, _, _ = invs(U0)
                s1, _, _ = invs(U1)
                if s0 == s1:
                    continue
                for V in product(vals, repeat=2):
                    *_, F = surface_data(U0, U1, V, a, b)
                    assert F == 0

                # Cubic coefficient in S is 3a(s0-s1), hence nonzero.
                assert 3*a*(s0-s1) != 0

    print("A02 resultant-potential surface identities: PASS")


if __name__ == "__main__":
    main()
