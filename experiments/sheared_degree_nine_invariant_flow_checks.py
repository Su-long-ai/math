#!/usr/bin/env python3
"""Exact arithmetic for invariant jet denominator and exponent thresholds."""
from fractions import Fraction as F
from sympy import Poly, Rational, diff, expand, symbols

# E: y^2=x^3-2. P=2*(3,5)=(129/100,-383/1000).
x,y = symbols("x y")
W=x**3-2
P={x:Rational(129,100),y:Rational(-383,1000)}
assert (y*y-W).subs(P)==0
d, Lc = 10, 6
poly=(x**3*y)/2+(x**3+x*y)/3
for j in range(10):
    assert all(2*i+3*k<=9+j for (i,k),c in Poly(poly,x,y).terms())
    assert int(Lc*d**(9+j)*poly.subs(P)) == Lc*d**(9+j)*poly.subs(P)
    poly = Poly(expand(2*y*diff(poly,x)+3*x**2*diff(poly,y)),y).rem(
        Poly(y**2-W,y)).as_expr().expand()

for theta, rho in [(F(0), F(1)), (F(1,2),F(1,2)), (F(1),F(1,2)),
                   (F(0), F(5,4)), (F(1),F(17,36))]:
    B=F(1,2)-theta/9
    C=1+rho-theta/9
    a=B/C
    assert 0<a<1
    peak = B*a-C*a*a/2
    assert peak==B*B/(2*C)
    assert (peak>F(1,18))==(rho<F(5,4)-8*theta/9+theta*theta/9)
print("invariant derivatives, rational lattice denominators, and thresholds checked")
