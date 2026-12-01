#!/usr/bin/env python3
"""Exact symbolic certificate for multiplicity <=4 in score-unit regular square cells."""
from sympy import Matrix, Poly, QQ, Rational, binomial, expand, factor, fraction, groebner, symbols

q, u, v, T, Z, U, V, R0 = symbols("q u v T Z U V R0")
# Truncated in the total-degree marker q.
def trunc(P):
    return sum(c*q**i for (i,), c in Poly(expand(P), q).terms() if i <= 4)

s = 1 + q*u
z = Z + q*v
R = trunc((4*Z**3 + 3*T**2 + 1 - 4*z**3 - s**3)
          * sum((-q*u)**i for i in range(5)) / 3)
d = (R - T**2)/T**2
power, t = 1, T
for i in range(1, 5):
    power = trunc(power*d)
    t += T*binomial(Rational(1, 2), i)*power
columns = [Poly(expand(A), q, u, v) for A in (s**3, R, t, q*u*t, q*v*t)]
rows = [(n, i, n-i) for n in (3, 4) for i in range(n+1)]
matrix = Matrix([[factor(A.coeff_monomial(q**n*u**i*v**j)) for A in columns]
                 for n, i, j in rows])
subsets = [(0, 1, 2, 3, i) for i in range(4, 9)] + [(0, 1, 3, 4, i) for i in (5, 6)]
polys = []
for idx in subsets:
    det = factor(matrix.extract(idx, range(5)).det(method="domain-ge"))
    assert det != 0
    terms = Poly(fraction(det)[0], T, Z).terms()
    a, b = min(i for (i, j), c in terms), min(j for (i, j), c in terms)
    assert all((i-a) % 2 == 0 and (j-b) % 3 == 0 for (i, j), c in terms)
    polys.append(sum(c*U**((i-a)//2)*V**((j-b)//3) for (i, j), c in terms))
assert list(groebner(polys + [R0*U*V*(U-1)*(3*U+4*V+1)-1], R0, U, V, domain=QQ)) == [1]
print("score-unit regular large-centroid section: exact quartic-jet injectivity checked")
