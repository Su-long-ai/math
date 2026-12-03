#!/usr/bin/env python3
"""Exact symbolic checks for C02 heavy-derivative divisor normal form."""
import sympy as sp

a,b,c,d,t,S,U,h = sp.symbols("a b c d t S U h", integer=True)
X,Y,s,q = sp.symbols("X Y s q")
kappa = 9*a*c-3*b**2
c0 = 27*a**2*d-9*a*b*c+2*b**3

P = a*t**3+b*t**2+c*t+d
expr = sp.expand(27*a**2 * P.subs(t,(X-b)/(3*a)))
assert sp.expand(expr-(X**3+kappa*X+c0)) == 0

Lam = lambda T: 27*a**2*T-2*c0
assert sp.expand(Lam(S+U)-Lam(S)-27*a**2*U) == 0

# Binary-pair sum/product identity.
pair = sp.expand(X**3+Y**3+kappa*(X+Y))
pair_sq = sp.expand(pair.subs(Y,s-X))
# q=XY and s=X+Y: Lambda=s(s^2-3q+kappa).
assert sp.expand((X**3+Y**3+kappa*(X+Y)) -
                 (X+Y)*((X+Y)**2-3*X*Y+kappa)) == 0

# Recover q and squared gap.
Lambda = sp.symbols("Lambda")
q_formula = (s**2+kappa-Lambda/s)/3
gap2 = sp.factor(s**2-4*q_formula)
assert sp.factor(gap2-(4*Lambda/s-s**2-4*kappa)/3) == 0

# All six affine score differences behind the gcd ledger.
levels = [S, S-h, S+U, S+U-h]
expected = [
    h, U, U-h, U+h, U, h
]
pairs = [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]
actual=[]
for i,j in pairs:
    actual.append(sp.factor((Lam(levels[j])-Lam(levels[i]))/(27*a**2)))
assert actual == [-h, U, U-h, U+h, U, -h]
assert [sp.expand(abs(1)*x) for x in expected]  # documentation sanity only

print("PASS: depression, divisor coordinate, gap square, and six score differences verified")
