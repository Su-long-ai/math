#!/usr/bin/env python3
"""Symbolic invariant regression for C02 pair-score elliptic rows."""

import sympy as sp

kappa, Lam, Lam2 = sp.symbols("kappa Lam Lam2")

a = -3
b = 0
c = -12*kappa
d = 12*Lam
e = 0

I = sp.expand(12*a*e - 3*b*d + c**2)
J = sp.expand(72*a*c*e + 9*b*c*d - 27*a*d**2 - 27*b**2*e - 2*c**3)
disc27 = sp.factor(4*I**3 - J**2)

assert sp.factor(I) == 144*kappa**2
assert sp.factor(J) == 432*(8*kappa**3 + 27*Lam**2)
assert disc27 == -5038848*Lam**2*(16*kappa**3 + 27*Lam**2)

j = sp.factor(sp.Rational(6912)*I**3 / disc27)
assert j == -4096*kappa**6/(Lam**2*(16*kappa**3 + 27*Lam**2))

j2 = j.subs(Lam, Lam2)
eq_num = sp.factor(sp.together(j-j2).as_numer_denom()[0])
expected = (
    (Lam**2-Lam2**2)
    * (16*kappa**3 + 27*(Lam**2+Lam2**2))
)
assert sp.factor(eq_num / expected).is_number

print("C02 pair-score elliptic j-invariant checks: PASS")
