"""Exact symbolic regression for C04 checkpoint 44.

Pulls the three C03 one-edge spectrum degeneracy equations back to a fixed
center chord and verifies:
- degrees 3,3,4;
- each polynomial is nonzero with leading -dX^degree;
- reversing the B04 orientation swaps the two cubics and fixes the quartic.
"""

import sympy as sp

X0, Y0, X, Y = sp.symbols("X0 Y0 X Y")
dX, dY, g = sp.symbols("dX dY g")


def degeneracy_numerators(alpha, L):
    B = sp.cancel(alpha - 1)
    A1 = sp.expand(2 * alpha * L + alpha**2 - 1)
    A2 = sp.expand(3 * alpha * L**2 + 3 * alpha**2 * L + alpha**3 - 1)
    exprs = [
        sp.cancel(A2),
        sp.cancel(A2 - 3 * A1 + 3 * B),
        sp.cancel(3 * A1**2 - 4 * A2 * B),
    ]
    return [sp.factor(sp.fraction(e)[0]) for e in exprs]


def rel(poly):
    return sp.Poly(
        sp.expand(
            poly.subs(
                {
                    X: X0 + dX,
                    Y: Y0 + dY,
                    Y0: X0 - g,
                }
            )
        ),
        dX,
        dY,
        g,
        domain=sp.QQ,
    )


def main():
    # Center -> leaf orientation:
    # (D,C,A,B)=(X,X0,Y0,Y)
    r = X0 - X
    j = Y0 - Y
    alpha = sp.cancel(j / r)
    L = sp.cancel((Y - X) / r)
    fwd = [rel(p) for p in degeneracy_numerators(alpha, L)]

    # Leaf -> center orientation:
    # (D,C,A,B)=(X0,X,Y,Y0)
    rr = X - X0
    jj = Y - Y0
    alphar = sp.cancel(jj / rr)
    Lr = sp.cancel((Y0 - X0) / rr)
    rev = [rel(p) for p in degeneracy_numerators(alphar, Lr)]

    assert [p.total_degree() for p in fwd] == [3, 3, 4]
    assert fwd[0].coeff_monomial(dX**3) == -1
    assert fwd[1].coeff_monomial(dX**3) == -1
    assert fwd[2].coeff_monomial(dX**4) == -1

    assert sp.expand(rev[0].as_expr() - fwd[1].as_expr()) == 0
    assert sp.expand(rev[1].as_expr() - fwd[0].as_expr()) == 0
    assert sp.expand(rev[2].as_expr() - fwd[2].as_expr()) == 0

    print("PASS: rooted spectrum-degenerate lanes are nonzero curves of degrees 3,3,4")


if __name__ == "__main__":
    main()
