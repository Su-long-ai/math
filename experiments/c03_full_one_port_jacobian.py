#!/usr/bin/env python3
"""C03 checkpoint 54: symbolic Jacobian regression for the full one-port map."""

import sympy as sp


def main() -> None:
    z,w,x,y,k = sp.symbols("z w x y k")
    P = lambda t: t**3 + k*t
    Q = lambda a,b: a**2 + a*b + b**2 + k

    j = x-y
    G = P(x)-P(y)
    q = z-w
    Gd = P(z)-P(w)

    voltage = sp.cancel((G-Gd)*q/(j-q))
    lam = sp.cancel(j*Q(z,w)/G - q/j)
    mu = sp.cancel((z-x)*Q(w,y)/(P(z)-P(x)) - (w-y)/(z-x))
    theta = sp.cancel(lam/mu)

    J = sp.cancel(
        sp.diff(voltage,z)*sp.diff(theta,w)
        - sp.diff(voltage,w)*sp.diff(theta,z)
    )
    num,den = sp.fraction(J)
    poly = sp.Poly(num,z,w)

    assert poly.total_degree() == 11

    top = sum(
        coeff*z**mon[0]*w**mon[1]
        for mon,coeff in poly.terms()
        if sum(mon) == 11
    )
    expected = (
        3*(x-y)*z**3*(z-w)**3*(w**2+w*z+z**2)
        *(z**3-2*w**3-2*w**2*z-2*w*z**2)
    )
    assert sp.expand(top-expected) == 0

    Vn,Vd = sp.fraction(voltage)
    Tn,Td = sp.fraction(theta)
    assert sp.Poly(Vn,z,w).total_degree() == 4
    assert sp.Poly(Vd,z,w).total_degree() == 1
    assert sp.Poly(Tn,z,w).total_degree() == 5
    assert sp.Poly(Td,z,w).total_degree() == 3

    print("C03 full one-port Jacobian regression: PASS")
    print("Jacobian numerator degree:",poly.total_degree())
    print("coefficient z^11:",sp.factor(poly.coeff_monomial(z**11)))


if __name__ == "__main__":
    main()
