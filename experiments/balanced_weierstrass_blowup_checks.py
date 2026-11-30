#!/usr/bin/env python3
"""Finite checks of the weighted terminal cubic and the integer birational change."""

from fractions import Fraction as F
from functools import reduce
from math import gcd
from random import Random

import sympy as sp


def check_blowup(rng):
    x, t, k, w = sp.symbols("x t k w")
    p = rng.choice((5, 7, 11, 13, 17, 23))
    g = p**rng.randrange(1, 4)
    a = rng.randrange(1, p)
    c = rng.randrange(1, p)
    d2 = rng.randrange(1, 11)*g
    P = x**3 + 2*x**2 - 5*x + 7
    C = c*(a*P + k) + g*(rng.randrange(-10, 11)*x*k + rng.randrange(-10, 11)*x**2) + d2*k**2
    tight = sp.Poly(C.subs(x, rng.randrange(-10, 11)+p**rng.randrange(4)*t).expand(), t, k)
    tight = tight.primitive()[1]
    top = tight.coeff_monomial(k**2)
    assert top != 0 and top % g == 0
    lift = sp.Poly(sp.expand(k**3*tight.as_expr().subs(t, w/k)), w, k)
    assert lift.total_degree() == 5
    assert lift.coeff_monomial(k**5) == top
    assert [s for s in lift.monoms() if sum(s) == 5] == [(0, 5)]
    assert reduce(gcd, [abs(int(v)) for v in lift.coeffs()]) == 1
    assert lift.coeff_monomial(w**3) != 0
    for t0 in (-5, -1, 0, 4, 10):
        k0 = rng.choice((-3, -1, 1, 2, 5))
        assert lift.eval({w:t0*k0, k:k0}) == k0**3*tight.eval({t:t0, k:k0})


def check_exponents():
    for g in [F(k, 10) for k in range(51)]:
        bx = F(1,2) + g/6
        assert (1+bx)/5 - g/25 == F(3,10)-g/150 < F(1,3)
    # Cumulative weighted lattice shell for b=4/3, kap=1, D=4.
    b, kap, D = F(4,3), F(1), F(4)
    for W in [60, 100, 150]:
        area = [b*i+kap*j for i in range(3*W//4+1) for j in range(W+1)
                if b*i+kap*j <= W]
        shell = [t for t in area if W-D < t]
        r = len(shell)
        m = len(area)-r
        claimed = lambda B: b*kap*(2*D-B)/D**2
        for B in [F(4), F(5), F(7), F(8)]:
            exact = F(2)*(sum(shell)-m*B)/(r*(r-1))
            assert abs(exact-claimed(B)) < F(20, W)


if __name__ == "__main__":
    rng = Random(419)
    for _ in range(80):
        check_blowup(rng)
    check_exponents()
    print("PASS: 80 primitive birational transforms and exact exponent/shell checks")
