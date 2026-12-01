#!/usr/bin/env python3
"""Exact symbolic coefficient audit for the A04 outer-degeneracy Jacobian."""

import sympy as sp


def main():
    s0,p0,s1,p1,s2,p2,S,V = sp.symbols(
        "s0 p0 s1 p1 s2 p2 S V"
    )

    def D(si, pi):
        return sp.expand(
            (p0-pi)*S**2
            -(s0-si)*S*V
            +(s0**2-si**2-2*(p0-pi))*V
            -(p0*s0-pi*si)*S
            +(p0**2-pi**2)
        )

    D1 = D(s1,p1)
    D2 = D(s2,p2)
    J = sp.expand(
        sp.diff(D1,S)*sp.diff(D2,V)
        -sp.diff(D1,V)*sp.diff(D2,S)
    )

    Delta = sp.det(sp.Matrix([
        [1,s0,p0],
        [1,s1,p1],
        [1,s2,p2],
    ]))

    poly = sp.Poly(J,S,V)
    cS2 = poly.coeff_monomial(S**2)
    cV = poly.coeff_monomial(V)

    assert sp.expand(cS2-2*Delta) == 0
    assert sp.expand(
        cV
        -2*Delta
        -(s0-s1)*(s0-s2)*(s1-s2)
    ) == 0

    assert sp.expand(J.subs({s1:s0,s2:s0})) == 0

    print("S2_coefficient=2*pair_determinant")
    print("V_coefficient=2*pair_determinant+vandermonde")
    print("equal_sum_jacobian=0")
    print("outer_degeneracy_jacobian=PASS")


if __name__ == "__main__":
    main()
