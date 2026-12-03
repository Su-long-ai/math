#!/usr/bin/env python3
"""C03 checkpoint 42 regression.

Checks the algebraic reduction from fixed graph pair + (V,J) to one
nonzero polynomial in q=alpha-1.
"""

import sympy as sp


def main() -> None:
    q,S,r,D,V = sp.symbols("q S r D V", nonzero=True)
    ap,bp,cp = sp.symbols("ap bp cp", nonzero=True)

    L = sp.factor(q*(S-q-1)/(2*(q+1)))
    B = D + L*r
    A = D + (L+q+1)*r

    P = lambda X: ap*X**3 + bp*X**2 + cp*X
    t = V*q/(9*ap**2)

    F = sp.factor(P(A)-P(B)-P(D+r)+P(D)-t)
    cleared = sp.cancel((q+1)**3 * F)
    poly = sp.Poly(sp.together(cleared), q)

    assert poly.degree() <= 6
    assert not poly.is_zero

    # The rational function itself has cubic leading growth with nonzero
    # coefficient ap*r^3/4.
    lead = sp.limit(F/q**3, q, sp.oo)
    assert sp.simplify(lead - ap*r**3/4) == 0

    print("C03 joint (voltage,J) edge-fibre regression: PASS")
    print("cleared q degree =", poly.degree())


if __name__ == "__main__":
    main()
