#!/usr/bin/env python3
"""C03 checkpoint 41 symbolic regression for the W^-5 return invariant."""

import sympy as sp


def main() -> None:
    q, A1, Dc, K = sp.symbols("q A1 Dc K", nonzero=True)
    a2, a4, a5 = sp.symbols("a2 a4 a5")
    x = sp.symbols("x")

    # Coefficient equations from the exact single-edge cubic correspondence.
    assert sp.solve(sp.Eq(3*q*a2, K), a2)[0] == K/(3*q)
    assert sp.solve(sp.Eq(3*q*(a4 + Dc*a2), 0), a4)[0] == -Dc*a2
    assert sp.solve(sp.Eq(3*A1*a2**2 + 3*q*a5, 0), a5)[0] == -A1*a2**2/q

    # Composition to W^-5:
    a,b,c,A,B,C = sp.symbols("a b c A B C")
    W = sp.symbols("W", positive=True)
    y = W + A/W**2 + B/W**4 + C/W**5
    f = y + a/y**2 + b/y**4 + c/y**5
    z = sp.symbols("z")
    ser = sp.series(f.subs(W, 1/z), z, 0, 7).removeO().expand()
    # Coefficient of z^5 is C+c-2aA.
    assert sp.expand(ser).coeff(z,5) == C + c - 2*a*A

    alpha,L,t,ap = sp.symbols("alpha L t ap", nonzero=True)
    qv = alpha-1
    Ae = 9*ap**2*t/qv
    A1v = 2*alpha*L + alpha**2 - 1
    Je = sp.factor(Ae**2*(1-A1v/qv))
    target = -81*ap**4*t**2*alpha*(alpha-1+2*L)/(alpha-1)**3
    assert sp.factor(Je-target) == 0
    assert sp.factor(sp.diff(Je,L)) == -162*ap**4*t**2*alpha/(alpha-1)**3

    print("C03 W^-5 return invariant regression: PASS")


if __name__ == "__main__":
    main()
