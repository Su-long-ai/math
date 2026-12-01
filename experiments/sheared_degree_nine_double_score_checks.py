"""Rational exponent and genus checks for the double-score proof."""
from fractions import Fraction as Q
from math import gcd

import sympy as sp


if __name__ == "__main__":
    assert Q(2) - Q(5,12) == Q(19,12)
    assert Q(19,12)/(2*3*4) == Q(19,288) > Q(1,18)
    assert 1 + 2*Q(5,12) < 2 < 1 + 3*Q(5,12)
    assert 5*Q(5,12) > 2
    u = sp.symbols("u")
    shift = sp.series(1/(1+u),u,0,5).removeO()
    assert shift.coeff(u,4)==1
    for degree, orders, genus in [(3,(5,1,-6),0), (6,(4,-3,-1),1)]:
        ramification = sum(degree - gcd(degree,order) for order in orders)
        assert 2*genus-2 == -2*degree+ramification
    S = sp.symbols("S")
    T = (S-1)**4/S**3
    assert sp.cancel(sp.diff(T,S) - (S-1)**3*(S+3)/S**4) == 0
    # The second critical value is nonzero and its critical root simple.
    assert T.subs(S,-3) != 0 and sp.diff(T,S,2).subs(S,-3) != 0
    print("PASS: double-score determinant exponent and exact Kummer/quadratic branch arithmetic")
