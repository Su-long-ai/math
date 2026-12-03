#!/usr/bin/env python3
"""C03 checkpoint 39 regression: the graph gap and graph cubic-score
coordinates determine a graph edge through a quadratic equation.
"""

import sympy as sp


def main() -> None:
    a,b,c,r,D,G = sp.symbols("a b c r D G", nonzero=True)
    X = sp.symbols("X")
    P = lambda z: a*z**3 + b*z**2 + c*z

    expr = sp.expand(P(D+r)-P(D)-G)
    expected = sp.expand(
        3*a*r*D**2
        + (3*a*r**2+2*b*r)*D
        + (a*r**3+b*r**2+c*r-G)
    )
    assert sp.expand(expr-expected) == 0
    assert sp.Poly(expr,D).degree() == 2

    # Any closed vertex word telescopes both X and P(X).
    xs = [sp.Integer(2), sp.Integer(5), sp.Integer(11), sp.Integer(7)]
    gap_sum = sum(xs[(i+1)%len(xs)]-xs[i] for i in range(len(xs)))
    score_sum = sum(
        P(xs[(i+1)%len(xs)])-P(xs[i])
        for i in range(len(xs))
    )
    assert sp.expand(gap_sum) == 0
    assert sp.expand(score_sum) == 0

    print("C03 double graph-coboundary regression: PASS")


if __name__ == "__main__":
    main()
