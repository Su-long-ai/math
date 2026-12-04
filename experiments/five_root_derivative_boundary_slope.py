#!/usr/bin/env python3
"""Exact algebra regression for derivative-boundary slope routing.

Checks:
1. the one-port multiplicative coordinate factors through three explicit
   numerator factors;
2. the additive derivative is affine in the source cofactor Q_c;
3. one explicit unequal-gap pair of target edges gives a geometrically
   nonsplit additive equality curve (an odd valuation remains in the
   rational square test).

This is a symbolic identity/nonidentity regression, not an asymptotic count.
"""

import sympy as sp

x,y,a,v,k = sp.symbols("x y a v k")
j=x-y

def P(z):
    return z**3+k*z

def Q(u,w):
    return u**2+u*w+w**2+k

g=P(x)-P(y)
r=a-v

nu_orig=sp.cancel(
    (P(a)-P(x))*(j**2*Q(a,v)-g*r)
    /(g*j*((a-x)*Q(v,y)-(v-y)*Q(a,x)))
)
nu_fact=sp.cancel(
    (a-x)*Q(a,x)*(j*Q(a,v)-r*Q(x,y))
    /(j*Q(x,y)*((a-x)*Q(v,y)-(v-y)*Q(a,x)))
)
assert sp.cancel(nu_orig-nu_fact)==0

J,S=sp.symbols("J S")
def zeta_gap(rr,tt):
    Qc=(J**2+3*S**2+4*k)/4
    Qd=(rr**2+3*tt**2+4*k)/4
    return sp.cancel(rr*(J*Qc-rr*Qd)/(J-rr))

# E: endpoints (11,7),(14,9) -> (gap,sum)=(4,18),(5,23)
# F: endpoints (17,11),(20,13) -> (6,28),(7,33)
B=sp.cancel(
    zeta_gap(5,23)-zeta_gap(4,18)
    -zeta_gap(7,33)+zeta_gap(6,28)
)
N=sp.factor(sp.together(B).as_numer_denom()[0])
poly=sp.Poly(N,S)
A=sp.factor(poly.coeff_monomial(S**2))
C=sp.factor(poly.coeff_monomial(1))
assert sp.gcd(sp.Poly(A,J),sp.Poly(C,J)).degree()==0

# A = -3 J^2(2J-11); C is not divisible by 2J-11.
assert sp.factor(A)==-3*J**2*(2*J-11)
assert sp.rem(sp.Poly(C,J),sp.Poly(2*J-11,J)).as_expr()!=0

# Hence -C/A has odd valuation at J=11/2 and cannot be a square in Q(J).
print(
    "PASS derivative-boundary slope regression:",
    "nu factors exactly;",
    "additive equality is affine in S^2;",
    "explicit unequal-gap curve is nonsplit via odd (2J-11)-valuation.",
)
