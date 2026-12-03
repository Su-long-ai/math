#!/usr/bin/env python3
"""Symbolic regression for the all-cross-row weighted-voltage/quotient fibre."""
import sympy as sp

a,m,j,n,kappa,zeta,nu = sp.symbols(
    "a m j n kappa zeta nu", nonzero=True
)

x = m + j/2
y = m - j/2
k = j/a
z = n + k/2
w = n - k/2

def Q(u,v):
    return sp.expand(u*u + u*v + v*v + kappa)

def P(u):
    return sp.expand(u**3 + kappa*u)

g = sp.expand(j*Q(x,y))
h = sp.expand(k*Q(z,w))

# Weighted voltage: (g-h)/(a-1) = zeta.
Evol = sp.factor(g-h-zeta*(a-1))
R = sp.factor(sp.solve(sp.Eq(Evol,0),n**2)[0])

R_expected = sp.factor(
    a*(g-zeta*(a-1))/(3*j)
    - j**2/(12*a**2)
    - kappa/3
)
assert sp.factor(R-R_expected) == 0

lam = sp.factor(
    a - 1/a - zeta*a*(a-1)/g
)

D = sp.expand(P(z)-P(x))
N = sp.expand((z-x)*Q(w,y) - (w-y)*Q(z,x))

# nu = lambda/mu = lambda D/N.
Eq = sp.together(nu*N-lam*D)
Eq_num = sp.together(Eq).as_numer_denom()[0]
Evol_num = sp.together(Evol).as_numer_denom()[0]

rem = sp.rem(sp.Poly(Eq_num,n),sp.Poly(Evol_num,n)).as_expr()
A = sp.factor(sp.Poly(rem,n).coeff_monomial(n))
B = sp.factor(sp.Poly(rem,n).coeff_monomial(1))

# Remove the harmless generic common factor -2*a*(a-1).
A0 = sp.factor(A/(-2*a*(a-1)))
B0 = sp.factor(B/(-2*a*(a-1)))

assert sp.degree(A0,a) <= 6
assert sp.degree(B0,a) <= 5

F = sp.together(B0**2-A0**2*R).as_numer_denom()[0]
Fpoly = sp.Poly(sp.expand(F),a)

assert Fpoly.degree() <= 16
assert sp.factor(Fpoly.LC()-1024*zeta**5) == 0

print("weighted_voltage_midpoint_cover=PASS")
print("quotient_phase_linear_remainder=PASS")
print("degree_16_eliminant=PASS")
print("leading_coefficient_1024_zeta^5=PASS")
