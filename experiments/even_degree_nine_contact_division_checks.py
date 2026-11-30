"""Exact algebra regressions for the even degree-nine integrality and line cuts."""

from fractions import Fraction
from math import lcm
from sympy import Poly, QQ, expand, gcd, sqrt, symbols
from sympy.polys.polytools import discriminant


def check_integral_transport():
    u = Fraction(1, 2)
    y = Fraction(3, 4)
    w3, w2, w1, w0 = (Fraction(1), Fraction(1, 3),
                      Fraction(-27, 8), Fraction(49, 24))
    W = lambda u0: w3*u0**3 + w2*u0**2 + w1*u0 + w0
    V = lambda u0: u0**3 + Fraction(31, 8)
    assert y*y == W(u) and W(1) == 0
    assert V(u)*y == 3
    D, C = 2, 24
    assert (C*D**3) % y.denominator**2 == 0
    a = w1*w3 - w2*w2/3
    b = w0*w3*w3 - w1*w2*w3/3 + 2*w2**3/27
    X = w3*u + w2/3
    Y = w3*y
    assert Y*Y == X**3 + a*X + b and 4*a**3+27*b*b != 0
    H = lcm(X.denominator, Y.denominator, a.denominator, b.denominator)
    Xs, Ys, astar, bstar = (H**2*X, H**3*Y, H**4*a, H**6*b)
    assert all(t.denominator == 1 for t in (Xs,Ys,astar,bstar))
    assert Ys*Ys == Xs**3 + astar*Xs + bstar
    Xtors = H**2*(w3 + w2/3)
    assert Xtors**3 + astar*Xtors + bstar == 0


def check_z_line_parity():
    # An algebraic toy model, not an asserted genuine score chart.
    u = symbols('u')
    W = u**3+u+1
    Z = W*(u+2)
    c, d = 9, 0
    V, remainder = Poly(Z-c,u).div(Poly(u-1,u))
    assert remainder.is_zero
    V = V.as_expr()
    assert Poly(W,u,domain=QQ).is_irreducible
    assert gcd(V,W)==1 and discriminant(V,u) != 0
    H = -4*(u-1)**2*(u+2)
    assert expand(H*V**2*W + 4*(Z-c)**2*(Z-d)) == 0
    assert Poly(H,u,domain=QQ).gcd(Poly(H.diff(u),u,domain=QQ)).as_expr() == u-1
    nu = 1
    a, b = (-9+sqrt(17))/8, (-9-sqrt(17))/8
    assert expand(a*b) == nu**6
    assert a+b == -2*nu**3-Fraction(1,4)
    assert expand((8*(a-b))**2) == (4*nu)**3+4


if __name__ == '__main__':
    check_integral_transport()
    check_z_line_parity()
    print('even degree-nine integral transport and z-line parity checks: PASS')
