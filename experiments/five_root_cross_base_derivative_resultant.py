#!/usr/bin/env python3
"""Exact symbolic regression for the cross-base heavy-derivative resultant.

For the depressed cubic P_k(x)=x^3+k*x, define the physical one-port
coordinates zeta(c,d), nu(c,d) used by the heavy-derivative supplier.
For four fixed target chords d1,d2,d3,d4, equality of the two derivative
colours gives two rational equations in the source chord c=(x,y).

This regression certifies one target specialization for which those two
equations have no common curve for every rational k.  It is an exact
nonidentity certificate for the target-side subresultant/resultant label.
"""

import sympy as sp

x, y, k = sp.symbols("x y k")


def P(t):
    return t**3 + k * t


def Q(u, v):
    return u**2 + u * v + v**2 + k


def zeta(a, v):
    a = sp.Integer(a)
    v = sp.Integer(v)
    j = x - y
    g = P(x) - P(y)
    r = a - v
    h = P(a) - P(v)
    return sp.cancel(r * (g - h) / (j - r))


def nu(a, v):
    a = sp.Integer(a)
    v = sp.Integer(v)
    j = x - y
    g = P(x) - P(y)
    r = a - v
    return sp.cancel(
        (P(a) - P(x)) * (j**2 * Q(a, v) - g * r)
        / (g * j * ((a - x) * Q(v, y) - (v - y) * Q(a, x)))
    )


def primitive_numerator(expr):
    num = sp.factor(sp.fraction(sp.cancel(expr))[0])
    poly = sp.Poly(num, x, y, k, domain=sp.QQ)
    return sp.primitive(poly)[1].as_expr()


def derivative_pair(d1, d2):
    z = sp.cancel(zeta(*d2) - zeta(*d1))
    m = sp.cancel(nu(*d2) / nu(*d1))
    return z, m


def equality_polynomials(d1, d2, d3, d4):
    z12, m12 = derivative_pair(d1, d2)
    z34, m34 = derivative_pair(d3, d4)
    f = primitive_numerator(z12 - z34)
    g = primitive_numerator(m12 - m34)
    return sp.factor(f), sp.factor(g)


def main():
    targets = ((11, 7), (13, 9), (17, 12), (19, 14))
    f, g = equality_polynomials(*targets)

    assert sp.expand(f - (91 * x - 91 * y - 300)) == 0

    # The additive equality fixes y=x-300/91.
    line = sp.Rational(300, 91)
    g_line = sp.factor(sp.fraction(sp.cancel(g.subs(y, x - line)))[0])

    assert sp.degree(g_line, x) == 13
    assert sp.degree(g_line, k) == 6

    coeffs = sp.Poly(g_line, x).all_coeffs()
    content = sp.Poly(coeffs[0], k, domain=sp.QQ)
    for coeff in coeffs[1:]:
        content = sp.gcd(content, sp.Poly(coeff, k, domain=sp.QQ))

    # Constant gcd means that for every rational specialization k=kappa,
    # g_line is not the zero polynomial in x.
    assert sp.degree(content.as_expr(), k) == 0
    assert content.as_expr() != 0

    print(
        "PASS cross-base derivative resultant nonidentity:",
        "F=91(x-y)-300,",
        "deg_x(G|F)=13,",
        "deg_k(G|F)=6,",
        f"content={sp.factor(content.as_expr())}",
    )


if __name__ == "__main__":
    main()
