#!/usr/bin/env python3
"""Symbolic regression for the C01 second-B09-phase six-fibre theorem."""
import sympy as sp

q,w,x,y,s,mu,kappa = sp.symbols("q w x y s mu kappa")
z = w+q

def Q(a,b):
    return a*a+a*b+b*b+kappa

F = sp.expand(Q(z,w)-s*q)
rho = sp.expand((z-x)*Q(z,x))
Omega_x = sp.expand((z-x)*Q(w,y)-(w-y)*Q(z,x))
G = sp.expand(Omega_x-mu*rho)

rem = sp.rem(sp.Poly(G,w),sp.Poly(F,w)).as_expr()
A = sp.factor(sp.Poly(rem,w).coeff_monomial(w))
B = sp.factor(sp.Poly(rem,w).coeff_monomial(1))

A3 = sp.Poly(sp.expand(3*A),q)
assert sp.factor(A3.coeff_monomial(q**2)+2*mu)==0
assert sp.factor(A3.coeff_monomial(q) - (3*x+3*y-mu*s))==0

# If A vanishes identically, q^2 coefficient forces mu=0 and q coefficient
# then forces x+y=0.  In that subcase B still has q^3 coefficient 1/3.
B_exc = sp.Poly(sp.expand(B.subs({mu:0,y:-x})),q)
assert sp.factor(B_exc.coeff_monomial(q**3)-sp.Rational(1,3))==0

# Conic determinant.
M = sp.Matrix([
    [3, sp.Rational(3,2), 0],
    [sp.Rational(3,2),1,-s/2],
    [0,-s/2,kappa],
])
assert sp.factor(M.det()+sp.Rational(3,4)*(s**2-kappa))==0

print("second_phase_remainder=PASS")
print("no_full_conic_component=PASS")
print("conic_determinant=PASS")
