#!/usr/bin/env python3
"""Exact regression for the remaining derivative-boundary tangent carrier.

The additive equality of two target edges is cleared to G(j,s)=0. At the
literal d1 boundary, the self one-port denominator has first-order zero line
-P'(v1) dx + P'(a1) dy = 0. Tangency of the additive component to this line
is tested by applying the boundary tangent vector (P'(a1),P'(v1)) to G.

One explicit target specialization makes this tangent polynomial the
nonzero constant 62187264, independently of the depressed coefficient
kappa. Thus the universal target tangent polynomial is nonzero for every
fixed cubic.
"""

import sympy as sp

j, s, k = sp.symbols("j s k")


def Qgap(r, t):
    return (r**2 + 3 * t**2 + 4 * k) / sp.Integer(4)


def zeta(r, t):
    Qc = (j**2 + 3 * s**2 + 4 * k) / sp.Integer(4)
    return sp.cancel(r * (j * Qc - r * Qgap(r, t)) / (j - r))


def additive_numerator(chords):
    (r1, t1), (r2, t2), (u1, z1), (u2, z2) = chords
    expr = zeta(r2, t2) - zeta(r1, t1) - zeta(u2, z2) + zeta(u1, z1)
    return sp.factor(sp.together(expr).as_numer_denom()[0])


def boundary_tangent_polynomial(chords):
    (r1, t1), _, _, _ = chords
    G = additive_numerator(chords)
    a1 = sp.Rational(t1 + r1, 2)
    v1 = sp.Rational(t1 - r1, 2)
    Pa = 3 * a1**2 + k
    Pv = 3 * v1**2 + k

    # The self-denominator first-order zero line is
    # -Pv*dx + Pa*dy=0, hence use tangent vector (dx,dy)=(Pa,Pv).
    dj = Pa - Pv
    ds = Pa + Pv
    return sp.factor(
        sp.diff(G, j).subs({j: r1, s: t1}) * dj
        + sp.diff(G, s).subs({j: r1, s: t1}) * ds
    )


def main():
    chords = ((2, 12), (5, 17), (8, 24), (9, 29))
    T = boundary_tangent_polynomial(chords)
    assert T == 62187264
    assert sp.degree(T, k) == 0

    print(
        "PASS derivative-boundary tangent nonidentity:",
        f"T={T}, independent of kappa",
    )


if __name__ == "__main__":
    main()
